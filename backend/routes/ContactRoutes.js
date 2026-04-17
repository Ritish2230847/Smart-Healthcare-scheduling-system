import express from "express";
import Contact from "../models/Contact.js";
const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const contact = new Contact(req.body);
    await contact.save();
    res.status(201).json({ message: "Contact form submitted successfully" });
  } catch (err) {
    res.status(500).json({ error: "Failed to submit contact form" });
  }
});

export default router;
