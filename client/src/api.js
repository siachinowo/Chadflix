// api.js
// One helper that every section uses to talk to the backend.
// It adds the login token and turns the answer into JavaScript.
//
// Examples:
//   const movies = await apiFetch('/movies');
//   await apiFetch('/watchlist', { method: 'POST', body: { profileId, movieId } });

export async function apiFetch(path, options = {}) {
  const token = localStorage.getItem('token');

  const response = await fetch('/api' + path, {
    method: options.method || 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + token,
    },
    // Only send a body if we have one (GET requests have none)
    body: options.body ? JSON.stringify(options.body) : undefined,
  });

  const data = await response.json();

  // 401 = our login is not valid anymore (for example the server restarted).
  // Forget the token and go back to the login page.
  if (response.status === 401) {
    localStorage.removeItem('token');
    window.location.href = '/login';
  }

  // Any other error: throw it so the page can show data.error to the user
  if (!response.ok) {
    throw new Error(data.error || 'Something went wrong');
  }

  return data;
}
