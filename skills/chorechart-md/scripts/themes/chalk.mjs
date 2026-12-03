// Chalk: a classroom chalkboard in a wooden frame. Caveat Brush headlines, Patrick Hand text,
// chalk-white lines, dashed rules and wobbly hand-drawn boxes. Uses a lot of ink.

export default {
  id: 'chalk',
  label: 'Chalkboard',
  mood: 'Slate green board in a wooden frame, chalk handwriting, wobbly hand-drawn boxes. Uses a lot of ink.',
  fonts: ['Caveat+Brush', 'Patrick+Hand'],
  css: `
.theme-chalk{--paper:#22302b;--ink:#f4f2ea;--muted:#b9c4bb;--hair:rgba(244,242,234,.28);--accent:#f6d964;--star:#f6d964;--star-edge:#f6d964;--ic2:var(--pc);--ic-fo:.18;
  --font-head:"Caveat Brush","Segoe Script","Bradley Hand",cursive;--font-body:"Patrick Hand","Segoe Print","Bradley Hand",system-ui,"Noto Sans Arabic","Noto Sans JP",sans-serif;--head-w:400;--name-w:400;
  --box-r:.32em .5em .3em .55em/.5em .3em .55em .32em;--box-bw:.1em;--box-c:#f4f2ea;--band-bw:.1em;--reward-bw:.1em;--reward-r:.6em .9em .5em 1em/.9em .5em 1em .6em;--cut:rgba(244,242,234,.4);
  --p0:#f29fb7;--p1:#8fd0f0;--p2:#a8d98a;--p3:#f6d964;--p4:#c3b1f0;--p5:#f5a65b;--p6:#8be0c8;--p7:#e6e6e0;--row:2.4;
  background:radial-gradient(ellipse at 18% 8%,rgba(255,255,255,.1),transparent 52%),radial-gradient(ellipse at 84% 92%,rgba(255,255,255,.07),transparent 46%),
  radial-gradient(ellipse at 50% 50%,rgba(0,0,0,.18),transparent 78%),#22302b;border:1.1em solid #8a6238;border-image:linear-gradient(135deg,#a98053,#6f4a26 55%,#93693c) 1;
  text-shadow:0 0 .12em rgba(244,242,234,.28);font-size-adjust:none}
.theme-chalk .sheet{padding:2.6em 2.6em 2.2em}
.theme-chalk .title{font-size:4em;line-height:.95;font-weight:400;transform:rotate(-1.2deg);transform-origin:left bottom;text-decoration:underline wavy #f6d964 .06em;text-underline-offset:.16em}
.theme-chalk .sub{font-size:1.25em}
.theme-chalk .chip{border:.1em solid var(--ink);border-radius:.6em .9em .5em 1em/.9em .5em 1em .6em;padding:.45em .9em .55em;transform:rotate(1.6deg)}
.theme-chalk .chip b{color:#f6d964;font-size:1.5em;font-weight:400}
.theme-chalk .chip span{color:var(--ink);font-size:1.1em}
.theme-chalk .name{font-size:1.9em;font-weight:400;color:var(--pc)}
.theme-chalk .goal{font-size:.95em}
.theme-chalk .band{border-bottom-style:dashed;border-bottom-color:var(--pc)}
.theme-chalk .disc{background:transparent;border:.12em solid var(--pc);color:var(--pc);border-radius:48% 52% 45% 55%/55% 45% 52% 48%;font-size:1.25em}
.theme-chalk .dn{font-family:var(--font-head);font-weight:400;font-size:1.1em;letter-spacing:.04em;color:var(--pc)}
.theme-chalk .dd{font-size:.9em}
.theme-chalk .chore{border-bottom-style:dashed}
.theme-chalk .cname{font-size:1.2em;font-weight:400}
.theme-chalk .icon{width:1.9em;height:1.9em}
.theme-chalk .ic{stroke-width:1.5}
.theme-chalk .pv{font-family:var(--font-head);font-size:1.3em;font-weight:400}
.theme-chalk .total{border-top:.1em dashed var(--hair)}
.theme-chalk .total .cn{font-family:var(--font-head);font-size:1.15em;font-weight:400}
.theme-chalk .sum{font-size:1.1em;color:var(--ink)}
.theme-chalk .earned{font-size:1.1em}
.theme-chalk .earned .line{border-bottom-style:dashed}
.theme-chalk .reward{font-size:1.05em}
.theme-chalk .reward-text strong{font-weight:400;font-size:1.4em}
.theme-chalk .sbig:nth-child(odd){border-radius:.5em .3em .55em .32em/.3em .55em .32em .5em}
.theme-chalk .sbig.last{border-style:dashed}
.theme-chalk .pcard{padding:1.8em 1.7em 1.3em}
.theme-chalk .ph .name{font-size:1.9em}
`,
};
