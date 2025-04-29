const express = require("express");
const router = express.Router();

// Middlewares
const authenticateToken = require("../middleware/protect");
const isLeader = require("../middleware/LeaderMiddelware");
const isEncadrant = require("../middleware/isEncadrant");
const upload = require("../outilles/multerLivrable");

const {
  getMyProjects,
  createAppointment,
  updateTaskStatus,
  addRemark,
  getAllRemarks,
  updateAppointmentStatus,
  createTache,
  getTaches,
  deleteTache,
  deposerLivrable,
  getLivrables,
} = require("../controllers/projectController");

// Project routes
router.get("/myProjects", authenticateToken, getMyProjects);

// Appointment routes
router.post(
  "/createAppointment/:projectId",
  authenticateToken,
  isEncadrant,
  createAppointment
);

router.put(
  "/updateAppointmentStatus/:projectId/:appointmentId",
  authenticateToken,
  isEncadrant,
  updateAppointmentStatus
);

// Task routes
router.post(
  "/createTask/:projectId",
  authenticateToken,
  isEncadrant,
  createTache
);

router.get("/getTasks/:projectId", authenticateToken, getTaches);

router.put(
  "/updateTaskStatus/:projectId/:taskId",
  authenticateToken,
  isLeader,
  updateTaskStatus
);

router.delete(
  "/deleteTask/:taskId",
  authenticateToken,
  isEncadrant,
  deleteTache
);

// Remarks routes
router.post("/addRemark/:projectId", authenticateToken, isEncadrant, addRemark);

router.get("/getAllRemarks/:projectID", authenticateToken, getAllRemarks);

// Livrable routes
router.post(
  "/deposerLivrable/:projectId",
  authenticateToken,
  isLeader,
  upload.single("fichier"),
  deposerLivrable
);
router.get("/getLivrables/:projectId", authenticateToken, getLivrables);

module.exports = router;
