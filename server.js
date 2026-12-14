const Hapi = require('@hapi/hapi');
const mongoose = require('mongoose');
require('dotenv').config();

// Initialize the server
const init = async () => {
    const server = Hapi.server({
        port: process.env.PORT || 3000,
        host: process.env.HOST || 'localhost',
        routes: {
            cors: {
                origin: [
                    'http://localhost:5173',
                    'http://localhost:4173'
                ],
            },
        },
    });

    // Connect to MongoDB
    try {
        await mongoose.connect(process.env.MONGO_URI, {
            dbName: process.env.DB_NAME,
        });
        console.log('Connected to MongoDB');
    } catch (error) {
        console.error('Error connecting to MongoDB:', error);
        process.exit(1);
    }

    // Register routes
    require('./routes/recipeRoutes')(server);

    // Start server
    await server.start();
    console.log('Server running on %s', server.info.uri);
};

// Handle unhandled promise rejections
process.on('unhandledRejection', (err) => {
    console.log(err);
    process.exit(1);
});

init();