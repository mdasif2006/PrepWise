const mongoose = require("mongoose");

const revisionSchema = new mongoose.Schema(
  {
    topic: {
      type: String,
      required: true,
    },

    notes: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports =
  mongoose.model("Revision", revisionSchema);