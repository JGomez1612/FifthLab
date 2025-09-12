// Imports
import express from 'express'
import globalError from './middleware/globalErrorhandling.mjs'
import userRoutes from './routes/userRoutes.mjs'
import gameRoutes from './routes/gameRoutes.mjs'
import reviewRoutes from './routes/reviewRoutes.mjs'
import logreq from './middleware/logginMiddleware.mjs';

// Setup
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true}));
app.use(logreq);

app.use((req, res, next) => {
  const time = new Date();

  console.log(
    `-----
${time.toLocaleTimeString()}: Received a ${req.method} request to ${req.url}.`
  );
  if (req.body && Object.keys(req.body).length > 0) {
    console.log("Containing the data:");
    console.log(`${JSON.stringify(req.body)}`);
  }
  next();
});

// Routes
app.use('/users', userRoutes);
app.use('/games', gameRoutes);
app.use('/reviews', reviewRoutes);

//Global Error Handling Middleware
app.use(globalError);

// Server Listener
app.listen(PORT, () => {
    console.log(`Server running on PORT: ${PORT}`)
});