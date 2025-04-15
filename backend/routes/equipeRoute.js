// backend/routes/equipeRoute.js
const express = require("express");
const router = express.Router();
const authenticateToken = require("../middleware/protect");
const {
  createEquipe,
  updateEquipe,
} = require("../controllers/equipeController");
const { isStudent } = require("../middleware/studentMiddleware");

router.post("/createEquipe", authenticateToken, isStudent, createEquipe);
router.put("/updateEquipe/:id", authenticateToken, isStudent, updateEquipe);
module.exports = router;
