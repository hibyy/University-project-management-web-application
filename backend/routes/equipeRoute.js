// backend/routes/equipeRoute.js
const express = require('express');
const router = express.Router();
const equipeController = require('../controllers/equipeController');
const { protect } = require('../middleware/protect');

// Routes pour les équipes
router.post('/',
  protect,
  equipeController.createEquipe
);
module.exports = router;