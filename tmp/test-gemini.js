const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI("AIzaSyCMCk3k9JPYjbgazyHgXXgD9uULT_lE664");

async function test() {
  try {
     const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
     const result = await model.generateContent("Hello");
     console.log("Success:", result.response.text());
  } catch (err) {
     console.error("Failed:", err);
  }
}

test();
