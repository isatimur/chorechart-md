// Nordic: calm and airy. Fraunces headlines, Figtree text, hairlines, round tick circles,
// muted fjord colours and a thin frame inside the page edge.

export default {
  id: 'nordic',
  label: 'Scandinavian calm',
  mood: 'Quiet and airy. Soft serif headlines, hairlines, round tick circles in muted fjord colours.',
  fonts: ['Fraunces:opsz,wght@9..144,300;9..144,500;9..144,600', 'Figtree:wght@400;500;600;700'],
  css: `
.theme-nordic{--paper:#f4f6f5;--ink:#27323a;--muted:#6c7a82;--hair:#d5dcdc;--accent:#5b8aa6;--star:#d6a84a;--star-edge:#b98a2c;--ic2:var(--pc);--ic-fo:.22;
  --font-head:"Fraunces","Iowan Old Style",Georgia,"Noto Naskh Arabic","Noto Serif JP",serif;--font-body:"Figtree","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif;--head-w:500;--name-w:500;
  --box-r:50%;--box-bw:.09em;--box-c:#8b9aa3;--band-bw:.07em;--reward-bw:.07em;--reward-r:0;--disc-bg:transparent;--disc-ink:var(--pc);--label-case:uppercase;--label-ls:.08em;
  --p0:#6f9a8a;--p1:#6d8fb0;--p2:#c9a14e;--p3:#9d89ad;--p4:#5f9aa0;--p5:#b98e96;--p6:#8a9a5b;--p7:#7e8b96;--row:2.5}
.theme-nordic .sheet{padding:4.2em 4em 3.6em}
.theme-nordic .sheet::after{content:"";position:absolute;inset:1.4em;border:.06em solid #c7d0d1;pointer-events:none}
.theme-nordic .title{font-size:3.3em;font-weight:300;letter-spacing:-.02em;font-variation-settings:"opsz" 144}
.theme-nordic .sub{font-size:1.02em;letter-spacing:.02em}
.theme-nordic .chip{border-top:.07em solid var(--ink);padding-top:.6em;min-width:9em}
.theme-nordic .chip b{font-weight:500;font-size:1.1em}
.theme-nordic .disc{border:.09em solid var(--pc);color:var(--pc);font-weight:500;width:2.1em;height:2.1em}
.theme-nordic .name{font-weight:500;font-size:1.45em}
.theme-nordic .band{border-bottom-color:var(--ink)}
.theme-nordic .dn{font-weight:600;letter-spacing:.1em;font-size:.72em;color:var(--muted)}
.theme-nordic .dd{color:var(--ink);font-size:.82em}
.theme-nordic .icon{color:var(--pc);width:1.65em;height:1.65em}
.theme-nordic .ic{stroke-width:1.4}
.theme-nordic .cname{font-weight:500}
.theme-nordic .pv{font-weight:500;color:var(--muted)}
.theme-nordic .total{border-top:.07em solid var(--ink)}
.theme-nordic .sum{color:var(--ink)}
.theme-nordic .earned .line{border-bottom-width:.06em}
.theme-nordic .reward{border-width:0;border-inline-start:.28em solid var(--star);padding-inline-start:1.1em;background:#eaeeed}
.theme-nordic .sbig{border-width:.07em;background:#fff}
.theme-nordic .sbig.last{background:#fbf5e6}
.theme-nordic .sbox{background:#fff}
.theme-nordic .pcard .ph{border-bottom-color:var(--ink)}
`,
};
