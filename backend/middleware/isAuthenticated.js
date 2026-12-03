import jwt from "jsonwebtoken";
import { User } from "../models/userModel.js";


export const isAuthenticated = async (req, res, next) => {
    try {
        let token;

 console.log("HEADER:", req.headers.authorization);
        console.log("COOKIE:", req.cookies);

        // 1. Authorization header থেকে
        if (req.headers.authorization && req.headers.authorization.startsWith("Bearer ")) {
            token = req.headers.authorization.split(" ")[1];
        }

        // 2. Cookie থেকেও নিতে পারো (optional but recommended)
        if (!token && req.cookies?.token) {
            token = req.cookies.token;
        }

        // 3. Token না থাকলে error
        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Authorization token is missing"
            });
        }

        // 4. Verify token
        let decoded;
        try {
            decoded = jwt.verify(token, process.env.SECRET_KEY);
        } catch (error) {
            if (error.name === "TokenExpiredError") {
                return res.status(401).json({
                    success: false,
                    message: "Token has expired"
                });
            }
            return res.status(401).json({
                success: false,
                message: "Token verification failed"
            });
        }

        // 5. User find
        const user = await User.findById(decoded.id);
        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        req.user = user;
        req.id = user._id;

        next();
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
//chake is adminn:
export const isAdmin = (req, res, next) => {

 console.log("USER FROM AUTH:", req.user);
    console.log("USER ROLE:", req.user?.role);

    if (req.user && req.user.role === "admin") {
        next()
    } else {
        return res.status(403).json({
            message: "Access denied:admins only"
        })
    }
}