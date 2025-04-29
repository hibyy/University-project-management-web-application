const express = require("express");
const router = express.Router();

// Middlewares
const authenticateToken = require("../middleware/protect");
const isLeader = require("../middleware/LeaderMiddelware");
const isEncadrant = require("../middleware/isEncadrant");
const upload = require("../outilles/multerLivrable");

// Contrôleurs
const {
  getMyProjects,
  createAppointment,
  updateAppointmentStatus,
  updateTaskStatus,
  addRemark,
  getAllRemarks,
  deposerLivrable,
  getLivrables,
  createTache,
  getTaches,
  deleteTache,
  getRendezVous,
  updateLivrableStatus,
} = require("../controllers/projectController");
const verificationEtudiant = require("../middleware/verifyEtudiantMiddleware");

// Routes pour les projets
router.get("/myProjects", authenticateToken, getMyProjects);

// Routes pour les rendez-vous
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

// Routes pour les tâches
router.post(
  "/createTache/:projectId",
  authenticateToken,
  isEncadrant,
  createTache
);

router.get(
  "/getTaches/:projectId",
  authenticateToken,
  getTaches
);

router.delete(
  "/deleteTache/:taskId",
  authenticateToken,
  deleteTache
);
router.get(
  "/appointments/:projectId",
  authenticateToken,
  getRendezVous
);
router.put(
  "/livrables/:livrableId",
  authenticateToken,
  updateLivrableStatus
);
// Routes pour les remarques
router.post("/addRemark/:projectId", authenticateToken, isEncadrant, addRemark);

router.get("/getAllRemarks/:projectId", authenticateToken, getAllRemarks);

// Routes pour les livrables
router.post(
  "/depositLivrable/:projectId",
  authenticateToken,
  isLeader,
  upload.single("fichier"),
  deposerLivrable
);

router.get("/getLivrables/:projectId", authenticateToken, getLivrables);

module.exports = router;