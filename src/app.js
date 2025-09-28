import express from "express";
import http from "http";   // ⬅️ use http instead of https
import cors from "cors";
import { db } from "./config/db.config.js";
import dotenv from "dotenv";
import router from "./routes/route.js";
import { initSocket } from "./events/event.js";
import cloudinary from "./config/cloudnary.config.js";

dotenv.config();

const PORT = process.env.PORT || 9001;
const app = express();
const server = http.createServer(app);

// Middleware
app.use(express.json());
app.use(cors());

// Connect to MongoDB
db();

//cloudinary config
cloudinary;

// Base route
app.get("/", (req, res) => {
  res.send("Real-time Chat App API");
});

// API routes
app.use("/api/v1", router);

// Initialize WebSocket
initSocket(server);

server.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
