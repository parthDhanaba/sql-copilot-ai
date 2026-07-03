const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");

const {
  register,
  login,
} = require("../controllers/authController");

// ===============================
// AUTH ROUTES
// ===============================

// Register user
router.post("/register", register);

// Login user
router.post("/login", login);

// ===============================
// PROTECTED ROUTES
// ===============================

// Get current user profile
router.get("/profile", auth, (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      user: req.user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Failed to fetch profile",
    });
  }
});

module.exports = router;