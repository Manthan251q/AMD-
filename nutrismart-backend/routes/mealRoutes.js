const express = require('express');
const { addMeal, getHistory, deleteMeal } = require('../controllers/mealController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.use(protect);
router.route('/').post(addMeal).get(getHistory);
router.route('/:id').delete(deleteMeal);

module.exports = router;
