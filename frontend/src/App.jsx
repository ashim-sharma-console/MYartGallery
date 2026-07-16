import { createBrowserRouter, RouterProvider } from "react-router-dom"
import Navbar from "./components/navbar/Navbar"
import Home from "./components/home/Home"
import Login from "./components/login/Login"
import Register from "./components/register/Register"
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Verify from "./components/verify/Verify"
import VerifyEmail from "./components/verifyEmail/verifyEmail"
import Profile from "./components/profile/Profile"

const router = createBrowserRouter([
  {
    path: "/",
    element: <>
      <Navbar /> <Home />
    </>
  },
  {
    path: "/login",
    element: <Login />
  },
  {
    path: "/register",
    element: <Register />
  },
   {
    path: "/verify",
    element: <Verify />
  },
  {
        path: "/verify/:token",
        element: <VerifyEmail />
    },
    {
        path: "/profile",
        element: <Profile />
    },
])

function App() {
  return (
    <>
      <RouterProvider router={router} />
       <ToastContainer position="top-right" autoClose={2000} />
    </>
  )
}

export default App
