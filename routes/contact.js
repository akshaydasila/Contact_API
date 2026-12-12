import express from "express";
import {
  getAllContacts,
  getSingleContact,
  getNewContact,
  updateContact,
  deleteContact,
  getContactByUserId,
} from "../Controllers/contact.js";

import { Authenticate } from "../middlewares/Auth.js";
import { Contact } from "../Models/Contact.js";

const router = express.Router();

// get all contacts
router.get("/", getAllContacts);

// get contact by id
router.get("/:id", getSingleContact);

// add contacts
router.post("/add", Authenticate, getNewContact);

// update contact
router.put("/update/:id", Authenticate, updateContact);

// delete contact
router.delete("/delete/:id", Authenticate, deleteContact);

// contact by user id
router.get("/userid/:id", getContactByUserId);

export default router;
