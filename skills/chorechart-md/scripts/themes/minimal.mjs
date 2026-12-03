// Minimal: for teenagers and flatmates. Instrument Sans for words, JetBrains Mono for numbers,
// black on white, square boxes and one acid-lime highlighter. No cartoon, no pastel.

export default {
  id: 'minimal',
  label: 'Teen minimal',
  mood: 'Black on white, square boxes, mono numbers and one lime highlighter. Nothing childish.',
  fonts: ['Instrument+Sans:wght@400;500;600;700', 'JetBrains+Mono:wght@400;500;700'],
  css: `
.theme-minimal{--paper:#ffffff;--ink:#0d0d10;--muted:#76767f;--hair:#e4e4e8;--accent:#0d0d10;--star:#0d0d10;--star-edge:#0d0d10;--ic2:#c8ff2e;--ic-fo:1;--icon-c:#0d0d10;
  --font-head:"Instrument Sans","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif;--font-body:"Instrument Sans","Helvetica Neue",Arial,"Noto Sans Arabic","Noto Sans JP",sans-serif;--head-w:700;--name-w:500;
  --box-r:.12em;--box-bw:.1em;--box-c:#0d0d10;--band-bw:.2em;--reward-bw:.1em;--reward-r:0;--disc-r:.18em;--disc-bg:#0d0d10;--cut:#bdbdc4;
  --p0:#0d0d10;--p1:#0d0d10;--p2:#0d0d10;--p3:#0d0d10;--p4:#0d0d10;--p5:#0d0d10;--p6:#0d0d10;--p7:#0d0d10;--row:2.4}
.theme-minimal .sheet{padding:3.6em 3.6em 3em}
.theme-minimal .title{font-size:4.2em;font-weight:700;letter-spacing:-.045em;line-height:.9}
.theme-minimal .sub{font-size:1.05em;margin-top:.8em}
.theme-minimal .chip{font-family:"JetBrains Mono",ui-monospace,Menlo,monospace;text-align:end}
.theme-minimal .chip b{font-size:1em;font-weight:700;background:#c8ff2e;display:inline-block;padding:.15em .5em;color:#0d0d10}
.theme-minimal .chip span{margin-top:.45em;font-size:.85em}
.theme-minimal .name{font-size:1.4em;font-weight:600;letter-spacing:-.02em}
.theme-minimal .goal{font-family:"JetBrains Mono",ui-monospace,Menlo,monospace;font-size:.72em}
.theme-minimal .disc{font-weight:600;font-size:1em;width:2.1em;height:2.1em}
.theme-minimal .dn{font-family:"JetBrains Mono",ui-monospace,Menlo,monospace;font-weight:500;font-size:.7em}
.theme-minimal .dd{font-family:"JetBrains Mono",ui-monospace,Menlo,monospace;color:var(--ink)}
.theme-minimal .pth{font-family:"JetBrains Mono",ui-monospace,Menlo,monospace}
.theme-minimal .cname{font-weight:500}
.theme-minimal .icon{width:1.5em;height:1.5em}
.theme-minimal .ic{stroke-width:1.6}
.theme-minimal .pv,.theme-minimal .sum,.theme-minimal .sbig .n,.theme-minimal .sbox,.theme-minimal .earned,.theme-minimal .ptotal{font-family:"JetBrains Mono",ui-monospace,Menlo,monospace}
.theme-minimal .pv{font-weight:500}
.theme-minimal .total{border-top:.1em solid var(--ink)}
.theme-minimal .total .pv{background:#c8ff2e;font-weight:700;padding:.1em 0;margin-inline:.35em}
.theme-minimal .sum{color:var(--ink)}
.theme-minimal .earned .line{border-bottom-width:.1em}
.theme-minimal .reward{border-width:0;border-top:.1em solid var(--ink);padding-inline:0;background:transparent}
.theme-minimal .reward .icon{color:#0d0d10}
.theme-minimal .reward-text strong{font-weight:700;background:linear-gradient(transparent 55%,#c8ff2e 55%)}
.theme-minimal .who-big .name{font-size:3em;letter-spacing:-.04em}
.theme-minimal .sbig .starfill{fill:#c8ff2e;stroke:#0d0d10;stroke-width:1.4}
.theme-minimal .sbox .starfill{fill:#c8ff2e;stroke:#0d0d10}
.theme-minimal .sbig.last{background:#c8ff2e}
.theme-minimal .sbox.last{background:#c8ff2e}
.theme-minimal .pcard{padding:1.8em 1.7em 1.3em}
`,
};
