// Crayon: bright and round. Baloo headlines, Nunito text, a six-colour crayon stripe,
// fat rounded boxes and a tilted yellow week badge. Made to be coloured in.

export default {
  id: 'crayon',
  label: 'Crayon bright',
  mood: 'Bright, round and cheerful. A rainbow stripe, fat boxes, a badge that tilts. Made for ages 4 to 9.',
  fonts: ['Baloo+2:wght@500;700;800', 'Nunito:wght@500;700;800'],
  css: `
.theme-crayon{--paper:#fffefb;--ink:#241f3d;--muted:#6a6585;--hair:#d9d3ee;--accent:#ff5a4e;--star:#ffbf1f;--star-edge:#e59a00;--ic2:var(--pc);--ic-fo:.3;
  --font-head:"Baloo 2","Arial Rounded MT Bold","Trebuchet MS",sans-serif;--font-body:"Nunito","Trebuchet MS",system-ui,"Noto Sans Arabic","Noto Sans JP",sans-serif;--head-w:800;--name-w:700;
  --box-r:.5em;--box-bw:.17em;--box-c:#241f3d;--band-bw:.22em;--reward-bw:.2em;--reward-r:1.1em;--reward-bg:#fff4cf;--cut:#c9c2e6;
  --p0:#ff5a4e;--p1:#1f9bff;--p2:#27b865;--p3:#a15cf5;--p4:#ff8a1f;--p5:#ff5fa8;--p6:#12b5c9;--p7:#7aa800;--row:2.4}
.theme-crayon .sheet::before{content:"";position:absolute;inset:0 0 auto 0;height:1.3em;
  background:linear-gradient(90deg,#ff5a4e 0 16.6%,#ff8a1f 0 33.3%,#ffbf1f 0 50%,#27b865 0 66.6%,#1f9bff 0 83.3%,#a15cf5 0)}
.theme-crayon .head{margin-top:.6em}
.theme-crayon .title{font-size:3.5em;line-height:.95;letter-spacing:-.01em;transform:rotate(-1.4deg);transform-origin:left bottom;display:inline-block;
  background:linear-gradient(transparent 76%,#ffd84d 76% 92%,transparent 92%)}
.theme-crayon .sub{font-weight:700}
.theme-crayon .chip{background:#ffd84d;color:#241f3d;padding:.6em 1em .7em;border-radius:1.4em 1em 1.5em 1em;transform:rotate(2.5deg);box-shadow:.2em .25em 0 #241f3d}
.theme-crayon .chip span{color:#241f3d}
.theme-crayon .chip .line{border-color:#241f3d}
.theme-crayon .band{background:color-mix(in srgb,var(--pc) 15%,#fff);border-radius:1.1em 1.1em 0 0;padding:.5em .8em .45em;border-bottom-width:.28em}
.theme-crayon .disc{border:.17em solid #fff;box-shadow:0 0 0 .13em var(--pc)}
.theme-crayon .chore{border-bottom:.09em dashed var(--hair);padding:0 .8em}
.theme-crayon .total{background:color-mix(in srgb,var(--pc) 15%,#fff);border-radius:0 0 1em 1em;padding:0 .8em}
.theme-crayon .box{background:#fff}
.theme-crayon .earned{padding-inline:.8em;font-weight:700}
.theme-crayon .earned .line{border-bottom-style:dotted}
.theme-crayon .name{font-size:1.65em}
.theme-crayon .dn{color:var(--pc);filter:brightness(.82)}
.theme-crayon .cname{font-weight:800}
.theme-crayon .sbig{border-radius:50%;background:#fff}
.theme-crayon .sbig.last{background:#fff4cf}
.theme-crayon .sbox{border-radius:50%}
.theme-crayon .sbig:nth-child(5n+1){border-color:#ff5a4e}.theme-crayon .sbig:nth-child(5n+2){border-color:#ff8a1f}.theme-crayon .sbig:nth-child(5n+3){border-color:#27b865}.theme-crayon .sbig:nth-child(5n+4){border-color:#1f9bff}.theme-crayon .sbig:nth-child(5n){border-color:#a15cf5}
.theme-crayon .sbig.last{border-color:#ff5a4e}
.theme-crayon .pcard{background:#fffefb}
.theme-crayon .ph{background:color-mix(in srgb,var(--pc) 15%,#fff);border-radius:1em;border-bottom:0;padding:.55em .7em}
`,
};
