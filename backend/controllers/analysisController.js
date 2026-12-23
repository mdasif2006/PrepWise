const generateContent = require("../services/geminiService");
const Analysis = require("../models/Analysis");

const getAllAnalysis = async (req, res) => {
  try {
    const analyses = await Analysis.find().sort({
      createdAt: -1,
    });

    res.json(analyses);

  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

const analyzeSyllabus = async (req, res) => {
  try {

    const { syllabusText } = req.body;

    const prompt = `
You are an exam expert.

Analyze this syllabus.

Return:

1. Most Important Topics
2. High Weightage Topics
3. Topics Students Must Not Skip

Syllabus:

${syllabusText}
`;

    const response = await generateContent(prompt);

    await Analysis.create({
  syllabusText,
  analysisResult: response
});

    res.json({
      analysis: response,
    });

  } catch (error) {
  console.error("FULL ERROR:", error);

  res.status(500).json({
    error: error.message,
  });
}
};

module.exports = {
  analyzeSyllabus,
  getAllAnalysis,
};