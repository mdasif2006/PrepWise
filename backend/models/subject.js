const mongoose = require("mongoose");

const subjectSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },

  subjectName: String,

  examDate: Date,
});

module.exports = mongoose.model("Subject", subjectSchema);