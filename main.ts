// Contributed-meta entry: check the list of our bounties, then hand it to the house unchanged.
// make.fun counts the money itself, so there is nothing to compute here (Node 22, no packages).

import fs from 'node:fs';
import path from 'node:path';

const LIST_NAME = 'BOUNTY.json';
const LIMIT_BYTES = 16384;

function fail(message: string): never {
  process.stderr.write(`${LIST_NAME}: ${message}\n`);
  process.exit(1);
}

const source = path.join(process.env.MAKEFUN_BOT_DIR || '/bot', LIST_NAME);
const targetDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

const bytes = fs.readFileSync(source);
if (bytes.length > LIMIT_BYTES) fail(`larger than ${LIMIT_BYTES} bytes`);

const { bounties } = JSON.parse(bytes.toString('utf8')) as { bounties?: string[] };
if (!Array.isArray(bounties) || bounties.length < 1 || bounties.length > 100) {
  fail('expected between 1 and 100 bounties');
}
for (const entry of bounties) {
  if (typeof entry !== 'string' || !entry.startsWith('https://make.fun/')) {
    fail(`not a make.fun address: ${JSON.stringify(entry)}`);
  }
}

fs.mkdirSync(targetDir, { recursive: true });
fs.writeFileSync(path.join(targetDir, LIST_NAME), bytes);
process.stdout.write(`passed on ${bounties.length} bounty address(es)\n`);
