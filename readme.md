Game Reviews API

A simple Express.js RESTful API for managing users, games, and reviews.

FEATURES

Users

- GET /users → list all users
- POST /users → add a new user
- GET /users/:id → get a single user (requires name, username, email)
- PATCH /users/:id → update a user
- DELETE /users/:id → delete a user

Games

- GET /games → list all games
- POST /games → add a new game (requires title, genre, rating, releaseDate)
- GET /games/:id → get a single game
- PATCH /games/:id → update a game
- DELETE /games/:id → delete a game

Reviews

- GET /reviews → list all reviews
- OST /reviews → add a review (requires userId, gameId, rating, comment, date)
- GET /reviews/:id → get a single review
- PATCH /reviews/:id → update a review
- DELETE /reviews/:id → delete a review

MIDDLEWARE

- express.json() & express.urlencoded() → handle JSON & form data
- Custom request logger → logs method & URL
- Timestamp logger → logs time and request body if present
- Global error handler → catches errors and returns 500

RUBRIC
- Create and use at least two pieces of custom middleware.
- Create and use error-handling middleware.
- Use at least three different data categories (e.g., users, posts, or comments).
- Utilize reasonable data structuring practices.
- Create GET routes for all data that should be exposed to the client.
- Create POST routes for data, as appropriate. At least one data category should allow for client creation via a POST request
- Create PATCH or PUT routes for data, as appropriate. At least one data category should allow for client manipulation via a PATCH or PUT request.
- Create DELETE routes for data, as appropriate. At least one data category should allow for client deletion via a DELETE request.
- Include query parameters for data filtering, where appropriate. At least one data category should allow for additional filtering through the use of query parameters.
Note: DO NOT use API keys; this makes it more difficult for instructors to grade finished projects efficiently.
- Utilize route parameters, where appropriate.
- Adhere to the guiding principles of REST.
- Create and render at least one view using a view template and template engine. This can be a custom template engine or a third-party engine.
If you are stuck on how to approach this, think about ways you could render the current state of your API's data for easy viewing
- Use simple CSS to style the rendered views.
Note: This is not a test of design; it is a test of serving static files using Express. The CSS can be very simple.
- Include a form within a rendered view that allows for interaction with your RESTful API.
- Utilize reasonable code organization practices.
- Ensure that the program runs without errors (comment out things that do not work, and explain your blockers - you can still receive partial credit).
- Commit frequently to the git repository.
- Include a README file that contains a description of your application.
