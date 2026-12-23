const mongoose = require("mongoose");

const studyPlanSchema = new mongoose.Schema(
  {
    examDate: String,
    hoursPerDay: Number,
    topics: [String],
    generatedPlan: String,
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model(
  "StudyPlan",
  studyPlanSchema
);