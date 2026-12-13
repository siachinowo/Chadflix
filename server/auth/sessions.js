// sessions.js
// Remembers who is logged in.
// When someone logs in we give them a random "token" (like a ticket).
// The browser sends this token with every request, so we know who it is.
//
// NOTE: sessions are kept in memory (a normal object), not in a file.
// That means restarting the server logs everyone out. That is fine for us.

const crypto = require('crypto');

// Looks like: { "some-token": "user-id", ... }
const sessions = {};

// Make a new token for a user and remember it
function createSession(userId) {
  const token = crypto.randomUUID();
  sessions[token] = userId;
  return token;
}

// Find which user a token belongs to (undefined if not logged in)
function getUserIdFromToken(token) {
  return sessions[token];
}

// Forget a token (used for logout)
function deleteSession(token) {
  delete sessions[token];
}

module.exports = { createSession, getUserIdFromToken, deleteSession };
