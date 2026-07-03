const Schema = require("../models/Schema");

const {
  generateSQL,
  explainSQL,
  optimizeSQL,
  fixSQL,
  convertSQL,
  formatSQL,
} = require("../services/geminiService");

// ===============================
// GENERATE SQL
// ===============================
const generateSqlQuery = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({
        success: false,
        message: "Prompt is required",
      });
    }

    const activeSchema = await Schema.findOne().sort({ createdAt: -1 });

    console.log("SCHEMA:", activeSchema);

    if (!activeSchema || !activeSchema.schema) {
      return res.status(404).json({
        success: false,
        message: "No schema found in database",
      });
    }

    const databaseType = activeSchema.databaseType || "mysql";
    const schemaData = activeSchema.schema;

    const result = await generateSQL(
      databaseType,
      schemaData,
      prompt
    );

    return res.status(200).json({
      success: true,
      data: result,
    });

  } catch (error) {
    console.error("GENERATE SQL ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to generate SQL",
    });
  }
};

// ===============================
// EXPLAIN SQL
// ===============================
const explainSqlQuery = async (req, res) => {
  try {
    const { sql } = req.body;

    if (!sql) {
      return res.status(400).json({
        success: false,
        message: "SQL is required",
      });
    }

    const result = await explainSQL(sql);

    return res.status(200).json({
      success: true,
      data: result,
    });

  } catch (error) {
    console.error("EXPLAIN ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to explain SQL",
    });
  }
};

// ===============================
// OPTIMIZE SQL
// ===============================
const optimizeSqlQuery = async (req, res) => {
  try {
    const { sql } = req.body;

    const result = await optimizeSQL(sql);

    return res.status(200).json({
      success: true,
      data: result,
    });

  } catch (error) {
    console.error("OPTIMIZE ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to optimize SQL",
    });
  }
};

// ===============================
// FIX SQL
// ===============================
const fixSqlQuery = async (req, res) => {
  try {
    const { sql } = req.body;

    const result = await fixSQL(sql);

    return res.status(200).json({
      success: true,
      data: result,
    });

  } catch (error) {
    console.error("FIX ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to fix SQL",
    });
  }
};

// ===============================
// CONVERT SQL
// ===============================
const convertSqlQuery = async (req, res) => {
  try {
    const { fromDB, toDB, sql } = req.body;

    const result = await convertSQL(fromDB, toDB, sql);

    return res.status(200).json({
      success: true,
      data: result,
    });

  } catch (error) {
    console.error("CONVERT ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to convert SQL",
    });
  }
};

// ===============================
// FORMAT SQL
// ===============================
const formatSqlQuery = async (req, res) => {
  try {
    const { sql } = req.body;

    const result = await formatSQL(sql);

    return res.status(200).json({
      success: true,
      data: result,
    });

  } catch (error) {
    console.error("FORMAT ERROR:", error);

    return res.status(500).json({
      success: false,
      message: error.message || "Failed to format SQL",
    });
  }
};

// ===============================
// EXPORTS
// ===============================
module.exports = {
  generateSqlQuery,
  explainSqlQuery,
  optimizeSqlQuery,
  fixSqlQuery,
  convertSqlQuery,
  formatSqlQuery,
};