const monid = require('./monid');
const { PLATFORMS } = require('./platforms');
const config = require('./config');

// Map user handle to the right input parameters based on inspected schema
function buildInput(schema, handle, platformKey) {
  const body = {};
  const bodyDef = schema.input?.body ?? {};
  const platform = PLATFORMS[platformKey];
  const url = platform.handleToUrl(handle);
  const bareHandle = handle.replace('@', '');

  // Priority-ordered field mappings
  const mappings = [
    { fields: ['startUrls', 'profileUrls', 'pageUrls', 'urls'], value: [{ url }] },
    { fields: ['startUrl', 'profileUrl', 'pageUrl', 'channelUrl', 'url'], value: url },
    { fields: ['twitterHandles', 'usernames', 'handles', 'profileNames'], value: [bareHandle] },
    {
      fields: ['username', 'handle', 'userId', 'channelId', 'screenName', 'profileName', 'actorInput'],
      value: bareHandle,
    },
    { fields: ['searchTerms', 'queries'], value: [`from:${bareHandle}`] },
  ];

  for (const { fields, value } of mappings) {
    const match = fields.find((f) => bodyDef[f] !== undefined);
    if (match) {
      body[match] = value;
      break;
    }
  }

  // If no field matched, fall back to setting the first body field
  if (!Object.keys(body).length) {
    const firstField = Object.keys(bodyDef)[0];
    if (firstField) body[firstField] = bareHandle;
  }

  // Add result limit
  const limitFields = ['maxItems', 'maxResults', 'limit', 'resultsLimit', 'maxPosts', 'maxVideos', 'count', 'numberOfItems'];
  const limitMatch = limitFields.find((f) => bodyDef[f] !== undefined);
  if (limitMatch) body[limitMatch] = 50;

  // Add date filter (4 weeks back)
  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - 28);
  const dateStr = cutoff.toISOString().split('T')[0];
  const dateFields = ['dateFrom', 'fromDate', 'since', 'startDate', 'publishedAfter', 'afterDate', 'from', 'newerThan'];
  const dateMatch = dateFields.find((f) => bodyDef[f] !== undefined);
  if (dateMatch) body[dateMatch] = dateStr;

  return Object.keys(body).length ? { body } : {};
}

async function discoverEndpoint(platformKey) {
  const platform = PLATFORMS[platformKey];
  console.log(`  Discovering ${platform.name} endpoint...`);

  const results = await monid.discover(platform.discoveryQuery, { limit: 5 });
  if (!results?.length) throw new Error(`No endpoints found for ${platform.name}`);

  // Prefer verified, then sort by score
  const sorted = [...results].sort((a, b) => {
    if (a.verified !== b.verified) return a.verified ? -1 : 1;
    return (b.score ?? 0) - (a.score ?? 0);
  });

  const best = sorted[0];
  console.log(
    `  Found: ${best.provider}${best.endpoint} (score: ${(best.score ?? 0).toFixed(2)}${best.verified ? ', verified ✓' : ''})`
  );

  console.log(`  Inspecting schema...`);
  const schema = await monid.inspect(best.provider, best.endpoint);

  return {
    provider: best.provider,
    endpoint: best.endpoint,
    schema,
    cachedAt: new Date().toISOString(),
  };
}

async function getEndpoint(platformKey, { forceRefresh = false } = {}) {
  const cfg = config.load();
  const cached = cfg.endpoints?.[platformKey];

  if (!forceRefresh && cached?.cachedAt) {
    const ageMs = Date.now() - new Date(cached.cachedAt).getTime();
    if (ageMs < 7 * 24 * 60 * 60 * 1000) return cached;
  }

  const endpoint = await discoverEndpoint(platformKey);
  config.saveEndpoint(platformKey, endpoint);
  return endpoint;
}

module.exports = { getEndpoint, buildInput };
