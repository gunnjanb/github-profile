import './TopRepos.css';

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function TopRepos({ repos }) {
  if (repos.length === 0) {
    return (
      <div className="panel">
        <h3 className="panel-title">Top Repositories</h3>
        <p className="panel-empty">No public repositories found</p>
      </div>
    );
  }

  return (
    <div className="panel repos-panel">
      <h3 className="panel-title">Top Repositories</h3>
      <div className="repos-grid">
        {repos.map((repo) => (
          <a
            key={repo.name}
            className="repo-card"
            href={repo.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="repo-header">
              <span className="repo-name">{repo.name}</span>
              {repo.language && (
                <span className="repo-lang">
                  <span className="repo-lang-dot" />
                  {repo.language}
                </span>
              )}
            </div>
            {repo.description && (
              <p className="repo-desc">{repo.description}</p>
            )}
            <div className="repo-footer">
              <span className="repo-stat">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" /></svg>
                {repo.stars}
              </span>
              <span className="repo-stat">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="18" r="3" /><circle cx="6" cy="6" r="3" /><circle cx="18" cy="6" r="3" /><path d="M6 9v3a3 3 0 0 0 6 0V9" /><path d="M18 9v3a3 3 0 0 0 6 0V9" /></svg>
                {repo.forks}
              </span>
              <span className="repo-updated">Updated {formatDate(repo.updatedAt)}</span>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}
