// Imports
import express from 'express'
import globalError from './middleware/globalErrorhandling.mjs'
import userRoutes from './routes/userRoutes.mjs'
import gameRoutes from './routes/gameRoutes.mjs'

// Setup
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true}));

// Routes
app.use('/users', userRoutes);
app.use('/games', gameRoutes);

//Global Error Handling Middleware
app.use(globalError);

// Server Listener
app.listen(PORT, () => {
    console.log(`Server running on PORT: ${PORT}`)
});