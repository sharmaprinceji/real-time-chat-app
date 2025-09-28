import mongoose from "mongoose";
export const db=()=>{
    mongoose
      .connect(process.env.MONGO_URI)
      .then(() => console.log("Connected to MongoDB"))
      .catch((err) => console.error("Mongo connect err", err));
}
