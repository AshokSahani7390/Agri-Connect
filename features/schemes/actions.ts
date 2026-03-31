"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function searchSchemesAction(query: string, farmerContext: any) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not defined.");
  }

  const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro-latest" });

  const prompt = `
    You are an expert in Indian Government Agricultural Schemes (PM-KISAN, PMFBY, Soil Health Card, etc.).
    A farmer is asking about schemes related to: "${query}"
    Farmer context: ${JSON.stringify(farmerContext)}
    
    Return a list of 2-3 relevant schemes strictly satisfying this JSON structure ONLY (NO markdown, no backticks):
    [
      {
        "name": "Scheme Name",
        "benefits": "Key benefits in 10-15 words",
        "eligibility": "Who can apply?",
        "howToApply": "Brief steps",
        "link": "Official link or Search query for Google",
        "type": "Financial | Insurance | Asset | Subsidy"
      }
    ]
  `;

  try {
    const result = await model.generateContent(prompt);
    const text = result.response.text();
    const cleanText = text.replace(/```json|```/g, "").trim();
    return JSON.parse(cleanText);
  } catch (err: any) {
    console.error("Gemini scheme search fail:", err);
    return { error: "AI search encountered an error." };
  }
}
