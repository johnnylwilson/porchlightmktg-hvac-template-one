#!/usr/bin/env node
/**
 * Download the stock photos listed in tools/image-manifest.json from Pexels and write
 * public/images/<slot> as WebP at the slot's exact size (smart-cropped, so portrait sources
 * keep their subject). Run:  npm run images
 *
 * Options:
 *   PEXELS_API_KEY=...        Use the Pexels API (recommended): confirms the photographer and
 *                             uses the original file. Free key: https://www.pexels.com/api/
 *   --only <slot>             Process a single slot, e.g. --only residential-ac-repair.webp
 *   --from-dir <dir>          Offline: read pre-downloaded files named <pexelsId>.jpg|jpeg|png|webp
 *   --dry-run                 Print what would happen without downloading or writing
 *
 * After running, look at every image (logos, crops, misleading content) and update alt text
 * in content if the crop changed what's visible. Keep docs/IMAGE-SOURCES.md in sync.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(await fs.readFile(path.join(root, 'tools/image-manifest.json'), 'utf8'));
const outDir = path.join(root, 'public/images');

const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const only = opt('--only');
const fromDir = opt('--from-dir');
const dryRun = args.includes('--dry-run');
const apiKey = process.env.PEXELS_API_KEY;

async function sourceBuffer(img) {
  if (fromDir) {
    for (const ext of ['jpg', 'jpeg', 'png', 'webp']) {
      const p = path.join(fromDir, `${img.pexelsId}.${ext}`);
      try { return { buf: await fs.readFile(p), note: `local ${p}` }; } catch { /* try next */ }
    }
    throw new Error(`no local file for ${img.pexelsId} in ${fromDir}`);
  }
  let url = `https://images.pexels.com/photos/${img.pexelsId}/pexels-photo-${img.pexelsId}.jpeg?auto=compress&cs=tinysrgb&w=3000`;
  let note = 'CDN';
  if (apiKey) {
    const r = await fetch(`https://api.pexels.com/v1/photos/${img.pexelsId}`, { headers: { Authorization: apiKey } });
    if (!r.ok) throw new Error(`Pexels API ${r.status} for ${img.pexelsId}`);
    const data = await r.json();
    url = data.src.original;
    note = `API · photographer: ${data.photographer}`;
    if (data.photographer && !img.photographer.startsWith(data.photographer)) {
      note += ` (manifest says "${img.photographer}" — update the ledger)`;
    }
  }
  const res = await fetch(url, { headers: { 'User-Agent': 'porchlight-template-image-fetch' } });
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return { buf: Buffer.from(await res.arrayBuffer()), note };
}

let ok = 0, failed = 0;
for (const img of manifest.images) {
  if (only && img.slot !== only) continue;
  const out = path.join(outDir, img.slot);
  if (dryRun) { console.log(`• ${img.slot} ← ${img.pexelsUrl} (${img.width}x${img.height})`); continue; }
  try {
    const { buf, note } = await sourceBuffer(img);
    const meta = await sharp(buf).metadata();
    await sharp(buf)
      .rotate()
      .resize(img.width, img.height, { fit: 'cover', position: sharp.strategy.attention })
      .webp({ quality: 78, effort: 6 })
      .toFile(out);
    const { size } = await fs.stat(out);
    console.log(`✓ ${img.slot}  ${meta.width}x${meta.height} → ${img.width}x${img.height}  ${Math.round(size / 1024)} KB  [${note}]`);
    ok++;
  } catch (err) {
    console.error(`✗ ${img.slot}: ${err.message}`);
    failed++;
  }
}
if (!dryRun) {
  console.log(`\n${ok} written, ${failed} failed.`);
  if (manifest.stillNeeded?.length) console.log(`Still needed: ${manifest.stillNeeded.map((s) => s.slot).join(', ')}`);
  if (failed) process.exitCode = 1;
}
