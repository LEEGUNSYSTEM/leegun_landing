import { readdir, stat, unlink } from 'node:fs/promises';
import { join, parse } from 'node:path';
import sharp from 'sharp';

const TARGET_DIR = new URL('../public/products/', import.meta.url).pathname;
const MAX_WIDTH = 1600;
const WEBP_QUALITY = 82;
const SOURCE_EXTS = new Set(['.png', '.jpg', '.jpeg']);

const args = new Set(process.argv.slice(2));
const KEEP_ORIGINALS = args.has('--keep-originals');

function fmt(bytes) {
  if (bytes >= 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(2)}MB`;
  return `${(bytes / 1024).toFixed(1)}KB`;
}

const entries = await readdir(TARGET_DIR);
const targets = entries.filter((f) => SOURCE_EXTS.has(parse(f).ext.toLowerCase()));

if (targets.length === 0) {
  console.log('No PNG/JPEG files to optimize in', TARGET_DIR);
  process.exit(0);
}

let totalBefore = 0;
let totalAfter = 0;

for (const file of targets) {
  const inputPath = join(TARGET_DIR, file);
  const { name } = parse(file);
  const outputPath = join(TARGET_DIR, `${name}.webp`);

  const before = (await stat(inputPath)).size;
  totalBefore += before;

  await sharp(inputPath)
    .rotate()
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp({ quality: WEBP_QUALITY })
    .toFile(outputPath);

  const after = (await stat(outputPath)).size;
  totalAfter += after;

  const ratio = ((1 - after / before) * 100).toFixed(0);
  console.log(`${file.padEnd(24)} ${fmt(before).padStart(8)} → ${fmt(after).padStart(8)}  (-${ratio}%)`);

  if (!KEEP_ORIGINALS) await unlink(inputPath);
}

console.log('─'.repeat(60));
const totalRatio = ((1 - totalAfter / totalBefore) * 100).toFixed(0);
console.log(`TOTAL${' '.repeat(19)} ${fmt(totalBefore).padStart(8)} → ${fmt(totalAfter).padStart(8)}  (-${totalRatio}%)`);
if (!KEEP_ORIGINALS) console.log(`Originals deleted. (pass --keep-originals to retain)`);
