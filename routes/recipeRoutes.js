const recipeController = require('../controllers/recipeController');
const recipeValidator = require('../validations/recipeValidator');

module.exports = (server) => {
    server.route([
        {
            method: 'POST',
            path: '/recipes',
            handler: recipeController.createRecipe,
            options: {
                validate: {
                    payload: recipeValidator,
                },
            },
        },
        {
            method: 'GET',
            path: '/recipes',
            handler: recipeController.getAllRecipes,
        },
        {
            method: 'GET',
            path: '/recipes/{id}',
            handler: recipeController.getRecipeById,
        },
        {
            method: 'PUT',
            path: '/recipes/{id}',
            handler: recipeController.updateRecipeById,
        },
        {
            method: 'DELETE',
            path: '/recipes/{id}',
            handler: recipeController.deleteRecipeById,
        },
    ]);
};