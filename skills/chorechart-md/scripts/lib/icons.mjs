// The icon set: 20 small drawings on a 24 x 24 grid. Round line work in the
// current colour, plus one soft fill (class "f") that themes can tint with --ic2.
// The artwork is fixed text in this file; no user text ever reaches it.

const P = {
  bed: '<path d="M3 5v14"/><path d="M3 15h18"/><path d="M21 19v-6a3 3 0 0 0-3-3h-8v5"/><rect class="f" x="5.2" y="9.6" width="3.6" height="3.4" rx="1.7"/>',
  dishes: '<circle class="f" cx="10.5" cy="13.5" r="7.5"/><circle cx="10.5" cy="13.5" r="3.6"/><circle cx="19" cy="5.5" r="2"/><circle cx="15.5" cy="3.4" r="1"/>',
  plants: '<path class="f" d="M7.5 14h9l-1.3 7H8.8z"/><path d="M12 14V9"/><path class="f" d="M12 11.5C8 11.5 6 9.5 6 6c4 0 6 2.2 6 5.5z"/><path class="f" d="M12 9c0-3.5 2-5.5 6-5.5 0 3.5-2 5.5-6 5.5z"/>',
  pet: '<path class="f" d="M12 12.5c-2.6 0-5 2.6-5 4.8 0 1.7 1.3 2.7 2.8 2.7.9 0 1.4-.3 2.2-.3s1.3.3 2.2.3c1.5 0 2.8-1 2.8-2.7 0-2.2-2.4-4.8-5-4.8z"/><circle cx="6.5" cy="9.5" r="1.7"/><circle cx="10" cy="6" r="1.8"/><circle cx="14" cy="6" r="1.8"/><circle cx="17.5" cy="9.5" r="1.7"/>',
  trash: '<path d="M4 7h16"/><path d="M9.5 7V4.5h5V7"/><path class="f" d="M6 7l1 13.5h10L18 7"/><path d="M10 11v6M14 11v6"/>',
  toys: '<rect class="f" x="3" y="13" width="8" height="8" rx="1.5"/><rect x="13" y="13" width="8" height="8" rx="1.5"/><rect class="f" x="8" y="3.5" width="8" height="8" rx="1.5" transform="rotate(8 12 7.5)"/>',
  homework: '<path class="f" d="M15.5 4.5l4 4L9 19l-5 1 1-5z"/><path d="M13 7l4 4"/><path d="M13 21h8"/>',
  teeth: '<path class="f" d="M7.5 3.5C5 3.5 3.5 5.5 3.5 8c0 2 1 3.5 1.5 5.5.5 2.5.6 7 2.5 7 1.8 0 1.6-4.5 4.5-4.5s2.7 4.5 4.5 4.5c1.9 0 2-4.5 2.5-7 .5-2 1.5-3.5 1.5-5.5 0-2.5-1.5-4.5-4-4.5-1.6 0-2.5.9-4.5.9S9.1 3.5 7.5 3.5z"/>',
  laundry: '<path class="f" d="M8.5 3L3 6l2.5 4.5L8 9.5V21h8V9.5l2.5 1L21 6l-5.5-3c-.7 1.6-2 2.4-3.5 2.4S9.2 4.6 8.5 3z"/>',
  table: '<path d="M5.5 3v6a3 3 0 0 0 6 0V3"/><path d="M8.5 12v9"/><path class="f" d="M18.5 21V3c-2.5 1.5-4 4.5-4 8h4z"/>',
  sweep: '<path d="M15.5 3l-3.5 9.5"/><path class="f" d="M7 12.5h10.5l2.5 8.5H5z"/><path d="M10 16.5V21M14 16.5V21"/>',
  bath: '<path class="f" d="M3 12h18v2a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5z"/><path d="M6 12V6.5a2.5 2.5 0 0 1 5 0"/><path d="M7 19l-1 2M17 19l1 2"/><circle cx="14.5" cy="6" r="1"/><circle cx="17.5" cy="8.5" r="1.2"/>',
  book: '<path class="f" d="M12 6.5C10 5 7 4.5 3 4.5v14c4 0 7 .5 9 2z"/><path d="M12 6.5C14 5 17 4.5 21 4.5v14c-4 0-7 .5-9 2z"/>',
  cook: '<path class="f" d="M5 10.5h14V17a3.5 3.5 0 0 1-3.5 3.5h-7A3.5 3.5 0 0 1 5 17z"/><path d="M5 13H3M19 13h2"/><path d="M10 7.5h4"/><path d="M9 4.5c-1-1 1-2 0-3.2M14 4.5c-1-1 1-2 0-3.2"/>',
  shoes: '<path class="f" d="M3 17v-5l4-1c1.5 1.5 3 2.2 5 2.2l6.5 2c1.5.5 2.5 1 2.5 2.8V19H3z"/><path d="M7.5 14l1.5-1.5M10.5 15l1.5-1.5"/>',
  recycle: '<path d="M4 12a8 8 0 0 1 13.7-5.6L20 8.5"/><path d="M20 4v4.5h-4.5"/><path d="M20 12a8 8 0 0 1-13.7 5.6L4 15.5"/><path d="M4 20v-4.5h4.5"/><circle class="f" cx="12" cy="12" r="2.4"/>',
  potty: '<rect x="6" y="3" width="6" height="6" rx="1.2"/><path class="f" d="M4 10.5h16c0 4-2.5 6.5-6 7.2V21H9v-3.3c-3-.8-5-3.2-5-7.2z"/>',
  backpack: '<path d="M9 7V5.5a3 3 0 0 1 6 0V7"/><path class="f" d="M7 7h10a3 3 0 0 1 3 3v9a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-9a3 3 0 0 1 3-3z"/><path d="M8.5 15h7v6h-7z"/><path d="M10 11.5h4"/>',
  star: '<path class="f" d="M12 2.8l2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/>',
  tidy: '<path class="f" d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16v4M17 18h4"/><path d="M5 17v3M3.5 18.5h3"/>',
};

export const ICON_IDS = Object.keys(P);
export const DEFAULT_ICON = 'tidy';

/** One icon as an inline SVG. Unknown names fall back to the default icon. */
export function iconSvg(name, cls = 'ic') {
  const body = P[name] || P[DEFAULT_ICON];
  return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${body}</svg>`;
}

/** A solid star for earned stickers. */
export function starSvg(cls = 'starfill') {
  return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.2l2.9 6 6.5.9-4.8 4.6 1.2 6.5L12 17l-5.8 3.2 1.2-6.5L2.600 9.100l6.500-.9z"/></svg>`;
}
