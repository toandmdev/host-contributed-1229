// Entry for a make.fun money-contributed meta bounty (Node 22, no dependencies).
// The house reads the bounties named in BOUNTY.json from its own database.
// This program only validates the file and copies it to the output folder.

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

let raw: string;
try {
  raw = readFileSync(join(botDir, 'BOUNTY.json'), 'utf8');
} catch (err) {
  console.error(`cannot read BOUNTY.json in ${botDir}: ${(err as Error).message}`);
  process.exit(1);
}
const parsed = JSON.parse(raw) as { bounties?: unknown };
const list = Array.isArray(parsed.bounties) ? parsed.bounties : [];
if (list.length === 0) {
  console.error('BOUNTY.json names no bounty');
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, 'BOUNTY.json'), raw);
console.log(`copied BOUNTY.json naming ${list.length} bounty(ies)`);
