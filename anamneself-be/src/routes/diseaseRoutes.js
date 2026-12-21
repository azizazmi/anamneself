const express = require('express');
const router = express.Router();
const diseaseController = require('../controllers/diseaseController');

router.get('/', diseaseController.getAllDiseases);
router.get('/complaints', diseaseController.getComplaints);

module.exports = router;