import express from "express";
import { Contact } from "../models/contacts.models.js";
const router = express.Router();

import {
getcontact,
getviewcontact,
getaddcontactpage,
addcontact,
getupdatecontact,
updatecontact,
deletecontact
} from "../controller/contact.controller.js"


// routes
router.get("/", getcontact );

router.get("/show-contact/:id", getviewcontact);

router.get("/add-contact", getaddcontactpage);
  
router.post("/add-contact", addcontact);

router.get("/update-contact/:id", getupdatecontact);

router.post("/update-contact/:id", updatecontact);

router.get("/delete-contact/:id", deletecontact);

export default router;