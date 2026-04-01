const Meal = require('../models/Meal');

exports.addMeal = async (req, res, next) => {
    try {
        req.body.user = req.user.id;
        const meal = await Meal.create(req.body);
        res.status(201).json({ success: true, data: meal });
    } catch (error) {
        next(error);
    }
};

exports.getHistory = async (req, res, next) => {
    try {
        const meals = await Meal.find({ user: req.user.id }).sort('-date');
        
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        const dailyStats = await Meal.aggregate([
            {
                $match: { 
                    user: req.user._id,
                    date: { $gte: today }
                }
            },
            {
                $group: {
                    _id: null,
                    totalCalories: { $sum: '$calories' },
                    totalProtein: { $sum: '$protein' },
                    totalCarbs: { $sum: '$carbs' },
                    totalFat: { $sum: '$fat' }
                }
            }
        ]);

        res.status(200).json({ 
            success: true, 
            count: meals.length, 
            data: meals,
            dailyStats: dailyStats.length > 0 ? dailyStats[0] : null
        });
    } catch (error) {
        next(error);
    }
};

exports.deleteMeal = async (req, res, next) => {
    try {
        const meal = await Meal.findById(req.params.id);

        if (!meal) {
            return res.status(404).json({ success: false, error: 'Meal not found' });
        }

        if (meal.user.toString() !== req.user.id) {
            return res.status(401).json({ success: false, error: 'Not authorized' });
        }

        await meal.deleteOne();
        res.status(200).json({ success: true, data: {} });
    } catch (error) {
        next(error);
    }
};
