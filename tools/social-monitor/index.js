#!/usr/bin/env node
'use strict';

const { Command } = require('commander');
const readline = require('readline');
const path = require('path');
const fs = require('fs');
const os = require('os');

const config = require('./src/config');
const { PLATFORMS } = require('./src/platforms');
const { collectAll } = require('./src/collect');
const { analyzeByPlatform, summarize } = require('./src/analyze');
const { generateRecommendations } = require('./src/recommend');

const program = new Command();

program
  .name('social-monitor')
  .description('Track social media performance and get LinkedIn content recommendations')
  .version('1.0.0');

// ── setup ──────────────────────────────────────────────────────────────────────

program
  .command('setup')
  .description('Configure your social media profile handles and API keys')
  .action(async () => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    const ask = (q) => new Promise((r) => rl.question(q, r));

    const cfg = config.load();
    cfg.profiles = cfg.profiles ?? {};

    console.log('\n=== Social Monitor Setup ===\n');
    console.log('Enter your profile handle for each platform (press Enter to skip):\n');

    for (const [key, platform] of Object.entries(PLATFORMS)) {
      const current = cfg.profiles[key] ? ` [${cfg.profiles[key]}]` : '';
      const answer = await ask(`${platform.name} ${platform.handleHint}${current}: `);
      if (answer.trim()) cfg.profiles[key] = answer.trim();
    }

    const currentKey = cfg.anthropicApiKey ? ' [configured]' : '';
    const apiKey = await ask(
      `\nAnthropic API key (for LinkedIn recommendations)${currentKey}: `
    );
    if (apiKey.trim()) cfg.anthropicApiKey = apiKey.trim();

    config.save(cfg);
    rl.close();

    console.log('\n✓ Configuration saved to', config.CONFIG_FILE);
    console.log('\nConfigured platforms:');
    for (const [key, platform] of Object.entries(PLATFORMS)) {
      const handle = cfg.profiles[key];
      console.log(`  ${platform.name}: ${handle ?? 'not configured'}`);
    }
  });

// ── run ────────────────────────────────────────────────────────────────────────

program
  .command('run')
  .description('Collect data, analyze top performers, and generate LinkedIn recommendations')
  .option('--platforms <list>', 'Comma-separated platforms to run (default: all configured)')
  .option('--no-recommend', 'Skip LinkedIn recommendations')
  .option('--refresh-endpoints', 'Force re-discovery of Monid endpoints')
  .action(async (opts) => {
    const cfg = config.load();

    if (!cfg.profiles || !Object.values(cfg.profiles).some(Boolean)) {
      console.error('No profiles configured. Run: node index.js setup');
      process.exit(1);
    }

    let platforms = Object.keys(PLATFORMS).filter((k) => cfg.profiles[k]);
    if (opts.platforms) {
      platforms = opts.platforms
        .split(',')
        .map((p) => p.trim().toLowerCase())
        .filter((p) => PLATFORMS[p]);
    }

    if (!platforms.length) {
      console.error('No matching platforms found. Check your --platforms flag or run setup.');
      process.exit(1);
    }

    console.log('\n=== Social Monitor Run ===');
    console.log(`Platforms: ${platforms.map((p) => PLATFORMS[p].name).join(', ')}`);
    console.log('Period: last 4 weeks\n');

    // Step 1: Collect
    console.log('─── Step 1: Collecting data ───');
    const postsByPlatform = await collectAll(platforms);

    // Step 2: Analyze
    console.log('\n─── Step 2: Analyzing performance ───');
    const topPostsByPlatform = analyzeByPlatform(postsByPlatform);

    const totalPosts = Object.values(postsByPlatform).reduce((s, p) => s + p.length, 0);
    const totalTop = Object.values(topPostsByPlatform).reduce((s, p) => s + p.length, 0);
    console.log(
      `Analyzed ${totalPosts} total posts → ${totalTop} top performers identified`
    );

    // Step 3: Recommendations
    let recommendations = '';
    if (opts.recommend !== false) {
      if (!cfg.anthropicApiKey) {
        console.log('\n(Skipping recommendations — no Anthropic API key configured)');
        console.log('Add one with: node index.js setup');
      } else {
        console.log('\n─── Step 3: Generating LinkedIn recommendations ───');
        try {
          recommendations = await generateRecommendations(topPostsByPlatform);
        } catch (err) {
          console.error(`  Recommendation error: ${err.message}`);
        }
      }
    }

    // Save report
    const date = new Date().toISOString().split('T')[0];
    const reportDir = path.join(os.homedir(), '.social-monitor', 'reports');
    fs.mkdirSync(reportDir, { recursive: true });
    const reportPath = path.join(reportDir, `${date}.md`);

    const report = buildReport({ date, topPostsByPlatform, recommendations });
    fs.writeFileSync(reportPath, report);

    console.log('\n═══════════════════════════════════════\n');
    console.log(report);
    console.log(`\n✓ Report saved to: ${reportPath}`);
  });

// ── show ───────────────────────────────────────────────────────────────────────

program
  .command('show')
  .description('Print the most recent report')
  .action(() => {
    const reportDir = path.join(os.homedir(), '.social-monitor', 'reports');
    if (!fs.existsSync(reportDir)) {
      console.log('No reports yet. Run: node index.js run');
      return;
    }
    const files = fs.readdirSync(reportDir).sort().reverse();
    if (!files.length) {
      console.log('No reports yet. Run: node index.js run');
      return;
    }
    console.log(fs.readFileSync(path.join(reportDir, files[0]), 'utf8'));
  });

// ── helpers ────────────────────────────────────────────────────────────────────

function buildReport({ date, topPostsByPlatform, recommendations }) {
  const parts = [
    `# Social Media Performance Report`,
    `**Date**: ${date} | **Period**: Last 4 weeks`,
    '',
    summarize(topPostsByPlatform),
  ];

  if (recommendations) {
    parts.push('---\n');
    parts.push('## LinkedIn Recommendations\n');
    parts.push(recommendations);
  }

  return parts.join('\n');
}

program.parse(process.argv);
