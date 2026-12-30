import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const htmlPath = path.join(root, 'www', 'index.html');
if (!fs.existsSync(htmlPath)) throw new Error('Manca www/index.html');
const html = fs.readFileSync(htmlPath, 'utf8');
const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]).filter(s => s.trim());
if (scripts.length === 0) throw new Error('Non trovo JavaScript inline nel gioco.');
const temp = path.join(os.tmpdir(), `wfm-check-${process.pid}.cjs`);
for (let i = 0; i < scripts.length; i++) {
  fs.writeFileSync(temp, scripts[i], 'utf8');
  const result = spawnSync(process.execPath, ['--check', temp], { encoding: 'utf8' });
  if (result.status !== 0) {
    console.error(result.stderr || result.stdout);
    process.exit(result.status || 1);
  }
}
fs.rmSync(temp, { force: true });
console.log(`OK: ${scripts.length} script JavaScript controllato/i senza errori di sintassi.`);
console.log(`OK: HTML presente (${Buffer.byteLength(html)} byte).`);
