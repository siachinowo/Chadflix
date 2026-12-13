// SignupPage.jsx
// A plain sign up form. Almost the same as LoginPage, but calls /auth/signup.

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { apiFetch } from '../api';

function SignupPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    try {
      const data = await apiFetch('/auth/signup', {
        method: 'POST',
        body: { email: email, password: password },
      });
      // Signing up also logs you in
      localStorage.setItem('token', data.token);
      navigate('/');
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div>
      <h1>Sign up</h1>
      <form onSubmit={handleSubmit}>
        <p>
          <label>
            Email:{' '}
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
        </p>
        <p>
          <label>
            Password (at least 6 characters):{' '}
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>
        </p>
        <button type="submit">Create account</button>
      </form>

      {error && <p>Error: {error}</p>}

      <p>
        Already have an account? <Link to="/login">Log in</Link>
      </p>
    </div>
  );
}

export default SignupPage;
