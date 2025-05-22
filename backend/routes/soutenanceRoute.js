const express = require("express");
const router = express.Router();
const authenticateToken = require("../middleware/protect");
const { isAdmin } = require("../middleware/adminMiddleware");
const enseignantAuth = require("../middleware/enseignant");
const {
  createSoutenance,
  mesSoutenances,
  getSoutenanceEquipe,
} = require("../controllers/soutenanceController");
const { isStudent } = require("../middleware/studentMiddleware");

router.post("/createSoutenance", authenticateToken, isAdmin, createSoutenance);
router.get(
  "/mesSoutenances",
  authenticateToken,
  enseignantAuth,
  mesSoutenances
);
router.get(
  "/getSoutenanceEquipe",
  authenticateToken,
  isStudent,
  getSoutenanceEquipe
);

module.exports = router;
