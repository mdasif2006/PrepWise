const Progress = require("../models/Progress");

const updateQuizScore = async (req, res) => {
  try {
    const { score } = req.body;

    if (score === undefined) {
      return res.status(400).json({
        error: "score is required",
      });
    }

    let progress = await Progress.findOne();

    if (!progress) {
      progress = await Progress.create({});
    }

    const totalScore =
      (progress.averageScore || 0) *
      (progress.quizzesAttempted || 0);

    progress.quizzesAttempted =
      (progress.quizzesAttempted || 0) + 1;

    progress.averageScore =
      (totalScore + Number(score)) /
      progress.quizzesAttempted;

    await progress.save();

    res.json({
      message: "Quiz score updated successfully",
      progress,
    });

  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

const getProgress = async (req, res) => {
  try {
    let progress = await Progress.findOne();

    if (!progress) {
      progress = await Progress.create({});
    }

    res.json(progress);

  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

const completeTopic = async (req, res) => {
  try {
    const { topic } = req.body;

    let progress = await Progress.findOne();

    if (!progress) {
      progress = await Progress.create({});
    }

    if (!progress.completedTopics.includes(topic)) {
      progress.completedTopics.push(topic);
      await progress.save();
    }

    res.json({
      message: "Topic completed",
      progress,
    });

  } catch (error) {
    res.status(500).json({
      error: error.message,
    });
  }
};

module.exports = {
  getProgress,
  completeTopic,
  updateQuizScore,
};