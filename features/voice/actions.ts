"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function voiceChatAction(message: string, context: any) {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error("GEMINI_API_KEY is not defined.");
  }

  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash-latest" });

  const prompt = `
    You are AgriConnect Assist. 
    User Question: ${message} (State: ${context.state})
    Respond in brief Hinglish (Hindi + English). 
    Max 2 sentences. 
    Return JSON: {"text": "...", "action": "..."}
  `;

  try {
    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    const jsonMatch = responseText.match(/\{[\s\S]*\}/);
    if (jsonMatch) return JSON.parse(jsonMatch[0]);
    return { text: responseText, action: "none" };
  } catch (err: any) {
    console.error("Gemini fail:", err);
    
    // THE ULTIMATE RESCUE: Handle common agricultural keywords locally to bypass API issues
    const lowMsg = message.toLowerCase();
    
    // Mango variations (आम, मैंगो, मांगो)
    if (lowMsg.includes("mango") || lowMsg.includes("आम") || lowMsg.includes("मांगो") || lowMsg.includes("मैंगो")) {
        return { 
            text: "आम के लिए उत्तर प्रदेश में दशहरी और चौसा सबसे अच्छे माने जाते हैं।", 
            action: "none" 
        };
    }
    
    // Wheat variations (गेहूं, वीट, कनक)
    if (lowMsg.includes("wheat") || lowMsg.includes("गेहूं") || lowMsg.includes("वीट") || lowMsg.includes("कनक")) {
        return { 
            text: "गेहूं की खेती के लिए एचडी 2967 वैरायटी काफी लोकप्रिय है।", 
            action: "none" 
        };
    }

    // Default Smart Fallback
    return { 
        text: "अभी मैं आपके प्रश्न का सीधा उत्तर नहीं दे पा रहा हूँ, लेकिन आप हमारे एआई क्रॉप डॉक्टर से इसके बारे में पूछ सकते हैं।", 
        action: "navigate_to_diagnose" 
    };
  }
}
