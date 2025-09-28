import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    status: {
      type: String,
      enum: ["Unverified", "Verified"],
      default: "Unverified",
    },
  },
  { timestamps: true }
);

const User = mongoose.model("newUser", userSchema);

export default User;
