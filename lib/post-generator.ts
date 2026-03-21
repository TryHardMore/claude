import Anthropic from "@anthropic-ai/sdk";
import { NewsArticle } from "./types";

const EXAMPLE_POST = `🚨 Perplexity built their own OpenClaw

And they've hit the jackpot.

OpenClaw got suspended by Google this week.

219,000 GitHub stars. Ended. Just like that.

And then BOOM...

Perplexity launched Perplexity Computer.

Perplexity Computer has:

→ 19 AI models working in parallel.
→ Claude for reasoning. Gemini for research.
→ 17 other models handling everything else.

All in one browser. No local setup. No terms of service drama. No Google pulling the plug.

It can:
→ Research and analyze
→ Design, code and deploy web apps
→ Connect to Google Workspace, Slack and GitHub
→ Handle files with persistent memory
→ Run autonomously in the cloud while you sleep

OpenClaw ran locally on your machine.

Perplexity Computer runs in the cloud on 19 models simultaneously.

OpenClaw got suspended the same week Perplexity shipped its replacement.

Timing is KEY in any successful business.`;

export async function generateLinkedInPost(article: NewsArticle): Promise<string> {
  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    throw new Error("ANTHROPIC_API_KEY is not set");
  }

  const client = new Anthropic({ apiKey });

  const prompt = `You are a LinkedIn thought leader who writes viral tech posts.

Here is an example of a high-performing LinkedIn post format:

${EXAMPLE_POST}

---

Now write a similar LinkedIn post about this tech/AI news story:

Title: ${article.title}
URL: ${article.url}
Source: ${article.source === "hackernews" ? "Hacker News" : `Reddit r/${article.subreddit}`}

Rules:
- Start with a bold hook (emoji + shocking statement)
- Use short punchy sentences and line breaks
- Include bullet points with → arrows for key features/facts
- Build tension and contrast (old vs new, problem vs solution)
- End with a punchy insight or lesson
- Keep it under 300 words
- Make it feel urgent and exciting
- Do NOT include any hashtags
- Do NOT start with "I"
- Return ONLY the post text, nothing else`;

  const message = await client.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 600,
    messages: [{ role: "user", content: prompt }],
  });

  const content = message.content[0];
  if (content.type !== "text") throw new Error("Unexpected response type from Claude");
  return content.text.trim();
}
