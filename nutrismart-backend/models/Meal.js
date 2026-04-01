const mongoose = require('mongoose');

const mealSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    name: {
        type: String,
        required: [true, 'Please add a meal name']
    },
    mealType: {
        type: String,
        required: [true, 'Please add a meal type'],
        enum: ['Breakfast', 'Lunch', 'Dinner', 'Snack']
    },
    calories: {
        type: Number,
        required: [true, 'Please add calories count']
    },
    protein: {
        type: Number,
        default: 0
    },
    carbs: {
        type: Number,
        default: 0
    },
    fat: {
        type: Number,
        default: 0
    },
    date: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

module.exports = mongoose.model('Meal', mealSchema);
