// The schedule: who does which chore in which week, on which days, for how many points.
// Pure functions. No dates are read from the clock, so the same file always gives the same chart.

export const DAY_KEYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];
export const DAY_SETS = {
  daily: DAY_KEYS,
  weekdays: ['mon', 'tue', 'wed', 'thu', 'fri'],
  weekend: ['sat', 'sun'],
};
export const DEFAULT_POINTS = 1;
export const DEFAULT_BOXES = 20;

/** The seven day keys in column order, starting at the week-start day. */
export function dayOrder(weekStart = 'mon') {
  const i = Math.max(0, DAY_KEYS.indexOf(weekStart));
  return [...DAY_KEYS.slice(i), ...DAY_KEYS.slice(0, i)];
}

/** The set of days a chore happens on. No "days" field means every day. */
export function choreDays(chore) {
  const d = chore.days;
  if (d === undefined) return new Set(DAY_KEYS);
  if (typeof d === 'string') return new Set(DAY_SETS[d] || DAY_KEYS);
  return new Set(d);
}

export const chorePoints = (chore) => chore.points ?? DEFAULT_POINTS;

const norm = (s) => String(s).trim().toLocaleLowerCase();

/** Person indexes a chore may go to: everyone, one person, or a named group. */
export function poolOf(doc, chore) {
  const all = doc.people.map((_, i) => i);
  if (chore.who === undefined || chore.who === 'all') return all;
  const names = Array.isArray(chore.who) ? chore.who : [chore.who];
  const out = [];
  for (const n of names) {
    const i = doc.people.findIndex((p) => norm(p.name) === norm(n));
    if (i !== -1 && !out.includes(i)) out.push(i);
  }
  return out;
}

/**
 * Who does each chore in a rotation week. Returns one array of person indexes per chore.
 * A chore with "rotate" goes to one person of its pool. Rotating chores that share a
 * pool keep their order and all move one place along each week, so nobody
 * does the same chore two weeks in a row and the shares stay equal.
 */
export function assign(doc, rotationWeek = 0) {
  const seen = new Map();
  return (doc.chores ?? []).map((chore) => {
    const pool = poolOf(doc, chore);
    if (!chore.rotate || pool.length < 2) return pool;
    const key = pool.join(',');
    const slot = seen.get(key) ?? 0;
    seen.set(key, slot + 1);
    return [pool[(((rotationWeek + slot) % pool.length) + pool.length) % pool.length]];
  });
}

const DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Parse YYYY-MM-DD as a UTC date. Returns null for anything that is not a real day. */
export function parseDate(text) {
  const m = DATE.exec(String(text ?? ''));
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  return d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3] ? d : null;
}

/** The seven dates of page `pageIndex`, or null when the file has no weekOf. */
export function weekDates(doc, pageIndex = 0) {
  const start = parseDate(doc.weekOf);
  if (!start) return null;
  const want = DAY_KEYS.indexOf(doc.weekStart || 'mon');
  const have = (start.getUTCDay() + 6) % 7; // Monday = 0
  const back = (have - want + 7) % 7;
  const first = Date.UTC(start.getUTCFullYear(), start.getUTCMonth(), start.getUTCDate() - back + 7 * pageIndex);
  return Array.from({ length: 7 }, (_, i) => new Date(first + i * 86400000));
}

/** Everything the renderer needs for one week page. */
export function buildWeek(doc, pageIndex = 0) {
  const rotationWeek = (doc.week ?? 0) + pageIndex;
  const order = dayOrder(doc.weekStart);
  const owners = assign(doc, rotationWeek);
  const people = doc.people.map((person, index) => {
    const chores = [];
    (doc.chores ?? []).forEach((chore, ci) => {
      if (!owners[ci].includes(index)) return;
      const days = choreDays(chore);
      chores.push({ chore, points: chorePoints(chore), on: order.map((k) => days.has(k)) });
    });
    const perDay = order.map((_, d) => chores.reduce((sum, c) => sum + (c.on[d] ? c.points : 0), 0));
    return { person, index, chores, perDay, total: perDay.reduce((a, b) => a + b, 0) };
  });
  return { rotationWeek, order, dates: weekDates(doc, pageIndex), people };
}

/** The layout a file uses when none is named: a chart when it has chores, else a star chart. */
export function defaultLayout(doc) {
  return doc.layout || (doc.chores?.length ? 'chart' : 'stickers');
}

export const CARDS_PER_PAGE = 4;

/** How many printed pages a layout makes. The print check compares this with the real PDF. */
export function pageCount(doc, layout = defaultLayout(doc)) {
  const weeks = doc.weeks ?? 1;
  if (layout === 'stickers') return doc.people.length;
  if (layout === 'cards') return weeks * Math.ceil(doc.people.length / CARDS_PER_PAGE);
  return weeks;
}

/** The layouts a file can print. A file with no chores can only print star charts. */
export function layoutsFor(doc) {
  return doc.chores?.length ? ['chart', 'cards', 'stickers'] : ['stickers'];
}
