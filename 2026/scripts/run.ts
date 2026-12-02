// Usage: npm run day -- <day> [test|real]   (default: both)
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = join(import.meta.dirname, '..');
const [dayArg, which] = process.argv.slice(2);
const day = dayArg ? String(Number(dayArg)).padStart(2, '0') : latestDay();
const dir = join(root, day);

if (!existsSync(join(dir, 'index.ts'))) {
  console.error(`No solution at ${day}/index.ts — run \`npm run new -- ${Number(day)}\` first.`);
  process.exit(1);
}

const mod = await import(pathToFileURL(join(dir, 'index.ts')).href);
const inputs = which ? [which] : ['test', 'real'];

for (const kind of inputs) {
  const file = join(dir, `input.${kind}`);
  if (!existsSync(file)) { console.log(`[${kind}] input.${kind} missing, skipped`); continue; }
  const input = readFileSync(file, 'utf8').replace(/\r\n/g, '\n').replace(/\n+$/, '');
  if (!input) { console.log(`[${kind}] input.${kind} is empty, skipped`); continue; }
  for (const part of ['part1', 'part2'] as const) {
    if (typeof mod[part] !== 'function') continue;
    const start = performance.now();
    const result = mod[part](input);
    const ms = (performance.now() - start).toFixed(1);
    console.log(`[${kind}] ${part}: ${result}  (${ms} ms)`);
  }
}

function latestDay(): string {
  for (let d = 25; d >= 1; d--) {
    const name = String(d).padStart(2, '0');
    if (existsSync(join(root, name, 'index.ts'))) return name;
  }
  console.error('No days yet — run `npm run new` first.');
  process.exit(1);
}
