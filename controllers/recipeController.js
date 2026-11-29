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

// Get a recipe by ID
exports.getRecipeById = async (request, h) => {
    try {
        const recipe = await Recipe.findById(request.params.id);
        if (!recipe) {
            return h.response({ error: 'Recipe not found' }).code(404);
        }
        return h.response(recipe).code(200);
    } catch (error) {
        if (error instanceof mongoose.Error.CastError) {
            return h.response({ error: 'Invalid recipe ID' }).code(400);
        }
        return h.response({ error: error.message }).code(500);
    }
};

// Update a recipe by ID
exports.updateRecipeById = async (request, h) => {
    try {
        const recipe = await Recipe.findByIdAndUpdate(
            request.params.id,
            request.payload,
            { returnDocument: 'after', runValidators: true }
        );
        if (!recipe) {
            return h.response({ error: 'Recipe not found' }).code(404);
        }
        return h.response(recipe).code(200);
    } catch (error) {
        if (error instanceof mongoose.Error.ValidationError) {
            return h.response({ error: error.message }).code(400);
        }
        if (error instanceof mongoose.Error.CastError) {
            return h.response({ error: 'Invalid recipe ID' }).code(400);
        }
        return h.response({ error: error.message }).code(500);
    }
};

// Delete a recipe by ID
exports.deleteRecipeById = async (request, h) => {
    try {
        const recipe = await Recipe.findByIdAndDelete(request.params.id);
        if (!recipe) {
            return h.response({ error: 'Recipe not found' }).code(404);
        }
        return h.response({ message: 'Recipe deleted successfully' }).code(200);
    } catch (error) {
        if (error instanceof mongoose.Error.CastError) {
            return h.response({ error: 'Invalid recipe ID' }).code(400);
        }
        return h.response({ error: error.message }).code(500);
    }
};



