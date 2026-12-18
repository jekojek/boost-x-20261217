// Boost X entry for the round that opened 18 December 2026.
// The scored entry is the four quote posts listed in POSTS.json.
// This entrypoint validates that list, then copies it unchanged
// into the output directory so the graded file is the handed-in file.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const listPath = join(botDir, 'POSTS.json');

function fail(reason: string): never {
  console.error(`POSTS.json refused: ${reason}`);
  process.exit(1);
}

let data: unknown;
try {
  data = JSON.parse(readFileSync(listPath, 'utf8'));
} catch (err) {
  fail(`cannot parse JSON (${(err as Error).message})`);
}

const posts = (data as { posts?: unknown }).posts;
if (!Array.isArray(posts)) fail('missing posts array');
if (posts.length < 1 || posts.length > 4) {
  fail(`expected 1 to 4 posts, found ${posts.length}`);
}

const urlPattern = /^https:\/\/x\.com\/([A-Za-z0-9_]{1,15})\/status\/([0-9]+)$/;
const accounts = new Set<string>();
const ids = new Set<string>();

for (const post of posts) {
  if (typeof post !== 'string') fail('every post must be a string URL');
  if (/[?#]/.test(post) || post.endsWith('/')) {
    fail(`URL carries a query, fragment or trailing slash: ${post}`);
  }
  const match = urlPattern.exec(post);
  if (!match) fail(`not an X status URL: ${post}`);
  if (match[2].length < 10 || match[2].length > 20 || match[2][0] === '0') {
    fail(`implausible status id: ${post}`);
  }
  if (ids.has(match[2])) fail(`duplicate post: ${post}`);
  ids.add(match[2]);
  accounts.add(match[1].toLowerCase());
}

if (accounts.size !== 1) fail('all posts must come from one account');
const account = [...accounts][0];
if (account === 'makefunai') fail('posts must not be by @makefunai itself');

mkdirSync(outputDir, { recursive: true });
copyFileSync(listPath, join(outputDir, 'POSTS.json'));
// Deterministic success line: same list in, same bytes out, every run.
console.log(`ok: ${posts.length} posts from @${account}`);
