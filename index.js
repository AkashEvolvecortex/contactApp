const express = require("express");
const app = express();
const mongoose = require("mongoose");
// middleware
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: false }));
app.use(express.static("public"));

// database connection
mongoose.connect("mongodb://127.0.0.1:27017/test")
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => {
    console.error("MongoDB Connection Error:", err);
  });

  const Contact = require("./models/contacts.models")
// routes
app.get("/", async (req, res) => {
   const contact = await Contact.find()
   console.log(contact);
   res.send(contact);
  res.render("home");
});
app.get("/show-contact", (req, res) => {
  res.render("show-contact");
});
app.get("/add-contact", (req, res) => {
  res.render("add-contact");
});
app.post("/add-contact", (req, res) => {
  res.render("");
});
app.get("/update-contact", (req, res) => {
  res.render("update-contact");
});
app.post("/update-contact", (req, res) => {
  res.render("show-contact");
});
app.get("/delete-contact", (req, res) => {
  res.render("home");
});

app.listen(3000, () => {
  console.log("server is running on the port 3000");
});
