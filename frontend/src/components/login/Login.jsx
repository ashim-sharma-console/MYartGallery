import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import front_line from "../../assets/front_line.jpg";
import { ImEye, ImEyeBlocked } from "react-icons/im";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";

import { useDispatch } from "react-redux";
import { setUser } from "../../reudx/userSlice";

const Login = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch()
  const [showPassword, setShowPassword] = useState(false);

  

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  };

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      
      const res = await axios.post(`http://localhost:8000/api/v1/user/login`, formData, {
        headers: {
          'Content-Type': 'application/json'
        }
      })
      if (res.data.success) {
        dispatch(setUser(res.data.user));

        // ✅ ADD THESE
        // localStorage.setItem('user', JSON.stringify(res.data.user));
        navigate('/');
        localStorage.setItem('accessToken', res.data.accessToken);

        toast.success(res.data.message);
        
      }

    } catch (error) {
      console.log(error)
      toast.error(error?.response?.data?.message || "Login failed");

      
    }
  };

  return (
    <div
      style={{ backgroundImage: `url(${front_line})` }}
      className="min-h-screen bg-cover bg-center flex items-center justify-center px-4"
    >
      <div className="bg-white/20 backdrop-blur-md p-6 sm:p-8 rounded-2xl shadow-md w-full max-w-md">

        {/* Heading */}
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-6">
          <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-gradient">
            Login
          </span>
        </h2>

        {/* Error */}
        {error && (
          <p className="text-red-500 text-sm mb-3 text-center">{error}</p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

          {/* Email */}
          <input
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

          {/* Button */}
          <button
            type="submit"
            className="w-full text-white p-3 text-sm sm:text-base rounded-lg transition duration-300 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-[length:200%_200%] animate-gradient hover:scale-105"
          >
            Login
          </button>
        </form>

        {/* Footer */}
        <p className="text-xs sm:text-sm text-center mt-4 text-gray-700">
          Don’t have an account?{" "}
          <Link to="/register" className="text-blue-500 hover:underline">
            Register
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;