// Cosmos: space adventure. Chakra Petch mission headlines, Outfit text, a deep navy sky with stars,
// glowing round tick boxes and planet-style badges. It uses a lot of ink: say so when you offer it.

const SKY = `radial-gradient(circle at 88% 6%,#46308f 0,rgba(70,48,143,0) 34%),radial-gradient(circle at 6% 98%,#12407f 0,rgba(18,64,127,0) 38%),
  radial-gradient(1.2px 1.2px at 12% 22%,#fff 50%,transparent 52%),radial-gradient(1px 1px at 31% 8%,#cfe0ff 50%,transparent 52%),
  radial-gradient(1.4px 1.4px at 58% 17%,#fff 50%,transparent 52%),radial-gradient(1px 1px at 76% 31%,#ffe9a8 50%,transparent 52%),
  radial-gradient(1.2px 1.2px at 91% 52%,#fff 50%,transparent 52%),radial-gradient(1px 1px at 8% 61%,#cfe0ff 50%,transparent 52%),
  radial-gradient(1.4px 1.4px at 44% 74%,#fff 50%,transparent 52%),radial-gradient(1px 1px at 69% 88%,#ffe9a8 50%,transparent 52%),
  radial-gradient(1.2px 1.2px at 23% 93%,#fff 50%,transparent 52%),radial-gradient(1px 1px at 95% 94%,#cfe0ff 50%,transparent 52%),#080b24`;

export default {
  id: 'cosmos',
  label: 'Space adventure',
  mood: 'Deep navy sky, glowing tick boxes, planet badges. Mission-control headlines. Uses a lot of ink.',
  fonts: ['Chakra+Petch:wght@500;600;700', 'Outfit:wght@400;500;600;700'],
  css: `
.theme-cosmos{--paper:#080b24;--ink:#eef1ff;--muted:#9aa6dc;--hair:rgba(160,175,255,.2);--accent:#ffd24a;--star:#ffd24a;--star-edge:#ffb300;--ic2:var(--pc);--ic-fo:.3;
  --font-head:"Chakra Petch","Arial Narrow",Impact,sans-serif;--font-body:"Outfit","Avenir Next","Trebuchet MS",system-ui,"Noto Sans Arabic","Noto Sans JP",sans-serif;--head-w:700;--name-w:500;
  --box-r:50%;--box-bw:.12em;--box-c:#8fa6ff;--box-bg:rgba(120,150,255,.08);--band-bw:.12em;--reward-bw:.12em;--reward-r:.4em;--reward-bg:rgba(255,210,74,.08);--label-case:uppercase;--label-ls:.1em;--cut:rgba(160,175,255,.35);
  --p0:#ff7a59;--p1:#ffd24a;--p2:#5ee0a8;--p3:#5aa9ff;--p4:#c183ff;--p5:#ff6fb1;--p6:#4fd8e8;--p7:#b5e04a;--row:2.4;background:${SKY}}
.theme-cosmos .title{font-size:3.1em;text-transform:uppercase;letter-spacing:.06em;line-height:1.02;background:linear-gradient(95deg,#fff 30%,#9fd0ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.theme-cosmos .sub{color:var(--muted);letter-spacing:.04em}
.theme-cosmos .chip{border:.12em solid #8fa6ff;border-radius:.4em;padding:.55em .9em;background:rgba(120,150,255,.1);text-transform:uppercase;letter-spacing:.1em}
.theme-cosmos .chip b{color:var(--accent)}
.theme-cosmos .chip .line{border-color:#8fa6ff}
.theme-cosmos .disc{color:#080b24;background:radial-gradient(circle at 32% 28%,#fff8 0,transparent 38%),var(--pc);box-shadow:inset -.32em -.32em .55em rgba(0,0,10,.35),0 0 .9em color-mix(in srgb,var(--pc) 55%,transparent)}
.theme-cosmos .name{text-transform:uppercase;letter-spacing:.06em;font-size:1.35em}
.theme-cosmos .band{border-bottom-color:var(--pc);box-shadow:0 .12em .5em -.3em var(--pc)}
.theme-cosmos .dn{color:var(--pc);font-family:var(--font-head);letter-spacing:.12em}
.theme-cosmos .dd{color:var(--muted)}
.theme-cosmos .pth{color:var(--muted)}
.theme-cosmos .box{box-shadow:0 0 .55em rgba(120,150,255,.45),inset 0 0 .4em rgba(120,150,255,.25)}
.theme-cosmos .mini{box-shadow:0 0 .35em rgba(120,150,255,.4)}
.theme-cosmos .total{border-top:.07em solid var(--hair)}
.theme-cosmos .sum{color:var(--ink)}
.theme-cosmos .earned .line{border-bottom-color:#8fa6ff}
.theme-cosmos .starfill{filter:drop-shadow(0 0 .25em rgba(255,210,74,.7))}
.theme-cosmos .sbig{box-shadow:0 0 .8em rgba(120,150,255,.3)}
.theme-cosmos .sbig.last{background:rgba(255,210,74,.12);box-shadow:0 0 1.2em rgba(255,210,74,.55)}
.theme-cosmos .sbig .icon{filter:drop-shadow(0 0 .3em rgba(255,210,74,.8))}
.theme-cosmos .pcard{background:rgba(8,11,36,.55)}
.theme-cosmos .ph{border-bottom-color:var(--pc)}
.theme-cosmos .reward{box-shadow:0 0 1em rgba(255,210,74,.25)}
`,
};
