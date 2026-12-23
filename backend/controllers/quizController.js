const generateContent =
require("../services/geminiService");

const Quiz = require("../models/Quiz");

const getAllQuizzes = async (req, res) => {
  try {

    const quizzes = await Quiz.find().sort({
      createdAt: -1,
    });

    res.json(quizzes);

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }
};

const generateQuiz = async (req, res) => {
  try {

    const { topics } = req.body;

const prompt = `
Generate 5 MCQs on:

${topics}

Format:

Question:
Options:
A)
B)
C)
D)

Answer:
`;
    const response =
      await generateContent(prompt);

const Quiz =
require("../models/Quiz");

    res.json({
      quiz: response
    });

await Quiz.create({
  topics,
  generatedQuiz: response
});

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};

module.exports = {
  generateQuiz,
  getAllQuizzes
};
