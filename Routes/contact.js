import express from "express";
const router = express.Router();
import {
  getAllContacts,
  newContact,
  getContactById,
  updateContactById,
  deleteContactById,
  getContactByUserId,
} from "../Controllers/contact.js";
import { isAuthenticated } from "../Middlewares/Auth.js";
import { get } from "mongoose";

//new contact
// @api name:- creating contact
// @api method:- post
// @api endPoint:- /api/contact/new
router.post("/new", isAuthenticated, newContact);

//get all contacts
// @api name:- get all contacts
// @api method:- get
// @api endPoint:- /api/contact/
router.get("/", getAllContacts);

//get contact by id
// @api name:- get contact by id
// @api method:- get
// @api endPoint:- /api/contact/:id
router.get("/:id", getContactById);

//update contact by id
// @api name:- update contact by id
// @api method:- put
// @api endPoint:- /api/contact/:id
router.put("/:id", isAuthenticated, updateContactById);

//delete contact by id
// @api name:- delete contact by id
// @api method:- delete
// @api endPoint:- /api/contact/:id
router.delete("/:id", isAuthenticated, deleteContactById);

//get user specific contact
// @api name:- get user specific contact
// @api method:- get
// @api endPoint:- /api/contact/user/:id
router.get("/user/:id", getContactByUserId);

export default router;
