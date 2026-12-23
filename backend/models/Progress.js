const mongoose = require("mongoose");

const progressSchema = new mongoose.Schema(
{
  completedTopics: {
    type: [String],
    default: []
  },

  quizzesAttempted: {
    type: Number,
    default: 0
  },

  averageScore: {
    type: Number,
    default: 0
  },

  studyStreak: {
    type: Number,
    default: 0
  },

  lastStudyDate: {
    type: Date
  }
},
{
  timestamps: true
}
);

module.exports =
mongoose.model("Progress", progressSchema);