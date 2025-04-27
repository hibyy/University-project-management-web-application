const express = require('express');
const router = express.Router();
const authenticateToken = require('../middleware/protect');
const { isEncadrant } = require('../middleware/isEncadrant');
const {
  createTache,
  getTaches,
  updateTacheStatus,
  deleteTache
} = require('../controllers/tacheController');

// Routes protégées nécessitant une authentification
router.post('/', authenticateToken, isEncadrant, createTache);
router.get('/', authenticateToken, isEncadrant, getTaches);
router.patch('/:id', authenticateToken, isEncadrant, updateTacheStatus);
router.delete('/:id', authenticateToken, isEncadrant, deleteTache);

module.exports = router;