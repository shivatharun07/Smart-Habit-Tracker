const express = require('express');
const router = express.Router();
const { getHabits, createHabit, getHabitById, logHabit, deleteHabit } = require('../controllers/habitController');
const { authenticateUser } = require('../middleware/authMiddleware');

// Apply authentication middleware to all habit routes
router.use(authenticateUser);

router.get('/', getHabits);
router.post('/', createHabit);
router.get('/:id', getHabitById);
router.post('/:id/log', logHabit);
router.delete('/:id', deleteHabit);

module.exports = router;
