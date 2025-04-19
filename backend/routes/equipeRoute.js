// backend/routes/equipeRoute.js
const express = require("express");
const router = express.Router();
const equipeController = require("../controllers/equipeController");
const authenticateToken = require("../middleware/protect");
const {
  createEquipe,
  updateEquipe,
  minMaxMembers,
} = require("../controllers/equipeController");
const { isStudent } = require("../middleware/studentMiddleware");
const isLeader = require("../middleware/LeaderMiddelware");
const { isAdmin } = require("../middleware/adminMiddleware");

router.post("/createEquipe", authenticateToken, isStudent, createEquipe);
router.put(
  "/updateEquipe/:equipeId",
  authenticateToken,
  isLeader,
  updateEquipe
);

router.post("/leave", authenticateToken, equipeController.leaveTeam);

router.get("/teams", authenticateToken, equipeController.getTeams);
router.get("/equipes/:equipeId", authenticateToken, equipeController.getEquipeById);

router.get(
  "/admin/teams",
  authenticateToken,
  isAdmin,
  equipeController.getTeamsForAdmin
);
router.put("/minMaxMembers", authenticateToken, isAdmin, minMaxMembers);

module.exports = router;
