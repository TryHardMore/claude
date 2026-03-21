import { fetchTopTechAINews } from "./news-fetcher";
import { generateLinkedInPost } from "./post-generator";
import { appendPostsToDoc, isGoogleDocsConfigured } from "./google-docs";
import {
  setRunning,
  recordRunStart,
  updateRun,
  addPosts,
} from "./aggregator-store";
import { GeneratedPost } from "./types";

export async function runPipeline(): Promise<{ postsGenerated: number; publishedToDoc: boolean; error?: string }> {
  setRunning(true);
  const run = recordRunStart();

  try {
    // 1. Fetch news
    const articles = await fetchTopTechAINews(5);
    updateRun(run.id, { articlesFound: articles.length });

    // 2. Generate LinkedIn posts
    const posts: GeneratedPost[] = [];
    for (const article of articles) {
      try {
        const content = await generateLinkedInPost(article);
        posts.push({
          id: `post-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          article,
          linkedInContent: content,
          generatedAt: new Date().toISOString(),
          publishedToDoc: false,
        });
      } catch (err) {
        console.error(`Failed to generate post for "${article.title}":`, err);
      }
    }

    addPosts(posts);
    updateRun(run.id, { postsGenerated: posts.length });

    // 3. Publish to Google Docs (if configured)
    let publishedToDoc = false;
    if (isGoogleDocsConfigured() && posts.length > 0) {
      try {
        await appendPostsToDoc(posts);
        publishedToDoc = true;
        posts.forEach((p) => (p.publishedToDoc = true));
      } catch (err) {
        console.error("Failed to publish to Google Docs:", err);
      }
    }

    updateRun(run.id, {
      completedAt: new Date().toISOString(),
      publishedToDoc,
    });

    return { postsGenerated: posts.length, publishedToDoc };
  } catch (err) {
    const error = err instanceof Error ? err.message : String(err);
    updateRun(run.id, { completedAt: new Date().toISOString(), error });
    return { postsGenerated: 0, publishedToDoc: false, error };
  } finally {
    setRunning(false);
  }
}
