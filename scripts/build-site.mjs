// Build the website assets from the real engine. Never hand-draw a sample.
//   site/examples/<example>.html            every example, in its own theme and layout (full print output)
//   site/examples/family-of-four-<theme>.html   the family chart in all five themes
//   site/examples/family-of-four-cards.html     the per-child cards
//   site/shots/<name>.jpg                   a screenshot of the first page of each of the above
//   site/sitemap.xml                        the home page plus every example page
// Run: npm run site            (shots need Playwright; skip them with --no-shots)
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { renderChart } from '../skills/chorechart-md/scripts/lib/render.mjs';
import { validate } from '../skills/chorechart-md/scripts/lib/validate.mjs';
import { THEME_IDS } from '../skills/chorechart-md/scripts/themes/index.mjs';

const SITE_URL = 'https://isatimur.github.io/chorechart-md/';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = path.join(root, 'site');
const exDir = path.join(site, 'examples');
const shotDir = path.join(site, 'shots');
rmSync(exDir, { recursive: true, force: true });
rmSync(shotDir, { recursive: true, force: true });
for (const d of [exDir, shotDir]) mkdirSync(d, { recursive: true });

const load = (f) => {
  const doc = JSON.parse(readFileSync(path.join(root, 'examples', f), 'utf8'));
  const { errors } = validate(doc);
  if (errors.length) throw new Error(`${f}: ${errors.join('; ')}`);
  return doc;
};
const examples = readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json')).sort();
const pages = [];
const add = (name, html) => {
  const out = path.join(exDir, `${name}.html`);
  writeFileSync(out, html);
  pages.push({ out, name });
};
for (const file of examples) {
  const name = path.basename(file, '.json');
  add(name, renderChart(load(file)));
}
const family = load('family-of-four.json');
for (const theme of THEME_IDS) add(`family-of-four-${theme}`, renderChart(family, { theme }));
add('family-of-four-cards', renderChart(family, { layout: 'cards' }));
console.log(`rendered ${pages.length} pages into site/examples/`);

const today = new Date().toISOString().slice(0, 10);
const urls = [`  <url><loc>${SITE_URL}</loc><lastmod>${today}</lastmod></url>`].concat(pages.map((p) => `  <url><loc>${SITE_URL}examples/${path.basename(p.out)}</loc></url>`));
writeFileSync(path.join(site, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
console.log(`wrote site/sitemap.xml: ${urls.length} URLs`);

if (!process.argv.includes('--no-shots')) {
  const { loadPlaywright, openCard } = await import('./load-playwright.mjs');
  const { chromium } = loadPlaywright();
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1000, height: 1300 }, deviceScaleFactor: 1.6 });
  for (const p of pages) {
    await openCard(page, p.out);
    const fit = await page.evaluate(() => document.documentElement.dataset.fit);
    if (fit !== 'ok') throw new Error(`${p.out}: the type does not fit the page`);
    const target = path.join(shotDir, `${p.name}.jpg`);
    await (await page.$('.page')).screenshot({ path: target, type: 'jpeg', quality: 84 });
    console.log(`shot site/shots/${p.name}.jpg`);
  }
  await browser.close();
}
