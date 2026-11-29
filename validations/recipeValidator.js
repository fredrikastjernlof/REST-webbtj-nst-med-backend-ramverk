const Joi = require('joi');

// Define the validation schema for a recipe
const recipeValidation = Joi.object({
    name: Joi.string().trim().required(),
    cookTime: Joi.number().min(1).required(),
    tested: Joi.boolean().default(false),
    instructions: Joi.string().trim().required(),
    ingredients: Joi.array().items(
        Joi.object({
            name: Joi.string().trim().required(),
            amount: Joi.number().greater(0).required(),
            unit: Joi.string().trim().required(),
        })
    ).min(1).required()
});

module.exports = {
    recipeValidation
};