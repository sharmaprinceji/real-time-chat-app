import express from "express";
import { logout, signin, signup, verifyOTP } from "../../controller/auth.controller.js";
const authRouter = express.Router();

// Sample route
authRouter.route("/signup").post(signup);
authRouter.route("/verifyOtp").post(verifyOTP);
authRouter.route("/signin").post(signin);
authRouter.route("/logout").post(logout);


export default authRouter;