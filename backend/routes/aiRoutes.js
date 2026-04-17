import express from "express";
import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const router = express.Router();

// Route: GET /api/ai/calendar?hospital=AIIMS&department=Neurology
router.get("/calendar", async (req, res) => {
  const { hospital, department } = req.query;

  // Check required query params
  if (!hospital || !department) {
    return res.status(400).json({ error: "Missing hospital or department" });
  }

  try {
    // Create the prompt for Gemini
    const prompt = `
      Suggest 5 available appointment slots for ${department} at ${hospital}.
      Format output as a JSON array like:
      ["10:00 AM", "11:30 AM", "2:00 PM", "3:30 PM", "5:00 PM"]
    `;

    // Send request to Gemini API
    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent",

      {
        contents: [{ parts: [{ text: prompt }] }],
      },
      {
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY, // ✅ Use your actual key here or from .env
        },
      }
    );
    

    // Extract AI-generated text safely
    const result = response.data?.candidates?.[0]?.content?.parts?.[0]?.text || "";
    let slots = [];

    // Try to parse JSON response
    try {
      slots = JSON.parse(result);
    } catch {
      // Fallback: extract times if JSON parsing fails
      const matches = result.match(/\d{1,2}:\d{2}\s*(?:AM|PM)/g);
      if (matches) slots = matches;
    }

    res.json({ slots: slots.length ? slots : [] });
  } catch (error) {
    console.error("❌ Gemini API error:", error.response?.data || error.message);
    res.status(500).json({ error: "Failed to fetch AI slots" });
  }
});

export default router;
