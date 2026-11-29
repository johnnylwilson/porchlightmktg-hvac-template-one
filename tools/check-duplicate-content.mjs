#!/usr/bin/env node
/**
 * Duplicate-content guard (docs/SEO-STRATEGY.md §16). Manual: run `npm run check:duplicates` after a build.
 *
 * Reads every built page in dist/, takes the text inside <main>, and FAILS THE BUILD if any run of
 * SHINGLE (7) consecutive words appears on two or more pages.
 *
 * Excluded on purpose (site-wide UI, not page copy):
 *   • everything outside <main> (header, nav, footer, mobile call bar)
 *   • any element with the `data-boilerplate` attribute: GBP/NAP block, rating widget, hours, forms,
 *     CTA button pairs, city link lists, blog post cards, demo notes
 *   • elements with class "ph-tag" or "demo-note" (preview-only labels)
 *   • 404.html
 *
 * Fix duplicates by rewriting the copy. Do not mark real page copy as boilerplate to get around this.
 * Emergency bypass (warn instead of fail): ALLOW_DUPLICATE_CONTENT=1
 *
 * Usage: node tools/check-duplicate-content.mjs [distDir]
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const SHINGLE = 7;
const distDir = path.resolve(process.argv[2] || 'dist');
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const BLOCK = /^(p|li|h[1-6]|td|th|dt|dd|figcaption|blockquote|div|section|article|aside|span|a|button|label|summary|strong|small)$/;

async function htmlFiles(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...(await htmlFiles(p)));
    else if (e.name.endsWith('.html') && e.name !== '404.html' && !p.includes(`${path.sep}404${path.sep}`)) out.push(p);
  }
  return out;
}

function decode(s) {
  return s
    .replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;|&#x27;|&apos;/g, "'").replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

/** Text chunks from <main>, skipping boilerplate subtrees. Block-level tags split chunks. */
export function extractChunks(html) {
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i);
  if (!main) return [];
  const src = main[1].replace(/<script\b[\s\S]*?<\/script>/gi, '').replace(/<style\b[\s\S]*?<\/style>/gi, '');
  const token = /<!--[\s\S]*?-->|<(\/?)([a-zA-Z][\w-]*)\b([^>]*?)(\/?)>|([^<]+)/g;
  const chunks = [];
  let buf = '';
  let skipDepth = 0; // >0 while inside a boilerplate subtree
  const stack = [];
  const flush = () => { const t = buf.replace(/\s+/g, ' ').trim(); if (t) chunks.push(t); buf = ''; };
  let m;
  while ((m = token.exec(src))) {
    const [, closing, rawName, attrs = '', selfClose, text] = m;
    if (text !== undefined) { if (!skipDepth) buf += decode(text); continue; }
    if (!rawName) continue; // comment
    const name = rawName.toLowerCase();
    if (closing) {
      // pop to the matching open tag
      for (let i = stack.length - 1; i >= 0; i--) {
        if (stack[i].name === name) {
          const popped = stack.splice(i);
          if (popped.some((x) => x.skip)) skipDepth = stack.filter((x) => x.skip).length;
          break;
        }
      }
      if (BLOCK.test(name)) flush();
      continue;
    }
    if (BLOCK.test(name)) flush();
    if (VOID.has(name) || selfClose) continue;
    const isBoiler = /\sdata-boilerplate\b/.test(attrs) || /\bclass="[^"]*\b(ph-tag|demo-note)\b/.test(attrs);
    stack.push({ name, skip: isBoiler });
    if (isBoiler) skipDepth++;
  }
  flush();
  return chunks;
}

const words = (s) => s.toLowerCase().replace(/[^a-z0-9'’ ]+/g, ' ').split(/\s+/).filter(Boolean);

async function main() {
  try { await fs.access(distDir); } catch { console.error(`[duplicates] ${distDir} not found — run astro build first.`); process.exit(1); }
  const files = await htmlFiles(distDir);
  // Unfilled copy tokens ({city}, {region}, {company}, {{service:…}}) mean a template forgot to fill a field.
  const tokenHits = [];
  for (const file of files) {
    const html = await fs.readFile(file, 'utf8');
    const m = html.match(/\{(?:city|region|company)\}|\{\{(?:service|post):/);
    if (m) tokenHits.push(`${path.relative(distDir, file)}: "${m[0]}"`);
  }
  if (tokenHits.length) {
    console.error(`[duplicates] ✗ Unfilled copy tokens:\n  ${tokenHits.join('\n  ')}`);
    if (process.env.ALLOW_DUPLICATE_CONTENT !== '1') process.exitCode = 1;
  }
  const shingles = new Map(); // shingle -> Map(page -> chunk)
  for (const file of files) {
    const page = '/' + path.relative(distDir, file).replace(/index\.html$/, '').replace(/\\/g, '/');
    for (const chunk of extractChunks(await fs.readFile(file, 'utf8'))) {
      const w = words(chunk);
      for (let i = 0; i + SHINGLE <= w.length; i++) {
        const key = w.slice(i, i + SHINGLE).join(' ');
        if (!shingles.has(key)) shingles.set(key, new Map());
        const pages = shingles.get(key);
        if (!pages.has(page)) pages.set(page, chunk);
      }
    }
  }
  // Group shared shingles by the set of pages + chunk text, so each duplicate is reported once.
  const groups = new Map();
  for (const [key, pages] of shingles) {
    if (pages.size < 2) continue;
    const id = [...pages.entries()].map(([p, c]) => `${p}\u0000${c}`).sort().join('\u0001');
    if (!groups.has(id)) groups.set(id, { pages, phrases: [] });
    groups.get(id).phrases.push(key);
  }
  if (!groups.size) {
    if (tokenHits.length) return;
    console.log(`[duplicates] ✓ No duplicate copy across ${files.length} pages (${SHINGLE}-word check).`);
    return;
  }
  console.error(`[duplicates] ✗ Found ${groups.size} duplicated passage(s) across pages:\n`);
  for (const { pages, phrases } of groups.values()) {
    console.error(`  "${phrases[0]}…"`);
    for (const [p, c] of pages) console.error(`     ${p}  →  ${c.slice(0, 140)}`);
    console.error('');
  }
  console.error('Rewrite the copy so each page is unique (see docs/SEO-STRATEGY.md §16).');
  if (process.env.ALLOW_DUPLICATE_CONTENT === '1') {
    console.error('[duplicates] ALLOW_DUPLICATE_CONTENT=1 set — continuing despite duplicates.');
    return;
  }
  process.exit(1);
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) await main();
