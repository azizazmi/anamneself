const express = require('express');
const router = express.Router();
const anamnesisController = require('../controllers/anamnesisController');

router.post('/submit', anamnesisController.submitAnamnesis);
router.get('/', anamnesisController.getSessions);
router.get('/:id', anamnesisController.getSessionById);
router.patch('/:id/confirm', anamnesisController.confirmDiagnosis);

module.exports = router;
