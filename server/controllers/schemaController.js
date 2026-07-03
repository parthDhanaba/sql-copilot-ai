const Schema = require("../models/Schema");

// ======================================
// Upload Schema
// ======================================
const uploadSchema = async (req, res) => {
  try {
    const { name, databaseType, schema } = req.body;

    if (!name || !databaseType || !schema) {
      return res.status(400).json({
        success: false,
        message: "All fields are required.",
      });
    }

    // Make previous schemas inactive
    await Schema.updateMany(
      { user: req.user._id },
      { isActive: false }
    );

    // Save new active schema
    const newSchema = await Schema.create({
      user: req.user._id,
      name,
      databaseType,
      schema,
      isActive: true,
    });

    res.status(201).json({
      success: true,
      message: "Schema uploaded successfully.",
      schema: newSchema,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ======================================
// Get All Schemas
// ======================================
const getSchemas = async (req, res) => {
  try {
    const schemas = await Schema.find({
      user: req.user._id,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      count: schemas.length,
      schemas,
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

// ======================================
// Get Active Schema
// ======================================
const getActiveSchema = async (req, res) => {
  try {

    const schema = await Schema.findOne({
      user: req.user._id,
      isActive: true,
    });

    if (!schema) {
      return res.status(404).json({
        success: false,
        message: "No active schema found.",
      });
    }

    res.status(200).json({
      success: true,
      schema,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

// ======================================
// Set Active Schema
// ======================================
const setActiveSchema = async (req, res) => {
  try {

    const { id } = req.params;

    const schema = await Schema.findOne({
      _id: id,
      user: req.user._id,
    });

    if (!schema) {
      return res.status(404).json({
        success: false,
        message: "Schema not found.",
      });
    }

    // Remove previous active schema
    await Schema.updateMany(
      { user: req.user._id },
      { isActive: false }
    );

    schema.isActive = true;

    await schema.save();

    res.status(200).json({
      success: true,
      message: "Active schema updated successfully.",
      schema,
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

// ======================================
// Delete Schema
// ======================================
const deleteSchema = async (req, res) => {
  try {

    const { id } = req.params;

    const schema = await Schema.findOne({
      _id: id,
      user: req.user._id,
    });

    if (!schema) {
      return res.status(404).json({
        success: false,
        message: "Schema not found.",
      });
    }

    await schema.deleteOne();

    // If deleted schema was active,
    // activate latest remaining schema
    if (schema.isActive) {

      const latestSchema = await Schema.findOne({
        user: req.user._id,
      }).sort({
        createdAt: -1,
      });

      if (latestSchema) {
        latestSchema.isActive = true;
        await latestSchema.save();
      }

    }

    res.status(200).json({
      success: true,
      message: "Schema deleted successfully.",
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });

  }
};

module.exports = {
  uploadSchema,
  getSchemas,
  getActiveSchema,
  setActiveSchema,
  deleteSchema,
};