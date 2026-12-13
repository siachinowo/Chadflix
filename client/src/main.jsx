// main.jsx
// The very first file React runs. It puts <App /> inside <div id="root"> in index.html.

import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    {/* BrowserRouter lets us have different pages with different URLs */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);
