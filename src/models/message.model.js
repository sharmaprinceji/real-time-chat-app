import mongoose from "mongoose";

const messageSchema = new mongoose.Schema(
  {
    sender: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    recipient: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    text: {
      type: String,
      trim: true,
    },
    file: {
      filename: { type: String },
      url: { type: String },
      mimetype: { type: String },
      size: { type: Number },
    },
    isDeleted: {
      type: Boolean,
      default: false, 
    },
  },
  { timestamps: true } 
);

const Message= mongoose.model("Message", messageSchema);
export default Message;
