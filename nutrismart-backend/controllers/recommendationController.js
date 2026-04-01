const User = require('../models/User');

exports.getRecommendations = async (req, res, next) => {
    try {
        // Simple logic mimicking an AI suggestion approach
        const user = await User.findById(req.user.id);
        const { goal } = user.profile || { goal: 'Maintain' };

        let suggestions = [
            {
                title: "Hydration Check",
                desc: "Don't forget to drink 8 glasses of water today.",
                tags: ["Health"]
            }
        ];

        if (goal === 'Lose Weight') {
             suggestions.push({
                 title: "Avocado Chicken Salad",
                 desc: "High protein, low carb meal to keep you sated.",
                 tags: ["High Protein", "Low Carb"]
             });
        } else if (goal === 'Gain Muscle') {
             suggestions.push({
                 title: "Steak and Sweet Potatoes",
                 desc: "Calorie dense meal perfect for bulking.",
                 tags: ["High Protein", "High Carb"]
             });
        } else {
             suggestions.push({
                 title: "Mediterranean Bowl",
                 desc: "Balanced meal for maintaining weight.",
                 tags: ["Balanced"]
             });
        }

        res.status(200).json({ success: true, data: suggestions });
    } catch (error) {
        next(error);
    }
}
