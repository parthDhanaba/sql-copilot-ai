const { GoogleGenerativeAI } = require("@google/generative-ai");

if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY missing");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// IMPORTANT: ONLY THIS MODEL WORKS FOR YOU
const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
});

async function askGemini(prompt) {
  try {
    console.log("🔥 GEMINI CALL START");

    const result = await model.generateContent(prompt);
    const response = await result.response;

    const text = response.text();

    return {
      sql: extractSQL(text),
      explanation: text,
    };
  } catch (err) {
    console.log("❌ GEMINI ERROR:", err.message);

    return {
      sql: "",
      explanation: err.message,
    };
  }
}

function extractSQL(text = "") {
  const match = text.match(/SELECT[\s\S]*?;/i);
  return match ? match[0] : "";
}

const generateSQL = async (dbType, schema, prompt) => {
  return askGemini(`
DB: ${dbType}
Schema: ${schema}
User: ${prompt}

Return SQL only.
`);
};

module.exports = { generateSQL };