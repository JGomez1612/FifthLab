// Imports
import express from 'express'
import globalError from './middleware/globalErrorhandling.mjs'
import router from './routes/baseRoutes.mjs'

// Setup
const app = express();
const PORT = 3000;

// Middleware

// Routes
app.use('/', router);

app.get("/error-test", (req, res, next) => {
  const err = new Error("Something went wrong!");
  next(err); // sends error to your global handler
});

//Global Error Handling Middleware
app.use(globalError);

// Server Listener
app.listen(PORT, () => {
    console.log(`Server running on PORT: ${PORT}`)
});