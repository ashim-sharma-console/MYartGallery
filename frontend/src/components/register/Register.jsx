import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import register_cover from "../../assets/register_cover.jpg";
import { IoHome } from "react-icons/io5";
import { ImEye, ImEyeBlocked } from "react-icons/im";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { BiLoader } from "react-icons/bi";

const Register = () => {

    const [loading,setLoading]=useState(false)

  const [error, setError] = useState("");
  //password Show:=
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  
  //navigate:=
  const navigate=useNavigate()

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  };

  const handleSubmit =async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      return setError(toast.error("Password do not match"));
    }

    // setError("");
    // console.log("Register Data:", formData);

    //API Handel..:=
    try {
        setLoading(true)
      const res = await axios.post(`http://localhost:8000/api/v1/user/register`, formData, {
        headers: {
          "Content-Type": "application/json"
        }
      })
      if(res.data.success){
        toast.success(res.data.message);
        navigate('/verify');
       
      }
    } catch (error) {
      // console.log(error);
       toast.error(error.response.data.message);
    }
finally{
    setLoading(false)
}
  };

  return (
    <div
      style={{ backgroundImage: `url(${register_cover})` }}
      className="min-h-screen bg-cover bg-center flex items-center justify-center px-4"
    >
      <div className="bg-white/20 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-md w-full max-w-md">

        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6">
          <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient">
            Register
          </span>
        </h2>

       

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Frist Name */}
          <input
            id="firstName"
            type="text"
            name="firstName"
            placeholder="Frist Name"
            value={formData.firstName}
            onChange={handleChange}
            className="w-full p-3 text-sm sm:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          {/* Last Name */}
          <input
            id="lastName"
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={handleChange}
            className="w-full p-3 text-sm sm:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          {/* Email */}
          <input
            id="email"
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-3 text-sm sm:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />

          {/* Password */}
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              className="w-full p-3 pr-10 text-sm sm:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            <span
              className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-700"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <ImEye /> : <ImEyeBlocked />}
            </span>
          </div>

          {/* Confirm Password */}
          <div className="relative">
            <input
              id="confirmPassword"
              type={showConfirm ? "text" : "password"}
              name="confirmPassword"
              placeholder="Confirm Password"
              value={formData.confirmPassword}
              onChange={handleChange}
              className="w-full p-3 pr-10 text-sm sm:text-base border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              required
            />

            <span
              className="absolute right-3 top-1/2 transform -translate-y-1/2 cursor-pointer text-gray-700"
              onClick={() => setShowConfirm(!showConfirm)}
            >
              {showConfirm ? <ImEye /> : <ImEyeBlocked />}
            </span>
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full text-white p-3 text-sm sm:text-base rounded-lg transition duration-300 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-[length:200%_200%] animate-gradient hover:scale-105 cursor-pointer"
          >
           {loading?<><BiLoader className='h4 w-4 animate-spin mr-2'/> Please wait.......</>:'Register'} 
          </button>
        </form>

        {/* Footer */}
        <p className="text-xs sm:text-sm text-center mt-4 text-gray-700">
          Already have an account?{" "}
          <Link to="/login" className="text-blue-500 hover:underline">
            Login
          </Link>
        </p>

        {/* Home Icon */}
        <div className="flex justify-center mt-3">
          <Link to="/">
            <IoHome className="text-xl text-blue-700 hover:scale-110 transition" />
          </Link>
        </div>
      </div>
       
    </div>
  );
};

export default Register;