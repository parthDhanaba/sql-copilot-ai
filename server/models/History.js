const mongoose = require("mongoose");

const historySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    schema: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Schema",
      required: true,
    },

    prompt: {
      type: String,
      required: true,
    },

    sqlQuery: {
      type: String,
      required: true,
    },

    explanation: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("History", historySchema);