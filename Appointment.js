import mongoose from "mongoose";

const appointmentSchema = new mongoose.Schema({
  doctorName: { type: String, required: true },
  patientName: { type: String, required: true },
  age: { type: Number, required: true },
  gender: { type: String, required: true },
  date: { type: String, required: true },
  time: { type: String, required: true },
  symptoms: { type: String },
  status: { type: String, default: "booked" },
});

export default mongoose.model("Appointment", appointmentSchema);
