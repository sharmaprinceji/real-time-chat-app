import http from "http";
import app from "./app.js";
import { initSocket } from "./events/event.js";

import cors from "cors";
import { db } from "./config/db.config.js";
import dotenv from "dotenv";
import cloudinary from "./config/cloudnary.config.js";

dotenv.config();
app.use(cors());

// Connect to MongoDB
db();

//cloudinary config
cloudinary.config()

const PORT = process.env.PORT;
const server = http.createServer(app);

// initialize socket
initSocket(server);

server.listen(PORT, () => console.log(`Server running on port ${PORT}`));
