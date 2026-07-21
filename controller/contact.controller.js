import { Contact } from "../models/contacts.models.js";
import mongoose from "mongoose";


export const getcontact = async (req, res) => {
  const contact = await Contact.find();
  res.render("home", { contact });
};

export const getviewcontact = async (req, res) => {
  if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
    return res.render("404", { message: "Invalid Id" });
  }

  try {
    const contact = await Contact.findById(req.params.id);
    res.render("show-contact", { contact });
  } catch (error) {
    res.render("500", { message: error });
  }
};

export const getaddcontactpage = (req, res) => {
  res.render("add-contact");
};

export const addcontact = async (req, res) => {
  const contact = await Contact.create(req.body);
  res.redirect("/");
};

export const getupdatecontact = async (req, res) => {
  const contact = await Contact.findById(req.params.id);
  // console.log(contact);
  res.render("update-contact", { contact });
};

export const updatecontact = async (req, res) => {
  const contact = await Contact.findByIdAndUpdate(req.params.id, req.body);
  console.log(contact);
  res.redirect("/");
};

export const deletecontact = async (req, res) => {
  await Contact.findByIdAndDelete(req.params.id);
  res.redirect("/");
};
