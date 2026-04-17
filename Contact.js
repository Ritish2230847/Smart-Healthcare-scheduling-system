// backend/models/Contact.js
import mongoose from "mongoose";

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  subject: String,
  message: String,
  
});

const Contact = mongoose.model("Contact", contactSchema);
export default Contact;
