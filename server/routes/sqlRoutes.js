const express = require("express");
const router = express.Router();

const {
  generateSqlQuery,
  explainSqlQuery,
  optimizeSqlQuery,
  fixSqlQuery,
  convertSqlQuery,
  formatSqlQuery,
} = require("../controllers/sqlController");

// ===============================
// AI SQL ROUTES
// ===============================

router.post("/generate", generateSqlQuery);
router.post("/explain", explainSqlQuery);
router.post("/optimize", optimizeSqlQuery);
router.post("/fix", fixSqlQuery);
router.post("/convert", convertSqlQuery);
router.post("/format", formatSqlQuery);

module.exports = router;