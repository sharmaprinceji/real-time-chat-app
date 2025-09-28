import Message from "../models/message.model.js";
import { emitMessagePrivate,emitMessageDelete } from "../events/event.js";
import cloudinary from "../config/cloudnary.config.js";

// Create a new message
export const createMessage = async (req, res) => {
  try {
    const { recipient, text } = req.body;
    const sender = req.user.id;

    if (!req.file && !text) return res.status(400).json({ message: "No any message found !" });

    const file = req.file
      ? {
          filename: req.file.filename,
          url: `/uploads/${req.file.filename}`,
          mimetype: req.file.mimetype,
          size: req.file.size,
        }
      : null;

     
    // req.file.buffer is available (multer memoryStorage)
    const { buffer, originalname, mimetype } = req.file;
    //console.log("Received file:", originalname, mimetype, buffer.length);
    //console.log("Uploading to Cloudinary...", originalname,mimetype);
    // upload buffer to Cloudinary using upload_stream
    const uploadResult = await new Promise((resolve, reject) => {
      const stream = cloudinary.v2.uploader.upload_stream(
        { folder: "chatImage", resource_type: "auto" }, 
        (error, result) => (error ? reject(error) : resolve(result))
      );
      streamifier.createReadStream(buffer).pipe(stream);
    });
 

    const message = await Message.create({ sender, recipient, text, file: uploadResult ? {
      filename: originalname,
      url: uploadResult.secure_url,
      mimetype,
      size: buffer.length,
     } : null
   });

    // Emit to recipient in real-time
    emitMessagePrivate(recipient, message);

    return res.status(201).json(message);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

// Get messages between current user and another user
export const getMessages = async (req, res) => {
  try {
    const { userId } = req.params;
    const currentUserId = req.user.id;

    const messages = await Message.find({
      $or: [
        { sender: currentUserId, recipient: userId },
        { sender: userId, recipient: currentUserId },
      ],
      isDeleted: false, 
    }).sort({ createdAt: 1 });

    return res.json(messages);
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

// Soft delete a message 
export const deleteMessage = async (req, res) => {
  try {
    const { messageId } = req.params;
    const message = await Message.findById(messageId);

    if (!message) return res.status(404).json({ error: "Message not found" });
    if (message.sender.toString() !== req.user.id)
      return res.status(403).json({ error: "Not authorized" });

    message.isDeleted = true; 
    await message.save();

    emitMessageDelete(message.recipient, messageId);
    return res.json({ message: "Message deleted successfully" });
  } catch (err) {
    return res.status(500).json({ error: err.message });
  }
};

