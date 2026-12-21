const express = require('express');
const router = express.Router();
const anamnesisController = require('../controllers/anamnesisController');

router.get('/', anamnesisController.getSessions);
router.post('/submit', anamnesisController.submitAnamnesis);
router.patch('/:id/confirm', anamnesisController.confirmDiagnosis);

module.exports = router;