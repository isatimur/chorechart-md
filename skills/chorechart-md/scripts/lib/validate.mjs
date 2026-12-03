// Validate a chart document. Zero dependencies: this mirrors schema/chorechart-md.schema.json,
// and test/engine.test.mjs keeps the two in step.

import { THEME_IDS } from '../themes/index.mjs';
import { PAPER_IDS } from './papers.mjs';
import { ICON_IDS } from './icons.mjs';
import { charCount } from './text.mjs';
import { DAY_KEYS, DAY_SETS, DEFAULT_BOXES, parseDate, buildWeek } from './schedule.mjs';

export const LIMITS = { title: 80, subtitle: 120, personName: 24, choreName: 40, prize: 60, label: 40 };
export const COUNTS = { people: [1, 8], chores: [0, 16], boxes: [4, 40], weeks: [1, 8], points: [1, 20], goal: [1, 999] };
export const LAYOUTS = ['chart', 'cards', 'stickers'];
export const LABEL_KEYS = ['week', 'pts', 'weekOf', 'total', 'earned', 'goal', 'prize', 'reward', 'rest', 'stars', 'starChart'];
export const REQUIRED = ['title', 'people'];
const FIELDS = ['$schema', 'title', 'subtitle', 'lang', 'theme', 'paper', 'layout', 'weekStart', 'weekOf', 'week', 'weeks', 'people', 'chores', 'reward', 'stickers', 'labels'];
const PERSON = ['name', 'goal', 'prize', 'stars'];
const CHORE = ['name', 'icon', 'points', 'days', 'who', 'rotate'];
const LANG = /^[A-Za-z]{2,3}(-[A-Za-z0-9]{2,8})*$/;

const isInt = (v, [lo, hi]) => Number.isInteger(v) && v >= lo && v <= hi;
const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);

/** Check a document. Returns { errors, warnings }; errors block rendering. */
export function validate(doc) {
  const errors = [];
  const warnings = [];
  const bad = (m) => errors.push(m);
  if (!isObj(doc)) return { errors: ['the file must hold one JSON object'], warnings };

  for (const key of Object.keys(doc)) if (!FIELDS.includes(key)) bad(`unknown field "${key}" (allowed: ${FIELDS.slice(1).join(', ')})`);
  if (typeof doc.title !== 'string' || doc.title.trim() === '') bad('"title" is required and must be non-empty text');
  for (const key of ['$schema', 'subtitle', 'lang', 'theme', 'paper', 'layout', 'weekStart', 'weekOf']) {
    if (doc[key] !== undefined && typeof doc[key] !== 'string') bad(`"${key}" must be text`);
  }
  for (const key of ['title', 'subtitle']) {
    if (typeof doc[key] === 'string' && charCount(doc[key]) > LIMITS[key]) bad(`"${key}" has ${charCount(doc[key])} characters; the limit is ${LIMITS[key]}`);
  }
  if (typeof doc.theme === 'string' && !THEME_IDS.includes(doc.theme)) bad(`"theme" is "${doc.theme}"; use one of: ${THEME_IDS.join(', ')}`);
  if (typeof doc.paper === 'string' && !PAPER_IDS.includes(doc.paper)) bad(`"paper" is "${doc.paper}"; use one of: ${PAPER_IDS.join(', ')}`);
  if (typeof doc.layout === 'string' && !LAYOUTS.includes(doc.layout)) bad(`"layout" is "${doc.layout}"; use one of: ${LAYOUTS.join(', ')}`);
  if (typeof doc.weekStart === 'string' && !DAY_KEYS.includes(doc.weekStart)) bad(`"weekStart" is "${doc.weekStart}"; use one of: ${DAY_KEYS.join(', ')}`);
  if (typeof doc.lang === 'string' && !LANG.test(doc.lang)) bad(`"lang" is "${doc.lang}"; use a language tag such as "en", "pt-BR" or "ar"`);
  if (typeof doc.weekOf === 'string' && !parseDate(doc.weekOf)) bad(`"weekOf" is "${doc.weekOf}"; use a real date written YYYY-MM-DD`);
  if (doc.week !== undefined && !(Number.isInteger(doc.week) && doc.week >= 0 && doc.week <= 520)) bad('"week" must be a whole number from 0 to 520');
  if (doc.weeks !== undefined && !isInt(doc.weeks, COUNTS.weeks)) bad(`"weeks" must be a whole number from ${COUNTS.weeks.join(' to ')}`);

  // People.
  const names = [];
  if (!Array.isArray(doc.people)) bad('"people" is required: a list of one to eight people, each with a "name"');
  else {
    if (!isInt(doc.people.length, COUNTS.people)) bad(`"people" holds ${doc.people.length} entries; use ${COUNTS.people.join(' to ')}`);
    doc.people.forEach((p, i) => {
      const at = `people[${i}]`;
      if (!isObj(p)) return bad(`${at} must be an object with a "name"`);
      for (const k of Object.keys(p)) if (!PERSON.includes(k)) bad(`${at}: unknown field "${k}" (allowed: ${PERSON.join(', ')})`);
      if (typeof p.name !== 'string' || p.name.trim() === '') bad(`${at}: "name" is required and must be non-empty text`);
      else {
        if (charCount(p.name) > LIMITS.personName) bad(`${at}: "name" has ${charCount(p.name)} characters; the limit is ${LIMITS.personName}`);
        const n = p.name.trim().toLocaleLowerCase();
        if (names.includes(n)) bad(`${at}: the name "${p.name}" is used twice; give each person a different name`);
        names.push(n);
      }
      if (p.goal !== undefined && !isInt(p.goal, COUNTS.goal)) bad(`${at}: "goal" must be a whole number of points from ${COUNTS.goal.join(' to ')}`);
      if (p.prize !== undefined && (typeof p.prize !== 'string' || charCount(p.prize) > LIMITS.prize)) bad(`${at}: "prize" must be text of at most ${LIMITS.prize} characters`);
      const boxes = doc.stickers?.boxes ?? DEFAULT_BOXES;
      if (p.stars !== undefined && !(Number.isInteger(p.stars) && p.stars >= 0 && p.stars <= (Number.isInteger(boxes) ? boxes : DEFAULT_BOXES))) {
        bad(`${at}: "stars" must be a whole number from 0 to the number of sticker boxes (${boxes})`);
      }
    });
  }

  // Chores.
  if (doc.chores !== undefined && !Array.isArray(doc.chores)) bad('"chores" must be a list');
  else if (Array.isArray(doc.chores)) {
    if (!isInt(doc.chores.length, COUNTS.chores)) bad(`"chores" holds ${doc.chores.length} entries; use at most ${COUNTS.chores[1]}`);
    doc.chores.forEach((c, i) => {
      const at = `chores[${i}]`;
      if (!isObj(c)) return bad(`${at} must be an object with a "name"`);
      for (const k of Object.keys(c)) if (!CHORE.includes(k)) bad(`${at}: unknown field "${k}" (allowed: ${CHORE.join(', ')})`);
      if (typeof c.name !== 'string' || c.name.trim() === '') bad(`${at}: "name" is required and must be non-empty text`);
      else if (charCount(c.name) > LIMITS.choreName) bad(`${at}: "name" has ${charCount(c.name)} characters; the limit is ${LIMITS.choreName}`);
      if (c.icon !== undefined && !ICON_IDS.includes(c.icon)) bad(`${at}: "icon" is "${c.icon}"; use one of: ${ICON_IDS.join(', ')}`);
      if (c.points !== undefined && !isInt(c.points, COUNTS.points)) bad(`${at}: "points" must be a whole number from ${COUNTS.points.join(' to ')}`);
      if (c.rotate !== undefined && typeof c.rotate !== 'boolean') bad(`${at}: "rotate" must be true or false`);
      if (c.days !== undefined) {
        const ok = typeof c.days === 'string' ? Object.keys(DAY_SETS).includes(c.days) : Array.isArray(c.days) && c.days.length > 0 && c.days.every((d) => DAY_KEYS.includes(d));
        if (!ok) bad(`${at}: "days" must be "daily", "weekdays", "weekend", or a list of: ${DAY_KEYS.join(', ')}`);
      }
      if (c.who !== undefined) {
        const list = typeof c.who === 'string' ? [c.who] : Array.isArray(c.who) ? c.who : null;
        if (!list || (Array.isArray(c.who) && !list.length)) bad(`${at}: "who" must be a name, a list of names, or "all"`);
        else for (const n of list) if (n !== 'all' && !names.includes(String(n).trim().toLocaleLowerCase())) bad(`${at}: "who" names "${n}", who is not in "people"`);
      }
    });
  }

  // Reward, stickers, labels.
  if (doc.reward !== undefined) {
    if (!isObj(doc.reward)) bad('"reward" must be an object with "points" and "prize"');
    else {
      for (const k of Object.keys(doc.reward)) if (!['points', 'prize'].includes(k)) bad(`reward: unknown field "${k}" (allowed: points, prize)`);
      if (doc.reward.points !== undefined && !isInt(doc.reward.points, COUNTS.goal)) bad(`reward: "points" must be a whole number from ${COUNTS.goal.join(' to ')}`);
      if (doc.reward.prize !== undefined && (typeof doc.reward.prize !== 'string' || charCount(doc.reward.prize) > LIMITS.prize)) bad(`reward: "prize" must be text of at most ${LIMITS.prize} characters`);
    }
  }
  if (doc.stickers !== undefined) {
    if (!isObj(doc.stickers)) bad('"stickers" must be an object with "boxes" and "prize"');
    else {
      for (const k of Object.keys(doc.stickers)) if (!['boxes', 'prize'].includes(k)) bad(`stickers: unknown field "${k}" (allowed: boxes, prize)`);
      if (doc.stickers.boxes !== undefined && !isInt(doc.stickers.boxes, COUNTS.boxes)) bad(`stickers: "boxes" must be a whole number from ${COUNTS.boxes.join(' to ')}`);
      if (doc.stickers.prize !== undefined && (typeof doc.stickers.prize !== 'string' || charCount(doc.stickers.prize) > LIMITS.prize)) bad(`stickers: "prize" must be text of at most ${LIMITS.prize} characters`);
    }
  }
  if (doc.labels !== undefined) {
    if (!isObj(doc.labels)) bad('"labels" must be an object of text');
    else {
      for (const [k, v] of Object.entries(doc.labels)) {
        if (!LABEL_KEYS.includes(k)) bad(`labels: unknown label "${k}" (allowed: ${LABEL_KEYS.join(', ')})`);
        else if (typeof v !== 'string' || charCount(v) > LIMITS.label) bad(`labels.${k} must be text of at most ${LIMITS.label} characters`);
      }
    }
  }

  // Cross checks, only when the parts above are sound.
  if (!errors.length) {
    const chores = doc.chores ?? [];
    if (doc.layout && doc.layout !== 'stickers' && !chores.length) bad(`"layout" is "${doc.layout}" but there are no chores; add chores or use "stickers"`);
    chores.forEach((c, i) => {
      if (c.rotate && (c.who === undefined || c.who === 'all' ? doc.people.length : [].concat(c.who).length) < 2) {
        warnings.push(`chores[${i}] ("${c.name}") rotates but only one person can do it, so it never moves`);
      }
    });
    if (chores.length) {
      const weeks = Math.min(doc.weeks ?? 1, 4);
      const shown = new Set();
      for (let w = 0; w < weeks; w++) buildWeek(doc, w).people.forEach((p) => p.chores.length && shown.add(p.index));
      doc.people.forEach((p, i) => {
        if (!shown.has(i)) warnings.push(`${p.name} has no chores: no chore lists them. Add them to a chore's "who".`);
      });
      const week = buildWeek(doc, 0);
      for (const p of week.people) {
        const goal = p.person.goal ?? doc.reward?.points;
        if (goal && p.total && goal > p.total) warnings.push(`${p.person.name}: the goal of ${goal} points is more than the ${p.total} points the chores give in week 1`);
      }
    }
  }
  return { errors, warnings };
}
