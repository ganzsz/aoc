// Usage: npm run new [-- <day>]   (default: next day without a folder)
// Creates NN/index.ts from the template, an empty input.test and, when
// ../autofill/session.cookie exists, downloads the real input to input.real.
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const YEAR = 2026;
// AoC asks automated tools to identify themselves; put your repo/contact here if you like.
const USER_AGENT = 'aoc-typescript-setup';

const root = join(import.meta.dirname, '..');
const arg = process.argv[2];
let day = arg ? Number(arg) : 1;
if (!arg) while (existsSync(join(root, String(day).padStart(2, '0')))) day++;

const dir = join(root, String(day).padStart(2, '0'));
mkdirSync(dir, { recursive: true });

const index = join(dir, 'index.ts');
if (!existsSync(index)) copyFileSync(join(import.meta.dirname, 'template.ts'), index);
if (!existsSync(join(dir, 'input.test'))) writeFileSync(join(dir, 'input.test'), '');

const cookieFile = join(root, '..', 'autofill', 'session.cookie');
const realFile = join(dir, 'input.real');
if (existsSync(realFile)) {
  console.log('input.real already present');
} else if (!existsSync(cookieFile)) {
  console.log(`No session cookie at autofill/session.cookie — paste your input into ${realFile} manually.`);
} else {
  const session = readFileSync(cookieFile, 'utf8').trim();
  const res = await fetch(`https://adventofcode.com/${YEAR}/day/${day}/input`, {
    headers: { Cookie: `session=${session}`, 'User-Agent': USER_AGENT },
  });
  if (res.ok) {
    writeFileSync(realFile, await res.text());
    console.log('Downloaded input.real');
  } else {
    console.error(`Input download failed: ${res.status} ${await res.text()}`);
  }
}

console.log(`Day ${day} ready: ${index}`);
console.log(`Run it with: npm run day -- ${day}`);
