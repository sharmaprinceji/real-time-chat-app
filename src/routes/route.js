import express from "express";
import authRouter from "./userRoute/auth.route.js";

const router = express.Router();

// Sample route
router.use("/users", authRouter);

export default router;