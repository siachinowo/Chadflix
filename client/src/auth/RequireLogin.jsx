// RequireLogin.jsx
// Wrap a page in this to block it until the user is logged in.
// Example in App.jsx:  <RequireLogin><HomePage /></RequireLogin>

import { Navigate } from 'react-router-dom';

function RequireLogin({ children }) {
  const token = localStorage.getItem('token');

  // No token saved = not logged in, so send them to the login page
  if (!token) {
    return <Navigate to="/login" />;
  }

  // Logged in: show the page that was wrapped
  return children;
}

export default RequireLogin;
