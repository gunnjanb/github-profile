import { useState } from 'react';
import SearchBar from './components/SearchBar';
import ProfileCard from './components/ProfileCard';
import StatsGrid from './components/StatsGrid';
import LanguageChart from './components/LanguageChart';
import TopRepos from './components/TopRepos';
import RecentActivity from './components/RecentActivity';
import './App.css';

function App() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleSearch(input) {
    setLoading(true);
    setError(null);
    setData(null);

    try {
      const res = await fetch(`/api/profile/${encodeURIComponent(input)}`);
      const json = await res.json();

      if (!res.ok) {
        throw new Error(json.error || 'Failed to fetch profile');
      }

      setData(json);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1 className="logo">
            <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
            </svg>
            GitHub Stats
          </h1>
          <p className="tagline">Explore any public GitHub profile — no login required</p>
        </div>
      </header>

      <main className="main">
        <SearchBar onSearch={handleSearch} loading={loading} />

        {error && (
          <div className="error-banner" role="alert">
            {error}
          </div>
        )}

        {loading && (
          <div className="loading">
            <div className="spinner" />
            <p>Fetching profile data…</p>
          </div>
        )}

        {data && !loading && (
          <div className="results">
            <ProfileCard profile={data.profile} />
            <StatsGrid stats={data.stats} profile={data.profile} />
            <div className="grid-two">
              <LanguageChart languages={data.languages} />
              <RecentActivity activity={data.recentActivity} />
            </div>
            <TopRepos repos={data.topRepos} />
          </div>
        )}

        {!data && !loading && !error && (
          <div className="empty-state">
            <p>Enter a GitHub username or profile URL to get started</p>
            <div className="examples">
              <span>Try:</span>
              <button type="button" onClick={() => handleSearch('torvalds')}>torvalds</button>
              <button type="button" onClick={() => handleSearch('https://github.com/octocat')}>octocat</button>
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>Data from GitHub Public API 뿯½ No authentication required</p>
      </footer>
    </div>
  );
}

export default App;
