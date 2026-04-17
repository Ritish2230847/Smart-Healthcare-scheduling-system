import { GoogleGenerativeAI } from "@google/generative-ai";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import path from "path";
import { fileURLToPath } from "url";

import mongoose from "mongoose";
import aiRoutes from "./routes/aiRoutes.js";


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config(); // ✅ this will automatically load .env from backend folder

const app = express();

app.use(cors());
app.use(express.json());

// Routes

app.use("/api/ai", aiRoutes);

import appointmentRoutes from "./routes/appointmentRoutes.js";
app.use("/api/appointment", appointmentRoutes);

import contactRoutes from "./routes/ContactRoutes.js";
app.use("/api/contact", contactRoutes);

import departmentRoutes from "./routes/departmentRoutes.js";
app.use("/api/department", departmentRoutes);

console.log("🔑 GEMINI_API_KEY Loaded:", !!process.env.GEMINI_API_KEY);

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const testGemini = async (req, res) => {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent("Hello from my AI scheduler!");
    const text = result.response.text();
    res.json({ reply: text });
  } catch (error) {
    console.error("Gemini API Error:", error);
    res.status(500).json({ error: error.message });
  }
};
// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Connection Error:", err));

// Default route
app.get("/", (req, res) => {
  res.send("QuickMediCare Backend Running ✅");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
