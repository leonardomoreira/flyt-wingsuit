#!/usr/bin/env node
// Flyt Wingsuit command line: copy only the logo files a project needs out of the installed packages.
//   npx flyt-wingsuit copy <folder> [--variant tail,symbol,logo] [--format all|auto|svg|png]
// The files land in <folder>/logos/<tail|symbol|full>/, the layout setBase() expects.
import { existsSync, mkdirSync, readdirSync, copyFileSync, statSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const PACKAGES = { tail: ['flyt-wingsuit-tail', 'tail'], symbol: ['flyt-wingsuit-symbol', 'symbol'], logo: ['flyt-wingsuit-logo', 'full'] };
const FORMATS = ['all', 'auto', 'svg', 'png'];
const USAGE = `Usage: npx flyt-wingsuit copy <folder> [options]

Copies logo files from the installed packages into <folder>/logos/<tail|symbol|full>/,
the folder setBase() expects, with DISCLAIMER.md and THIRD_PARTY_NOTICES.md beside them.
Files already there are overwritten, never deleted.

Options:
  --variant <list>  tail, symbol, logo, or a comma-separated list. Default: all three.
  --format <name>   all   every file, SVG and PNG (default)
                    auto  what format 'auto' loads: the SVG, or the PNG when a logo has no SVG
                    svg   SVG files only (the few logos without an SVG are left out)
                    png   PNG files only (then ask for PNG: format: 'png', or format="png" on the tag)

Examples:
  npx flyt-wingsuit copy public/flyt-wingsuit --variant tail --format auto
  npx flyt-wingsuit copy public/flyt-wingsuit --variant tail,symbol --format png`;

const fail = msg => { console.error(`flyt-wingsuit: ${msg}\n\n${USAGE}`); process.exit(1); };

const args = process.argv.slice(2);
if (args.includes('-h') || args.includes('--help')) { console.log(USAGE); process.exit(0); }
if (!args.length) fail('no command');
const [command, ...rest] = args;
if (command !== 'copy') fail(`unknown command "${command}"`);

let folder = null, variants = Object.keys(PACKAGES), format = 'all';
for (let i = 0; i < rest.length; i++) {
  let opt = rest[i];
  if (!opt.startsWith('--')) {
    if (folder) fail(`one folder only (got "${folder}" and "${opt}")`);
    folder = opt;
    continue;
  }
  let value;
  const eq = opt.indexOf('=');
  if (eq > 0) { value = opt.slice(eq + 1); opt = opt.slice(0, eq); } else value = rest[++i];
  if (value === undefined || value.startsWith('--')) fail(`${opt} needs a value`);
  if (opt === '--variant') variants = value.split(',').map(s => s.trim().toLowerCase()).filter(Boolean).map(v => (v === 'full' ? 'logo' : v));
  else if (opt === '--format') format = value.trim().toLowerCase();
  else fail(`unknown option ${opt}`);
}
if (!variants.length) fail('--variant needs at least one of tail, symbol, logo');
if (!folder) fail('which folder? For example: npx flyt-wingsuit copy public/flyt-wingsuit');
for (const v of variants) if (!PACKAGES[v]) fail(`unknown variant "${v}": use tail, symbol or logo`);
if (!FORMATS.includes(format)) fail(`unknown format "${format}": use all, auto, svg or png`);

// The logo packages sit next to this one: in node_modules with npm and yarn, and in pnpm's store folder
// (this file runs from its real path there). Then the project's own node_modules, and last this folder itself,
// which in the source repository holds every logo.
const home = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const packageDir = name => [path.join(path.dirname(home), name), path.join(process.cwd(), 'node_modules', name), home]
  .find(d => existsSync(path.join(d, 'logos')));

const wanted = (file, names) => {
  const ext = path.extname(file);
  if (format === 'all') return ext === '.svg' || ext === '.png';
  if (format === 'svg' || format === 'png') return ext === '.' + format;
  return ext === '.svg' || (ext === '.png' && !names.has(file.slice(0, -4) + '.svg'));   // auto
};

const mb = n => (n / 1048576).toFixed(1) + ' MB';
let left = 0;
for (const v of [...new Set(variants)]) {
  const [name, dir] = PACKAGES[v];
  const root = packageDir(name);
  if (!root) fail(`${name} is not installed. Install it with: npm install ${name}`);
  const src = path.join(root, 'logos', dir), dest = path.join(folder, 'logos', dir);
  const files = readdirSync(src), names = new Set(files);
  mkdirSync(dest, { recursive: true });
  let count = 0, size = 0;
  for (const f of files) {
    if (!wanted(f, names)) {
      if (format === 'svg' && f.endsWith('.png') && !names.has(f.slice(0, -4) + '.svg')) left++;
      continue;
    }
    const from = path.join(src, f);
    copyFileSync(from, path.join(dest, f));
    count++; size += statSync(from).size;
  }
  console.log(`${path.join(folder, 'logos', dir)}: ${count.toLocaleString('en-US')} files, ${mb(size)}`);
}
// the notices travel with the files: the disclaimer and the third-party credits, from the package (or this folder)
const notices = ['DISCLAIMER.md', 'THIRD_PARTY_NOTICES.md'].filter(f => existsSync(path.join(home, f)));
for (const f of notices) copyFileSync(path.join(home, f), path.join(folder, f));
if (notices.length) console.log(`${notices.map(f => path.join(folder, f)).join(', ')}: the disclaimer and the third-party credits, keep them with the files.`);
if (left) console.log(`${left} logos have no SVG and were left out: --format auto copies their PNG.`);
if (format === 'png') console.log(`Ask for PNG files: logoUrl(code, { format: 'png' }) or <airline-logo format="png">.`);
console.log(`Next: serve ${folder} with your site and call setBase() with its address, for example setBase('/flyt-wingsuit/').`);
