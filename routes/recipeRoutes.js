const recipeController = require('../controllers/recipeController');

module.exports = (server) => {
   server.route([
      {
         method: 'POST',
         path: '/recipes',
         handler: recipeController.createRecipe,
      },
      {
         method: 'GET',
         path: '/recipes',
         handler: recipeController.getAllRecipes,
      },
   ]);
};