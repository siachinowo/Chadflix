// password.js
// We NEVER save a real password. We save a "hash" instead.
// A hash is a scrambled version that cannot be turned back into the password.
// We use "scrypt", which is built into Node, so we need no extra library.

const crypto = require('crypto');

// Turn a password into "salt:hash" so we can save it
function hashPassword(password) {
  // The salt is random text, so two people with the same password
  // still get different hashes
  const salt = crypto.randomBytes(16).toString('hex');
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return salt + ':' + hash;
}

// Check if a typed password matches the saved "salt:hash"
function checkPassword(password, savedValue) {
  const parts = savedValue.split(':');
  const salt = parts[0];
  const savedHash = parts[1];
  // Hash the typed password with the same salt and compare
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return hash === savedHash;
}

module.exports = { hashPassword, checkPassword };
