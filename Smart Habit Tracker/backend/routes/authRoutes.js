const express = require('express');
const router = express.Router();
const { register, login, logout, getMe, getBadges } = require('../controllers/authController');
const { authenticateUser } = require('../middleware/authMiddleware');

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);
router.get('/me', authenticateUser, getMe);
router.get('/badges', authenticateUser, getBadges);

module.exports = router;
