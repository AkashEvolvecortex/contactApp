import express from "express";
import mongoose from "mongoose";
const app = express();
import { Contact } from "./models/contacts.models.js";
import ContactRoutes from "./routes/contacts.routes.js";
import { ConnectDB } from "./db/database.js";
import { configDotenv } from "dotenv";

// middleware
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false }));
app.use(express.static("public"));

// routes
app.use("/", ContactRoutes);

configDotenv();

// database connection
ConnectDB();

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log("server is running on the port 3000");
});


