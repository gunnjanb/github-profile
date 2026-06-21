import './StatsGrid.css';

const statItems = (stats, profile) => [
  { label: 'Public Repos', value: stats.repoCount },
  { label: 'Total Stars', value: stats.totalStars },
  { label: 'Total Forks', value: stats.totalForks },
  { label: 'Followers', value: profile.followers },
  { label: 'Following', value: profile.following },
  { label: 'Public Gists', value: profile.publicGists },
];

function formatNumber(n) {
  if (n >= 1000) return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k`;
  return n.toLocaleString();
}

export default function StatsGrid({ stats, profile }) {
  return (
    <div className="stats-grid">
      {statItems(stats, profile).map((item) => (
        <div key={item.label} className="stat-card">
          <span className="stat-value">{formatNumber(item.value)}</span>
          <span className="stat-label">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
