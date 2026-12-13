// App.jsx
// The list of all pages (routes) and the menu at the top.
//
// TEAM RULE: each person only ADDS lines under their own "Person X" comment.
// Do not move or rewrite other people's lines, so our merges do not clash.

import { Routes, Route, Link, Navigate } from 'react-router-dom';

// Person 1 (auth):
import LoginPage from './auth/LoginPage';
import SignupPage from './auth/SignupPage';
import RequireLogin from './auth/RequireLogin';
import LogoutButton from './auth/LogoutButton';

// Person 2 (movies):
import HomePage from './movies/HomePage'; // added by Person 2
import MovieDetailsPage from './movies/MovieDetailsPage'; // added by Person 2

// Person 3 (watching):
import PlayerPage from './player/PlayerPage'; // added by Person 3
import MyListPage from './watchlist/MyListPage'; // added by Person 3

// Person 4 (profiles and plans):
import ProfilesPage from './profiles/ProfilesPage'; // added by Person 4
import PlansPage from './billing/PlansPage'; // added by Person 4

function App() {
  return (
    <div>
      {/* Plain menu for now. It will be designed later from our wireframes. */}
      <nav>
        <strong>Chadflix</strong>{' '}
        {/* Person 2 (movies): */}
        <Link to="/browse">Browse</Link>{' '} {/* added by Person 2 */}

        {/* Person 3 (watching): */}
        <Link to="/my-list">My List</Link>{' '} {/* added by Person 3 */}

        {/* Person 4 (profiles and plans): */}
        <Link to="/profiles">Profiles</Link>{' '} {/* added by Person 4 */}
        <Link to="/plans">Plans</Link>{' '} {/* added by Person 4 */}

        {/* Person 1 (auth): */}
        <LogoutButton />
      </nav>
      <hr />

      <Routes>
        {/* Person 1 (auth): */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        {/* The start page sends you to the movie list */}
        <Route path="/" element={<Navigate to="/browse" />} />

        {/* Person 2 (movies): */}
        <Route path="/browse" element={<RequireLogin><HomePage /></RequireLogin>} /> {/* added by Person 2 */}
        <Route path="/movie/:id" element={<RequireLogin><MovieDetailsPage /></RequireLogin>} /> {/* added by Person 2 */}

        {/* Person 3 (watching): */}
        <Route path="/watch/:id" element={<RequireLogin><PlayerPage /></RequireLogin>} /> {/* added by Person 3 */}
        <Route path="/my-list" element={<RequireLogin><MyListPage /></RequireLogin>} /> {/* added by Person 3 */}

        {/* Person 4 (profiles and plans): */}
        <Route path="/profiles" element={<RequireLogin><ProfilesPage /></RequireLogin>} /> {/* added by Person 4 */}
        <Route path="/plans" element={<RequireLogin><PlansPage /></RequireLogin>} /> {/* added by Person 4 */}

        {/* Person 1 (auth): any other address shows this */}
        <Route path="*" element={<p>Page not found (or this section is not merged yet).</p>} />
      </Routes>
    </div>
  );
}

export default App;
