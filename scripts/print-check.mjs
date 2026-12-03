// Prove the print layout: render every example in every layout, theme and paper, print each to
// PDF in Chromium, and require the exact page count with type that fits and stays readable.
// Run: npm run print-check [-- outDir]   (needs Playwright, see load-playwright.mjs)
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadPlaywright, openCard, countPdfPages } from './load-playwright.mjs';
import { renderChart } from '../skills/chorechart-md/scripts/lib/render.mjs';
import { validate } from '../skills/chorechart-md/scripts/lib/validate.mjs';
import { pageCount, layoutsFor } from '../skills/chorechart-md/scripts/lib/schedule.mjs';
import { PAPER_IDS } from '../skills/chorechart-md/scripts/lib/papers.mjs';
import { THEME_IDS } from '../skills/chorechart-md/scripts/themes/index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = process.argv[2] || path.join(root, '.cache', 'print-check');
mkdirSync(outDir, { recursive: true });

// Below this the fit script has shrunk the type too far to read.
const MIN_SCALE = 0.75;

const examples = readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json')).sort();
if (!examples.length) throw new Error('no examples/*.json to check');

const { chromium } = loadPlaywright();
const browser = await chromium.launch();
const page = await browser.newPage();
let failures = 0;
let total = 0;
for (const file of examples) {
  const doc = JSON.parse(readFileSync(path.join(root, 'examples', file), 'utf8'));
  const { errors } = validate(doc);
  if (errors.length) throw new Error(`${file}: ${errors.join('; ')}`);
  for (const layout of layoutsFor(doc)) {
    for (const theme of THEME_IDS) {
      for (const paper of PAPER_IDS) {
        const name = `${path.basename(file, '.json')}-${layout}-${theme}-${paper}`;
        const html = path.join(outDir, `${name}.html`);
        writeFileSync(html, renderChart(doc, { theme, paper, layout }));
        await openCard(page, html);
        await page.emulateMedia({ media: 'print' });
        const fit = await page.evaluate(() => ({
          fit: document.documentElement.dataset.fit,
          scale: Math.min(...[...document.querySelectorAll('.page')].map((p) => Number(p.dataset.scale || 0))),
        }));
        const pdf = await page.pdf({ path: path.join(outDir, `${name}.pdf`), preferCSSPageSize: true, printBackground: true });
        await page.emulateMedia({ media: 'screen' });
        const pages = countPdfPages(pdf);
        const want = pageCount(doc, layout);
        const ok = pages === want && fit.fit === 'ok' && fit.scale >= MIN_SCALE;
        total++;
        if (!ok) failures++;
        console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}: ${pages}/${want} pages, fit=${fit.fit}, scale=${fit.scale}`);
      }
    }
  }
}
await browser.close();
console.log(failures ? `${failures} of ${total} layouts failed` : `all ${total} layouts print on the expected number of pages at a readable size (PDFs in ${path.relative(root, outDir) || outDir})`);
process.exit(failures ? 1 : 0);
