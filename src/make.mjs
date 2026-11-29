// Build entry.png: stories (day.mjs) -> HTML page (layout.mjs) -> Chrome screenshot -> 256-colour PNG.
// Run from the repository root:  node src/make.mjs
import { writeFileSync, readFileSync, existsSync, mkdirSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { join, dirname } from 'node:path';
import { page } from './layout.mjs';
import { day } from './day.mjs';
import { toIndexed } from './indexed.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const work = join(root, 'build');
mkdirSync(work, { recursive: true });
const html = join(work, 'page.html');
const shot = join(work, 'shot.png');
writeFileSync(html, page(day));

const chrome = [process.env.CHROME, 'C:/Program Files/Google/Chrome/Application/chrome.exe', '/usr/bin/chromium']
  .find((p) => p && existsSync(p));
const r = spawnSync(chrome, [
  '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1',
  '--default-background-color=ffffffff', '--window-size=1024,1024', '--virtual-time-budget=3000',
  `--user-data-dir=${join(work, 'profile')}`, `--screenshot=${shot}`, 'file:///' + html.replace(/\\/g, '/'),
], { encoding: 'utf8', timeout: 90000 });
if (!existsSync(shot)) { console.error(r.stderr); process.exit(1); }

const png = toIndexed(readFileSync(shot));
writeFileSync(join(root, 'entry.png'), png);
console.log('entry.png', png.length, 'bytes; stories:', day.stories.length);
