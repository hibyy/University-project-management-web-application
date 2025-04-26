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
} = require("../controllers/projectController");

const projectController = require("../controllers/projectController");

//REMARQUE : IL FAUT TJR METTRE GETPROJECTID AVANT ISENCADRANT

router.get("/myProjects", authenticateToken, getProjectId, getMyProjects);

// Use a simple handler temporarily to isolate the issue
router.post(
  "/createAppointment",
  authenticateToken,
  getProjectId,
  isEncadrant,
  createAppointment
);

router.put(
  "/updateTaskStatus/:taskId",
  authenticateToken,
  getProjectId,
  isLeader,
  updateTaskStatus
);

router.post(
  "/addRemark",
  authenticateToken,
  getProjectId,
  isEncadrant,
  addRemark
);

router.get("/getAllRemarks", authenticateToken, getProjectId, getAllRemarks);

module.exports = router;
