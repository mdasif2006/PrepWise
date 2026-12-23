const mongoose = require("mongoose");

const syllabusSchema = new mongoose.Schema({
  subjectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Subject",
  },

  extractedText: String,
});

module.exports = mongoose.model("Syllabus", syllabusSchema);