const { PLATFORMS } = require('./platforms');

const FOUR_WEEKS_MS = 28 * 24 * 60 * 60 * 1000;

function scorePost(post) {
  const { likes = 0, comments = 0, shares = 0, views = 0, saves = 0 } = post.metrics;
  // Comments and shares signal real engagement more than passive likes
  return likes * 1 + comments * 3 + shares * 5 + saves * 2 + views * 0.01;
}

function filterRecent(posts) {
  const cutoff = Date.now() - FOUR_WEEKS_MS;
  return posts.filter((p) => {
    if (!p.publishedAt) return true;
    return new Date(p.publishedAt).getTime() >= cutoff;
  });
}

function analyzeByPlatform(postsByPlatform, topN = 5) {
  const results = {};
  for (const [platform, posts] of Object.entries(postsByPlatform)) {
    const recent = filterRecent(posts);
    const scored = recent.map((p) => ({ ...p, score: scorePost(p) }));
    results[platform] = scored.sort((a, b) => b.score - a.score).slice(0, topN);
  }
  return results;
}

function summarize(topPostsByPlatform) {
  const lines = ['## Performance Summary (Last 4 Weeks)\n'];

  for (const [platform, posts] of Object.entries(topPostsByPlatform)) {
    const name = PLATFORMS[platform]?.name ?? platform;
    lines.push(`### ${name}`);

    if (!posts.length) {
      lines.push('_No data_\n');
      continue;
    }

    lines.push('| # | Preview | Likes | Comments | Shares | Views | Score |');
    lines.push('|---|---------|-------|----------|--------|-------|-------|');

    posts.forEach((p, i) => {
      const preview = p.text.slice(0, 60).replace(/\n/g, ' ') + (p.text.length > 60 ? '…' : '');
      const { likes = 0, comments = 0, shares = 0, views = 0 } = p.metrics;
      const fmt = (n) => Number(n).toLocaleString();
      lines.push(
        `| ${i + 1} | ${preview} | ${fmt(likes)} | ${fmt(comments)} | ${fmt(shares)} | ${fmt(views)} | ${fmt(Math.round(p.score))} |`
      );
    });
    lines.push('');
  }

  return lines.join('\n');
}

module.exports = { analyzeByPlatform, summarize, scorePost };
