const mongoose = require("mongoose");

const pyqSchema = new mongoose.Schema({
  subjectId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Subject",
  },

  extractedText: String,
});

module.exports = mongoose.model("PYQ", pyqSchema);