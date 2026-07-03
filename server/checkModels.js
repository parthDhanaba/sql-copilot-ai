const { GoogleGenerativeAI } = require("@google/generative-ai");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function run() {
  try {
    const models = await genAI.listModels();
    console.log("AVAILABLE MODELS:");

    models.models.forEach(m => {
      console.log("👉", m.name);
    });

  } catch (err) {
    console.log("ERROR:", err.message);
  }
}

run();