import React, { useState } from 'react';
import mandala from '../../assets/mandala.png';
import { RiLuggageCartFill } from "react-icons/ri";
import { HiMenu, HiX } from "react-icons/hi";
import { Link, useNavigate } from 'react-router-dom';
import { CgProfile } from "react-icons/cg";
import axios from 'axios';
import { toast } from 'react-toastify';
import { useDispatch, useSelector } from 'react-redux';
import { setUser } from '../../reudx/userSlice';

const Navbar = () => {

const {user}=useSelector(store=>store.user)

  const [open, setOpen] = useState(false);
  const {cart}=useSelector(store=>store.product)
  const accessToken = localStorage.getItem('accessToken')
  const navigate = useNavigate()
  const dispatch=useDispatch()

  //logOut:
  const logoutHandler = async () => {
    try {
      const res = await axios.post(`http://localhost:8000/api/v1/user/logout`, {}, {
        headers: {
          Authorization: `Bearer ${accessToken}`
        }
      })
      if (res.data.success) {
       dispatch(setUser(null))
        toast.success(res.data.message);
        navigate('/')
      }

    } catch (error) {
      console.log(error);
      toast.error("Logout failed")
    }
  }

  return (
    <div className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white shadow-lg animate-gradient drop-shadow-lg">

      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center py-3">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 text-xl font-bold">
            <img
              src={mandala}
              alt="logo"
              className="w-10 animate-[spin_8s_linear_infinite]"
            />
            <span>Gallery</span>
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden md:flex gap-6 items-center font-medium">
            <li><Link className="hover:text-yellow-300 duration-200" to="/">Home</Link></li>
            <li><Link className="hover:text-yellow-300 duration-200" to="/about">About</Link></li>
            <li><Link className="hover:text-yellow-300 duration-200" to="/contact">Contact</Link></li>
            <li><Link className="hover:text-yellow-300 duration-200" to="/product">Product</Link></li>

          

          {!user && (<>
          
            <li><Link className="hover:text-yellow-300 duration-200" to="/login">Login</Link></li>
            <li><Link className="hover:text-yellow-300 duration-200" to="/register">Register</Link></li>
          </>)}

            <li>
              <Link
                to={`/profile/${user?._id}`}
                className="flex items-center gap-2 px-3 py-1 rounded-lg bg-white/20 hover:bg-white/30 transition"
              >
                <CgProfile />
                <span>Hello, {user?.firstName || "Guest"}</span>
              </Link>
            </li>
          </ul>

          {/* Right Side */}
          <div className="flex items-center gap-4">

            {/* Cart */}
            <Link
              to="/Cart"
              className="relative bg-white text-purple-600 p-2 rounded-full hover:scale-110 duration-200"
            >
              <RiLuggageCartFill className="text-xl" />
              <span className="bg-pink-500 text-white rounded-full absolute -right-2 -top-2 px-1 text-xs">
                {cart?.items?.length ||0}
              </span>
            </Link>

            {/* Login / Logout */}
            {user ? (
              <button
                onClick={logoutHandler}
                className="bg-pink-500 px-3 py-1 rounded text-white hover:bg-pink-600"
              >
                Logout
              </button>
            ) : (
              <Link
                to="/login"
                className="bg-blue-500 px-3 py-1 rounded text-white hover:bg-blue-600"
              >
                Login
              </Link>
            )}


            {/* Mobile Toggle */}
            <div className="md:hidden">
              {open ? (
                <HiX
                  className="text-3xl cursor-pointer"
                  onClick={() => setOpen(false)}
                />
              ) : (
                <HiMenu
                  className="text-3xl cursor-pointer"
                  onClick={() => setOpen(true)}
                />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <ul className="md:hidden bg-purple-600 px-6 pb-4 space-y-3 text-white">

          <li><Link onClick={() => setOpen(false)} to="/">Home</Link></li>
          <li><Link onClick={() => setOpen(false)} to="/about">About</Link></li>
          <li><Link onClick={() => setOpen(false)} to="/contact">Contact</Link></li>
          <li><Link onClick={() => setOpen(false)} to="/login">Login</Link></li>
          <li><Link onClick={() => setOpen(false)} to="/register">Register</Link></li>

        </ul>
      )}
    </div>
  );
};

export default Navbar;