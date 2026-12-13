// requireLogin.js
// "Middleware" is a function that runs BEFORE a route.
// This one blocks the request if the user is not logged in.
// Every section uses it like this:
//   router.get('/', requireLogin, (req, res) => { ... req.userId ... })

const { getUserIdFromToken } = require('./sessions');

function requireLogin(req, res, next) {
  // The browser sends a header like: Authorization: Bearer <token>
  const header = req.headers.authorization || '';
  const token = header.replace('Bearer ', '');

  const userId = getUserIdFromToken(token);
  if (!userId) {
    // 401 means "not logged in"
    return res.status(401).json({ error: 'Please log in first' });
  }

  // Save these on the request so the route can use them
  req.userId = userId;
  req.token = token;

  // Go on to the actual route
  next();
}

module.exports = requireLogin;
