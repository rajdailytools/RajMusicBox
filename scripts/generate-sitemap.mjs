import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');

const SITE_ORIGIN = 'https://rajmusicbox.online';
const LASTMOD = new Date().toISOString().slice(0, 10);

function readFile(relPath) {
  return fs.readFileSync(path.join(ROOT, relPath), 'utf8');
}

function escapeXml(str) {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function extractPrimaryCategorySlugs(source) {
  const start = source.indexOf('export const CATEGORIES');
  const end = source.indexOf('export const LEGACY_CATEGORIES');
  const section = start !== -1 && end !== -1 ? source.slice(start, end) : source;
  const matches = [...section.matchAll(/slug:\s*'([^']+)'/g)];
  return matches.map((m) => m[1]);
}

function extractToolSlugs(source) {
  // Parse strictly from the ToolSlug union type or the TOOLS array entries
  const arrayStart = source.indexOf('export const TOOLS');
  const section = arrayStart !== -1 ? source.slice(arrayStart) : source;
  const matches = [...section.matchAll(/^\s{4}slug:\s*'([^']+)',/gm)];
  return matches.map((m) => m[1]);
}

function extractCountryPaths(source) {
  const matches = [...source.matchAll(/^\s{4}path:\s*'(\/country\/[^']+)',/gm)];
  return matches.map((m) => m[1]);
}

function buildSitemap() {
  const categoriesSrc = readFile('src/data/categories.ts');
  const toolsSrc = readFile('src/data/tools.ts');
  const countriesSrc = readFile('src/data/countries.ts');

  const categorySlugs = extractPrimaryCategorySlugs(categoriesSrc);
  const toolSlugs = extractToolSlugs(toolsSrc);
  const countryPaths = extractCountryPaths(countriesSrc);

  const staticPaths = [
    '/',
    '/tools',
    '/categories',
    '/countries',
    '/about',
    '/contact',
    '/privacy-policy',
    '/terms-and-conditions',
    '/disclaimer',
    '/advertising-policy',
  ];

  const orderedPaths = [
    ...staticPaths,
    ...categorySlugs.map((slug) => `/categories/${slug}`),
    ...toolSlugs.map((slug) => `/tools/${slug}`),
    ...countryPaths,
  ];

  // Deduplicate and reject any query strings, hashes, or accidental non-root paths
  const seen = new Set();
  const validUrls = [];

  for (const p of orderedPaths) {
    if (!p || !p.startsWith('/') || p.includes('?') || p.includes('#')) continue;
    const fullUrl = `${SITE_ORIGIN}${p}`;
    if (seen.has(fullUrl)) continue;
    seen.add(fullUrl);
    validUrls.push(fullUrl);
  }

  if (categorySlugs.length === 0 || toolSlugs.length === 0 || countryPaths.length === 0) {
    throw new Error(
      `Sitemap extraction failed (categories=${categorySlugs.length}, tools=${toolSlugs.length}, countries=${countryPaths.length})`
    );
  }

  const xmlLines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...validUrls.map(
      (url) => `  <url>\n    <loc>${escapeXml(url)}</loc>\n    <lastmod>${LASTMOD}</lastmod>\n  </url>`
    ),
    '</urlset>',
    '',
  ];

  const outPath = path.join(ROOT, 'public', 'sitemap.xml');
  fs.writeFileSync(outPath, xmlLines.join('\n'), 'utf8');

  console.log(
    `Generated public/sitemap.xml with ${validUrls.length} unique URLs (${staticPaths.length} static, ${categorySlugs.length} categories, ${toolSlugs.length} tools, ${countryPaths.length} countries).`
  );
}

buildSitemap();
