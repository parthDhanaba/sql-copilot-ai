const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");

// Routes
const sqlRoutes = require("./routes/sqlRoutes");
const schemaRoutes = require("./routes/schemaRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

// ===============================
// ENV DEBUG (IMPORTANT)
// ===============================
console.log("🚀 SERVER STARTING...");
console.log("PORT:", process.env.PORT);
console.log("MONGO:", process.env.MONGODB_URI ? "LOADED ✅" : "MISSING ❌");
console.log("GEMINI KEY:", process.env.GEMINI_API_KEY ? "LOADED ✅" : "MISSING ❌");

// ===============================
// DATABASE CONNECT
// ===============================
connectDB()
  .then(() => console.log("🟢 MongoDB Connected Successfully"))
  .catch((err) => {
    console.error("🔴 MongoDB Connection Failed:", err.message);
  });

// ===============================
// MIDDLEWARE
// ===============================
app.use(cors());
app.use(express.json());

// ===============================
// ROUTES
// ===============================
app.use("/api/sql", sqlRoutes);
app.use("/api/schema", schemaRoutes);
app.use("/api/auth", authRoutes);

// ===============================
// TEST ROUTES
// ===============================
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "SQL Copilot AI Backend Running 🚀",
  });
});

app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "Backend Connected Successfully 🎉",
  });
});

// ===============================
// ERROR HANDLER (IMPORTANT)
// ===============================
app.use((err, req, res, next) => {
  console.error("🔥 GLOBAL ERROR:", err);

  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// ===============================
// START SERVER
// ===============================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});