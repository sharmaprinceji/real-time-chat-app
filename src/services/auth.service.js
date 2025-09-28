import User from "../models/user.model.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { redisClient } from "../utils/redisClient.js";
import { sendOTPEmail } from "./mail.service.js";
import dotenv from "dotenv";
dotenv.config();

export const signup = async ({ name, email, password }) => {
  const existing = await User.findOne({ email });
  if (existing) throw new Error("User already exists");

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed });

  const otp = Math.floor(100000 + Math.random() * 900000).toString();
  await redisClient.set(`OTP_${email}`, otp, "EX", 300); // 5 min expiry
  await sendOTPEmail(email, otp);

  return { message: "Signup successful. OTP sent." ,otp: otp};
};

export const verifyOTP = async ({ email, otp }) => {
  const savedOTP = await redisClient.get(`OTP_${email}`);
  if (!savedOTP || savedOTP !== otp) throw new Error("Invalid OTP");

  await User.findOneAndUpdate({ email }, { status: "Verified" });
  await redisClient.del(`OTP_${email}`);

  return { message: "User verified successfully plz go to signin !" };
};

export const signin = async ({ email, password }) => {
  const user = await User.findOne({ email });
  if (!user) throw new Error("User not found");
  if (user.status !== "Verified") throw new Error("User not verified");

  const isMatch = await bcrypt.compare(password, user.password);
  if (!isMatch) throw new Error("Invalid credentials");

  const accessToken = jwt.sign({ id: user._id }, process.env.JWT_ACCESS_SECRET, { expiresIn: "15m" });
  const refreshToken = jwt.sign({ id: user._id }, process.env.JWT_REFRESH_SECRET, { expiresIn: "7d" });

  await redisClient.set(`REFRESH_${user._id}`, refreshToken, "EX", 7*24*3600);

  return { accessToken, refreshToken };
};

export const refreshAccessToken = async (refreshToken) => {
  try {
    const payload = jwt.verify(refreshToken, process.env.JWT_REFRESH_SECRET);
    const saved = await redisClient.get(`REFRESH_${payload.id}`);
    if (saved !== refreshToken) throw new Error("Invalid refresh token");

    const accessToken = jwt.sign({ id: payload.id }, process.env.JWT_ACCESS_SECRET, { expiresIn: "15m" });
    return { accessToken };
  } catch {
    throw new Error("Invalid or expired refresh token");
  }
};

export const logout = async (userId) => {
  await redisClient.del(`REFRESH_${userId}`);
  return { message: "Logged out successfully" };
};
