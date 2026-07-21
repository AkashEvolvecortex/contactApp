import mongoose from "mongoose";
import { configDotenv } from "dotenv";
configDotenv();

export const ConnectDB = () => {
  mongoose
    .connect(process.env.MONGO_URL)
    .then(() => {
      console.log("MongoDB Connected");
    })
    .catch((err) => {
      console.error("MongoDB Connection Error:", err);
    });
};
