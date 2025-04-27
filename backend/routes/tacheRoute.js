const express = require("express");
const router = express.Router();
const authenticateToken = require("../middleware/protect");
const isEncadrant = require("../middleware/isEncadrant");
const {
  createTache,
  getTaches,
  deleteTache,
} = require("../controllers/tacheController");

// Routes protégées nécessitant une authentification
router.post(
  "/addTask/:projectId",
  authenticateToken,
  isEncadrant,
  createTache
);
router.get("/getTasks/:projectId", authenticateToken, getTaches);
router.delete("/:taskId", authenticateToken, isEncadrant, deleteTache);

module.exports = router;
