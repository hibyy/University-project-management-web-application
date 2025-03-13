const {
  listeEtudiants,
  listeEnseignants,
  login,
  logout,
  changePassword,
  forgotPassword,
  resetPassword,
  createEntreprise,
} = require("../controllers/authController");
const { protect } = require("../controllers/protect");
const router = require("express").Router();
const multer = require("multer");
const upload = multer({ dest: "uploads/" });

router.post("/liste-etudiants", protect, upload.single("file"), listeEtudiants);
router.post(
  "/liste-enseignants",
  protect,
  upload.single("file"),
  listeEnseignants
);
router.post("/login", login);
router.get("/logout", logout);
router.put("/change-password", protect, changePassword);
router.post("/forgot-password", forgotPassword);
router.put("/reset-password/:token", resetPassword);
router.post("/creer-entreprise", protect, createEntreprise);
module.exports = router;
