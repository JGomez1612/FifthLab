// Imports
import express from 'express'
import globalError from './middleware/globalErrorhandling.mjs'
import router from './routes/userRoutes.mjs'

// Setup
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true}));

// Routes
app.use('/', router);

//Global Error Handling Middleware
app.use(globalError);

// Server Listener
app.listen(PORT, () => {
    console.log(`Server running on PORT: ${PORT}`)
});