// Render a chart document to one self-contained HTML file.
// The output is print-ready: @page matches the paper, one printed page per .page, and a
// small inline script shrinks the type until each page fits (data-fit="ok" on <html>).
//
// Three layouts:
//   chart     the fridge sheet: every person, their chores, seven day boxes, totals. One page per week.
//   cards     small cut-out cards, one per child, four to a sheet.
//   stickers  one star chart per person: a big grid of boxes with the reward in the last one.

import { esc, langDir, initial } from './text.mjs';
import { PAPERS, DEFAULT_PAPER } from './papers.mjs';
import { iconSvg, starSvg } from './icons.mjs';
import { buildWeek, defaultLayout, pageCount, CARDS_PER_PAGE, DEFAULT_BOXES } from './schedule.mjs';
import { THEMES, THEME_IDS, DEFAULT_THEME } from '../themes/index.mjs';

export const DEFAULT_LABELS = {
  week: 'Week',
  pts: 'pts',
  weekOf: 'Week of',
  total: 'Total',
  earned: 'Earned',
  goal: 'Goal',
  prize: 'Prize',
  reward: 'Reward',
  rest: 'Rest week',
  stars: 'Stars',
  starChart: '{name}’s star chart',
};

const BASE_CSS = `
*{box-sizing:border-box;margin:0;padding:0}
html{-webkit-print-color-adjust:exact;print-color-adjust:exact;-webkit-text-size-adjust:100%}
body{background:#d8d8d3;display:flex;flex-direction:column;align-items:center;gap:36px;padding:36px 16px}
.page{position:relative;flex:none;width:var(--w);height:var(--h);overflow:hidden;display:flex;flex-direction:column;
  font-size:calc(var(--k) * var(--scale, 1) * 10pt);line-height:1.25;background:var(--paper);color:var(--ink);font-family:var(--font-body);
  box-shadow:0 1px 2px rgba(0,0,0,.1),0 16px 40px rgba(0,0,0,.2);overflow-wrap:anywhere}
.sheet{position:relative;flex:1 1 auto;min-height:0;display:flex;flex-direction:column;padding:3.4em 3.4em 3em;gap:1.3em}
.head{position:relative;flex:none;display:flex;align-items:flex-end;justify-content:space-between;gap:1.6em}
.head-text{min-width:0}
.title{font-family:var(--font-head);font-size:3em;line-height:1;font-weight:var(--head-w,700)}
.sub{margin-top:.55em;color:var(--muted);font-size:1.08em}
.chip{flex:none;text-align:end;font-family:var(--font-head);line-height:1.15}
.chip b{display:block;font-size:1.25em;font-weight:var(--head-w,700)}
.chip span{display:block;font-size:.92em;color:var(--muted)}
.chip .line{display:inline-block;width:9em;height:1.1em;border-bottom:.09em solid var(--ink);vertical-align:bottom}
.main{flex:1 1 auto;min-height:0;overflow:hidden;display:flex;flex-direction:column;gap:.95em}
.block{flex:none}
.row{display:grid;grid-template-columns:minmax(0,1fr) repeat(7,3.15em) 3em;column-gap:.25em;align-items:center}
.band{min-height:2.8em;padding-bottom:.35em;border-bottom:var(--band-bw,.16em) solid var(--pc)}
.who{display:flex;align-items:center;gap:.75em;min-width:0}
.disc{flex:none;width:2.3em;height:2.3em;border-radius:var(--disc-r,50%);background:var(--disc-bg,var(--pc));color:var(--disc-ink,#fff);display:grid;place-items:center;font-family:var(--font-head);font-weight:var(--head-w,700);font-size:1.12em;line-height:1}
.who-text{min-width:0}
.name{display:block;font-family:var(--font-head);font-size:1.5em;line-height:1.05;font-weight:var(--head-w,700)}
.goal{display:block;margin-top:.2em;font-size:.82em;color:var(--muted);line-height:1.15}
.dh{text-align:center;line-height:1;align-self:end}
.dn{display:block;font-size:.8em;font-weight:700;letter-spacing:.05em;text-transform:uppercase}
.dd{display:block;margin-top:.2em;font-size:.74em;color:var(--muted);font-variant-numeric:tabular-nums}
.pth{font-size:.74em;color:var(--muted);text-align:center;align-self:end;text-transform:uppercase;letter-spacing:.05em}
.chore{min-height:calc(var(--row) * 1em);border-bottom:.05em solid var(--hair)}
.cn{display:flex;align-items:center;gap:.65em;min-width:0;padding-inline-end:.4em}
.icon{flex:none;width:1.8em;height:1.8em;color:var(--icon-c,var(--pc))}
.ic{display:block;width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.ic .f{fill:var(--ic2,currentColor);fill-opacity:var(--ic-fo,.28)}
.cname{font-size:1.06em;font-weight:var(--name-w,600);line-height:1.1}
.cell{display:grid;place-items:center;min-height:100%}
.box{display:block;width:1.5em;height:1.5em;border:var(--box-bw,.13em) solid var(--box-c,var(--ink));border-radius:var(--box-r,.35em);background:var(--box-bg,transparent)}
.cell.off::after{content:"";width:.85em;height:.1em;border-radius:1em;background:var(--hair)}
.pv{text-align:center;font-weight:700;font-size:.98em;font-variant-numeric:tabular-nums}
.total{min-height:1.85em;background:var(--total-bg,transparent)}
.total .cn{font-weight:700;font-size:.92em;text-transform:var(--label-case,none);letter-spacing:var(--label-ls,0)}
.sum{text-align:center;font-size:.9em;color:var(--muted);font-variant-numeric:tabular-nums}
.total .pv{font-size:1.1em}
.earned{display:flex;align-items:baseline;gap:.6em;padding-top:.5em;font-size:.9em;color:var(--muted)}
.earned .line{flex:0 1 11em;min-width:4em;height:1.15em;border-bottom:.08em solid var(--ink)}
.rest{padding:1em 0;color:var(--muted);font-style:italic}
.reward{flex:none;margin-top:auto;display:flex;align-items:center;gap:1em;padding:.85em 1.2em;border:var(--reward-bw,.14em) solid var(--accent);background:var(--reward-bg,transparent);border-radius:var(--reward-r,.6em)}
.reward .icon{width:2.4em;height:2.4em;color:var(--accent)}
.reward-text{min-width:0;font-size:1.1em;line-height:1.2}
.reward-text small{display:block;font-size:.72em;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);margin-bottom:.2em}
.reward-text strong{font-family:var(--font-head);font-weight:var(--head-w,700);font-size:1.15em}

/* cards: four to a sheet */
.layout-cards{display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr}
.pcard{position:relative;min-height:0;min-width:0;overflow:hidden;display:flex;flex-direction:column;gap:.5em;padding:2.1em 2em 1.7em;font-size:1.02em;box-shadow:0 0 0 .04em var(--cut,var(--hair))}
.ph{flex:none;display:flex;align-items:center;gap:.7em;padding-bottom:.55em;border-bottom:var(--band-bw,.16em) solid var(--pc)}
.ph .disc{width:2.5em;height:2.5em}
.ph .name{font-size:1.5em}
.ph .wk{display:block;margin-top:.15em;font-size:.82em;color:var(--muted)}
.prow{display:grid;grid-template-columns:minmax(0,1fr) repeat(7,1.7em);column-gap:.2em;align-items:center;min-height:2.5em;border-bottom:.05em solid var(--hair)}
.prow.pdays{min-height:0;border:0;color:var(--muted);font-size:.8em;font-weight:700;text-align:center;text-transform:uppercase;padding-top:.2em}
.prow .icon{width:1.5em;height:1.5em}
.prow .cn{gap:.5em}
.prow .cname{font-size:1em}
.mini{display:block;width:1.35em;height:1.35em;margin:auto;border:var(--box-bw,.13em) solid var(--box-c,var(--ink));border-radius:var(--box-r,.3em);background:var(--box-bg,transparent)}
.prow .off{display:block;width:.7em;height:.1em;margin:auto;border-radius:1em;background:var(--hair)}
.ptotal{flex:none;display:flex;justify-content:space-between;gap:.8em;font-size:.9em;color:var(--muted)}
.ptotal b{color:var(--ink)}
.stars{flex:none;margin-top:auto}
.stars h3{font-family:var(--font-head);font-size:1em;font-weight:var(--head-w,700);margin-bottom:.4em}
.sg{display:grid;grid-template-columns:repeat(var(--sc),1fr);gap:.3em}
.sbox{aspect-ratio:1;display:grid;place-items:center;border:var(--box-bw,.13em) solid var(--box-c,var(--ink));border-radius:var(--sbox-r,var(--box-r,.3em));font-size:.7em;color:var(--muted);font-variant-numeric:tabular-nums;min-width:0}
.sbox .starfill{width:72%;height:72%}
.sbox.done{border-color:var(--star)}
.sbox.last{border-color:var(--accent);color:var(--accent)}
.starfill{fill:var(--star);stroke:var(--star-edge,var(--star));stroke-width:1.2;stroke-linejoin:round}
.pprize{flex:none;margin-top:.5em;font-size:.88em;color:var(--muted)}
.pprize b{color:var(--ink)}

/* stickers: one big chart per person */
.who-big{flex:none;display:flex;align-items:center;gap:1.1em}
.who-big .disc{width:3.8em;height:3.8em;font-size:1.7em}
.who-big .name{font-size:2.6em}
.stage{flex:1 1 auto;min-height:0;overflow:hidden;display:flex;flex-direction:column;justify-content:center;gap:1.2em}
.sgrid{display:grid;grid-template-columns:repeat(var(--cols),var(--bs));gap:var(--sg);justify-content:center}
.sbig{position:relative;width:var(--bs);height:var(--bs);display:grid;place-items:center;border:var(--box-bw,.13em) solid var(--box-c,var(--ink));border-radius:var(--sbig-r,var(--box-r,.5em));background:var(--box-bg,transparent)}
.sbig .n{position:absolute;bottom:.35em;left:0;right:0;text-align:center;font-size:.9em;color:var(--muted);font-variant-numeric:tabular-nums}
.sbig .starfill{width:68%;height:68%}
.sbig.done{border-color:var(--star)}
.sbig.last{border-color:var(--accent);border-width:calc(var(--box-bw,.13em) * 1.6)}
.sbig.last .icon{width:62%;height:62%;color:var(--accent)}
.sbig.last .n{color:var(--accent);font-weight:700}

@media screen{.page{break-inside:avoid}}
@media print{
  html,body{width:var(--page-w)}
  body{background:none;padding:0;display:block}
  .page{box-shadow:none;break-after:page;page-break-after:always}
  section.page:last-of-type{break-after:auto;page-break-after:auto}
}
/* the theme picker: first page of each theme, scaled down side by side */
.pv-wrap{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;gap:28px}
.pv-fig{display:flex;flex-direction:column;align-items:center;gap:12px}
.pv-fig figcaption{font:600 14px/1.3 system-ui,-apple-system,"Segoe UI",sans-serif;color:#26282c}
.pv-fig figcaption span{font-weight:400;color:#5f6368}
.pv-box{overflow:hidden;box-shadow:0 1px 2px rgba(0,0,0,.1),0 16px 40px rgba(0,0,0,.2)}
.pv-box .page{box-shadow:none;transform:scale(var(--pv));transform-origin:0 0}
@media print{.pv-wrap{display:block}.pv-fig{break-after:page}}`;

// Shrink the type of a page in small steps until nothing overflows. Runs again after web
// fonts load and before printing. Sets data-fit on <html> for the print check.
const FIT_SCRIPT = `(function(){function over(p){var o=false;p.querySelectorAll('[data-fit]').forEach(function(e){if(e.scrollHeight>e.clientHeight+1||e.scrollWidth>e.clientWidth+1)o=true;});return o;}
function fit(){var bad=0;document.querySelectorAll('.page').forEach(function(p){var s=1;p.style.setProperty('--scale','1');while(over(p)&&s>0.5){s=Math.round((s-0.03)*100)/100;p.style.setProperty('--scale',String(s));}p.setAttribute('data-scale',String(s));if(over(p))bad++;});document.documentElement.setAttribute('data-fit',bad?'overflow':'ok');}
fit();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(fit);addEventListener('load',fit);addEventListener('beforeprint',fit);})();`;

function pickTheme(id) {
  const theme = THEMES[id];
  if (!theme) throw new Error(`unknown theme "${id}"; use one of: ${THEME_IDS.join(', ')}`);
  return theme;
}

function pickPaper(id) {
  const paper = PAPERS[id];
  if (!paper) throw new Error(`unknown paper "${id}"; use one of: ${Object.keys(PAPERS).join(', ')}`);
  return paper;
}

function fontLink(themes) {
  const families = [...new Set(themes.flatMap((t) => t.fonts || []))];
  if (!families.length) return '';
  return `<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?${families.map((f) => `family=${f}`).join('&amp;')}&amp;display=swap">`;
}

const EM_MM = 3.528; // one em at 10 pt

/** Format dates for the day heads and the week chip. */
function formatters(lang) {
  const make = (opts) => {
    try {
      return new Intl.DateTimeFormat(lang, { timeZone: 'UTC', ...opts });
    } catch {
      return new Intl.DateTimeFormat('en', { timeZone: 'UTC', ...opts });
    }
  };
  return {
    day: make({ weekday: 'short' }),
    narrow: make({ weekday: 'narrow' }),
    num: make({ day: 'numeric' }),
    short: make({ day: 'numeric', month: 'short' }),
  };
}

// 2024-01-01 was a Monday: a fixed reference for weekday names.
const refDay = (key) => new Date(Date.UTC(2024, 0, 1 + ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'].indexOf(key)));

const ctxFor = (doc, theme, paper, labels) => ({ doc, theme, paper, labels, fmt: formatters(doc.lang || 'en'), k: paper.w / 210 });

const pageOpen = (c, layout, extra = '') =>
  `<section class="page theme-${c.theme.id} layout-${layout}" style="--w:${c.paper.w}mm;--h:${c.paper.h}mm;--k:${(c.paper.w / 210).toFixed(4)}${extra}">`;

const personStyle = (i) => `--pc:var(--p${i % 8})`;

function weekChip(c, week, pageIndex) {
  const { doc, labels, fmt } = c;
  const rotates = doc.chores.some((ch) => ch.rotate);
  const multi = (doc.weeks ?? 1) > 1 || (doc.week ?? 0) > 0;
  const num = week.rotationWeek + 1;
  if (week.dates) {
    const range = `${fmt.short.format(week.dates[0])} – ${fmt.short.format(week.dates[6])}`;
    return `<div class="chip">${rotates || multi ? `<b>${esc(labels.week)} ${num}</b>` : ''}<span>${esc(range)}</span></div>`;
  }
  if (rotates || multi) return `<div class="chip"><b>${esc(labels.week)} ${num}</b><span>${esc(labels.weekOf)} <i class="line"></i></span></div>`;
  return `<div class="chip"><b>${esc(labels.weekOf)}</b><span><i class="line"></i></span></div>`;
}

function goalLine(c, person) {
  const { doc, labels } = c;
  const goal = person.goal ?? doc.reward?.points;
  const prize = person.prize;
  const parts = [];
  if (goal) parts.push(`${esc(labels.goal)} ${goal}`);
  if (prize) parts.push(`<span dir="auto">${esc(prize)}</span>`);
  return parts.length ? `<span class="goal">${parts.join(' · ')}</span>` : '';
}

function dayHead(c, week, d) {
  const key = week.order[d];
  const date = week.dates?.[d];
  return `<div class="dh"><span class="dn">${esc(c.fmt.day.format(refDay(key)))}</span>${date ? `<span class="dd">${esc(c.fmt.num.format(date))}</span>` : ''}</div>`;
}

function choreRow(item) {
  const cells = item.on.map((on) => (on ? '<div class="cell"><i class="box"></i></div>' : '<div class="cell off"></div>')).join('');
  return `<div class="row chore"><div class="cn"><span class="icon">${iconSvg(item.chore.icon)}</span><span class="cname" dir="auto">${esc(item.chore.name)}</span></div>${cells}<div class="pv">${item.points}</div></div>`;
}

function block(c, week, p) {
  const { labels } = c;
  const head = `<div class="row band"><div class="who"><span class="disc" dir="auto">${esc(initial(p.person.name))}</span><div class="who-text"><strong class="name" dir="auto">${esc(p.person.name)}</strong>${goalLine(c, p.person)}</div></div>${week.order.map((_, d) => dayHead(c, week, d)).join('')}<div class="pth">${esc(labels.pts)}</div></div>`;
  if (!p.chores.length) {
    return `<article class="block" style="${personStyle(p.index)}">${head}<p class="rest">${esc(labels.rest)}</p></article>`;
  }
  const rows = p.chores.map(choreRow).join('');
  const total = `<div class="row total"><div class="cn">${esc(labels.total)}</div>${p.perDay.map((n) => `<div class="sum">${n || ''}</div>`).join('')}<div class="pv">${p.total}</div></div>`;
  const earned = `<div class="earned"><span>${esc(labels.earned)}</span><i class="line"></i><span>/ ${p.total}</span></div>`;
  return `<article class="block" style="${personStyle(p.index)}">${head}${rows}${total}${earned}</article>`;
}

/** Row height in em: tall when the chart is short, tight when it is long. */
function rowHeight(c, week) {
  const rows = week.people.reduce((n, p) => n + Math.max(p.chores.length, 1), 0);
  const pageEm = c.paper.h / (EM_MM * c.k);
  const reward = c.doc.reward?.prize || c.doc.reward?.points ? 6.2 : 0;
  const room = pageEm - 6.8 - 10 - reward - week.people.length * 7.4;
  return Math.max(1.95, Math.min(4.8, room / rows)).toFixed(2);
}

function rewardBar(c) {
  const { doc, labels } = c;
  const r = doc.reward;
  if (!r || (!r.prize && !r.points)) return '';
  const text = [r.points ? `${esc(labels.goal)} ${r.points}` : '', r.prize ? `<span dir="auto">${esc(r.prize)}</span>` : ''].filter(Boolean).join(' · ');
  return `<footer class="reward"><span class="icon">${iconSvg('star')}</span><div class="reward-text"><small>${esc(labels.reward)}</small><strong>${text}</strong></div></footer>`;
}

function head(c, chip) {
  const { doc } = c;
  return `<header class="head"><div class="head-text"><h1 class="title" dir="auto">${esc(doc.title)}</h1>${doc.subtitle ? `<p class="sub" dir="auto">${esc(doc.subtitle)}</p>` : ''}</div>${chip}</header>`;
}

function chartPage(c, pageIndex) {
  const week = buildWeek(c.doc, pageIndex);
  return `${pageOpen(c, 'chart', `;--row:${rowHeight(c, week)}`)}<div class="sheet">${head(c, weekChip(c, week, pageIndex))}<div class="main" data-fit>${week.people.map((p) => block(c, week, p)).join('')}${rewardBar(c)}</div></div></section>`;
}

/* ---- cards ---- */

function starBoxes(c, person, cls = 'sbox') {
  const boxes = c.doc.stickers?.boxes ?? DEFAULT_BOXES;
  const done = person.stars ?? 0;
  let out = '';
  for (let i = 1; i <= boxes; i++) {
    if (i === boxes) out += `<div class="${cls} last"><span class="icon">${iconSvg('star')}</span></div>`;
    else out += `<div class="${cls}${i <= done ? ' done' : ''}">${i <= done ? starSvg() : i}</div>`;
  }
  return out;
}

function personCard(c, week, p) {
  const { doc, labels, fmt } = c;
  const days = week.order.map((k) => `<span>${esc(fmt.narrow.format(refDay(k)))}</span>`).join('');
  const rows = p.chores
    .map((it) => `<div class="prow"><div class="cn"><span class="icon">${iconSvg(it.chore.icon)}</span><span class="cname" dir="auto">${esc(it.chore.name)}</span></div>${it.on.map((on) => (on ? '<i class="mini"></i>' : '<i class="off"></i>')).join('')}</div>`)
    .join('');
  const goal = p.person.goal ?? doc.reward?.points;
  const prize = p.person.prize ?? doc.stickers?.prize ?? doc.reward?.prize;
  let wk = '';
  if (week.dates) wk = `${fmt.short.format(week.dates[0])} – ${fmt.short.format(week.dates[6])}`;
  else if (doc.chores.some((ch) => ch.rotate) || (doc.weeks ?? 1) > 1) wk = `${labels.week} ${week.rotationWeek + 1}`;
  const boxes = doc.stickers?.boxes ?? DEFAULT_BOXES;
  const stars = `<div class="stars"><h3>${esc(labels.stars)}</h3><div class="sg" style="--sc:${Math.min(10, boxes)}">${starBoxes(c, p.person)}</div></div>`;
  const total = `<div class="ptotal"><span>${esc(labels.total)} <b>${p.total}</b> ${esc(labels.pts)}</span><span>${esc(labels.earned)} ______${goal ? ` · ${esc(labels.goal)} <b>${goal}</b>` : ''}</span></div>`;
  const pz = prize ? `<p class="pprize">${esc(labels.prize)}: <b dir="auto">${esc(prize)}</b></p>` : '';
  return `<article class="pcard" data-fit style="${personStyle(p.index)}"><header class="ph"><span class="disc" dir="auto">${esc(initial(p.person.name))}</span><div><strong class="name" dir="auto">${esc(p.person.name)}</strong>${wk ? `<span class="wk">${esc(wk)}</span>` : ''}</div></header><div class="prow pdays"><span></span>${days}</div>${rows || `<p class="rest">${esc(labels.rest)}</p>`}${total}${stars}${pz}</article>`;
}

function cardsPage(c, pageIndex, chunk, week) {
  return `${pageOpen(c, 'cards')}${chunk.map((p) => personCard(c, week, p)).join('')}</section>`;
}

/* ---- stickers ---- */

function stickerPage(c, index) {
  const { doc, labels } = c;
  const person = doc.people[index];
  const boxes = doc.stickers?.boxes ?? DEFAULT_BOXES;
  const cols = Math.ceil(Math.sqrt(boxes * 0.85));
  const gap = 1;
  const bs = ((50 - (cols - 1) * gap) / cols).toFixed(2);
  const prize = doc.stickers?.prize ?? person.prize ?? doc.reward?.prize;
  const cells = [];
  const done = person.stars ?? 0;
  for (let i = 1; i <= boxes; i++) {
    if (i === boxes) cells.push(`<div class="sbig last"><span class="n">${i}</span><span class="icon">${iconSvg('star')}</span></div>`);
    else cells.push(`<div class="sbig${i <= done ? ' done' : ''}"><span class="n">${i}</span>${i <= done ? starSvg() : ''}</div>`);
  }
  const heading = labels.starChart.replace('{name}', person.name);
  const reward = prize
    ? `<footer class="reward"><span class="icon">${iconSvg('star')}</span><div class="reward-text"><small>${esc(labels.reward)}</small><strong dir="auto">${esc(prize)}</strong></div></footer>`
    : '';
  return `${pageOpen(c, 'stickers', `;--cols:${cols};--bs:${bs}em;--sg:${gap}em;${personStyle(index)}`)}<div class="sheet">${head(c, '')}<div class="who-big"><span class="disc" dir="auto">${esc(initial(person.name))}</span><strong class="name" dir="auto">${esc(heading)}</strong></div><div class="stage" data-fit><div class="sgrid">${cells.join('')}</div></div>${reward}</div></section>`;
}

/** All pages of one layout, as an array of HTML strings. */
function pages(c, layout, onlyFirst = false) {
  const { doc } = c;
  const out = [];
  if (layout === 'stickers') {
    for (let i = 0; i < doc.people.length; i++) {
      out.push(stickerPage(c, i));
      if (onlyFirst) break;
    }
    return out;
  }
  const weeks = onlyFirst ? 1 : doc.weeks ?? 1;
  for (let w = 0; w < weeks; w++) {
    if (layout === 'chart') out.push(chartPage(c, w));
    else {
      const week = buildWeek(doc, w);
      for (let i = 0; i < week.people.length; i += CARDS_PER_PAGE) {
        out.push(cardsPage(c, w, week.people.slice(i, i + CARDS_PER_PAGE), week));
        if (onlyFirst) return out;
      }
    }
  }
  return out;
}

function documentHtml({ doc, themes, paper, body, webfonts }) {
  const lang = doc.lang || 'en';
  return `<!doctype html>
<html lang="${esc(lang)}" dir="${langDir(lang)}" data-fit="pending">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(doc.title)}</title>
${webfonts ? fontLink(themes) : ''}
<style>
@page{size:${paper.w}mm ${paper.h}mm;margin:0}
:root{--page-w:${paper.w}mm;--page-h:${paper.h}mm}
${BASE_CSS}
${themes.map((t) => t.css).join('\n')}
</style>
</head>
<body>
${body}
<script>${FIT_SCRIPT}</script>
</body>
</html>
`;
}

function withLabels(doc) {
  return { ...DEFAULT_LABELS, ...(doc.labels || {}) };
}

/** Render a print-ready chart. Options override the document's theme, paper and layout. */
export function renderChart(doc, { theme, paper, layout, webfonts = true } = {}) {
  const t = pickTheme(theme || doc.theme || DEFAULT_THEME);
  const p = pickPaper(paper || doc.paper || DEFAULT_PAPER);
  const lay = layout || defaultLayout(doc);
  if (lay !== 'stickers' && !doc.chores?.length) throw new Error(`the "${lay}" layout needs chores; add some, or use --layout stickers`);
  const c = ctxFor(doc, t, p, withLabels(doc));
  return documentHtml({ doc, themes: [t], paper: p, body: pages(c, lay).join('\n'), webfonts });
}

/** The same chart in several themes side by side (first page only), for the user to pick one. */
export function renderPreview(doc, { themes = THEME_IDS.slice(0, 3), paper, layout, webfonts = true } = {}) {
  const list = themes.map(pickTheme);
  const p = pickPaper(paper || doc.paper || DEFAULT_PAPER);
  const lay = layout || defaultLayout(doc);
  const scale = 0.42;
  const figs = list
    .map((t) => {
      const c = ctxFor(doc, t, p, withLabels(doc));
      const page = pages(c, lay, true)[0];
      return `<figure class="pv-fig"><div class="pv-box" style="--pv:${scale};width:${(p.w * scale).toFixed(1)}mm;height:${(p.h * scale).toFixed(1)}mm">${page}</div><figcaption>${esc(t.id)} <span>· ${esc(t.label)}</span></figcaption></figure>`;
    })
    .join('\n');
  return documentHtml({ doc, themes: list, paper: p, body: `<div class="pv-wrap">${figs}</div>`, webfonts });
}

export { pageCount };
