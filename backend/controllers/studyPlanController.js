const generateContent = require("../services/geminiService");
const StudyPlan = require("../models/StudyPlan");

const getAllStudyPlans = async (req, res) => {
  try {
    const studyPlans = await StudyPlan.find().sort({
      createdAt: -1,
    });

    res.json(studyPlans);
  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

const generateStudyPlan = async (req, res) => {
  try {
    const {
      examDate,
      hoursPerDay,
      topics
    } = req.body;

    const prompt = `
You are an expert study planner.

Exam Date: ${examDate}

Available Hours Per Day: ${hoursPerDay}

Important Topics:
${topics}

Create a day-wise study plan.

Include:
1. Topics to study each day
2. Revision days
3. Mock test days

Return in a clean format.
`;

    const response =
      await generateContent(prompt);

    res.json({
      studyPlan: response
    });

  } catch (error) {
    res.status(500).json({
      error: error.message
    });
  }
};

module.exports = {
  generateStudyPlan,
  getAllStudyPlans,
};