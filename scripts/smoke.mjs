#!/usr/bin/env node
/**
 * Smoke test for the built site. No dependencies.
 *
 *   node scripts/smoke.mjs                      # checks dist/ built for a domain root
 *   node scripts/smoke.mjs --base /sonneninsel  # checks dist/ built for GitHub Pages
 *   node scripts/smoke.mjs --live https://alpayaltuntas.github.io/sonneninsel/
 *
 * Local mode checks every page exists, has the right language and direction, one h1,
 * a title, valid JSON-LD, hreflang alternates, call and WhatsApp links, in-page anchors
 * that point somewhere, and that every internal href/src/srcset/url() resolves to a file.
 * Live mode fetches each page and its assets over HTTP and expects 200s.
 */
import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';

const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : undefined; };
const LIVE = opt('--live');
// Live mode reads the base from the URL (https://x.github.io/sonneninsel/ → /sonneninsel).
const BASE = (opt('--base') ?? (LIVE ? new URL(LIVE).pathname : '')).replace(/\/$/, '');
const DIST = opt('--dist') ?? 'dist';

const LANGS = { de: '', en: 'en/', tr: 'tr/', ar: 'ar/', fr: 'fr/', es: 'es/', pt: 'pt/' };
const LEGAL = ['impressum/', 'datenschutz/', 'bildnachweis/'];
const pages = [
  ...Object.entries(LANGS).map(([lang, path]) => ({ path, lang, home: true })),
  ...LEGAL.map((path) => ({ path, lang: 'de', home: false })),
];

const failures = [];
const fail = (page, msg) => failures.push(`/${page.path}: ${msg}`);
const all = (re, s) => [...s.matchAll(re)].map((m) => m[1]);
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&#39;/g, "'").replace(/&quot;/g, '"');

/** Internal references in a page: href, src, srcset entries and url(...) in inline styles. */
function references(html) {
  const refs = [
    ...all(/\s(?:href|src)="([^"]+)"/g, html),
    ...all(/\ssrcset="([^"]+)"/g, html).flatMap((s) => s.split(',').map((p) => p.trim().split(/\s+/)[0])),
    ...all(/url\(['"]?([^'")]+)['"]?\)/g, decode(html)),
  ].map(decode);
  return [...new Set(refs)].filter((r) => r.startsWith('/') && !r.startsWith('//'));
}

function checkHtml(page, html) {
  const lang = html.match(/<html[^>]*\slang="([^"]+)"/)?.[1];
  if (lang !== page.lang) fail(page, `<html lang> is "${lang}", expected "${page.lang}"`);
  const dir = html.match(/<html[^>]*\sdir="([^"]+)"/)?.[1];
  if (dir !== (page.lang === 'ar' ? 'rtl' : 'ltr')) fail(page, `<html dir> is "${dir}"`);
  if (!/<title>[^<]{10,}<\/title>/.test(html)) fail(page, 'missing or short <title>');
  const h1s = (html.match(/<h1[\s>]/g) ?? []).length;
  if (h1s !== 1) fail(page, `${h1s} h1 elements, expected 1`);
  if (!/<meta name="viewport"/.test(html)) fail(page, 'missing viewport meta');
  if (/user-scalable=no|maximum-scale=1/.test(html)) fail(page, 'viewport blocks zoom');

  // Every in-page anchor points at an element on the page.
  const ids = new Set(all(/\sid="([^"]+)"/g, html));
  for (const hash of all(/\shref="#([^"]+)"/g, html)) if (!ids.has(hash)) fail(page, `anchor #${hash} has no target`);

  // Images carry alt text (empty is allowed for decoration).
  for (const img of html.match(/<img\b[^>]*>/g) ?? []) if (!/\salt="/.test(img)) fail(page, `img without alt: ${img.slice(0, 80)}`);

  // The preview build stays out of search results; the production build does not.
  const noindex = /<meta name="robots" content="noindex"/.test(html);
  if (BASE && !noindex) fail(page, 'GitHub Pages preview should carry noindex');
  if (!BASE && page.home && noindex) fail(page, 'production home page must not carry noindex');

  if (page.home) {
    const alternates = (html.match(/<link rel="alternate" hreflang=/g) ?? []).length;
    if (alternates !== 8) fail(page, `${alternates} hreflang alternates, expected 8 (7 languages + x-default)`);
    if (!/href="tel:\+?\d+"/.test(html)) fail(page, 'no tel: link');
    if (!/href="https:\/\/wa\.me\/\d+/.test(html)) fail(page, 'no wa.me link');
    const ld = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)?.[1];
    if (!ld) fail(page, 'missing JSON-LD');
    else try { if (!JSON.parse(ld)['@graph']?.length) fail(page, 'JSON-LD has no @graph'); }
    catch (e) { fail(page, `JSON-LD does not parse: ${e.message}`); }
  }
}

async function exists(file) { try { return (await stat(file)).isFile(); } catch { return false; } }

/** Map a site path (with base) to a file in dist. */
async function resolveLocal(ref) {
  let p = decodeURIComponent(ref.split(/[?#]/)[0]);
  if (BASE) { if (!p.startsWith(BASE + '/') && p !== BASE) return null; p = p.slice(BASE.length) || '/'; }
  const candidates = p.endsWith('/') ? [join(DIST, p, 'index.html')] : [join(DIST, p), join(DIST, p, 'index.html')];
  for (const c of candidates) if (await exists(c)) return c;
  return null;
}

async function runLocal() {
  const cssRefs = new Set();
  for (const page of pages) {
    const file = join(DIST, page.path, 'index.html');
    if (!(await exists(file))) { fail(page, `missing ${file}`); continue; }
    const html = await readFile(file, 'utf8');
    checkHtml(page, html);
    for (const ref of references(html)) {
      if (ref.endsWith('.css')) cssRefs.add(ref);
      if (!(await resolveLocal(ref))) fail(page, `broken internal reference ${ref}`);
    }
  }
  // Fonts and images referenced from the stylesheets.
  for (const css of cssRefs) {
    const file = await resolveLocal(css); if (!file) continue;
    const text = await readFile(file, 'utf8');
    for (const ref of all(/url\(['"]?([^'")]+)['"]?\)/g, text).filter((r) => r.startsWith('/'))) {
      if (!(await resolveLocal(ref))) failures.push(`${css}: broken url(${ref})`);
    }
  }
  return pages.length;
}

async function runLive() {
  const root = LIVE.endsWith('/') ? LIVE : LIVE + '/';
  const origin = new URL(root).origin;
  const assets = new Set();
  for (const page of pages) {
    const url = root + page.path;
    let res;
    for (let attempt = 0; attempt < 6; attempt++) { // Pages can take a moment to serve a fresh deploy
      res = await fetch(url, { redirect: 'follow' }).catch((e) => ({ ok: false, status: e.message }));
      if (res.ok) break;
      await new Promise((r) => setTimeout(r, 5000));
    }
    if (!res.ok) { fail(page, `HTTP ${res.status} for ${url}`); continue; }
    const html = await res.text();
    checkHtml(page, html);
    for (const ref of references(html)) assets.add(ref);
  }
  for (const ref of assets) {
    const res = await fetch(origin + ref, { method: 'HEAD' }).catch((e) => ({ ok: false, status: e.message }));
    if (!res.ok) failures.push(`asset ${ref}: HTTP ${res.status}`);
  }
  return pages.length;
}

const count = LIVE ? await runLive() : await runLocal();
if (failures.length) {
  console.error(`smoke: ${failures.length} problem(s) in ${count} pages`);
  for (const f of failures) console.error('  ✗ ' + f);
  process.exit(1);
}
console.log(`smoke: ${count} pages OK${LIVE ? ` at ${LIVE}` : ` in ${DIST}/${BASE ? ` (base ${BASE})` : ''}`}`);
