// setupDatabase.js
// Makes our tables (if they do not exist yet) and copies the movies from
// movies/movies.json into the movies table.
// index.js runs this once every time the server starts.
//
// TEAM RULE: same as index.js. Each person only changes the tables
// under their own "Person X" comment.
//
// A few SQLite facts we rely on:
// - SQLite has no true/false type, so we save 1 for true and 0 for false.
// - Lists and objects (like a movie's genres) are saved as JSON text,
//   for example '["Comedy","Animation"]'. We turn them back with JSON.parse.
// - We name the columns exactly like the fields in the README (createdAt,
//   passwordHash...), so the rows already look like our agreed data shapes.

const db = require('./db');
const movies = require('./movies/movies.json');

async function setupDatabase() {
  // ----- Person 1 (auth) -----
  // UNIQUE means two users can never have the same email
  await db.execute(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      passwordHash TEXT NOT NULL,
      plan TEXT NOT NULL,
      createdAt TEXT NOT NULL
    )
  `);

  // ----- Person 2 (movies) -----
  await db.execute(`
    CREATE TABLE IF NOT EXISTS movies (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      year INTEGER,
      genres TEXT NOT NULL,
      durationMinutes INTEGER,
      description TEXT,
      videoUrl TEXT,
      thumbnailUrl TEXT,
      isOurs INTEGER NOT NULL
    )
  `);

  // Copy every movie from movies.json into the table.
  // "INSERT OR REPLACE" adds a movie, or overwrites it if that id is already there.
  // So after you edit movies.json, just restart the server.
  for (const movie of movies) {
    await db.execute({
      sql: `INSERT OR REPLACE INTO movies
              (id, title, year, genres, durationMinutes, description, videoUrl, thumbnailUrl, isOurs)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      args: [
        movie.id,
        movie.title,
        movie.year,
        JSON.stringify(movie.genres), // the list becomes text
        movie.durationMinutes,
        movie.description,
        movie.videoUrl,
        movie.thumbnailUrl,
        movie.isOurs ? 1 : 0, // true becomes 1, false becomes 0
      ],
    });
  }

  // ----- Person 3 (watching) -----
  // PRIMARY KEY (profileId, movieId) means one row per profile and movie,
  // so a movie can not be in the same list twice.
  await db.execute(`
    CREATE TABLE IF NOT EXISTS watchlist (
      profileId TEXT NOT NULL,
      movieId TEXT NOT NULL,
      addedAt TEXT NOT NULL,
      PRIMARY KEY (profileId, movieId)
    )
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS progress (
      profileId TEXT NOT NULL,
      movieId TEXT NOT NULL,
      seconds INTEGER NOT NULL,
      finished INTEGER NOT NULL,
      updatedAt TEXT NOT NULL,
      PRIMARY KEY (profileId, movieId)
    )
  `);

  await db.execute(`
    CREATE TABLE IF NOT EXISTS ratings (
      profileId TEXT NOT NULL,
      movieId TEXT NOT NULL,
      stars INTEGER NOT NULL,
      PRIMARY KEY (profileId, movieId)
    )
  `);

  // ----- Person 4 (profiles and plans) -----
  // tasteScores is saved as JSON text, for example '{"Action":3,"Comedy":1}'
  await db.execute(`
    CREATE TABLE IF NOT EXISTS profiles (
      id TEXT PRIMARY KEY,
      userId TEXT NOT NULL,
      name TEXT NOT NULL,
      tasteScores TEXT NOT NULL,
      createdAt TEXT NOT NULL
    )
  `);

  console.log('Database tables are ready');
}

module.exports = setupDatabase;
