import express from "express";
import Appointment from "../models/Appointment.js";

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const newAppointment = new Appointment(req.body);
    await newAppointment.save();
    res.status(201).json({ message: "Appointment saved successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Failed to save appointment" });
  }
});

export default router;
