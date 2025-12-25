import { Contact } from "../Models/Contact.js";

//get all contact
export const getAllContacts = async (req, res) => {
  const userContact = await Contact.find();
  if (!userContact) {
    return res.json({ message: "No contacts found", success: false });
  }

  return res.json({
    message: "Contacts retrieved successfully",
    success: true,
    userContact,
  });
};

// create new contact
export const newContact = async (req, res) => {
  const { name, email, phone, type } = req.body;

  if (name == "" || email == "" || phone == "" || type == "")
    return res.json({ message: "All fields are required", success: false });

  let saveContact = await Contact.create({
    name,
    email,
    phone,
    type,
    user: req.user,
  });
  return res.status(201).json({
    message: "Contact created successfully",
    success: true,
    saveContact,
  });
};

// update contact by id
export const updateContactById = async (req, res) => {
  const id = req.params.id;
  const { name, email, phone, type } = req.body;

  let updatedContact = await Contact.findByIdAndUpdate(
    id,
    { name, email, phone, type },
    { new: true }
  );

  if (!updatedContact) {
    return res.json({ message: "No contact found to update", success: false });
  }
  return res.json({
    message: "Contact updated successfully",
    success: true,
    updatedContact,
  });
};

// update contact by id
export const deleteContactById = async (req, res) => {
  const id = req.params.id;

  let deletedContact = await Contact.findByIdAndDelete(id);

  if (!deletedContact) {
    return res.json({ message: "No contact found to delete", success: false });
  }
  return res.json({
    message: "Contact deleted successfully",
    success: true,
    deletedContact,
  });
};

//get contact by id
export const getContactById = async (req, res) => {
  const id = req.params.id;
  const userContact = await Contact.findById(id);
  if (!userContact) {
    return res.json({ message: "No contact found", success: false });
  }
  return res.json({
    message: "Contact retrieved successfully",
    success: true,
    userContact,
  });
};

//get contact by user id
export const getContactByUserId = async (req, res) => {
  const id = req.params.id;
  const userContact = await Contact.find({ user: id });
  if (!userContact) {
    return res.json({ message: "No contact found", success: false });
  }
  return res.json({
    message: "User specific contact retrieved successfully",
    success: true,
    userContact,
  });
};
