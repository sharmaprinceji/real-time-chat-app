import express from "express";
import router from "./routes/route.js";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Real-time Chat App API");
});

app.use("/api/v1", router);


export default app; 
