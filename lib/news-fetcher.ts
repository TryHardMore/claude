import { NewsArticle } from "./types";

const AI_TECH_KEYWORDS = [
  "ai", "artificial intelligence", "machine learning", "llm", "gpt", "claude",
  "gemini", "openai", "anthropic", "deepmind", "neural", "model", "chatbot",
  "automation", "robotics", "tech", "startup", "saas", "software", "developer",
  "crypto", "blockchain", "quantum", "chip", "gpu", "nvidia", "apple", "google",
  "microsoft", "meta", "amazon", "open source", "cloud", "cybersecurity",
];

function isRelevant(title: string): boolean {
  const lower = title.toLowerCase();
  return AI_TECH_KEYWORDS.some((kw) => lower.includes(kw));
}

async function fetchHackerNews(limit = 10): Promise<NewsArticle[]> {
  const topStoriesUrl = "https://hacker-news.firebaseio.com/v0/topstories.json";
  const res = await fetch(topStoriesUrl, { next: { revalidate: 0 } });
  const ids: number[] = await res.json();

  const articles: NewsArticle[] = [];
  const now = new Date().toISOString();

  for (const id of ids.slice(0, 60)) {
    if (articles.length >= limit) break;
    try {
      const storyRes = await fetch(
        `https://hacker-news.firebaseio.com/v0/item/${id}.json`,
        { next: { revalidate: 0 } }
      );
      const story = await storyRes.json();
      if (!story || story.type !== "story" || !story.url || !story.title) continue;
      if (!isRelevant(story.title)) continue;
      articles.push({
        id: `hn-${story.id}`,
        title: story.title,
        url: story.url,
        source: "hackernews",
        score: story.score ?? 0,
        fetchedAt: now,
      });
    } catch {
      // skip individual story failures
    }
  }

  return articles;
}

async function fetchReddit(limit = 10): Promise<NewsArticle[]> {
  const subreddits = ["technology", "artificial", "MachineLearning", "singularity"];
  const articles: NewsArticle[] = [];
  const now = new Date().toISOString();

  for (const subreddit of subreddits) {
    if (articles.length >= limit) break;
    try {
      const res = await fetch(
        `https://www.reddit.com/r/${subreddit}/hot.json?limit=15`,
        {
          headers: { "User-Agent": "news-aggregator-bot/1.0" },
          next: { revalidate: 0 },
        }
      );
      const data = await res.json();
      const posts = data?.data?.children ?? [];
      for (const post of posts) {
        if (articles.length >= limit) break;
        const p = post.data;
        if (p.stickied || !p.url || !p.title || p.is_self) continue;
        if (!isRelevant(p.title)) continue;
        articles.push({
          id: `reddit-${p.id}`,
          title: p.title,
          url: p.url,
          source: "reddit",
          subreddit,
          score: p.score ?? 0,
          fetchedAt: now,
        });
      }
    } catch {
      // skip subreddit failures
    }
  }

  return articles;
}

export async function fetchTopTechAINews(totalLimit = 5): Promise<NewsArticle[]> {
  const perSource = Math.ceil(totalLimit / 2);
  const [hnArticles, redditArticles] = await Promise.all([
    fetchHackerNews(perSource),
    fetchReddit(perSource),
  ]);

  const combined = [...hnArticles, ...redditArticles];

  // Deduplicate by title similarity (simple: exact title match)
  const seen = new Set<string>();
  const unique: NewsArticle[] = [];
  for (const article of combined) {
    const key = article.title.toLowerCase().slice(0, 60);
    if (!seen.has(key)) {
      seen.add(key);
      unique.push(article);
    }
  }

  return unique.sort((a, b) => b.score - a.score).slice(0, totalLimit);
}
