const mongoose = require("mongoose");

const quizSchema = new mongoose.Schema(
  {
    topics: [String],

    generatedQuiz: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "Quiz",
  quizSchema
);