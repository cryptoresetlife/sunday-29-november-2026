// Sunday 29 November 2026 — one picture of the day's world news (1024x1024 PNG).
// The picture is built beforehand by `node src/make.mjs` from the stories in src/day.mjs;
// this entrypoint only copies it to the output folder, so it runs offline and is byte-for-byte repeatable.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const dest = process.env.MAKEFUN_OUTPUT_DIR || '/output';
mkdirSync(dest, { recursive: true });
const file = join(dest, 'entry.png');
copyFileSync(new URL('./entry.png', import.meta.url), file);
console.log(`copied entry.png to ${file}`);
