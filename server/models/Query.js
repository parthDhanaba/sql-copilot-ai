const mongoose = require("mongoose");

const querySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    prompt: {
      type: String,
      required: true,
    },

    sql: {
      type: String,
      required: true,
    },

    explanation: {
      type: String,
      default: "",
    },

    saved: {
      type: Boolean,
      default: false,
    },

    databaseType: {
      type: String,
      default: "MySQL",
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Query", querySchema);