const Anthropic = require('@anthropic-ai/sdk');
const { PLATFORMS } = require('./platforms');
const config = require('./config');

const SYSTEM_PROMPT = `You are a LinkedIn content strategist with deep expertise in cross-platform content performance analysis.

Your task: analyze the best-performing content from other social media platforms and create tailored LinkedIn post recommendations that adapt the winning patterns for a professional LinkedIn audience.

LinkedIn performance principles:
- The first line (hook) must stop the scroll — use curiosity, a bold claim, a relatable observation, or an unexpected stat
- Short paragraphs (1-3 lines max) with line breaks for readability
- Best-performing formats: personal stories with a lesson, contrarian takes, practical how-to insights, industry observations, data-backed claims
- End with a question or clear takeaway to drive comments
- Professional but conversational — not corporate-speak
- Optimal length: 150-300 words for most posts
- 3-5 relevant hashtags at the end on a new line`;

async function generateRecommendations(topPostsByPlatform) {
  const cfg = config.load();
  if (!cfg.anthropicApiKey) {
    throw new Error('Anthropic API key not configured. Run: node index.js setup');
  }

  const client = new Anthropic({ apiKey: cfg.anthropicApiKey });

  const platformSections = Object.entries(topPostsByPlatform)
    .filter(([, posts]) => posts.length > 0)
    .map(([platformKey, posts]) => {
      const name = PLATFORMS[platformKey]?.name ?? platformKey;
      const postList = posts
        .map((p, i) => {
          const text = p.text.slice(0, 300);
          const { likes = 0, comments = 0, shares = 0, views = 0, saves = 0 } = p.metrics;
          const metricsStr = [
            likes && `${Number(likes).toLocaleString()} likes`,
            comments && `${Number(comments).toLocaleString()} comments`,
            shares && `${Number(shares).toLocaleString()} shares`,
            views && `${Number(views).toLocaleString()} views`,
            saves && `${Number(saves).toLocaleString()} saves`,
          ]
            .filter(Boolean)
            .join(', ');
          return `  Post ${i + 1}: "${text}"\n  Metrics: ${metricsStr || 'N/A'}\n  Score: ${Math.round(p.score)}`;
        })
        .join('\n\n');
      return `**${name} Top Posts:**\n${postList}`;
    });

  if (!platformSections.length) {
    throw new Error('No post data available to generate recommendations');
  }

  const postsContext = platformSections.join('\n\n---\n\n');

  console.log('  Streaming recommendations from Claude...');
  process.stdout.write('  ');

  let fullText = '';

  const stream = await client.messages.stream({
    model: 'claude-opus-4-7',
    max_tokens: 3000,
    thinking: { type: 'adaptive' },
    system: [
      {
        type: 'text',
        text: SYSTEM_PROMPT,
        cache_control: { type: 'ephemeral' },
      },
    ],
    messages: [
      {
        role: 'user',
        content: `Here are the top performing posts from the last 4 weeks across my social media platforms:\n\n${postsContext}\n\nBased on the topics, formats, and content that drove the most engagement, generate 5 LinkedIn post ideas.\n\nFor each post idea:\n1. **Concept** — what this post is about and why it will resonate\n2. **Hook** — the exact opening line (write it as if ready to publish)\n3. **Content outline** — 3-4 bullet points covering what to include\n4. **Why it works on LinkedIn** — the specific insight about why this format/topic will perform\n5. **Hashtags** — 3-5 relevant hashtags\n\nFocus on the topics and emotional triggers that drove the highest engagement scores.`,
      },
    ],
  });

  for await (const event of stream) {
    if (
      event.type === 'content_block_delta' &&
      event.delta.type === 'text_delta'
    ) {
      process.stdout.write('.');
      fullText += event.delta.text;
    }
  }

  const final = await stream.finalMessage();
  process.stdout.write('\n');

  const { usage } = final;
  const cacheInfo = usage.cache_read_input_tokens
    ? ` (${usage.cache_read_input_tokens.toLocaleString()} tokens from cache)`
    : '';
  console.log(
    `  Tokens: ${usage.input_tokens.toLocaleString()} in, ${usage.output_tokens.toLocaleString()} out${cacheInfo}`
  );

  return fullText;
}

module.exports = { generateRecommendations };
