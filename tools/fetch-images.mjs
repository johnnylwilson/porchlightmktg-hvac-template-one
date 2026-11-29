#!/usr/bin/env node
/**
 * Download the stock photos listed in tools/image-manifest.json and write public/images/<slot> as WebP at the
 * slot's size (subject-aware crop), compressed to at most MAX_BYTES (100 KB).
 *
 * Supported sources (manifest `source` field): "pexels", "unsplash", "pixabay". Each entry also has `id`
 * (the photo's ID on that site) and `url` (its photo page). Unsplash entries also need `cdn`: the photo's
 * images.unsplash.com address (the og:image of its page, without the query string). All three licenses allow free commercial use without
 * attribution, but never use a photo showing a brand logo or name (docs/IMAGE-SOURCES.md).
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
 *   --from-dir <dir> Offline: read pre-downloaded files named <source>-<id>.jpg|jpeg|png|webp (or <id>.<ext>)
 *   --dry-run        Print what would happen
 *
 * Download routes, per source, in order:
 *   pexels:   API (PEXELS_API_KEY) → CDN pattern images.pexels.com/photos/<id>/… → photo page og:image
 *   unsplash: `cdn` address → API (UNSPLASH_ACCESS_KEY) → unsplash.com/photos/<id>/download → page og:image
 *   pixabay:  API (PIXABAY_API_KEY, recommended: full-size image) → photo page og:image (smaller preview)
 *
 * Set SKIP_IMAGE_FETCH=1 to skip entirely (e.g. once real photos are committed).
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const MAX_BYTES = 100_000; // 100 KB (decimal), so files are under 100 KB however it is counted

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const buildMode = args.includes('--build');
const only = opt('--only');
const fromDir = opt('--from-dir');
const dryRun = args.includes('--dry-run');
const keys = {
  pexels: process.env.PEXELS_API_KEY,
  unsplash: process.env.UNSPLASH_ACCESS_KEY,
  pixabay: process.env.PIXABAY_API_KEY,
};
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
  const res = await fetch(url, { headers: { ...UA, ...headers }, redirect: 'follow', signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`HTTP ${res.status} ${url}`);
  return res;
}
const bytes = async (url, headers) => Buffer.from(await (await get(url, headers)).arrayBuffer());

async function isPlaceholder(file) {
  try {
    const hash = crypto.createHash('sha256').update(await fs.readFile(file)).digest('hex');
    return placeholderHashes.has(hash);
  } catch {
    return true; // missing file → fill it
  }
}

async function ogImage(pageUrl) {
  const html = await (await get(pageUrl)).text();
  const m = html.match(/<meta[^>]+property=["']og:image["'][^>]+content=["']([^"']+)["']/i)
    || html.match(/<meta[^>]+content=["']([^"']+)["'][^>]+property=["']og:image["']/i);
  if (!m) throw new Error('no og:image on page');
  return bytes(m[1].replace(/&amp;/g, '&'));
}

/** Each route returns { buf, via }; routes are tried in order until one works. */
const routes = {
  pexels: (img) => [
    keys.pexels && (async () => {
      const data = await (await get(`https://api.pexels.com/v1/photos/${img.id}`, { Authorization: keys.pexels })).json();
      return { buf: await bytes(data.src.large2x || data.src.original), via: `Pexels API (photographer: ${data.photographer})` };
    }),
    async () => ({ buf: await bytes(`https://images.pexels.com/photos/${img.id}/pexels-photo-${img.id}.jpeg?auto=compress&cs=tinysrgb&w=2400`), via: 'Pexels CDN' }),
    async () => ({ buf: await ogImage(img.url), via: 'Pexels page og:image' }),
  ],
  unsplash: (img) => [
    // Public CDN address recorded in the manifest (unsplash.com itself returns 401 to scripts without an API key).
    img.cdn && (async () => ({ buf: await bytes(`${img.cdn}?w=2400&fm=jpg&q=85`), via: 'Unsplash CDN' })),
    keys.unsplash && (async () => {
      const auth = { Authorization: `Client-ID ${keys.unsplash}` };
      const data = await (await get(`https://api.unsplash.com/photos/${img.id}`, auth)).json();
      // Unsplash API guidelines: register the download via download_location.
      get(data.links.download_location, auth).catch(() => {});
      return { buf: await bytes(`${data.urls.raw}&w=2400&fm=jpg&q=85`), via: `Unsplash API (photographer: ${data.user?.name})` };
    }),
    async () => ({ buf: await bytes(`https://unsplash.com/photos/${img.id}/download?force=true`), via: 'Unsplash download link' }),
    async () => ({ buf: await ogImage(img.url), via: 'Unsplash page og:image' }),
  ],
  pixabay: (img) => [
    keys.pixabay && (async () => {
      const data = await (await get(`https://pixabay.com/api/?key=${keys.pixabay}&id=${img.id}`)).json();
      const hit = data.hits?.[0];
      if (!hit) throw new Error('not found via API');
      return { buf: await bytes(hit.largeImageURL), via: `Pixabay API (photographer: ${hit.user})` };
    }),
    async () => ({ buf: await ogImage(img.url), via: 'Pixabay page og:image (preview size — set PIXABAY_API_KEY)' }),
  ],
};

async function download(img) {
  const source = img.source ?? 'pexels';
  if (fromDir) {
    for (const name of [`${source}-${img.id}`, `${img.id}`]) {
      for (const ext of ['jpg', 'jpeg', 'png', 'webp']) {
        const p = path.join(fromDir, `${name}.${ext}`);
        try { return { buf: await fs.readFile(p), via: `local ${p}` }; } catch { /* next */ }
      }
    }
    throw new Error(`no local file for ${source}-${img.id} in ${fromDir}`);
  }
  if (!routes[source]) throw new Error(`unknown source "${source}"`);
  const errors = [];
  for (const route of routes[source](img).filter(Boolean)) {
    try { return await route(); } catch (e) { errors.push(e.message); }
  }
  throw new Error(errors.join(' | '));
}

/** Resize/crop to the slot, then step quality (and, if needed, size) down until the file is ≤ MAX_BYTES. */
async function encode(buf, img) {
  let width = img.width, height = img.height;
  for (let pass = 0; pass < 4; pass++) {
    const base = sharp(buf).rotate().resize(width, height, { fit: 'cover', position: sharp.strategy.attention });
    for (const quality of [80, 74, 68, 62, 56, 50, 45]) {
      const out = await base.clone().webp({ quality, effort: 6 }).toBuffer();
      if (out.length <= MAX_BYTES) return { out, quality, width, height };
    }
    width = Math.round(width * 0.85); height = Math.round(height * 0.85); // keep aspect ratio, shrink and retry
  }
  throw new Error(`could not get under ${MAX_BYTES / 1000} KB`);
}

let written = 0, skipped = 0, failed = 0;
for (const img of manifest.images) {
  if (only && img.slot !== only) continue;
  const out = path.join(outDir, img.slot);
  if (buildMode && !(await isPlaceholder(out))) { skipped++; continue; }
  if (dryRun) { log(`• ${img.slot} ← ${img.source ?? 'pexels'} ${img.url}`); continue; }
  try {
    const { buf, via } = await download(img);
    const meta = await sharp(buf).metadata();
    const enc = await encode(buf, img);
    await fs.writeFile(out, enc.out);
    let note = '';
    if (via.includes('photographer:') && img.photographer && !via.includes(img.photographer)) note = ` ⚠ manifest photographer is "${img.photographer}" — update the ledger`;
    log(`✓ ${img.slot}  ${meta.width}x${meta.height} → ${enc.width}x${enc.height} q${enc.quality}  ${Math.round(enc.out.length / 1024)} KB  [${via}]${note}`);
    written++;
  } catch (err) {
    log(`✗ ${img.slot}: ${err.message} — placeholder kept`);
    failed++;
  }
}

if (!dryRun) {
  log(`${written} downloaded, ${skipped} already real (skipped), ${failed} failed. Max size ${MAX_BYTES / 1000} KB.`);
  if (failed) log('Tip: set PEXELS_API_KEY, UNSPLASH_ACCESS_KEY and PIXABAY_API_KEY (all free) for the most reliable downloads.');
  if (manifest.stillNeeded?.length) log(`Still needed (no photo chosen yet): ${manifest.stillNeeded.map((s) => s.slot).join(', ')}`);
  if (failed && !buildMode) process.exitCode = 1;
}
