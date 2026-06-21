import './RecentActivity.css';

const TYPE_LABELS = {
  Push: 'Pushed to',
  Create: 'Created',
  Delete: 'Deleted',
  Fork: 'Forked',
  Watch: 'Starred',
  Issues: 'Opened issue in',
  PullRequest: 'Opened PR in',
  PullRequestReview: 'Reviewed PR in',
};

function timeAgo(dateStr) {
  const seconds = Math.floor((Date.now() - new Date(dateStr)) / 1000);
  if (seconds < 60) return 'just now';
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

export default function RecentActivity({ activity }) {
  if (activity.length === 0) {
    return (
      <div className="panel">
        <h3 className="panel-title">Recent Activity</h3>
        <p className="panel-empty">No recent public activity</p>
      </div>
    );
  }

  return (
    <div className="panel">
      <h3 className="panel-title">Recent Activity</h3>
      <ul className="activity-list">
        {activity.map((item, i) => (
          <li key={i} className="activity-item">
            <span className="activity-type">
              {TYPE_LABELS[item.type] || item.type}
            </span>
            {item.repo && (
              <a
                className="activity-repo"
                href={`https://github.com/${item.repo}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.repo.split('/')[1]}
              </a>
            )}
            <span className="activity-time">{timeAgo(item.createdAt)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
