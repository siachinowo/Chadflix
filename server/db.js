// db.js
// Connects to our database. We use Turso, which is SQLite in the cloud.
// We talk to it with SQL through the @libsql/client package.
//
// Every other file uses it like this:
//   const db = require('../db');
//   const result = await db.execute({ sql: 'SELECT * FROM users WHERE id = ?', args: [userId] });
//   const user = result.rows[0]; // undefined if nothing was found
//
// The "?" is a placeholder. The value goes in "args" instead of being glued
// into the SQL text. This protects us from "SQL injection" attacks.

const fs = require('fs');
const path = require('path');
const { createClient } = require('@libsql/client');

// Load our secret settings from the server/.env file (if there is one).
// process.loadEnvFile is built into Node, so we need no extra library.
// After this, process.env.TURSO_DATABASE_URL holds the value from the file.
const envFile = path.join(__dirname, '.env');
if (fs.existsSync(envFile)) {
  process.loadEnvFile(envFile);
}

// Where the database is.
// - With a Turso account: something like libsql://chadflix-yourname.turso.io
// - Without one: "file:local.db", a normal SQLite file in the server folder.
//   That way everyone can run the app without signing up for anything.
const url = process.env.TURSO_DATABASE_URL || 'file:local.db';

// The password for Turso. A local file does not need one.
const authToken = process.env.TURSO_AUTH_TOKEN;

const db = createClient({ url: url, authToken: authToken });

console.log('Using database: ' + url);

module.exports = db;
