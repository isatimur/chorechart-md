// Engine tests: validation, rotation, totals, dates, rendering, direction, schema agreement.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validate, LABEL_KEYS } from '../skills/chorechart-md/scripts/lib/validate.mjs';
import { renderChart, renderPreview } from '../skills/chorechart-md/scripts/lib/render.mjs';
import { assign, buildWeek, weekDates, dayOrder, pageCount, defaultLayout, parseDate } from '../skills/chorechart-md/scripts/lib/schedule.mjs';
import { ICON_IDS } from '../skills/chorechart-md/scripts/lib/icons.mjs';
import { esc, langDir } from '../skills/chorechart-md/scripts/lib/text.mjs';
import { PAPER_IDS } from '../skills/chorechart-md/scripts/lib/papers.mjs';
import { THEME_IDS } from '../skills/chorechart-md/scripts/themes/index.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const examples = fs.readdirSync(path.join(root, 'examples')).filter((f) => f.endsWith('.json'));
const load = (f) => JSON.parse(fs.readFileSync(path.join(root, 'examples', f), 'utf8'));
const base = { title: 'Chores', people: [{ name: 'A' }, { name: 'B' }], chores: [{ name: 'Dishes', rotate: true }, { name: 'Bins', rotate: true }] };

test('there are at least five examples and every one is valid', () => {
  assert.ok(examples.length >= 5);
  for (const f of examples) assert.deepEqual(validate(load(f)).errors, [], f);
});

test('validate: required fields, unknown fields, limits, enums, references', () => {
  assert.deepEqual(validate(base), { errors: [], warnings: [] });
  assert.match(validate({ people: [{ name: 'A' }] }).errors.join(), /"title" is required/);
  assert.match(validate({ title: 'x' }).errors.join(), /"people" is required/);
  assert.match(validate({ ...base, colour: 1 }).errors.join(), /unknown field "colour"/);
  assert.match(validate({ ...base, theme: 'neon' }).errors.join(), /"theme" is "neon"/);
  assert.match(validate({ ...base, paper: 'a6' }).errors.join(), /"paper" is "a6"/);
  assert.match(validate({ ...base, weekStart: 'x' }).errors.join(), /"weekStart"/);
  assert.match(validate({ ...base, weekOf: '2026-02-30' }).errors.join(), /"weekOf"/);
  assert.match(validate({ ...base, people: [{ name: 'A' }, { name: 'a' }] }).errors.join(), /used twice/);
  assert.match(validate({ ...base, chores: [{ name: 'x', icon: 'rocket' }] }).errors.join(), /"icon" is "rocket"/);
  assert.match(validate({ ...base, chores: [{ name: 'x', points: 0 }] }).errors.join(), /"points"/);
  assert.match(validate({ ...base, chores: [{ name: 'x', days: ['funday'] }] }).errors.join(), /"days"/);
  assert.match(validate({ ...base, chores: [{ name: 'x', who: 'Zed' }] }).errors.join(), /"Zed", who is not in "people"/);
  assert.match(validate({ ...base, labels: { nope: 'x' } }).errors.join(), /unknown label/);
  assert.match(validate({ ...base, layout: 'cards', chores: [] }).errors.join(), /no chores/);
  assert.match(validate({ title: 'x', people: [{ name: 'A', stars: 30 }] }).errors.join(), /"stars"/);
  assert.equal(validate({ title: 'x', people: [] }).errors.length > 0, true);
});

test('rotation: two people swap each week and shares stay equal', () => {
  const w0 = assign(base, 0);
  const w1 = assign(base, 1);
  assert.deepEqual(w0, [[0], [1]]);
  assert.deepEqual(w1, [[1], [0]]);
  assert.deepEqual(assign(base, 2), w0);
  const four = { people: ['a', 'b', 'c', 'd'].map((name) => ({ name })), chores: [1, 2, 3, 4].map((n) => ({ name: `c${n}`, rotate: true })) };
  for (let w = 0; w < 8; w++) assert.deepEqual(assign(four, w).flat().sort(), [0, 1, 2, 3], `week ${w}`);
  assert.notDeepEqual(assign(four, 0), assign(four, 1));
});

test('who: fixed, shared group, and everyone', () => {
  const doc = { people: [{ name: 'A' }, { name: 'B' }, { name: 'C' }], chores: [{ name: 'x', who: 'b' }, { name: 'y', who: ['A', 'C'] }, { name: 'z' }] };
  assert.deepEqual(assign(doc, 0), [[1], [0, 2], [0, 1, 2]]);
});

test('totals: points times days, per day and per week', () => {
  const doc = { people: [{ name: 'A' }], chores: [{ name: 'x', points: 3, days: ['mon', 'wed'] }, { name: 'y' }], weekStart: 'sun' };
  const p = buildWeek(doc).people[0];
  assert.equal(p.total, 3 * 2 + 7);
  assert.deepEqual(p.perDay, [1, 4, 1, 4, 1, 1, 1]); // sun mon tue wed thu fri sat
});

test('week start and dates', () => {
  assert.deepEqual(dayOrder('sat').slice(0, 3), ['sat', 'sun', 'mon']);
  assert.equal(parseDate('2026-13-01'), null);
  const sun = weekDates({ weekOf: '2026-03-04', weekStart: 'sun' });
  assert.equal(sun[0].toISOString().slice(0, 10), '2026-03-01');
  const mon = weekDates({ weekOf: '2026-03-04' }, 1);
  assert.equal(mon[0].toISOString().slice(0, 10), '2026-03-09');
  assert.equal(weekDates({}), null);
});

test('page counts and default layout', () => {
  assert.equal(defaultLayout(base), 'chart');
  assert.equal(defaultLayout({ people: [{ name: 'A' }] }), 'stickers');
  assert.equal(pageCount({ ...base, weeks: 3 }), 3);
  assert.equal(pageCount({ ...base, weeks: 2, people: Array.from({ length: 5 }, (_, i) => ({ name: `p${i}` })) }, 'cards'), 4);
  assert.equal(pageCount(base, 'stickers'), 2);
  for (const f of examples) {
    const doc = load(f);
    for (const theme of THEME_IDS) {
      const html = renderChart(doc, { theme });
      assert.equal((html.match(/<section class="page /g) || []).length, pageCount(doc), `${f}/${theme}`);
    }
  }
});

test('render: every layout, theme and paper produces a page; icons are inline SVG', () => {
  for (const theme of THEME_IDS) {
    for (const paper of PAPER_IDS) {
      for (const layout of ['chart', 'cards', 'stickers']) {
        const html = renderChart({ ...base, stickers: { boxes: 12 } }, { theme, paper, layout });
        assert.match(html, new RegExp(`theme-${theme}`));
        assert.match(html, /@page\{size:/);
      }
    }
  }
  const html = renderChart({ ...base, chores: ICON_IDS.map((icon) => ({ name: icon, icon })) });
  assert.equal((html.match(/<svg class="ic"/g) || []).length, ICON_IDS.length * 2); // two people share every chore
});

test('render: the stickers layout fills earned stars and marks the prize box', () => {
  const html = renderChart({ title: 'S', people: [{ name: 'Kit', stars: 3 }], stickers: { boxes: 8, prize: 'Zoo' } });
  assert.equal((html.match(/class="sbig done"/g) || []).length, 3);
  assert.equal((html.match(/class="sbig last"/g) || []).length, 1);
  assert.match(html, />Zoo</);
});

test('render: the chart layout needs chores', () => {
  assert.throws(() => renderChart({ title: 'x', people: [{ name: 'A' }] }, { layout: 'chart' }), /needs chores/);
});

test('preview shows three themes by default', () => {
  const html = renderPreview(base);
  assert.equal((html.match(/class="pv-fig"/g) || []).length, 3);
});

test('right to left, CJK, Cyrillic and accents', () => {
  assert.equal(langDir('ar'), 'rtl');
  assert.equal(langDir('he-IL'), 'rtl');
  assert.equal(langDir('en'), 'ltr');
  const rtl = renderChart({ title: 'مهام', lang: 'ar', people: [{ name: 'ليلى' }], chores: [{ name: 'ترتيب السرير' }] });
  assert.match(rtl, /<html lang="ar" dir="rtl"/);
  assert.match(rtl, /ليلى/);
  const mixed = renderChart({ title: 'お手伝い', lang: 'ja', people: [{ name: 'Ёлка' }, { name: 'Zoë' }], chores: [{ name: 'ゴミ出し' }] });
  for (const s of ['お手伝い', 'Ёлка', 'Zoë', 'ゴミ出し']) assert.match(mixed, new RegExp(s));
  assert.match(mixed, /<html lang="ja" dir="ltr"/);
});

test('esc handles the five dangerous characters', () => {
  assert.equal(esc(`<>&"'`), '&lt;&gt;&amp;&quot;&#39;');
});

test('the two schema files agree with the engine', () => {
  const a = fs.readFileSync(path.join(root, 'schema', 'chorechart-md.schema.json'), 'utf8');
  const b = fs.readFileSync(path.join(root, 'skills', 'chorechart-md', 'schema.json'), 'utf8');
  assert.equal(a, b);
  const s = JSON.parse(a);
  assert.deepEqual(s.properties.theme.enum, THEME_IDS);
  assert.deepEqual(s.properties.paper.enum, PAPER_IDS);
  assert.deepEqual(s.properties.chores.items.properties.icon.enum, ICON_IDS);
  assert.deepEqual(Object.keys(s.properties.labels.properties), LABEL_KEYS.slice().sort((x, y) => Object.keys(s.properties.labels.properties).indexOf(x) - Object.keys(s.properties.labels.properties).indexOf(y)));
  assert.deepEqual(s.required, ['title', 'people']);
});
