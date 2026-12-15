
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.post("/api/chat", async (req, res) => {
  try {
    const { message } = req.body;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: message
    });

    res.json({
      reply: response.text
    });

  } catch (error) {
    console.error("Gemini Error:", error.message);

    res.status(500).json({
      reply: "AI response failed. Check backend terminal."
    });
  }
});

app.listen(5000, () => {
  console.log("Gemini chatbot running on port 5000");
});
