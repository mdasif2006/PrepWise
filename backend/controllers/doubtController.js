const generateContent =
require("../services/geminiService");

const solveDoubt = async (req, res) => {
  try {

    const { question } = req.body;

    const prompt = `
You are an expert teacher.

Explain the answer in simple language.

Question:
${question}
`;

    const response =
      await generateContent(prompt);

    res.json({
      answer: response
    });

  } catch (error) {

    res.status(500).json({
      error: error.message
    });

  }
};

module.exports = {
  solveDoubt
};
