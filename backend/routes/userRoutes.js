import express from "express";
import { allUser, changePassword, forgotPassword, login, logout, register, reVerify, updateUser, verify, verifyOtp } from "../controllers/userControllers.js";
import { isAdmin, isAuthenticated } from "../middleware/isAuthenticated.js";
import { singleUpload } from "../middleware/multer.js";

const router = express.Router();

router.post("/register", register);
router.post("/verify", verify);
router.post("/reVerify", reVerify);
router.post("/login", login);
router.post("/logout", isAuthenticated, logout);
router.post('/forgot-password', forgotPassword)
router.post('/verify-otp/:email', verifyOtp)
router.post('/change-password/:email', changePassword)
router.get('/all-user', isAuthenticated, isAdmin, allUser)
router.put('/update/:id', isAuthenticated, singleUpload, updateUser)




export default router;