import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 3001;
const GITHUB_API = 'https://api.github.com';

app.use(cors());
app.use(express.json());

function extractUsername(input) {
  const trimmed = input.trim();
  if (!trimmed) return null;

  try {
    if (trimmed.includes('github.com')) {
      const url = new URL(trimmed.startsWith('http') ? trimmed : `https://${trimmed}`);
      const parts = url.pathname.split('/').filter(Boolean);
      return parts[0] || null;
    }
  } catch {
    return null;
  }

  return trimmed.replace(/^@/, '');
}

async function fetchGitHub(path) {
  const res = await fetch(`${GITHUB_API}${path}`, {
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'github-profile-app',
    },
  });

  if (res.status === 404) {
    const err = new Error('User not found');
    err.status = 404;
    throw err;
  }

  if (!res.ok) {
    const err = new Error(`GitHub API error: ${res.status}`);
    err.status = res.status;
    throw err;
  }

  return res.json();
}

function aggregateLanguages(repos) {
  const languages = {};

  for (const repo of repos) {
    if (repo.fork || !repo.language) continue;
    languages[repo.language] = (languages[repo.language] || 0) + 1;
  }

  return Object.entries(languages)
    .sort((a, b) => b[1] - a[1])
    .map(([name, count]) => ({ name, count }));
}

function computeRepoStats(repos) {
  const publicRepos = repos.filter((r) => !r.private);
  const totalStars = publicRepos.reduce((sum, r) => sum + r.stargazers_count, 0);
  const totalForks = publicRepos.reduce((sum, r) => sum + r.forks_count, 0);
  const totalWatchers = publicRepos.reduce((sum, r) => sum + r.watchers_count, 0);

  const topRepos = [...publicRepos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 6)
    .map((r) => ({
      name: r.name,
      description: r.description,
      stars: r.stargazers_count,
      forks: r.forks_count,
      language: r.language,
      url: r.html_url,
      updatedAt: r.updated_at,
    }));

  return { totalStars, totalForks, totalWatchers, topRepos, repoCount: publicRepos.length };
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.get('/api/profile/:username', async (req, res) => {
  try {
    const username = extractUsername(req.params.username);
    if (!username) {
      return res.status(400).json({ error: 'Invalid username or URL' });
    }

    const [user, repos, events] = await Promise.all([
      fetchGitHub(`/users/${username}`),
      fetchGitHub(`/users/${username}/repos?per_page=100&sort=updated`),
      fetchGitHub(`/users/${username}/events/public?per_page=30`),
    ]);

    const repoStats = computeRepoStats(repos);
    const languages = aggregateLanguages(repos);

    const recentActivity = events.slice(0, 10).map((e) => ({
      type: e.type.replace('Event', ''),
      repo: e.repo?.name || null,
      createdAt: e.created_at,
    }));

    res.json({
      profile: {
        username: user.login,
        name: user.name,
        avatar: user.avatar_url,
        bio: user.bio,
        location: user.location,
        company: user.company,
        blog: user.blog,
        twitter: user.twitter_username,
        followers: user.followers,
        following: user.following,
        publicRepos: user.public_repos,
        publicGists: user.public_gists,
        createdAt: user.created_at,
        profileUrl: user.html_url,
      },
      stats: {
        totalStars: repoStats.totalStars,
        totalForks: repoStats.totalForks,
        totalWatchers: repoStats.totalWatchers,
        repoCount: repoStats.repoCount,
      },
      languages,
      topRepos: repoStats.topRepos,
      recentActivity,
    });
  } catch (err) {
    const status = err.status || 500;
    res.status(status).json({ error: err.message || 'Something went wrong' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
