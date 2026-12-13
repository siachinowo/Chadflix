// LoginPage.jsx
// A plain login form (no styling yet, we wait for the wireframes).

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiFetch } from '../api';

function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function handleSubmit(event) {
    // Stop the browser from reloading the page
    event.preventDefault();
    setError('');

    try {
      const data = await apiFetch('/auth/login', {
        method: 'POST',
        body: { email: email, password: password },
      });
      // Save the token so we stay logged in
      localStorage.setItem('token', data.token);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h1>Log in</h1>
      <form onSubmit={handleSubmit}>
        <p>
          <label>
            Email:{' '}
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
        </p>
        <p>
          <label>
            Password:{' '}
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
        </p>
        <button type="submit">Log in</button>
      </form>

      {/* Only show the error if there is one */}
      {error && <p>Error: {error}</p>}

      <p>
        No account yet? <Link to="/signup">Sign up</Link>
      </p>
    </div>
  );
}

export default LoginPage;
