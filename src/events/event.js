// events/event.js
import { Server } from "socket.io";

let io;

export const initSocket = (server) => {
  io = new Server(server, {
    cors: {
      origin: "*", 
      methods: ["GET", "POST"],
    },
  });

  io.on("connection", (socket) => {
    console.log("New client connected:", socket.id);

    socket.on("join", (userId) => {
      socket.join(userId); // room = userId
      console.log(`User ${userId} joined their room`);
    });

    // socket.on("send-msg", (data) => {
    //     const { recipientId, message } = data;
    //     io.to(recipientId).emit("recive-msg", message);
    // });

    socket.on("disconnect", () => {
      console.log("User disconnected:", socket.id);
    });
  });
};


export const emitMessagePrivate = (recipientId, message) => {
  if (!io) return;
  io.to(recipientId).emit("newMessage", message);
};

export const emitMessageDelete = (recipientId, messageId) => {
  if (!io) return;
  io.to(recipientId).emit("deleteMessage", messageId);
};
