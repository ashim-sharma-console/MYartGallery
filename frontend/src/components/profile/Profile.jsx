import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useState } from "react";
import profile from "../../assets/profile.jpg";
import { useParams } from "react-router-dom";
import { CgProfile } from "react-icons/cg";
import profileIcon from '../../assets/profileIcon.png'
import { toast } from "react-toastify";
import axios from "axios";
import { setUser } from "../../reudx/userSlice";

const Profile = () => {


    const { user } = useSelector((store) => store.user);
    const params = useParams()
    const userId = params.userId
    console.log(userId)
    // const userId = user?._id; 


    const [editMode, setEditMode] = useState(false)

    const [updateUser, setUpdateUser] = useState({
        firstName: user?.firstName || "",
        lastName: user?.lastName || "",
        email: user?.email || "",
        password: "",
        phoneNo: user?.phoneNo || "",
        address: user?.address || "",
        city: user?.city || "",
        zipCode: user?.zipCode || "",
        profilePic: user?.profilePic || "",
        role: user?.role || ""
    });


    const [file, setFile] = useState(null)

    const dispatch = useDispatch()

    const handelChange = (e) => {
        setUpdateUser({ ...updateUser, [e.target.name]: e.target.value })
    }

    const handelFileChange = (e) => {
        const selectedFile = e.target.files[0]
        setFile(selectedFile)
        setUpdateUser({ ...updateUser, profilePic: URL.createObjectURL(selectedFile) }) //preview only
    }

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!userId) {
            console.log("User এখনও load হয়নি ❌");
            return;
        }

        const accessToken = localStorage.getItem("accessToken");
        

        try {
            const formData = new FormData();

            formData.append("firstName", updateUser.firstName);
            formData.append("lastName", updateUser.lastName);
            // formData.append("email", updateUser.email);
            formData.append("phoneNo", updateUser.phoneNo);
            formData.append("address", updateUser.address);
            formData.append("city", updateUser.city);
            formData.append("zipCode", updateUser.zipCode);
            formData.append("role", updateUser.role);

            if (file) {
                formData.append("file", file);
            }


            const res = await axios.put(
                `http://localhost:8000/api/v1/user/update/${userId}`,
                formData,
                {
                    headers: {
                        Authorization: `Bearer ${accessToken}`,
                    },
                    withCredentials: true, // optional but good
                }
            );


            if (res.data.success) {
                const updatedUser = res.data.user;

                // Redux update
                dispatch(setUser(updatedUser));

                // localStorage update
                localStorage.setItem(
                    "user",
                    JSON.stringify(updatedUser)
                );
                toast.success(res.data.message);
               
            }

        } catch (error) {
            console.log(error);
            toast.error("Failed to update Profile");
        }
    };

    return (
        <div style={{ backgroundImage: `url(${profile})` }}
            className="min-h-screen bg-cover bg-center flex items-center justify-center px-4">
            <div className="w-full max-w-4xl bg-white/20 backdrop-blur-md rounded-2xl shadow-lg p-6">

                {/* Header */}
                <div className="flex items-center gap-1 border-b pb-6">
                    <img
                        src={updateUser?.profilePic || profileIcon}
                        alt="profile"
                        className="w-28 h-28 rounded-full object-cover border-4 border-blue-500"
                       
                    />

                    <label className="cursor-pointer flex items-center gap-2 bg-pink-50 text-black px-6 py-2 rounded-xl hover:bg-pink-100 transition">
                        <span>Upload Image</span>
                        <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handelFileChange}
                        />
                    </label>
                </div>

                {/* Info Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

                    {/* First Name */}
                    <div>
                        <label className="font-bold ">First Name</label>
                        <input
                            type="text"
                            name="firstName"
                            placeholder="Enter Youer Name"
                            value={updateUser.firstName}
                            disabled={!editMode}
                            onChange={handelChange}
                            className="w-full mt-1 p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-green-800 outline-none"
                        />
                    </div>

                    {/* Last Name */}
                    <div>
                        <label className="font-bold ">Last Name</label>
                        <input
                            type="text"
                            name="lastName"
                            placeholder="Enter Your Last Name"
                            value={updateUser.lastName}
                            onChange={handelChange}
                            disabled={!editMode}
                            className="w-full mt-1 p-2 rounded-lg bg-gray-100 dark:bg-gray-700  text-green-800 outline-none"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="font-bold ">Email</label>
                        <input
                            type="email"
                            name="email"
                            placeholder="Enter Your Email"
                            value={updateUser.email}
                            onChange={handelChange}
                            disabled={!editMode}
                            className="w-full mt-1 p-2 rounded-lg bg-gray-100 dark:bg-gray-700  text-green-800 outline-none"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="font-bold ">Password</label>
                        <input
                            type="password"
                            name="password"
                            placeholder="Enter Your Password"
                            value={updateUser.password}
                            onChange={handelChange}
                            disabled={!editMode}
                            className="w-full mt-1 p-2 rounded-lg bg-gray-100 dark:bg-gray-700  text-green-800 outline-none"
                        />
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="font-bold ">Phone</label>
                        <input
                            type="text"
                            name="phoneNo"
                            placeholder="Enter Your PhNo."
                            value={updateUser.phoneNo}
                            onChange={handelChange}
                            disabled={!editMode}
                            className="w-full mt-1 p-2 rounded-lg bg-gray-100 dark:bg-gray-700  text-green-800 outline-none"
                        />
                    </div>

                    {/* City */}
                    <div>
                        <label className="font-bold ">City</label>
                        <input
                            type="text"
                            name="city"
                            placeholder="Enter Your City"
                            value={updateUser.city}
                            onChange={handelChange}
                            disabled={!editMode}
                            className="w-full mt-1 p-2 rounded-lg bg-gray-100 dark:bg-gray-700  text-green-800 outline-none"
                        />
                    </div>

                    {/* Zip Code */}
                    <div>
                        <label className="font-bold ">Zip Code</label>
                        <input
                            type="text"
                            name="zipCode"
                            placeholder="Enter Your ZipCode"
                            value={updateUser.zipCode}
                            onChange={handelChange}
                            disabled={!editMode}
                            className="w-full mt-1 p-2 rounded-lg bg-gray-100 dark:bg-gray-700  text-green-800e outline-none"
                        />
                    </div>

                </div>

                {/* Button */}
                <div className="mt-8 flex justify-end">
                    <button onClick={() => setEditMode(!editMode)} className="px-6 py-2 bg-blue-500 hover:bg-blue-600  text-green-800 rounded-lg transition">
                        {editMode ? "Cancel" : "Edit Profile"}
                    </button>
                </div>
                {editMode && (
                    <button
                        onClick={handleSubmit}
                        className="ml-3 px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg"
                    >
                        Save
                    </button>
                )}
            </div>
        </div>
    );
};

export default Profile;