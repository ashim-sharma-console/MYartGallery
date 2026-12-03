import { User } from "../models/userModel.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { verifyEmail } from "../emailVerify/verifyEmail.js";
import { Session } from "../models/sessionModel.js";
import { sendOTPMail } from "../emailVerify/sendOTPMail.js";
import cloudinary from "../utils/cloudinary.js";


//register:=
export const register = async (req, res) => {
    try {
        const { firstName, lastName, email, password } = req.body;

        if (!firstName || !lastName || !email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }

        const user = await User.findOne({ email })
        if (user) {
            return res.status(400).json({
                success: false,
                message: "User already Exists"
            })
        }

        // password Hashed:=

        const hashedPassword = await bcrypt.hash(password, 10)

        //save newUser:=
        const newUser = await User.create({
            firstName,
            lastName,
            email,
            password: hashedPassword
        })

        //token generated:=
        const token = jwt.sign({ id: newUser._id }, process.env.SECRET_KEY, { expiresIn: "10m" })

        verifyEmail(token, email) //send email here

        //token store:=
        newUser.token = token

        //save User:=
        await newUser.save()

        return res.status(201).json({
            success: true,
            message: "user created successfully",
            data: newUser
        })


    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }

}

//verify:=
export const verify = async (req, res) => {
    try {
        const authHeader = req.headers.authorization
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            res.status(400).json({
                success: false,
                message: "Authorization token is missing or invalid"
            })
        }
        const token = authHeader.split(" ")[1]
        let decoded
        try {
            decoded = jwt.verify(token, process.env.SECRET_KEY)

        } catch (error) {
            if (error.name === "TokenExpiredError") {
                return res.status(400).json({
                    success: false,
                    message: "The registration token has expired"
                })
            }
            return res.status(400).json({
                success: false,
                message: "Token verification failed"
            })
        }
        const user = await User.findById(decoded.id)
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User no Found"
            })
        }
        user.token = null
        user.isVerified = true
        await user.save()
        return res.status(200).json({
            success: true,
            message: "Email verified successfully"
        })
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

//reVerify:=
export const reVerify = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User not found"
            })
        }
        //token re Generead:=
        const token = jwt.sign({ id: user._id }, process.env.SECRET_KEY, { expiresIn: "10m" })
        verifyEmail(token, email) //send email here

        user.token = token
        await user.save()
        return res.status(200).json({
            success: true,
            message: "Verfication email send again successfully",
            token: user.token
        })


    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}

//login:=
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }

        //check email:=
        const exisitingUser = await User.findOne({ email })
        if (!exisitingUser) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }

        //check password:= 
        const isPasswordValid = await bcrypt.compare(password, exisitingUser.password)
        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid password"
            })
        }

        //ckeck isVerify:=
        if (exisitingUser.isVerified === false) {
            return res.status(401).json({
                success: false,
                message: "Please verify your Account and Login again"
            })
        }

        //generate token
        const accessToken = jwt.sign({ id: exisitingUser._id }, process.env.SECRET_KEY, { expiresIn: "1d" })
        const refreshToken = jwt.sign({ id: exisitingUser._id }, process.env.SECRET_KEY, { expiresIn: "30d" })


        // ✅ COOKIE SET
        res.cookie("token", accessToken, {
            httpOnly: true,
            secure: false, // production এ true
            sameSite: "lax",
        });

        exisitingUser.isLoggedIn = true
        await exisitingUser.save()


        //check for exisiting old session and delete it
        const existingSession = await Session.findOne({ userId: exisitingUser._id })
        if (existingSession) {
            await Session.deleteOne({ userId: exisitingUser._id })
        }


        //create newSession  for data store:=
        await Session.create({ userId: exisitingUser._id })
        return res.status(200).json({
            success: true,
            message: `Welcome back ${exisitingUser.firstName}`,
            user: exisitingUser,
            accessToken,
            refreshToken
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


//logOut:=
export const logout = async (req, res) => {
    try {
        const userId = req.id

        await Session.deleteMany({ userId: userId })
        await User.findByIdAndUpdate(userId, { isLoggedIn: false })
        return res.status(200).json({
            success: true,
            message: "Logout successful"
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


//forgotPassword:=
export const forgotPassword = async (req, res) => {
    try {
        const { email } = req.body;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }
        const otp = Math.floor(100000 + Math.random() * 900000).toString()
        const otpExpiry = new Date(Date.now() + 10 * 60 * 1000)

        user.otp = otp
        user.otp_expiry = otpExpiry
        await user.save()
        await sendOTPMail(otp, email)

        return res.status(200).json({
            success: true,
            message: "OTP sent to email successfully"
        })

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })

    }
}


//verifyOtp:=
export const verifyOtp = async (req, res) => {
    try {
        const { otp } = req.body
        const email = req.params.email
        if (!otp) {
            return res.status(400).json({
                success: false,
                message: "OTP is required"
            })
        }
        const user = await User.findOne({ email })
        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User not found"
            })
        }
        // if (user.otp !== otp || user.otp_expiry) {
        //     return res.status(400).json({
        //         success: false,
        //         message: "OTP is not generated or already verified"
        //     })
        // }
        if (user.otp_expiry < new Date()) {
            return res.status(400).json({
                success: false,
                message: "OTP has expired"
            })
        }
        if (otp !== user.otp) {
            return res.status(400).json({
                success: false,
                message: "OTP is not correct"
            })
        }
        user.otp = null
        user.otpExpiry = null
        await user.save()
        return res.status(200).json({
            success: true,
            message: "OTP verified successfully"
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


//change Password:=
export const changePassword = async (req, res) => {
    try {
        const { newPassword, confirmPassword } = req.body;
        const { email } = req.params;
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }
        if (!newPassword || !confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }
        if (newPassword !== confirmPassword) {
            return res.status(400).json({
                success: false,
                message: "Passwords do not match"
            })
        }
        const hashedPassword = await bcrypt.hash(newPassword, 10);
        user.password = hashedPassword;
        await user.save();
        return res.status(200).json({
            success: true,
            message: "Password changed successfully"
        })


    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


//All User get:=
export const allUser = async (_, res) => {
    try {
        const users = await User.find();
        return res.status(200).json({
            success: true,
            users
        })
    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })
    }
}


//updateUser:=
export const updateUser = async (req, res) => {
    try {
        
        // console.log("========== UPDATE USER ==========");
        // console.log("REQ BODY:", req.body);
        // console.log("REQ FILE:", req.file);
        // console.log("REQ USER:", req.user);
        
        const userIdToUpdate = req.params.id
        const loggedInUser = req.user
        const { firstName, lastName, address, city, zipCode, phoneNo, role } = req.body

        if (loggedInUser._id.toString() !== userIdToUpdate && loggedInUser.role !== 'admin') {
            return res.status(403).json({
                success: false,
                message: "You are not allowed to update this profile"
            })
        }

        let user = await User.findById(userIdToUpdate)
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            })
        }
        let profilePicUrl =
            user.profilePic === "null" ? null : user.profilePic;

        let profilePicPublicId =
            user.profilePicPublicId === "null"
                ? null
                : user.profilePicPublicId;

        //if new file uploaded :=
        if (req.file) {
    // console.log("===== CLOUDINARY UPLOAD START =====");
    // console.log("File name:", req.file.originalname);
    // console.log("File size:", req.file.size);
    // console.log("File type:", req.file.mimetype);

    if (profilePicPublicId) {
        console.log("Deleting old image:", profilePicPublicId);

        await cloudinary.uploader.destroy(profilePicPublicId);

        console.log("Old image deleted");
    }

    const uploadResult = await new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder: "profiles"
            },
            (error, result) => {
                if (error) {
                    console.error("===== CLOUDINARY UPLOAD ERROR =====");
                    console.error(error);
                    return reject(error);
                }

                console.log("===== CLOUDINARY UPLOAD SUCCESS =====");
                console.log(result);

                resolve(result);
            }
        );

        stream.end(req.file.buffer);
    });

    profilePicUrl = uploadResult.secure_url;
    profilePicPublicId = uploadResult.public_id;

    // console.log("PROFILE URL:", profilePicUrl);
    // console.log("PUBLIC ID:", profilePicPublicId);
}
        //update fields
        user.firstName = firstName || user.firstName
        user.lastName = lastName || user.lastName
        user.address = address || user.address
        user.city = city || user.city
        user.zipCode = zipCode || user.zipCode
        user.phoneNo = phoneNo || user.phoneNo
        user.role = role || user.role
        user.profilePic = profilePicUrl
        user.profilePicPublicId = profilePicPublicId

        const updatedUser = await user.save()
        return res.status(200).json({
            success: true,
            message: "Profile Updated successfully",
            user: updatedUser
        })


    } catch (error) {
        return res.status(500).json({
            success: false,
            message: error.message
        })

    }
}