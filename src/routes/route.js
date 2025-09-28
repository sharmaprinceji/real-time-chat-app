import express from "express";
import userRouter from "./userRoute/user.route.js";

const router = express.Router();

// Sample route
router.use("/users", userRouter);

export default router;