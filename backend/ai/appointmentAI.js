import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function getAppointmentSuggestion(query) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const result = await model.generateContent(`Suggest available appointment dates for: ${query}`);
    return result.response.text();
  } catch (error) {
    console.error("Error generating appointment suggestion:", error);
    return "Sorry, I couldn’t generate appointment dates right now.";
  }
}
