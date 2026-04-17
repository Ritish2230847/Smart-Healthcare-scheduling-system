// src/api.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // change if your backend runs elsewhere
});

// --- Doctors ---
export const fetchDoctors = async () => {
  const res = await API.get("/doctors");
  return res.data;
};

// --- Availability (slots) ---
export const fetchAvailability = async (doctorId) => {
  const res = await API.get(`/availability/${doctorId}`);
  return res.data;
};

// --- Booking ---
export const bookAppointment = async (doctorId, slotId, userData) => {
  const res = await API.post("/book", {
    doctorId,
    slotId,
    ...userData,
  });
  return res.data;
};

// --- Appointments ---
export const fetchAppointments = async () => {
  const res = await API.get("/appointments");
  return res.data;
};
