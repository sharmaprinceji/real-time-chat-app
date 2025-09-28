import { Server } from "socket.io";
import { redisClient } from "../utils/redisClient.js";

let io;

export const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: "*",
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", async (socket) => {
    console.log("New client connected:", socket.id);

    socket.on("identify", async (userId) => {
      await redisClient.set(`user_${userId}`, socket.id);
    });

    socket.on("join", (userId) => {
      socket.join(userId); // room = userId
      console.log(`User ${userId} joined their room`);
    });

    // socket.on("send-msg", (data) => {
    //     const { recipientId, message } = data;
    //     io.to(recipientId).emit("recive-msg", message);
    // });

    socket.on("disconnect", async () => {
      const keys = await redisClient.keys("user_*");
      for (let key of keys) {
        const sid = await redisClient.get(key);
        if (sid === socket.id) {
          await redisClient.del(key);
          break;
        }
      }
      console.log("User disconnected:", socket.id);
    });
  });
};

export const emitMessagePrivate = async (recipientId, message) => {
  if (!io) return;
  const socketId = await redisClient.get(`user_${recipientId}`);
  io.to(socketId).emit("newMessage", message);
};

export const emitMessageDelete = async(recipientId, messageId) => {
  if (!io) return;
   const socketId = await redisClient.get(`user_${recipientId}`);
  io.to(socketId).emit("deleteMessage", messageId);
};
