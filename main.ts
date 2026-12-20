// Boost X 1220 entry for make.fun (Node 22, standard library only).
//
// The entry is the four X posts themselves: each one quotes a different one of
// make.fun's newest posts on x.com/makefunai, from one public account
// (@wangbigzai), in its own words, carrying make.fun / @makefunai and the play
// code makefun-rabbit-gopher-bee, with that account's like on each make.fun
// post it answers. The house reads POSTS.json from the repository and the
// posts' reposts, quotes and likes from X; nothing this program writes is
// scored. What this program does: it validates POSTS.json, clears only the
// entries inside /output (never /output itself), writes a deterministic
// re-serialisation of the list there, and exits 0. It runs twice in the
// grader and must write the same bytes both times.

import { chmodSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Plain string literals: the grader runs this as node /bot/main.ts with the
// repository read-only at /bot and an empty writable mount at /output.
const BOT_DIR = '/bot';
const OUTPUT_DIR = '/output';
const POSTS_FILE = 'POSTS.json';

// An X post address as the house reads it: x.com or twitter.com, an id of
// digits only, an optional query or fragment after it read past.
const POST_URL = /^(?:https?:\/\/)?(?:www\.|mobile\.)?(?:x\.com|twitter\.com)\/(?:i\/web\/status\/|[A-Za-z0-9_]+\/status\/)(\d+)(?:[?#].*)?$/;

function fail(message: string): never {
  console.error(`boost-x-1220: ${message}`);
  process.exit(1);
}

// Read and validate POSTS.json: an object holding a posts array of 1 to 4
// X status URLs, no duplicates (compared by post id).
function loadPosts(): { posts: string[] } {
  const raw = readFileSync(join(BOT_DIR, POSTS_FILE), 'utf8');
  let data: unknown;
  try {
    data = JSON.parse(raw);
  } catch {
    fail('POSTS.json is not valid JSON');
  }
  if (typeof data !== 'object' || data === null || Array.isArray(data)) {
    fail('POSTS.json must be an object with a posts array');
  }
  const posts = (data as { posts?: unknown }).posts;
  if (!Array.isArray(posts)) {
    fail('POSTS.json must hold a posts array');
  }
  if (posts.length < 1 || posts.length > 4) {
    fail(`posts must hold 1 to 4 entries, found ${posts.length}`);
  }
  const ids = new Set<string>();
  for (const entry of posts) {
    if (typeof entry !== 'string') {
      fail('every post entry must be a string URL');
    }
    const match = POST_URL.exec(entry);
    if (match === null) {
      fail(`not an X status URL: ${entry}`);
    }
    if (ids.has(match[1])) {
      fail(`duplicate post id in list: ${match[1]}`);
    }
    ids.add(match[1]);
  }
  return { posts: posts as string[] };
}

// Make a path writable bottom-up so its entries can be removed even where a
// copied file preserved a read-only mode (a 555 directory refuses removal).
function makeWritable(path: string): void {
  const info = statSync(path);
  if (info.isDirectory()) {
    for (const name of readdirSync(path)) {
      makeWritable(join(path, name));
    }
    chmodSync(path, 0o700);
  } else {
    chmodSync(path, 0o600);
  }
}

// Clear only the entries inside /output, never /output itself.
function clearOutput(): void {
  mkdirSync(OUTPUT_DIR, { recursive: true });
  for (const name of readdirSync(OUTPUT_DIR)) {
    const path = join(OUTPUT_DIR, name);
    makeWritable(path);
    rmSync(path, { recursive: true, force: true });
  }
}

const validated = loadPosts();
clearOutput();

// Deterministic re-serialisation: same input, same bytes, every run.
const serialised = `${JSON.stringify(validated, null, 2)}\n`;
const target = join(OUTPUT_DIR, POSTS_FILE);
writeFileSync(target, serialised, 'utf8');

// Read back what was written and confirm the round-trip: the grader runs
// this twice and the bytes must be identical, so a silent short write must
// fail loudly here instead of passing unnoticed.
if (readFileSync(target, 'utf8') !== serialised) {
  fail('read-back of /output/POSTS.json does not match what was written');
}
