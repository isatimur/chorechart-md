// Every piece of user text must reach the page escaped. Two layers:
//   1. known attack strings in every text field, theme, paper and layout;
//   2. a seeded property test with random hostile text (replay with the seed).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { renderChart, renderPreview } from '../skills/chorechart-md/scripts/lib/render.mjs';
import { THEME_IDS } from '../skills/chorechart-md/scripts/themes/index.mjs';
import { PAPER_IDS } from '../skills/chorechart-md/scripts/lib/papers.mjs';

const ATTACKS = [
  '<script>alert(1)</script>',
  '<img src=x onerror=alert(1)>',
  '"><svg onload=alert(1)>',
  "'><iframe src=javascript:alert(1)>",
  '</title><script>alert(1)</script>',
  '</style><script>alert(1)</script>',
  '&lt;script&gt; already escaped &amp; stays text',
];

/** The only <script> is the fit script; no tag carries an on* handler; no injected tag appears. */
function assertSafe(html, label) {
  assert.equal((html.match(/<script\b/gi) || []).length, 1, `${label}: one script only`);
  for (const [tag] of html.matchAll(/<[a-z][^>]*>/gi)) {
    assert.doesNotMatch(tag.replace(/"[^"]*"/g, '""'), /\son[a-z]+\s*=/i, `${label}: event handler in ${tag.slice(0, 80)}`);
  }
  assert.doesNotMatch(html, /<(iframe|img)\b/i, `${label}: injected tag`);
  assert.doesNotMatch(html, /<svg[^>]*onload/i, `${label}: injected svg`);
  assert.doesNotMatch(html, /<[^>]*javascript:/i, `${label}: javascript: URL in a tag`);
}

const docWith = (a) => ({
  title: a,
  subtitle: a,
  people: [{ name: a, prize: a, goal: 5, stars: 1 }, { name: 'Other' }],
  chores: [{ name: a, who: 'Other' }, { name: 'Rotating', rotate: true }],
  reward: { prize: a, points: 3 },
  stickers: { boxes: 6, prize: a },
  labels: { week: a, weekOf: a, total: a, earned: a, goal: a, prize: a, reward: a, rest: a, stars: a, starChart: a, pts: a },
});

test('attack strings in every text field, theme, paper and layout are escaped', () => {
  for (const attack of ATTACKS) {
    for (const theme of THEME_IDS) {
      for (const paper of PAPER_IDS) {
        for (const layout of ['chart', 'cards', 'stickers']) assertSafe(renderChart(docWith(attack), { theme, paper, layout }), `${theme}/${paper}/${layout}: ${attack}`);
      }
    }
  }
});

test('the lang attribute cannot break out of its quotes', () => {
  const html = renderChart({ ...docWith('x'), lang: 'en" onload="alert(1)' });
  assert.match(html, /lang="en&quot; onload=&quot;alert\(1\)"/);
  assertSafe(html, 'lang');
});

test('preview escapes too', () => assertSafe(renderPreview(docWith(ATTACKS[1])), 'preview'));

function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const PIECES = ['<', '>', '"', "'", '&', '</', '<script>', 'onerror=', 'javascript:', '`', '{{', 'a', 'é', 'ж', '字', ' '];

test('property: random hostile text never produces a tag or handler', () => {
  const seed = Number(process.env.SEED || 20261203);
  const next = rng(seed);
  for (let i = 0; i < 60; i++) {
    const text = Array.from({ length: 1 + Math.floor(next() * 12) }, () => PIECES[Math.floor(next() * PIECES.length)]).join('');
    const theme = THEME_IDS[i % THEME_IDS.length];
    const layout = ['chart', 'cards', 'stickers'][i % 3];
    assertSafe(renderChart(docWith(text), { theme, layout }), `seed ${seed} #${i} ${JSON.stringify(text)}`);
  }
});
