const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

router.post('/register', authController.register);
router.post('/login', authController.login);
router.get('/users/:id', authController.getUserById);
router.patch('/users/:id', authController.updateProfile);

module.exports = router;
