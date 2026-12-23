const generateContent =
require("../services/geminiService");

const Revision =
require("../models/Revision");

const generateRevisionNotes =
async (req, res) => {

  try {

    const { topic } = req.body;

    const prompt = `
You are an expert teacher.

Create short revision notes for:

${topic}

Include:

1. Definition
2. Key Concepts
3. Important Points
4. Exam Tips

Keep notes concise and easy to revise.
`;

    const notes =
      await generateContent(prompt);

    const saved =
      await Revision.create({
        topic,
        notes,
      });

    res.json(saved);

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }
};

const getAllRevisionNotes =
async (req, res) => {

  try {

    const notes =
      await Revision.find()
      .sort({ createdAt: -1 });

    res.json(notes);

  } catch (error) {

    res.status(500).json({
      error: error.message,
    });

  }
};

module.exports = {
  generateRevisionNotes,
  getAllRevisionNotes,
};