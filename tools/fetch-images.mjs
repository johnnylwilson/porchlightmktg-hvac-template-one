#!/usr/bin/env node
/**
 * Download the stock photos listed in tools/image-manifest.json from Pexels and write
 * public/images/<slot> as WebP at the slot's exact size (subject-aware crop, so portrait
 * sources keep their subject).
 *
 *   npm run images              Manual run: replaces every slot, fails loudly on errors.
 *   (runs automatically in `npm run build` with --build, see below)
 *
 * Options:
 *   --build          Build mode (used by `npm run build`, e.g. on Vercel):
 *                      • only replaces files that are still the original placeholders
 *                        (tools/placeholder-hashes.json), so committed photos are never overwritten
 *                      • never fails the build; on error the placeholder stays and a warning is logged
 *   --only <slot>    Process one slot, e.g. --only residential-ac-repair.webp
 *   --from-dir <dir> Offline: read pre-downloaded files named <pexelsId>.jpg|jpeg|png|webp
 *   --dry-run        Print what would happen
 *
 * Download routes, in order:
 *   1. Pexels API (if PEXELS_API_KEY is set; recommended, also confirms the photographer)
 *   2. Pexels CDN URL pattern  images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg
 *   3. The og:image of the Pexels photo page
 *
 * Set SKIP_IMAGE_FETCH=1 to skip entirely (e.g. once real photos are committed).
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const buildMode = args.includes('--build');
const only = opt('--only');
const fromDir = opt('--from-dir');
const dryRun = args.includes('--dry-run');
const apiKey = process.env.PEXELS_API_KEY;
const log = (...a) => console.log('[images]', ...a);

if (process.env.SKIP_IMAGE_FETCH === '1') {
  log('SKIP_IMAGE_FETCH=1 — skipping.');
  process.exit(0);
}

let sharp;
try {
  sharp = (await import('sharp')).default;
} catch {
  log('sharp is not installed — skipping image download (placeholders kept).');
  process.exit(buildMode ? 0 : 1);
}

const manifest = JSON.parse(await fs.readFile(path.join(root, 'tools/image-manifest.json'), 'utf8'));
const placeholderHashes = new Set(
  Object.values(JSON.parse(await fs.readFile(path.join(root, 'tools/placeholder-hashes.json'), 'utf8')).hashes),
);
const outDir = path.join(root, 'public/images');
const UA = { 'User-Agent': 'Mozilla/5.0 (compatible; porchlight-template-image-fetch/1.0)' };

async function get(url, headers = {}) {
  const res = await fetch(url, { headers: { ...UA, ...headers }, signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
  return res;
}

async function isPlaceholder(file) {
  try {
    const hash = crypto.createHash('sha256').update(await fs.readFile(file)).digest('hex');
    return placeholderHashes.has(hash);
  } catch {
    return true; // missing file → fill it
  }
}

async function download(img) {
  if (fromDir) {
    for (const ext of ['jpg', 'jpeg', 'png', 'webp']) {
      const p = path.join(fromDir, `${img.pexelsId}.${ext}`);
      try { return { buf: await fs.readFile(p), via: `local ${p}` }; } catch { /* next */ }
    }
    throw new Error(`no local file for ${img.pexelsId} in ${fromDir}`);
  }
  const errors = [];
  // 1. API
  if (apiKey) {
    try {
      const data = await (await get(`https://api.pexels.com/v1/photos/${img.pexelsId}`, { Authorization: apiKey })).json();
      const buf = Buffer.from(await (await get(data.src.large2x || data.src.original)).arrayBuffer());
      let via = `API (photographer: ${data.photographer})`;
      if (data.photographer && !img.photographer.startsWith(data.photographer)) via += ` ⚠ manifest says "${img.photographer}" — update the ledger`;
      return { buf, via };
    } catch (e) { errors.push(`API: ${e.message}`); }
  }
  // 2. CDN pattern
  try {
    const url = `https://images.pexels.com/photos/${img.pexelsId}/pexels-photo-${img.pexelsId}.jpeg?auto=compress&cs=tinysrgb&w=2400`;
    return { buf: Buffer.from(await (await get(url)).arrayBuffer()), via: 'CDN' };
  } catch (e) { errors.push(`CDN: ${e.message}`); }
  // 3. og:image from the photo page
  try {
    const html = await (await get(img.pexelsUrl)).text();
    const m = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)
      || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
    if (!m) throw new Error('no og:image on page');
    const url = m[1].replace(/&amp;/g, '&');
    return { buf: Buffer.from(await (await get(url)).arrayBuffer()), via: 'photo page og:image' };
  } catch (e) { errors.push(`page: ${e.message}`); }
  throw new Error(errors.join(' | '));
}

let written = 0, skipped = 0, failed = 0;
for (const img of manifest.images) {
  if (only && img.slot !== only) continue;
  const out = path.join(outDir, img.slot);
  if (buildMode && !(await isPlaceholder(out))) { skipped++; continue; }
  if (dryRun) { log(`• ${img.slot} ← ${img.pexelsUrl}`); continue; }
  try {
    const { buf, via } = await download(img);
    const meta = await sharp(buf).metadata();
    await sharp(buf)
      .rotate()
      .resize(img.width, img.height, { fit: 'cover', position: sharp.strategy.attention })
      .webp({ quality: 78, effort: 5 })
      .toFile(out);
    const { size } = await fs.stat(out);
    log(`✓ ${img.slot}  ${meta.width}x${meta.height} → ${img.width}x${img.height}  ${Math.round(size / 1024)} KB  [${via}]`);
    written++;
  } catch (err) {
    log(`✗ ${img.slot}: ${err.message} — placeholder kept`);
    failed++;
  }
}

if (!dryRun) {
  log(`${written} downloaded, ${skipped} already real (skipped), ${failed} failed.`);
  if (failed && !apiKey) log('Tip: set PEXELS_API_KEY (free at https://www.pexels.com/api/) for reliable downloads.');
  if (manifest.stillNeeded?.length) log(`Still needed (no photo chosen yet): ${manifest.stillNeeded.map((s) => s.slot).join(', ')}`);
  if (failed && !buildMode) process.exitCode = 1;
}
