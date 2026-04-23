const fs = require('fs');
const path = require('path');
const os = require('os');

const CONFIG_DIR = path.join(os.homedir(), '.social-monitor');
const CONFIG_FILE = path.join(CONFIG_DIR, 'config.json');

function load() {
  if (!fs.existsSync(CONFIG_FILE)) return {};
  try {
    return JSON.parse(fs.readFileSync(CONFIG_FILE, 'utf8'));
  } catch {
    return {};
  }
}

function save(cfg) {
  fs.mkdirSync(CONFIG_DIR, { recursive: true });
  fs.writeFileSync(CONFIG_FILE, JSON.stringify(cfg, null, 2));
}

function saveEndpoint(platformKey, endpointData) {
  const cfg = load();
  cfg.endpoints = cfg.endpoints ?? {};
  cfg.endpoints[platformKey] = endpointData;
  save(cfg);
}

module.exports = { load, save, saveEndpoint, CONFIG_DIR, CONFIG_FILE };
