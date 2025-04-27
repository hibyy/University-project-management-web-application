const express = require("express");
const router = express.Router();
//middlewares
const authenticateToken = require("../middleware/protect");
const isLeader = require("../middleware/LeaderMiddelware");
const getProjectId = require("../middleware/projectId");
const isEncadrant = require("../middleware/isEncadrant");
const {
  getMyProjects,
  createAppointment,
  updateTaskStatus,
  addRemark,
  getAllRemarks,
  createTache,

} = require("../controllers/projectController");

const projectController = require("../controllers/projectController");

router.get("/myProjects", authenticateToken, getMyProjects);

router.post(
  "/createAppointment/:projectId",
  authenticateToken,
  isEncadrant,
  createAppointment
);

router.put(
  "/updateTaskStatus/:projectId/:taskId",
  authenticateToken,
  isLeader,
  updateTaskStatus
);

router.post("/addRemark/:projectId", authenticateToken, isEncadrant, addRemark);

router.get("/getAllRemarks", authenticateToken, getAllRemarks);

// Routes pour la gestion des tâches
router.post("/createTache/:projetID", authenticateToken, isEncadrant, createTache);


module.exports = router;
