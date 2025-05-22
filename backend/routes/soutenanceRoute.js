const express = require("express");
const router = express.Router();
const authenticateToken = require("../middleware/protect");
const { isAdmin } = require("../middleware/adminMiddleware");
const { createSoutenance } = require("../controllers/soutenanceController");

router.post("/createSoutenance", authenticateToken, isAdmin, createSoutenance);

module.exports = router;
