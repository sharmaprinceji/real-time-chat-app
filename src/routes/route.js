import express from "express";
import authRouter from "./userRoute/auth.route.js";
import msgRouter from "./messageRoute/message.route.js";

const router = express.Router();

// Sample route
router.use("/users", authRouter);
router.use("/message",msgRouter)

export default router;