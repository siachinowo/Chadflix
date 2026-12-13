// index.js
// This is where the backend starts. Run it with: npm run dev
// It creates the Express app and plugs in the routes from each section.
//
// TEAM RULE: each person only ADDS lines under their own "Person X" comment.
// Do not move or rewrite other people's lines, so our merges do not clash.

const express = require('express');
const setupDatabase = require('./setupDatabase');

// ----- Import the routes from each section -----
// Person 1 (auth):
const authRoutes = require('./auth/authRoutes');

// Person 2 (movies):
const movieRoutes = require('./movies/movieRoutes'); // added by Person 2

// Person 3 (watching):
const watchlistRoutes = require('./watchlist/watchlistRoutes'); // added by Person 3
const playerRoutes = require('./player/playerRoutes'); // added by Person 3

// Person 4 (profiles and plans):
const profileRoutes = require('./profiles/profileRoutes'); // added by Person 4
const billingRoutes = require('./billing/billingRoutes'); // added by Person 4

const app = express();

// Lets us read JSON sent by the browser in req.body
app.use(express.json());

// ----- Plug in the routes. Each section gets its own /api/... address -----
// Person 1 (auth):
app.use('/api/auth', authRoutes);

// Person 2 (movies):
app.use('/api/movies', movieRoutes); // added by Person 2

// Person 3 (watching):
app.use('/api/watchlist', watchlistRoutes); // added by Person 3
app.use('/api/player', playerRoutes); // added by Person 3

// Person 4 (profiles and plans):
app.use('/api/profiles', profileRoutes); // added by Person 4
app.use('/api/billing', billingRoutes); // added by Person 4

// Start the server.
// First we make sure the database tables exist, THEN we start listening.
// setupDatabase is async (it talks to the database), so we wait for it with .then()
const PORT = 3001;
setupDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log('Chadflix server running on http://localhost:' + PORT);
    });
  })
  .catch((error) => {
    // For example a wrong TURSO_AUTH_TOKEN in the .env file
    console.log('Could not set up the database:', error.message);
  });
