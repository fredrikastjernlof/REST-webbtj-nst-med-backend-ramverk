const mongoose = require('mongoose');
const Recipe = require('../models/recipeModel');

// Create a new recipe
exports.createRecipe = async (request, h) => {
    try {
        const recipe = new Recipe(request.payload);
        await recipe.save();
        return h.response(recipe).code(201);
    } catch (error) {
        if (error instanceof mongoose.Error.ValidationError) {
            return h.response({ error: error.message }).code(400);
        }
        return h.response({ error: error.message }).code(500);
    }
};

// Get all recipes
exports.getAllRecipes = async (request, h) => {
    try {
        const recipes = await Recipe.find();
        return h.response(recipes).code(200);
    } catch (error) {
        return h.response({ error: error.message }).code(500);
    }
};

