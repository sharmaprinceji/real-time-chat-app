import express from "express";
import { logout, signin, signup, verifyOTP } from "../../controller/auth.controller.js";
const userRouter = express.Router();

// Sample route
userRouter.route("/signup").post(signup);
userRouter.route("/verifyOtp").post(verifyOTP);
userRouter.route("/signin").post(signin);
userRouter.route("/logout").post(logout);


export default userRouter;