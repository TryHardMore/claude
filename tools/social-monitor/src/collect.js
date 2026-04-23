const monid = require('./monid');
const { PLATFORMS } = require('./platforms');
const { getEndpoint, buildInput } = require('./discover');
const config = require('./config');

async function collectPlatform(platformKey) {
  const cfg = config.load();
  const handle = cfg.profiles?.[platformKey];

  if (!handle) {
    console.log(`  Skipping ${PLATFORMS[platformKey].name} (not configured)`);
    return [];
  }

  const platform = PLATFORMS[platformKey];
  console.log(`\nCollecting ${platform.name} (@${handle})...`);

  const { provider, endpoint, schema } = await getEndpoint(platformKey);
  const input = buildInput(schema, handle, platformKey);

  console.log(`  Running ${provider}${endpoint}`);
  if (input.body) {
    const preview = JSON.stringify(input.body);
    console.log(`  Input: ${preview.length > 120 ? preview.slice(0, 120) + '…' : preview}`);
  }

  const { runId } = await monid.startRun(provider, endpoint, input);
  console.log(`  Run ID: ${runId}`);

  const result = await monid.pollRun(runId, {
    timeoutMs: 180000,
    onStatus: (s) => process.stdout.write(`\r  Status: ${s}        `),
  });
  process.stdout.write('\n');

  const rawPosts = result.output ?? result.data ?? result.results ?? [];
  const posts = rawPosts
    .map((raw) => {
      try {
        return { platform: platformKey, ...platform.normalizePost(raw) };
      } catch {
        return null;
      }
    })
    .filter(Boolean);

  if (result.cost?.value) console.log(`  Cost: $${result.cost.value.toFixed(4)}`);
  console.log(`  Got ${posts.length} posts`);

  return posts;
}

async function collectAll(platformKeys) {
  const results = {};

  for (const key of platformKeys) {
    try {
      results[key] = await collectPlatform(key);
    } catch (err) {
      console.error(`  Error collecting ${PLATFORMS[key].name}: ${err.message}`);
      results[key] = [];
    }
  }

  return results;
}

module.exports = { collectAll, collectPlatform };
