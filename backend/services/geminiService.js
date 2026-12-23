const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const generateContent = async (prompt) => {
  for (let i = 0; i < 3; i++) {
    try {
      const response = await ai.models.generateContent({
        model: "gemini-flash-lite-latest",
        contents: prompt,
      });

      return response.text;
    } catch (error) {
      if (i === 2) throw error;

      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }
};

module.exports = generateContent;
