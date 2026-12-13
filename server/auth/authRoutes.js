// authRoutes.js
// Sign up, log in, log out, and "who am I?"
// All of these are under /api/auth (see index.js)

const express = require('express');
const crypto = require('crypto');
const db = require('../db');
const { hashPassword, checkPassword } = require('./password');
const { createSession, deleteSession } = require('./sessions');
const requireLogin = require('./requireLogin');

const router = express.Router();

// Remove the password hash before sending a user to the browser
function safeUser(user) {
  return {
    id: user.id,
    email: user.email,
    plan: user.plan,
    createdAt: user.createdAt,
  };
}

// POST /api/auth/signup   body: { email, password }
router.post('/signup', async (req, res) => {
  const email = (req.body.email || '').trim().toLowerCase();
  const password = req.body.password || '';

  if (!email.includes('@')) {
    return res.status(400).json({ error: 'Please enter a valid email' });
  }
  if (password.length < 6) {
    return res.status(400).json({ error: 'Password must be at least 6 characters' });
  }

  // Check that nobody already uses this email
  const existing = await db.execute({
    sql: 'SELECT id FROM users WHERE email = ?',
    args: [email],
  });
  if (existing.rows.length > 0) {
    return res.status(400).json({ error: 'That email is already signed up' });
  }

  // This is the agreed "user" shape (see README)
  const newUser = {
    id: crypto.randomUUID(),
    email: email,
    passwordHash: hashPassword(password),
    plan: 'free', // everyone starts on the free plan (with ads)
    createdAt: new Date().toISOString(),
  };

  // Save the new user as a new row in the users table
  await db.execute({
    sql: 'INSERT INTO users (id, email, passwordHash, plan, createdAt) VALUES (?, ?, ?, ?, ?)',
    args: [newUser.id, newUser.email, newUser.passwordHash, newUser.plan, newUser.createdAt],
  });

  // Log them in straight away
  const token = createSession(newUser.id);
  res.json({ token: token, user: safeUser(newUser) });
});

// POST /api/auth/login   body: { email, password }
router.post('/login', async (req, res) => {
  const email = (req.body.email || '').trim().toLowerCase();
  const password = req.body.password || '';

  const result = await db.execute({
    sql: 'SELECT * FROM users WHERE email = ?',
    args: [email],
  });
  const user = result.rows[0]; // undefined if no user has this email

  // Same message for both cases, so nobody can guess which emails exist
  if (!user || !checkPassword(password, user.passwordHash)) {
    return res.status(400).json({ error: 'Wrong email or password' });
  }

  const token = createSession(user.id);
  res.json({ token: token, user: safeUser(user) });
});

// POST /api/auth/logout
router.post('/logout', requireLogin, (req, res) => {
  deleteSession(req.token);
  res.json({ message: 'Logged out' });
});

// GET /api/auth/me   -> the logged in user
router.get('/me', requireLogin, async (req, res) => {
  const result = await db.execute({
    sql: 'SELECT * FROM users WHERE id = ?',
    args: [req.userId],
  });
  const user = result.rows[0];
  if (!user) {
    return res.status(404).json({ error: 'User not found' });
  }
  res.json(safeUser(user));
});

module.exports = router;
