const express = require('express');
const { getSujets, validateSujet, getAcceptedSujets } = require('../controllers/AdminControllers');
const { authenticate, isAdmin } = require('../middleware/adminMiddleware');

const router = express.Router();

// Route to fetch all sujets
router.get('/e', getSujets);

// Route to validate or reject a sujet
router.patch('/:id/:action',  validateSujet);

// Route to fetch all accepted sujets
router.get('/accepted', getAcceptedSujets);

module.exports = router;