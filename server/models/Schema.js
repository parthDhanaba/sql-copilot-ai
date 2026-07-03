const mongoose = require("mongoose");

const schemaSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    name: {
      type: String,
      required: true,
      trim: true,
    },

    databaseType: {
      type: String,
      required: true,
      enum: [
        "MySQL",
        "PostgreSQL",
        "SQLite",
        "SQL Server",
        "Oracle",
      ],
    },

    schema: {
      type: String,
      required: true,
      trim: true,
    },

    isActive: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Schema", schemaSchema);