const mongoose = require("mongoose");

const analysisSchema =
new mongoose.Schema(
  {
    syllabusText: String,

    analysisResult: String
  },
  {
    timestamps: true
  }
);

module.exports =
mongoose.model(
  "Analysis",
  analysisSchema
);