import React from "react";
import { useSelector } from "react-redux";
import { useState } from "react";
import profile from "../../assets/profile.jpg";




const Profile = () => {
    const { user } = useSelector((state) => state.user);

    const [editMode, setEditMode] = useState(false)

    const [formData, setFormData] = useState({
        firstName: user?.firstName || "",
        lastName: user?.lastName || "",
        phoneNo: user?.phoneNo || "",
        city: user?.address?.city || "",
        zipCode: user?.address?.zipCode || "",
    });

//update save:-

//     const handleUpdate = async () => {
//   try {
//     const token = localStorage.getItem("accessToken");

//     const res = await axios.put(
//       "http://localhost:5000/api/v1/user/update",
//       formData,
//       {
//         headers: {
//           Authorization: `Bearer ${token}`
//         }
//       }
//     );

//     if (res.data.success) {
//       dispatch(setUser(res.data.user));
//       localStorage.setItem("user", JSON.stringify(res.data.user));
//       toast.success("Profile updated");

//       setEditMode(false);
//     }
//   } catch (error) {
//     console.log(error);
//     toast.error("Update failed");
//   }
// };
    return (
        <div style={{ backgroundImage: `url(${profile})` }}
              className="min-h-screen bg-cover bg-center flex items-center justify-center px-4">
            <div className="w-full max-w-4xl bg-white/20 backdrop-blur-md rounded-2xl shadow-lg p-6">

                {/* Header */}
                <div className="flex items-center gap-6 border-b pb-6">
                    <img
                        src={user?.profilePic || "https://via.placeholder.com/100"}
                        alt="profile"
                        className="w-24 h-24 rounded-full object-cover border-4 border-blue-500"
                    />
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
                            {user?.firstName} {user?.lastName}
                        </h2>
                        <p className="text-gray-500">{user?.email}</p>
                        <span className="inline-block mt-2 px-3 py-1 text-sm bg-blue-100 text-blue-600 rounded-full">
                            {user?.role}
                        </span>
                    </div>
                </div>

                {/* Info Section */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

                    {/* First Name */}
                    <div>
                        <label className="font-bold ">First Name</label>
                        <input
                            type="text"
                            value={user?.firstName}
                            disabled={!editMode}
                            className="w-full mt-1 p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-white outline-none"
                        />
                    </div>

                    {/* Last Name */}
                    <div>
                        <label className="font-bold ">Last Name</label>
                        <input
                            type="text"
                            value={user?.lastName}
                            disabled={!editMode}
                            className="w-full mt-1 p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-white outline-none"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label className="font-bold ">Email</label>
                        <input
                            type="email"
                            value={user?.email}
                            disabled={!editMode}
                            className="w-full mt-1 p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-white outline-none"
                        />
                    </div>

                    {/* Password */}
                    <div>
                        <label className="font-bold ">Password</label>
                        <input
                            type="password"
                            value="********"
                            disabled={!editMode}
                            className="w-full mt-1 p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-white outline-none"
                        />
                    </div>

                    {/* Phone */}
                    <div>
                        <label className="font-bold ">Phone</label>
                        <input
                            type="text"
                            value={user?.phoneNo}
                            disabled={!editMode}
                            className="w-full mt-1 p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-white outline-none"
                        />
                    </div>

                    {/* City */}
                    <div>
                        <label className="font-bold ">City</label>
                        <input
                            type="text"
                            value={user?.address?.city}
                            disabled={!editMode}
                            className="w-full mt-1 p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-white outline-none"
                        />
                    </div>

                    {/* Zip Code */}
                    <div>
                        <label className="font-bold ">Zip Code</label>
                        <input
                            type="text"
                            value={user?.address?.zipCode}
                            disabled={!editMode}
                            className="w-full mt-1 p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-white outline-none"
                        />
                    </div>

                </div>

                {/* Button */}
                <div className="mt-8 flex justify-end">
                    <button onClick={() => setEditMode(!editMode)} className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition">
                        {editMode ? "Cancel" : "Edit Profile"}
                    </button>
                </div>
                {editMode && (
                    <button
                        // onClick={handleUpdate}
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