import './LanguageChart.css';

const COLORS = [
  '#3b82f6', '#22c55e', '#f59e0b', '#ef4444', '#8b5cf6',
  '#ec4899', '#06b6d4', '#84cc16', '#f97316', '#6366f1',
];

export default function LanguageChart({ languages }) {
  const total = languages.reduce((sum, l) => sum + l.count, 0);

  if (languages.length === 0) {
    return (
      <div className="panel">
        <h3 className="panel-title">Top Languages</h3>
        <p className="panel-empty">No language data available</p>
      </div>
    );
  }

  return (
    <div className="panel">
      <h3 className="panel-title">Top Languages</h3>
      <div className="lang-bar">
        {languages.slice(0, 8).map((lang, i) => (
          <div
            key={lang.name}
            className="lang-segment"
            style={{
              width: `${(lang.count / total) * 100}%`,
              backgroundColor: COLORS[i % COLORS.length],
            }}
            title={`${lang.name}: ${lang.count} repos`}
          />
        ))}
      </div>
      <ul className="lang-list">
        {languages.slice(0, 8).map((lang, i) => (
          <li key={lang.name} className="lang-item">
            <span
              className="lang-dot"
              style={{ backgroundColor: COLORS[i % COLORS.length] }}
            />
            <span className="lang-name">{lang.name}</span>
            <span className="lang-count">{lang.count}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
