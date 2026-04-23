const { exec } = require('child_process');
const { promisify } = require('util');
const fs = require('fs');
const path = require('path');
const os = require('os');

const execAsync = promisify(exec);

async function runCmd(cmd) {
  const { stdout, stderr } = await execAsync(cmd, {
    maxBuffer: 50 * 1024 * 1024,
    env: { ...process.env, NO_COLOR: '1' },
  });
  const raw = (stdout || '').trim();
  if (!raw) throw new Error(stderr || 'Empty response from monid');
  return JSON.parse(raw);
}

async function discover(query, { limit = 5, minScore } = {}) {
  let cmd = `monid discover -q ${JSON.stringify(query)} -l ${limit} --json`;
  if (minScore != null) cmd += ` -s ${minScore}`;
  return runCmd(cmd);
}

async function inspect(provider, endpoint) {
  return runCmd(
    `monid inspect -p ${JSON.stringify(provider)} -e ${JSON.stringify(endpoint)} --json`
  );
}

async function startRun(provider, endpoint, { body, query, pathParams } = {}) {
  const parts = [
    `monid run -p ${JSON.stringify(provider)} -e ${JSON.stringify(endpoint)}`,
  ];

  if (body && Object.keys(body).length) {
    const tmpFile = path.join(os.tmpdir(), `monid-body-${Date.now()}.json`);
    fs.writeFileSync(tmpFile, JSON.stringify(body));
    parts.push(`-f ${tmpFile}`);
  }
  if (query && Object.keys(query).length) {
    parts.push(`--query '${JSON.stringify(query)}'`);
  }
  if (pathParams && Object.keys(pathParams).length) {
    parts.push(`--path '${JSON.stringify(pathParams)}'`);
  }
  parts.push('--json');

  return runCmd(parts.join(' '));
}

async function getRun(runId) {
  return runCmd(`monid runs get -r ${runId} --json`);
}

async function pollRun(runId, { timeoutMs = 120000, onStatus } = {}) {
  const start = Date.now();
  let delay = 5000;

  while (Date.now() - start < timeoutMs) {
    const result = await getRun(runId);
    if (onStatus) onStatus(result.status);
    if (result.status === 'COMPLETED') return result;
    if (result.status === 'FAILED') {
      throw new Error(
        `Run ${runId} failed: ${JSON.stringify(result.error ?? result.message ?? 'unknown')}`
      );
    }
    await new Promise((r) => setTimeout(r, delay));
    delay = Math.min(delay * 1.5, 15000);
  }
  throw new Error(`Run ${runId} timed out after ${timeoutMs / 1000}s`);
}

module.exports = { discover, inspect, startRun, pollRun, getRun };
