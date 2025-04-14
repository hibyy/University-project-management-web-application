// backend/routes/equipeRoute.js
const express = require("express");
const router = express.Router();
const equipeController = require("../controllers/equipeController");
const authenticateToken = require("../middleware/protect");
const { createEquipe } = require("../controllers/equipeController");
const { isStudent } = require("../middleware/studentMiddleware");

router.post("/createEquipe", authenticateToken,isStudent, createEquipe);
module.exports = router;