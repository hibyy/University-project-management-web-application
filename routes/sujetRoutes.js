const express = require('express');
const router = express.Router();
const sujetController = require('../controllers/sujetController');
const authenticateToken = require('../middleware/protect'); 
const multer = require('multer');
// Configuration de Multer (utiliser pour le path t3 doc li yzidha emseigmat ki ydeposer un sujet)
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/'); // Dossier où les fichiers seront stockés
    },
    filename: (req, file, cb) => {
        cb(null, Date.now() + '-' + file.originalname); // Nom du fichier
    },
});
const upload = multer({ storage });
router.post('/hash-passwords', sujetController.hashExistingPasswords);
router.post('/', upload.single('document'),authenticateToken, sujetController.deposerSujet);
router.delete('/:id', authenticateToken, sujetController.deleteSujet);
router.put('/:id',  sujetController.updateSujet);
router.get('/', sujetController.getSujets);
router.get('/:id', sujetController.getSujetById);
module.exports = router;



