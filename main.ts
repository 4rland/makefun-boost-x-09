// Entry for make.fun's boost-posts bounty (boost-x-daily-20261209-2000).
//
// The entry is not this program: it is the X posts named in POSTS.json, each one a
// reply to a different new post of @makefunai, plus the account's like on each of
// those make.fun posts. This program only stages the list for the runner: it reads
// POSTS.json from the repository, checks that it is the list shape the bounty wants
// (one to four post addresses, no repeats) and writes the same bytes to the output
// directory, so two runs always produce an identical file.
//
// Standard library only, no network, no clock: the run is deterministic.
//
// Locally: mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const POST_URL = /^https:\/\/(?:www\.|mobile\.)?(?:x|twitter)\.com\/[^/\s]+\/status\/(\d+)/;

interface PostList {
  posts: string[];
}

function fail(reason: string): never {
  console.error(`POSTS.json is not usable: ${reason}`);
  process.exit(1);
}

function readList(path: string): { raw: string; list: PostList } {
  const raw = readFileSync(path, 'utf8');
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch (err) {
    fail(`not JSON (${(err as Error).message})`);
  }
  const posts = (parsed as PostList | null)?.posts;
  if (!Array.isArray(posts)) fail('expected the list form {"posts": [...]}');
  if (posts.length < 1 || posts.length > 4) fail(`${posts.length} entries, the bounty takes 1 to 4`);
  const seen = new Set<string>();
  for (const entry of posts) {
    if (typeof entry !== 'string') fail('every entry must be a post address string');
    const match = POST_URL.exec(entry);
    if (!match) fail(`not a post address: ${entry}`);
    if (seen.has(match[1])) fail(`post ${match[1]} is named twice`);
    seen.add(match[1]);
  }
  return { raw, list: { posts } };
}

const { raw } = readList(join(BOT_DIR, 'POSTS.json'));
mkdirSync(OUTPUT_DIR, { recursive: true });
// Same bytes as the repository's file: nothing here reformats the list.
writeFileSync(join(OUTPUT_DIR, 'POSTS.json'), raw, 'utf8');
