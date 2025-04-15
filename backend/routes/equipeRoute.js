// backend/routes/equipeRoute.js
const express = require("express");
const router = express.Router();
const equipeController = require("../controllers/equipeController");
const authenticateToken = require("../middleware/protect");
const {
  createEquipe,
  updateEquipe,
} = require("../controllers/equipeController");
const { isStudent } = require("../middleware/studentMiddleware");
const isLeader = require("../middleware/LeaderMiddelware");

router.post("/createEquipe", authenticateToken, isStudent, createEquipe);
router.put(
  "/updateEquipe/:equipeId",
  authenticateToken,
  isLeader,
  updateEquipe
);

router.post('/leave', equipeController.leaveTeam);

module.exports = router;
