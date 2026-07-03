const express = require("express");

const router = express.Router();

const auth = require("../middleware/auth");

const {
  uploadSchema,
  getSchemas,
  getActiveSchema,
  deleteSchema,
  setActiveSchema,
} = require("../controllers/schemaController");

// =====================================
// Upload Database Schema
// =====================================
router.post("/schema/upload", auth, uploadSchema);

// =====================================
// Get All Schemas
// =====================================
router.get("/schema", auth, getSchemas);

// =====================================
// Get Active Schema
// =====================================
router.get("/schema/active", auth, getActiveSchema);

// =====================================
// Set Active Schema
// =====================================
router.patch("/schema/active/:id", auth, setActiveSchema);

// =====================================
// Delete Schema
// =====================================
router.delete("/schema/:id", auth, deleteSchema);

module.exports = router;