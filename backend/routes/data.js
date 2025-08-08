const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");
const router = express.Router();

// Admin-only endpoint
router.get("/admin", authMiddleware("admin"), (req, res) => {
  res.json({ secret: "Admin only data: user metrics, billing, system controls" });
});

// Editor-only endpoint
router.get("/editor", authMiddleware("editor"), (req, res) => {
  res.json({ content: "Editor content: drafts, publishing queue, content stats" });
});

// Viewer-only endpoint
router.get("/viewer", authMiddleware("viewer"), (req, res) => {
  res.json({ info: "Viewer info: view-only dashboards and reports" });
});

// Generic endpoint for any authenticated user
router.get("/me", (req, res) => {
  const authHeader = req.headers.authorization;
  if (!authHeader) return res.status(401).json({ message: "Missing Authorization header" });
  const token = authHeader.split(" ")[1];
  const jwt = require("jsonwebtoken");
  jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: "Invalid token" });
    res.json({ user });
  });
});

module.exports = router;
