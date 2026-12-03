// CLI tests: run the real entry point as a user would and check exit codes and files.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { VERSION } from '../skills/chorechart-md/scripts/chorechart-md.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const CLI = path.join(root, 'cli', 'chorechart-md.mjs');
const ENGINE = path.join(root, 'skills', 'chorechart-md', 'scripts', 'chorechart-md.mjs');
const example = path.join(root, 'examples', 'family-of-four.json');
const stars = path.join(root, 'examples', 'potty-stars.json');
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'chorechart-md-cli-'));
const run = (args, bin = CLI) => spawnSync(process.execPath, [bin, ...args], { encoding: 'utf8', cwd: tmp });
const write = (name, value) => {
  const p = path.join(tmp, name);
  fs.writeFileSync(p, typeof value === 'string' ? value : JSON.stringify(value));
  return p;
};

test('help and version', () => {
  const r = run(['help']);
  assert.equal(r.status, 0);
  assert.match(r.stdout, /Usage:/);
  assert.equal(run([]).status, 0);
  assert.equal(run(['--version']).stdout.trim(), VERSION);
});

test('the wrapper and the engine inside the skill give the same result', () => {
  assert.equal(run(['themes'], ENGINE).stdout, run(['themes']).stdout);
  const list = JSON.parse(run(['themes', '--json']).stdout);
  assert.equal(list.length, 5);
  assert.match(run(['icons']).stdout, /^bed$/m);
});

test('validate: ok exits 0; a bad file exits 1 and lists every problem', () => {
  const ok = run(['validate', example]);
  assert.equal(ok.status, 0, ok.stderr);
  const bad = run(['validate', write('bad.json', { title: '', people: [], theme: 'neon', extra: 1 })]);
  assert.equal(bad.status, 1);
  assert.match(bad.stderr, /"title" is required/);
  assert.match(bad.stderr, /"theme" is "neon"/);
  assert.match(bad.stderr, /unknown field "extra"/);
});

test('render writes the chart, cards and star pages', () => {
  const out = path.join(tmp, 'out.html');
  const r = run(['render', example, '--theme', 'chalk', '--paper', 'letter', '--out', out]);
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /chart, theme chalk, US Letter, 1 page/);
  assert.match(fs.readFileSync(out, 'utf8'), /@page\{size:215.9mm 279.4mm/);
  const cards = run(['render', example, '--layout', 'cards', '--out', path.join(tmp, 'c.html')]);
  assert.equal(cards.status, 0, cards.stderr);
  const st = run(['render', stars, '--out', path.join(tmp, 's.html')]);
  assert.match(st.stdout, /stickers, theme crayon, A4, 2 pages/);
  const noChores = run(['render', stars, '--layout', 'chart']);
  assert.equal(noChores.status, 1);
  assert.match(noChores.stderr, /needs chores/);
});

test('render, preview and week: errors and output', () => {
  assert.equal(run(['render', example, '--theme', 'nope']).status, 2);
  assert.equal(run(['render', example, '--layout', 'wall']).status, 2);
  assert.equal(run(['render']).status, 2);
  assert.equal(run(['render', path.join(tmp, 'missing.json')]).status, 1);
  assert.equal(run(['render', write('broken.json', '{ nope')]).status, 1);
  const prev = run(['preview', example, '--out', path.join(tmp, 'p.html')]);
  assert.match(prev.stdout, /3 theme previews \(crayon, nordic, minimal\)/);
  const week = run(['week', example, '--weeks', '2']);
  assert.equal(week.status, 0);
  assert.match(week.stdout, /Week 2/);
  assert.equal(run(['week', example, '--weeks', '99']).status, 2);
  assert.equal(run(['week', stars]).status, 0); // a star chart has no chores: no crash
  assert.equal(run(['fly']).status, 2);
});

test('pdf: clear error without Playwright, or a PDF with it', () => {
  const html = path.join(tmp, 'pdf.html');
  run(['render', example, '--out', html]);
  const r = spawnSync(process.execPath, [CLI, 'pdf', html], { encoding: 'utf8', cwd: tmp, env: { ...process.env, PLAYWRIGHT_PATH: path.join(tmp, 'none') } });
  assert.ok(r.status === 0 || /needs Playwright/.test(r.stderr), r.stderr);
});
