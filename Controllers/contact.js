import { Contact } from "../Models/Contact.js";

// get all contacts
export const getAllContacts = async (req, res) => {
  // get all contacts from the database
  const contacts = await Contact.find(); // find() method returns all the documents in the collection

  if (!contacts) {
    return res.status(404).json({ message: "No contacts found", contacts });
  }
  res.json({ message: "Contacts retrieved successfully", contacts });
};

// get specific contact
export const getSingleContact = async (req, res) => {
  // get the id from the url
  const id = req.params.id;

  const userContact = await Contact.findById(id);

  if (!userContact) {
    return res.json({ message: "Contact not found... try again", userContact });
  }
  res.json({ message: "Contact retrieved successfully", userContact });
};

// get new contact
export const getNewContact = async (req, res) => {
  // get the data from the body
  // destructure the data from the body
  const { name, email, phone, type } = req.body;

  if (name == "" || email == "" || phone == "" || type == "") {
    return res.status(400).json({ message: "Please fill all the fields" });
  }

  // Check if the name and email already exists in the database
  // const emailExists = await Contact.findOne({ email });
  // if (emailExists) {
  //   return res.status(409).json({ message: "Email already exists" });
  // }

  // const nameExists = await Contact.findOne({ name });
  // if (nameExists) {
  //   return res.status(409).json({ message: "Name already exists" });
  // }

  // create a new contact
  const newContact = await Contact.create({
    name,
    email,
    phone,
    type,
    user: req.user,
  });

  // send the new contact back to the client
  res.json({
    message: "Contact added successfully",
    newContact,
  });

  //  console.log(req.body); // log the data to the console
  //  res.json(req.body); // send the data back to the client
};

// update contact
export const updateContact = async (req, res) => {
  const id = req.params.id;
  const { name, email, phone, type } = req.body;

  // find the contact by id and update it
  const updateContact = await Contact.findByIdAndUpdate(
    id, // find the contact by id
    { name, email, phone, type }, // update the contact with the new data
    { new: true }, //here new: true means that the updated document will be returned instead of the original document
  );

  if (!updateContact) {
    return res
      .status(404)
      .json({ message: "Contact not found... try again", updateContact });
  }
  res.json({ message: "Contact updated successfully", updateContact });
};

// delete contact
export const deleteContact = async (req, res) => {
  const id = req.params.id;

  const deleteContact = await Contact.findByIdAndDelete(id);

  if (!deleteContact) {
    return res
      .status(404)
      .json({ message: "Contact not found... try again", deleteContact });
  }
  res.json({ message: "Contact deleted successfully", deleteContact });
};

// get contact by id
export const getContactByUserId = async (req, res) => {
  const id = req.params.id;
  let contact = await Contact.find({ user: id });

  if (!contact) return res.status(404).json({ message: "contact not found" });

  res.json({ message: "user specific contact", contact });
};
