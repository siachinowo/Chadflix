// LogoutButton.jsx
// Tells the server to forget our token, then clears everything we saved.

import { useNavigate } from 'react-router-dom';
import { apiFetch } from '../api';

function LogoutButton() {
  const navigate = useNavigate();

  async function handleLogout() {
    try {
      await apiFetch('/auth/logout', { method: 'POST' });
    } catch (err) {
      // Even if the server call fails, we still log out in the browser
    }
    // Removes the token AND anything other sections saved (like the chosen profile)
    localStorage.clear();
    navigate('/login');
  }

  return <button onClick={handleLogout}>Log out</button>;
}

export default LogoutButton;
