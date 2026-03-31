"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function runDiagnosisAction(imageBase64: string) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not defined in environment variables thresholds.");
  }

  // Extract base64 part and mimeType triggers safely counters
  const matches = imageBase64.match(/^data:(.*);base64,(.*)$/);
  const mimeType = matches ? matches[1] : "image/jpeg";
  const base64Data = matches ? matches[2] : imageBase64;

  const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro-latest" });

  const prompt = `
    Analyze this crop/plant image for symptoms and diseases. 
    Return a visual analysis strictly satisfying this JSON structure ONLY (NO markdown, no backticks):
    {
      "condition": "Condition Name (e.g., Tomato Late Blight)",
      "confidence": "92%",
      "symptoms": ["Symptom A", "Symptom B"],
      "treatment": ["Fungicide / Action A", "Action B"],
      "urgency": "High | Medium | Low"
    }
  `;

  try {
    const result = await model.generateContent([
      {
        inlineData: {
          data: base64Data,
          mimeType: mimeType
        }
      },
      { text: prompt }
    ]);

    const text = result.response.text();
    // Strip JSON if wrapped in any backticks just in case Node speed triggers
    const cleanText = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanText);
  } catch (err: any) {
    console.error("Gemini diagnostics fail:", err);
    return { error: err.message || "Diagnosis processing failed due to an AI analyzer error." };
  }
}
