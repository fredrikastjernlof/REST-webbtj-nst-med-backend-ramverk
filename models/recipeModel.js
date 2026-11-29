const mongoose = require('mongoose');

// Define the Recipe schema
const recipeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
    },
    cookTime: {
        type: Number,
        required: [true, 'Cook time is required'],
        min: [1, 'Cook time must be at least 1 minute'],
    },
    tested: {
        type: Boolean,
        default: false,
    },
    instructions: {
        type: String,
        required: [true, 'Instructions are required'],
        trim: true,
    },
    ingredients: {
        type: [{
            name: {
                type: String,
                required: [true, 'Ingredient name is required'],
                trim: true,
            },
            amount: {
                type: Number,
                required: [true, 'Ingredient amount is required'],
                validate: {
                    validator: value => value > 0,
                    message: 'Ingredient amount must be greater than 0'
                }
            },
            unit: {
                type: String,
                required: [true, 'Ingredient unit is required'],
                trim: true,
            }
        }],
        validate: {
            validator: ingredients => ingredients.length > 0,
            message: 'At least one ingredient is required'
        },
    }
});

// Create the Recipe model
const Recipe = mongoose.model('Recipe', recipeSchema);

// Export the Recipe model
module.exports = Recipe;