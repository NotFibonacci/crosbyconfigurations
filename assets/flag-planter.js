// Flagship: Product configurator × Terra Pots. A pot thrown in code: five shapes, four materials, any size from 8 to 20 inches,
// on a saucer or an oak stand, with a snake plant if you want one. Afternoon light comes through a window onto the wall behind it.
import { hasGL, reduceQ, makeStudio, fillet, flat2d, drawProfile, rnd } from './flag-studio.js';
const $ = (r, s) => r.querySelector(s);

const SHAPES = { classic: ['Classic', 30], cylinder: ['Cylinder', 34], bowl: ['Bowl', 32], tall: ['Tall', 52], square: ['Square', 40] };
const MATS = {
  terra: { n: 'Terracotta', note: 'Unglazed and porous. Breathes, so roots stay healthy.', mult: 1, fin: { natural: ['#b8613b', 'Natural'], aged: ['#b8613b', 'Aged lime'] } },
  glazed: { n: 'Glazed ceramic', note: 'Kiln-fired glaze, glossy and watertight.', mult: 1.5, fin: { cream: ['#ebe2cf', 'Cream'], celadon: ['#a6bea2', 'Celadon'], sky: ['#9dbacb', 'Sky'], indigo: ['#2b3957', 'Indigo'], oxblood: ['#6a2921', 'Oxblood'], char: ['#2c2b2a', 'Charcoal'] } },
  concrete: { n: 'Concrete', note: 'Cast by hand. Heavy, speckled, built for outdoors.', mult: 1.35, fin: { natural: ['#a9a59d', 'Natural'], dark: ['#5a5752', 'Charcoal'] } },
  fiber: { n: 'Fiberglass', note: 'Light and frost-proof, with a smooth satin finish.', mult: 1.25, fin: { chalk: ['#e8e5de', 'Chalk'], slate: ['#5a646d', 'Slate'], moss: ['#56624a', 'Moss'], black: ['#242528', 'Black'] } }
};
const BASES = { none: ['No base', 0], saucer: ['Saucer', 1], stand: ['Oak stand', 2] };
const basePrice = (b, D) => b === 'saucer' ? Math.round(8 + D * .6) : b === 'stand' ? Math.round(46 + D * 1.5) : 0;
const plantPrice = D => Math.round(16 + D * 1.8);

const LG_planter = /*logo:planter*/'<svg viewBox="0 0 181.5 42" role="img" aria-label="Terra Pots"><path d="M18 13V6" stroke="#4f7a45" stroke-width="2" stroke-linecap="round"/><path d="M18 8.5Q11 9.5 9.5 3.5Q16.5 2.5 18 8.5Z" fill="#4f7a45"/><path d="M18 7Q24 7.5 26 2Q20 1 18 7Z" fill="#6f9a5c"/><rect x="2" y="13" width="32" height="8" rx="1.6" fill="#a0522d"/><path d="M8.5 21H27.5L24 40H12Z" fill="#a0522d"/><path d="M8.5 21H27.5L27 23.6H9Z" fill="#000" fill-opacity=".18"/><path d="M52.7 27.3l.4.7q.1.1.1.2q0 .2-.2.3l-.9.6q-.7.5-1.8.9q-1 .4-2.1.4q-.9 0-1.6-.4q-.7-.4-1.2-1.4q-.4-.9-.4-2.5v-5.2q0-.8-.1-1.5q-.1-.8-.5-1.2q-.5-.5-1.5-.5q-.4 0-.4-.4v-.9q0-.4.4-.4h2.1v-1.9q0-.3.2-.5q.6-.3 1.6-.9q1.1-.6 1.8-1.4q.1-.1.2-.1q.1 0 .1.1v4.7h3.7q.5 0 .5.4v1.2q0 .4-.5.4h-3.7v8.1q0 1 .3 1.5q.4.4.9.4q.4 0 1-.3q.5-.3 1-.6q.1-.1.3-.1q.1 0 .3.3m13.4-5.9l-8.1 3.6q.5 1.2 1.5 2.1q1.1.9 2.7.9q.9 0 1.9-.5q1-.5 1.7-1.6q.1-.1.2-.1q.2 0 .3.1q.2.1.8.5q.2 0 .2.2q0 .2-.2.5q-.8 1.4-2.1 2.3q-1.4 1-3.5 1q-2.4 0-4-1.1q-1.7-1-2.6-2.7q-.9-1.7-.9-3.7q0-2 .5-3.4q.6-1.3 1.6-2.2q.9-.9 2.1-1.3q1.2-.4 2.4-.4q1.4 0 2.5.6q1 .5 1.8 1.4q.7.8 1.1 1.7q.4 1 .4 1.8q0 .2-.3.3m-8.4 1.9l4.5-2.3q0-1.4-.7-2.2q-.6-.9-1.6-.9q-1.1 0-1.8.9q-.7.9-.7 2.3q0 .4.1 1q0 .6.2 1.2m16.2-4.4q.7-1.6 2.1-2.4q1.3-.9 2.8-.9q1.3 0 2.2.8q1 .7 1 2.1q0 .6-.2 1.1q-.1.5-.6.7l-2.6 1.1q-.2 0-.3 0q-.2 0-.2-.2q0-.1 0-.3q.2-.4.3-.7q0-.4 0-.7q0-.7-.4-1.1q-.4-.3-.9-.3q-.7 0-1.2.4q-.6.4-1 .9q-.4.6-.6 1.1v5.2q0 1.1.5 1.9q.5.7 1.5.7h.1q.4 0 .4.4v.9q0 .4-.4.4h-8.2q-.4 0-.4-.4v-.9q0-.4.4-.4h.1q1 0 1.5-.7q.5-.8.5-1.9v-3.6q0-.7-.1-1.4q-.1-.7-.4-1.2q-.3-.5-1.1-.6q-.4 0-.4-.4v-.9q0-.3.5-.4q2-.3 3.5-.9q1.5-.7 2-1.1q.1-.1.1-.1h.1q0 0 0 .1q0 0 0 .4q-.1.4-.2 1q-.1.6-.2 1.2q-.2.7-.2 1.1m14.6 0q.7-1.6 2.1-2.4q1.3-.9 2.8-.9q1.3 0 2.2.8q1 .7 1 2.1q0 .6-.1 1.1q-.2.5-.7.7l-2.6 1.1q-.2 0-.2 0q-.3 0-.3-.2q0-.1.1-.3q.1-.4.2-.7q0-.4 0-.7q0-.7-.4-1.1q-.3-.3-.9-.3q-.6 0-1.2.4q-.6.4-1 .9q-.4.6-.6 1.1v5.2q0 1.1.5 1.9q.5.7 1.5.7h.1q.4 0 .4.4v.9q0 .4-.4.4h-8.1q-.5 0-.5-.4v-.9q0-.4.5-.4q1 0 1.5-.7q.6-.8.6-1.9v-3.6q0-.7-.1-1.4q-.1-.7-.5-1.2q-.3-.5-1.1-.6q-.3 0-.3-.4v-.9q0-.3.4-.4q2-.3 3.5-.9q1.5-.7 2-1.1q.1-.1.1-.1h.1q.1 0 .1.1q0 0-.1.4q-.1.4-.2 1q-.1.6-.2 1.2q-.1.7-.2 1.1m22.7-3.2v9.1q0 1 .3 1.8q.3.8 1.4 1q.3 0 .3.3v1q0 .3-.4.3q-1.4 0-2.3.2q-.9.2-1.6.4q-.6.2-1.3.5q-.1.1-.2.1q-.1 0-.1-.1q0-.2.1-.6q0-.4.1-1q0-.5.1-.9q-.1.4-.6 1q-.5.6-1.3 1.1q-.9.5-2.4.5q-.9 0-2-.4q-1.1-.4-2-1.3q-1-.9-1.6-2.3q-.6-1.4-.6-3.4q0-2.6 1-4.2q.9-1.7 2.4-2.4q1.5-.8 3.2-.8q1.4 0 2.5.5q1.2.4 2 1.2q.7-.3 1.3-.6q.5-.3.8-.6q.2-.1.3-.2q.2-.1.4-.2q.1-.1.1-.1h.1q0 0 0 .1m-3.9 10.4v-5.7q-.1-.5-.4-1.2q-.3-.7-1-1.2q-.6-.5-1.7-.5q-1.4 0-2.1.7q-.8.6-1.1 1.7q-.3 1-.3 2.2q0 2.7 1.1 4.2q1.1 1.6 2.8 1.6q1 0 1.6-.4q.6-.5.8-.9q.3-.5.3-.5m19.4-7.9q.2-.4.6-1q.5-.6 1.4-1.1q.9-.5 2.3-.5q.9 0 2 .4q1.1.4 2 1.3q1 .9 1.6 2.3q.6 1.4.6 3.4q0 2.6-1 4.2q-.9 1.7-2.4 2.4q-1.4.8-3.2.8q-2.1 0-3.6-1.4v2.3q0 1.1.5 1.9q.5.7 1.6.7q.4 0 .4.4v.9q0 .4-.4.4h-8.1q-.4 0-.4-.4v-.9q0-.4.5-.4q1 0 1.5-.7q.5-.8.5-1.9v-9.7q0-.7-.1-1.4q-.1-.7-.4-1.2q-.4-.5-1.2-.6q-.2 0-.2-.1q-.1-.1-.1-.3v-.9q0-.4.4-.4q1.4 0 2.3-.1q.9-.1 1.6-.4q.6-.2 1.3-.5q.1-.1.1-.1q.1 0 .1 0h.1q0 0 0 .1q0 0 0 .1q0 .1-.1.7q0 .5-.2 1.7m.3 1.7v5.1q.1.9.5 1.7q.4.8 1 1.3q.7.5 1.6.5q1.4 0 2.1-.7q.8-.6 1.1-1.7q.3-1.1.3-2.2q0-2.7-1.1-4.3q-1.1-1.5-2.8-1.5q-1.1 0-1.8.6q-.7.6-.9 1.2m18.7-4.3q1.6 0 3 .7q1.4.6 2.3 1.7q1 1.1 1.6 2.4q.5 1.3.5 2.7q0 2.1-1 3.8q-1 1.6-2.6 2.5q-1.5 1-3.4 1q-1.6 0-3-.7q-1.3-.6-2.3-1.6q-1-1.1-1.5-2.4q-.6-1.4-.6-2.9q0-2 1-3.6q.9-1.7 2.5-2.6q1.6-1 3.5-1m1.2 12.5q.6 0 1.2-.3q.7-.3 1.2-1q.4-.7.4-1.9q0-1-.3-2.2q-.4-1.2-1.1-2.3q-.6-1.1-1.5-1.8q-.9-.7-1.9-.7q-1.2 0-2 .9q-.9.8-.9 2.3q0 .9.4 2.2q.4 1.2 1.1 2.3q.6 1.1 1.5 1.8q.9.7 1.9.7m17.1-.8l.4.7q.1.1.1.2q0 .2-.2.3l-.9.6q-.7.5-1.8.9q-1 .4-2.1.4q-.9 0-1.6-.4q-.7-.4-1.2-1.4q-.4-.9-.4-2.5v-5.2q0-.8-.1-1.5q-.1-.8-.5-1.2q-.5-.5-1.5-.5q-.4 0-.4-.4v-.9q0-.4.4-.4h2.1v-1.9q0-.3.2-.5q.6-.3 1.6-.9q1.1-.6 1.8-1.4q.1-.1.2-.1q.1 0 .1.1v4.7h3.7q.5 0 .5.4v1.2q0 .4-.5.4h-3.7v8.1q0 1 .3 1.5q.4.4.9.4q.4 0 1-.3q.5-.3 1-.6q.1-.1.3-.1q.1 0 .3.3m13.6-7.3l-.6.3q-.2.1-.3.1q-.2 0-.3-.2q-1.3-1.6-2.7-2.2q-1.3-.7-2.3-.7q-.8 0-1.4.4q-.6.3-.6 1.1q0 .6.5 1q.4.4 1.2.7q.7.2 1.4.4q1.1.3 2.2.6q1.1.3 2.1.9q.9.5 1.5 1.3q.5.8.5 2.1q0 1.3-.7 2.3q-.7 1.1-2 1.7q-1.3.6-3.1.6q-.9 0-1.7-.2q-.9-.3-1.6-.6q-.2-.1-.2-.1q-.2 0-.2.2q0 .1 0 .2q.1.2.1.3q0 .2-.4.2h-1q-.3 0-.4-.3l-2.5-4.5q0-.2 0-.2q0-.2.2-.4l.9-.5q.1-.1.2-.1q.2 0 .3.3q1.4 2 3 2.9q1.7.9 3.4.9q2.7 0 2.7-1.6q0-.8-.7-1.2q-.7-.5-1.6-.8q-1-.3-2-.6q-1.8-.4-2.8-1q-1.1-.6-1.6-1.2q-.6-.7-.7-1.3q-.2-.7-.2-1.3q0-1.7 1.3-2.8q1.3-1.1 3.5-1.1q1.3 0 2.3.4q1 .3 1.4.6q.1 0 .2 0q0 0 0-.1q0-.1 0-.3q-.1-.2-.1-.2q0-.1 0-.2q0-.2.4-.2h.7q.4 0 .5.3l1.4 3.5q.1.2.1.3q0 .2-.3.3" fill="#3d2416"/></svg>'/*/logo*/;

/* ---------- the pots, as lathe profiles in inches (D = top diameter) ---------- */
function pot(shape, D) {
  const R = D / 2, t = Math.max(.34, D * .042);
  let H, O, rad;
  if (shape === 'cylinder') { H = .86 * D; O = [[0, 0], [R, 0], [R, H]]; rad = [0, .3, 0]; }
  else if (shape === 'classic') { H = .9 * D; const c = .16 * H; O = [[0, 0], [.7 * R, 0], [.9 * R, H - c], [R, H - c + .05], [R, H]]; rad = [0, .3, .14, .1, 0]; }
  else if (shape === 'bowl') { H = .46 * D; O = [[0, 0], [.5 * R, 0], [.84 * R, .22 * H], [.98 * R, .64 * H], [R, H]]; rad = [0, .5 * R * .4, .4 * R, .3 * R, 0]; }
  else if (shape === 'tall') { H = 1.5 * D; O = [[0, 0], [.8 * R, 0], [R, H]]; rad = [0, .4, 0]; }
  else { H = .9 * D; O = [[0, 0], [.86 * R, 0], [R, H]]; rad = [0, .25, 0]; }
  const out = fillet(O, rad, 6), soilY = H - Math.max(.9, H * .1), floor = soilY - .4;
  const rAt = y => { for (let i = 1; i < out.length; i++) { const a = out[i - 1], b = out[i]; if (y >= a[1] && y <= b[1] && b[1] > a[1]) return a[0] + (b[0] - a[0]) * (y - a[1]) / (b[1] - a[1]); } return out[out.length - 1][0]; };
  const inner = []; for (let i = out.length - 1; i >= 0; i--) { const [r, y] = out[i]; if (y < floor) break; inner.push([Math.max(.05, r - t), y]); }
  // the rim: a rounded lip from outside to inside
  const top = out[out.length - 1][0], lip = [[top, H], [top - t * .15, H + t * .32], [top - t * .5, H + t * .42], [top - t * .85, H + t * .32], [top - t, H]];
  const pts = [...out.slice(0, -1), ...lip, ...inner.slice(1), [Math.max(.05, rAt(floor) - t), floor], [0, floor]];
  return { pts, outer: out, H: H + t * .42, D, R, botR: O[1][0], soilY, soilR: rAt(soilY) - t, square: shape === 'square' };
}
// sweep a profile around a rounded square (superellipse, n = 6) for the square planter
function sweepGeo(THREE, pts, seg, n) {
  const pos = [], uv = [], idx = [], P = pts.length;
  for (let j = 0; j <= seg; j++) { const a = j / seg * Math.PI * 2 - Math.PI, c = Math.cos(a), s = Math.sin(a), k = 2 / n;
    const ex = Math.sign(s) * Math.pow(Math.abs(s), k), ez = Math.sign(c) * Math.pow(Math.abs(c), k);
    for (let i = 0; i < P; i++) { const [r, y] = pts[i]; pos.push(ex * r, y, ez * r); uv.push(j / seg, 0); } }
  for (let j = 0; j < seg; j++) for (let i = 0; i < P - 1; i++) { const a = j * P + i, b = (j + 1) * P + i; idx.push(a, b, a + 1, b, b + 1, a + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals(); return g;
}
function shapeIcon(k) {
  const p = pot(k, 12), s = 26 / Math.max(p.H, 12.4), h = p.H * s, oy = 30 - (30 - h) / 2;
  const out = p.outer;
  const L = [...out.map(([r, y]) => [r * s, oy - y * s]), ...out.slice().reverse().map(([r, y]) => [-r * s, oy - y * s])];
  return `<svg viewBox="-16 0 32 30" aria-hidden="true"><path d="M${L.map(([x, y]) => x.toFixed(1) + ' ' + y.toFixed(1)).join('L')}Z"${k === 'square' ? ' stroke="currentColor" stroke-width=".8" stroke-linejoin="round"' : ''}/></svg>`;
}

export const planter = {
  id: 'planter', biz: 'Terra Pots', fonts: 'Young Serif|Figtree:wght@400;500;600;800',
  css: `.w-planter{background:#e6d3bf;color:#3d2416;font-family:Figtree,sans-serif}
.w-planter .studio{position:absolute;inset:0;z-index:0;cursor:grab;touch-action:pan-y}
.w-planter .studio.dragging{cursor:grabbing}
.w-planter .studio canvas{position:absolute;inset:0;display:block;width:100%;height:100%}
.w-planter .fallback{position:absolute;inset:0;width:100%;height:100%}
.w-planter>.hd{position:relative;z-index:3;display:flex;align-items:center;gap:clamp(14px,2vw,26px);padding:clamp(14px,1.8vw,22px) clamp(18px,3vw,40px) 0;pointer-events:none}
.w-planter>.hd .lg{display:block;margin-right:auto;line-height:0}.w-planter>.hd .lg svg{display:block;height:40px;width:auto}
.w-planter>.hd nav{display:flex;align-items:center;gap:clamp(14px,2vw,26px);font:600 14px Figtree;white-space:nowrap}
.w-planter>.hd nav b{font-weight:800;padding:9px 16px;border-radius:999px;background:#3d2416;color:#f6ebdf}
.w-planter .in{position:relative;z-index:2;display:grid;grid-template-columns:minmax(330px,392px) minmax(0,1fr);gap:24px;padding:16px clamp(18px,3vw,40px) 46px;pointer-events:none}
.w-planter .card{pointer-events:auto;align-self:start;background:#f7ede1;border-radius:196px 196px 16px 16px;padding:58px 24px 20px;box-shadow:0 26px 50px rgba(61,36,22,.18)}
.w-planter h4{font:400 clamp(28px,2.4vw,34px)/1 'Young Serif',serif;margin:0 0 6px;text-align:center}
.w-planter .sub{margin:0 auto 14px;max-width:270px;text-align:center;font-size:13.5px;line-height:1.45;color:#6b4c38}
.w-planter .ctl{margin:0 0 12px}
.w-planter .ctl-l,.w-planter .rng label{display:flex!important;justify-content:space-between;gap:10px;font:800 10.5px Figtree;letter-spacing:.16em;text-transform:uppercase;color:#a0522d;margin-bottom:7px}
.w-planter .ctl-l em,.w-planter .rng output{font:600 13px Figtree;letter-spacing:0;text-transform:none;color:#3d2416;font-style:normal}
.w-planter .opts{display:flex;flex-wrap:wrap;gap:5px}
.w-planter .opts button{padding:7px 12px;border-radius:999px;border:1.5px solid #d8bea4;background:transparent;color:#3d2416;font:600 13.5px Figtree;cursor:pointer}
.w-planter .opts button small{font-weight:500;color:#8a6a52;margin-left:4px}
.w-planter .opts button[aria-pressed=true]{background:#3d2416;color:#f7ede1;border-color:#3d2416}.w-planter .opts button[aria-pressed=true] small{color:#d9c3ad}
.w-planter .shp .opts{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}
.w-planter .shp .opts button{display:flex;flex-direction:column;align-items:center;gap:3px;padding:7px 2px 6px;border-radius:12px;font-size:12px}
.w-planter .shp svg{width:30px;height:28px;fill:currentColor}
.w-planter .mat .opts{display:grid;grid-template-columns:1fr 1fr;gap:5px}.w-planter .mat .opts button{border-radius:12px;text-align:left;padding:8px 12px}
.w-planter .fin .opts button{width:30px;height:30px;padding:0;font-size:0;border-radius:50%;border:2px solid #f7ede1;box-shadow:0 0 0 1px #d8bea4}
.w-planter .fin .opts button[aria-pressed=true]{box-shadow:0 0 0 2px #3d2416}
.w-planter .note{margin:-4px 0 12px;font-size:12.5px;line-height:1.4;color:#7a5a44}
.w-planter input[type=range]{width:100%;accent-color:#a0522d}
.w-planter .tgl{display:flex;gap:10px;align-items:center;font:600 14px Figtree;cursor:pointer;margin:0 0 12px}.w-planter .tgl input{width:20px;height:20px;accent-color:#4f7a45}.w-planter .tgl i{display:none}
.w-planter .tot{display:flex;align-items:center;justify-content:space-between;gap:12px;border-top:1.5px dashed #d0b096;padding-top:12px}
.w-planter .tot b{font:400 38px/1 'Young Serif'}
.w-planter .tot small{display:block;font-size:12px;color:#7a5a44;margin-top:4px;max-width:170px;line-height:1.35}
.w-planter .go{flex:none;padding:13px 20px;border-radius:999px;border:0;background:#a0522d;color:#fff;font:800 14px Figtree;cursor:pointer}
.w-planter .go:hover{background:#8a4424}
.w-planter .vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media(max-width:900px){.w-planter>.hd nav .x{display:none}}
@media(max-width:700px){.w-planter>.hd{order:-3;padding-bottom:8px}.w-planter>.hd .lg svg{height:34px}
 .w-planter .studio{position:relative;inset:auto;order:-2;flex:none;height:400px}
 .w-planter .in{grid-template-columns:minmax(0,1fr);padding:12px 12px 16px}
 .w-planter .card{border-radius:160px 160px 14px 14px;padding:44px 16px 18px}
 .w-planter .fin .opts button{width:40px;height:40px}.w-planter .shp .opts button{padding:8px 0 6px;font-size:11.5px}}`,
  mount(root, c) {
    const reduce = c.reduce || reduceQ();
    root.insertAdjacentHTML('beforeend', `<div class="studio" aria-hidden="true"></div><header class="hd" data-hd><span class="lg" data-logo>${LG_planter}</span><nav aria-hidden="true"><span class="x">Pots</span><span class="x">Plants</span><span class="x">Care guides</span><b>Basket</b></nav></header>
<div class="in"><div class="card"><h4>Grow something.</h4><p class="sub">Pick a shape, a clay and a size. Drag the pot to turn it.</p><div class="ctrls"></div>
<div class="tot"><div><b class="p">$0</b><small class="line"></small></div><button class="go" type="button">Add to basket</button></div><span class="vh" role="status"></span></div></div>`);
    const st = { shape: 'classic', mat: 'terra', fin: 'natural', D: 12, base: 'saucer', plant: true };
    const ctr = $(root, '.ctrls');
    const shape = c.chips({ label: 'Shape', options: Object.keys(SHAPES).map(k => [k, shapeIcon(k) + SHAPES[k][0]]), value: st.shape, cls: 'shp' });
    const mat = c.chips({ label: 'Material', options: Object.keys(MATS).map(k => [k, MATS[k].n]), value: st.mat, cls: 'mat' });
    const note = c.el('p', 'note');
    const finBox = c.el('div');
    const size = c.range({ label: 'Size', min: 8, max: 20, step: 2, value: st.D, out: v => `${v} in across` });
    const base = c.chips({ label: 'Base', options: Object.keys(BASES).map(k => [k, BASES[k][0]]), value: st.base });
    const plant = c.toggle({ label: 'Plant it with a snake plant', checked: st.plant });
    [shape.el, mat.el, note, finBox, size.el, base.el, plant.el].forEach(e => ctr.append(e));
    let fin;
    function finChips() {
      const F = MATS[st.mat].fin; if (!F[st.fin]) st.fin = Object.keys(F)[0];
      fin = c.chips({ label: `Finish <em>${F[st.fin][1]}</em>`, options: Object.keys(F).map(k => [k, F[k][1]]), value: st.fin, cls: 'fin' });
      fin.el.querySelectorAll('button').forEach(b => { const [col, n] = F[b.dataset.v]; b.style.background = b.dataset.v === 'aged' ? `radial-gradient(circle at 35% 70%,#efe9dc 0 22%,${col} 60%)` : col; b.setAttribute('aria-label', n); });
      fin.on(() => { st.fin = fin.get(); fin.el.querySelector('.ctl-l em').textContent = F[st.fin][1]; set('fin'); });
      finBox.replaceChildren(fin.el); note.textContent = MATS[st.mat].note;
    }
    shape.on(() => { st.shape = shape.get(); set('shape'); });
    mat.on(() => { st.mat = mat.get(); finChips(); set('mat'); });
    size.on(() => { st.D = size.get(); set('size'); });
    base.on(() => { st.base = base.get(); set('base'); });
    plant.on(() => { st.plant = plant.get(); set('plant'); });
    $(root, '.go').addEventListener('click', () => c.tryIt('Product configurator'));
    const status = $(root, '.vh');
    function price() {
      const M = MATS[st.mat], potP = SHAPES[st.shape][1] * Math.pow(st.D / 12, 1.7) * M.mult, p = Math.round(potP) + basePrice(st.base, st.D) + (st.plant ? plantPrice(st.D) : 0);
      c.tween($(root, '.p'), p);
      $(root, '.line').textContent = `${st.D}" ${SHAPES[st.shape][0].toLowerCase()} in ${M.fin[st.fin][1].toLowerCase()} ${M.n.toLowerCase()}${st.base !== 'none' ? ', ' + BASES[st.base][0].toLowerCase() : ''}${st.plant ? ', snake plant' : ''}`;
      status.textContent = `${$(root, '.line').textContent}, $${p}`;
    }
    let view = null, dead = false;
    function set(what) { price(); view && view.set(st, what); }
    finChips(); price();
    const host = $(root, '.studio');
    const fallback = () => { if (dead || host.querySelector('.fallback')) return; view = flat(host); view.set(st); };
    if (!hasGL()) fallback(); else import('/vendor/three.module.min.js').then(THREE => {
      if (dead) return;
      try { view = build(THREE, host, root, reduce); view.set(st, 'all'); }
      catch (e) { view && view.dispose && view.dispose(); view = null; fallback(); }
    }).catch(fallback);
    return { destroy() { dead = true; view && view.dispose(); view = null; } };
  }
};

function build(THREE, host, root, reduce) {
  const V2 = THREE.Vector2, V3 = THREE.Vector3, card = $(root, '.card');
  let onResize = null;
  const R = rnd(23);
  const plasterDraw = (g, w, h) => { g.fillStyle = '#e6d8c8'; g.fillRect(0, 0, w, h); for (let i = 0; i < 300; i++) { const x = R() * w, y = R() * h, r = 20 + R() * 80, gr = g.createRadialGradient(x, y, 0, x, y, r), c = R() > .5 ? '255,250,240' : '150,120,95'; gr.addColorStop(0, `rgba(${c},${.012 + R() * .018})`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); } };
  const cycMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: .96 });
  const S = makeStudio(THREE, host, {
    reduce, bg: 0xe6d8c8, exposure: 1, fov: 28,
    env: { room: [.3, .27, .24], floor: [.38, .33, .28], boxes: [{ p: [-34, 26, 16], s: [22, 26], i: 2.6, c: [1, .9, .78] }, { p: [30, 14, 22], s: [16, 30], i: 1, c: [1, .96, .9] }, { p: [0, 46, 0], s: [30, 30], i: .8 }] },
    envI: .9, hemi: [0xfff4e8, 0xa08a74, .5], key: { p: [16, 60, 34], i: .8, c: 0xfff4e6, box: 30, soft: 20 },
    cyc: { mat: cycMat, back: 34, r: 34, w: 260, d: 90, h: 140 }, contact: .45,
    view: { t: [0, 12, 0], d: 80, p: .14 }, yaw0: .25,
    layout(W) { const r = host.getBoundingClientRect(), cr = card.getBoundingClientRect(), side = cr.right < r.left + W * .6 && cr.top < r.bottom - 80;
      return { x: side ? (cr.right - r.left + 30 + W) / 2 - W / 2 : 0, y: 8 }; },
    watch: [card], onSize: () => onResize && onResize()
  });
  const { prod, scene } = S;
  const plaster = S.tex(512, 512, plasterDraw, { rep: true }); plaster.repeat.set(.012, .012); cycMat.map = plaster; cycMat.needsUpdate = true;

  // the afternoon sun: a spotlight through a window (its mullions are a projected texture), raking across wall and floor
  const cookie = S.tex(512, 512, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); g.filter = 'blur(3px)'; g.fillStyle = '#fff';
    const x0 = 80, y0 = 70, cw = (w - 160 - 20) / 3, ch = (h - 140 - 30) / 4; for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) g.fillRect(x0 + i * (cw + 10), y0 + j * (ch + 10), cw, ch); g.filter = 'none'; });
  const sun = new THREE.SpotLight(0xffe6cc, 4.4, 0, .42, .3, 0); sun.position.set(-80, 70, 30); sun.target.position.set(10, 14, -30); sun.map = cookie;
  sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.radius = 8; sun.shadow.blurSamples = 12; sun.shadow.bias = -.0004; sun.shadow.camera.near = 40; sun.shadow.camera.far = 260;
  scene.add(sun, sun.target);

  /* materials: each is drawn on a canvas in (around, height) space so glaze lines and bloom sit at the right heights */
  const clayDraw = (aged) => (g, w, h) => { g.fillStyle = '#b8613b'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 380; i++) { const x = R() * w, y = R() * h, r = 8 + R() * 50, gr = g.createRadialGradient(x, y, 0, x, y, r), c = R() > .5 ? '214,140,98' : '140,66,36'; gr.addColorStop(0, `rgba(${c},${.08 + R() * .12})`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); }
    for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${R() > .5 ? '235,180,140' : '90,40,20'},${R() * .18})`; g.fillRect(R() * w, R() * h, 1.4, 1.4); }
    for (let y = 0; y < h; y += 6 + R() * 10) { g.fillStyle = `rgba(80,36,18,${.03 + R() * .04})`; g.fillRect(0, y, w, 1 + R() * 2); }  // throwing lines
    if (aged) for (let i = 0; i < 700; i++) { const v = Math.pow(R(), 2.2), y = R() > .45 ? h - v * h * .55 : v * h * .25, x = R() * w, r = 6 + R() * 30, gr = g.createRadialGradient(x, y, 0, x, y, r);
      gr.addColorStop(0, `rgba(240,234,220,${.12 + R() * .25})`); gr.addColorStop(1, 'rgba(240,234,220,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, 2 * r, 2 * r); } };
  const texCache = {};
  const matTex = (key, draw) => texCache[key] || (texCache[key] = S.tex(512, 512, draw));
  const glazeDraw = col => (g, w, h) => { const c = new THREE.Color(col); g.fillStyle = col; g.fillRect(0, 0, w, h);
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, 'rgba(0,0,0,.1)'); gr.addColorStop(.12, 'rgba(0,0,0,0)'); gr.addColorStop(.75, 'rgba(0,0,0,0)'); gr.addColorStop(.92, 'rgba(0,0,0,.14)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);  // glaze pools thicker low and at the lip
    const light = c.getHSL({}).l > .5; for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(${light ? '90,70,50' : '255,245,230'},${R() * .25})`; const s = .5 + R() * 1.4; g.fillRect(R() * w, R() * h * .93, s, s); }
    // the raw foot: glaze stops short of the base in a wavy line, with a drip or two
    g.fillStyle = '#a97f62'; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 6) g.lineTo(x, h - h * .035 - Math.sin(x * .04) * 2.5 - (Math.sin(x * .011 + 1) > .85 ? 9 : 0)); g.lineTo(w, h); g.fill();
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(80,40,20,${R() * .25})`; g.fillRect(R() * w, h - R() * h * .05, 2, 2); } };
  const concDraw = col => (g, w, h) => { g.fillStyle = col; g.fillRect(0, 0, w, h); for (let i = 0; i < 16000; i++) { g.fillStyle = `rgba(${R() > .5 ? '240,236,228' : '30,28,25'},${R() * .14})`; const s = 1 + R() * 2.5; g.fillRect(R() * w, R() * h, s, s); }
    for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(25,22,20,${.3 + R() * .4})`; g.beginPath(); g.arc(R() * w, R() * h, .7 + R() * 2, 0, 7); g.fill(); } };
  const bump = S.tex(256, 256, (g, w, h) => { const im = g.createImageData(w, h); for (let i = 0; i < w * h; i++) { const v = 128 + (R() - .5) * 120; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; } g.putImageData(im, 0, 0); }, { rep: true, data: true });
  bump.repeat.set(5, 5);
  const potMat = new THREE.MeshPhysicalMaterial({ color: 0xffffff });
  const soilT = S.tex(512, 512, (g, w, h) => { g.fillStyle = '#3b2a1e'; g.fillRect(0, 0, w, h); for (let i = 0; i < 20000; i++) { g.fillStyle = `rgba(${R() > .5 ? '110,84,60' : '18,12,8'},${R() * .5})`; const s = 1 + R() * 3; g.fillRect(R() * w, R() * h, s, s); } for (let i = 0; i < 140; i++) { g.fillStyle = `rgba(${200 + R() * 30},${190 + R() * 30},${170 + R() * 30},.9)`; g.beginPath(); g.arc(R() * w, R() * h, 1.5 + R() * 3, 0, 7); g.fill(); } }, { rep: true });
  const soilMat = new THREE.MeshStandardMaterial({ map: soilT, roughness: 1, bumpMap: soilT, bumpScale: 1.2 });
  const oakT = S.tex(256, 1024, (g, w, h) => { g.fillStyle = '#b88b5c'; g.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { const x = R() * w; g.strokeStyle = `rgba(${R() > .5 ? '120,80,46' : '222,186,140'},${.1 + R() * .25})`; g.lineWidth = .6 + R() * 2.2; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + (R() - .5) * 14, h * .3, x + (R() - .5) * 14, h * .7, x, h); g.stroke(); } });
  const oakMat = new THREE.MeshStandardMaterial({ map: oakT, roughness: .55 });
  const leafT = S.tex(128, 512, (g, w, h) => {  // a sansevieria blade: dark green, pale wavy cross-bands, a cream margin
    g.fillStyle = '#2a4529'; g.fillRect(0, 0, w, h);
    g.filter = 'blur(1.5px)';
    for (let y = 0; y < h; y += 6 + R() * 14) { g.strokeStyle = `rgba(${R() > .45 ? '104,132,86' : '22,38,22'},${.12 + R() * .22})`; g.lineWidth = 2 + R() * 4; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 6) g.lineTo(x, y + Math.sin(x * (.05 + R() * .02) + y * .3) * (3 + R() * 2) + (R() - .5) * 2); g.stroke(); }
    g.filter = 'none';
    const e = g.createLinearGradient(0, 0, w, 0); e.addColorStop(0, '#c9c486'); e.addColorStop(.045, '#b9b977'); e.addColorStop(.08, 'rgba(160,170,100,0)'); e.addColorStop(.92, 'rgba(160,170,100,0)'); e.addColorStop(.955, '#b9b977'); e.addColorStop(1, '#c9c486'); g.fillStyle = e; g.fillRect(0, 0, w, h); });
  const leafMat = new THREE.MeshStandardMaterial({ map: leafT, roughness: .48, side: THREE.DoubleSide });
  [potMat, soilMat, oakMat, leafMat, cycMat].forEach(S.track); S.track({ dispose: () => sun.shadow.dispose() });
  function setMat(st) {
    const k = st.mat, F = MATS[k].fin[st.fin];
    potMat.setValues({ color: 0xffffff, map: null, bumpMap: null, bumpScale: 1, roughness: .9, clearcoat: 0, clearcoatRoughness: .2, sheen: 0, metalness: 0 });
    if (k === 'terra') potMat.setValues({ map: matTex('terra-' + st.fin, clayDraw(st.fin === 'aged')), bumpMap: bump, bumpScale: .5, roughness: .93 });
    else if (k === 'glazed') potMat.setValues({ map: matTex('glaze-' + st.fin, glazeDraw(F[0])), roughness: .26, clearcoat: .7, clearcoatRoughness: .08 });
    else if (k === 'concrete') potMat.setValues({ map: matTex('conc-' + st.fin, concDraw(F[0])), bumpMap: bump, bumpScale: .9, roughness: .9 });
    else potMat.setValues({ color: new THREE.Color(F[0]), roughness: .44, clearcoat: .25, clearcoatRoughness: .35 });
    potMat.needsUpdate = true;
  }

  /* the model: base, pot, soil, plant */
  let cur = null, P = null, plantH = 0, baseH = 0;
  const heightUV = (g, y0, y1) => { const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setY(i, (p.getY(i) - y0) / (y1 - y0)); uv.needsUpdate = true; };
  const lathe = (pts, mat, seg = 128) => { const m = new THREE.Mesh(new THREE.LatheGeometry(pts.map(p => new V2(Math.max(p[0], .0001), p[1])), seg, -Math.PI, Math.PI * 2), mat); m.castShadow = m.receiveShadow = true; return m; };
  const body = (pts, mat, square) => { const m = square ? new THREE.Mesh(sweepGeo(THREE, pts, 160, 6), mat) : lathe(pts, mat); m.castShadow = m.receiveShadow = true; return m; };
  function leaf(L, W, lean, twist, rr) {  // a folded, tapering blade along a gentle curve
    const n = 16, pos = [], uv = [], idx = [];
    for (let i = 0; i <= n; i++) { const s = i / n, w = W * (s < .2 ? .7 + 1.5 * s : 1) * Math.pow(1 - s, .6), x = lean * L * s * s, y = L * s, a = twist * s, ca = Math.cos(a), sa = Math.sin(a), fold = w * .22;
      for (const [k, u] of [[-1, 0], [0, .5], [1, 1]]) { const lx = k * w / 2, lz = k === 0 ? fold : 0; pos.push(x + lx * ca - lz * sa, y, lx * sa + lz * ca); uv.push(u, s); } }
    for (let i = 0; i < n; i++) for (let k = 0; k < 2; k++) { const a = i * 3 + k, b = a + 3; idx.push(a, b, a + 1, a + 1, b, b + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    const m = new THREE.Mesh(g, leafMat); m.castShadow = true; m.receiveShadow = true; return m;
  }
  function model(st) {
    if (cur) { prod.remove(cur); cur.traverse(o => { if (o.isMesh) o.geometry.dispose(); }); }
    cur = new THREE.Group(); P = pot(st.shape, st.D);
    // base
    baseH = 0;
    if (st.base === 'saucer') { const r = P.botR + .7 + st.D * .03, sp = fillet([[0, 0], [r - .25, 0], [r, .95], [r - .32, 1.0], [r - .5, .28], [0, .28]], [0, .3, .12, .1, .2, 0], 5);
      const s = body(sp, potMat, P.square); heightUV(s.geometry, -6, P.H); cur.add(s); baseH = .28; }
    if (st.base === 'stand') { const h = 6 + st.D * .3, r = P.botR * .92, plate = new THREE.Mesh(new THREE.CylinderGeometry(r + .4, r + .4, .6, 64), oakMat); plate.position.y = h - .3; plate.castShadow = plate.receiveShadow = true; cur.add(plate);
      for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + Math.PI / 4, top = new V3(Math.sin(a) * r * .7, h - .5, Math.cos(a) * r * .7), bot = new V3(Math.sin(a) * (r + 2.6), 0, Math.cos(a) * (r + 2.6)), len = top.distanceTo(bot);
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(.42, .26, len, 20), oakMat); leg.position.copy(top).add(bot).multiplyScalar(.5); leg.quaternion.setFromUnitVectors(new V3(0, 1, 0), top.clone().sub(bot).normalize()); leg.castShadow = leg.receiveShadow = true; cur.add(leg); }
      baseH = h; }
    const g = new THREE.Group(); g.position.y = baseH; cur.add(g);
    const pm = body(P.pts, potMat, P.square); heightUV(pm.geometry, 0, P.H); g.add(pm);
    // soil, with a little grit on top
    const soilGeo = P.square ? (() => { const sh = new THREE.Shape(); for (let j = 0; j <= 96; j++) { const a = j / 96 * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), x = Math.sign(c) * Math.pow(Math.abs(c), 1 / 3) * P.soilR, z = Math.sign(s) * Math.pow(Math.abs(s), 1 / 3) * P.soilR; j ? sh.lineTo(x, z) : sh.moveTo(x, z); } return new THREE.ShapeGeometry(sh); })() : new THREE.CircleGeometry(P.soilR, 72);
    const soil = new THREE.Mesh(soilGeo, soilMat); soil.rotation.x = -Math.PI / 2; soil.position.y = P.soilY; soil.receiveShadow = true; soilT.repeat.set(P.soilR / 5, P.soilR / 5); g.add(soil);
    // the plant: sized to the pot, a fan of blades of different heights
    plantH = 0;
    if (st.plant) { const pr = rnd(5 + st.D), L0 = Math.min(30, st.D * (st.shape === 'tall' ? 1.15 : st.shape === 'bowl' ? 1.2 : 1.45)), W = Math.max(1.1, st.D * .13), n = st.D < 12 ? 7 : 10;
      const pg = new THREE.Group(); pg.position.y = P.soilY - .2; g.add(pg);
      for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + pr() * .6, rad = P.soilR * (.12 + pr() * .35), L = L0 * (.55 + pr() * .45) * (i % 3 === 0 ? 1 : .85);
        const m = leaf(L, W * (.8 + pr() * .3), .12 + pr() * .14, (pr() - .5) * 1.4, pr); m.position.set(Math.sin(a) * rad, 0, Math.cos(a) * rad); m.rotation.y = a - Math.PI / 2 + (pr() - .5) * .8; pg.add(m); plantH = Math.max(plantH, L); } }
    prod.add(cur);
    const fr = (st.base === 'stand' ? P.botR + 3 : Math.max(P.R, P.botR + 1)) * 1.25; S.setContact(fr, fr * .9);
    S.contact.material.opacity = st.base === 'stand' ? .25 : .45;
  }
  // camera: frames the whole thing, but comes in less than the size goes up, so a bigger pot looks bigger
  const frame = () => { const Ht = baseH + P.H + plantH * .92, [w, h] = S.size2, k = w / h < 1.3 ? .9 : 1;
    return { t: [0, Ht * .47, 0], d: Math.max(30, 2.85 * Ht * Math.pow(14 / P.D, .32)) * k, p: .13 }; };
  onResize = () => { if (P) S.setView(frame(), true); };
  let last = {};
  return {
    set(st, what) {
      const geo = what === 'all' || last.shape !== st.shape || last.D !== st.D || last.base !== st.base || last.plant !== st.plant;
      if (geo) model(st);
      setMat(st);
      if (what === 'all') S.setView(frame(), true); else if (geo) { S.setView(frame()); if (last.shape !== st.shape) S.bump(); }
      last = { ...st }; S.kick();
    },
    dispose() { S.dispose(); }
  };
}

function flat(host) {
  let st = null;
  const f = flat2d(host, (g, w, h) => { if (!st) return; const P = pot(st.shape, st.D), narrow = w < 700, cx = narrow ? w / 2 : (w + 420) / 2, s = Math.min(h * .45 / (P.H + (st.plant ? st.D * 1.3 : 0)), 22), by = h * .82;
    g.fillStyle = 'rgba(61,36,22,.14)'; g.beginPath(); g.ellipse(cx, by, P.R * s * 1.3, P.R * s * .25, 0, 0, 7); g.fill();
    const col = MATS[st.mat].fin[st.fin][0];
    if (st.plant) { g.fillStyle = '#3f6b3a'; for (let i = -3; i <= 3; i++) { g.beginPath(); g.moveTo(cx + i * P.R * s * .12, by - P.soilY * s); g.quadraticCurveTo(cx + i * P.R * s * .22, by - (P.soilY + st.D * .8) * s, cx + i * P.R * s * .3, by - (P.soilY + st.D * (1.1 + (i & 1) * .2)) * s); g.lineTo(cx + i * P.R * s * .12 + 8, by - P.soilY * s); g.fill(); } }
    drawProfile(g, P.outer, cx, by, s, col); });
  return { set(s) { st = { ...s }; f.redraw(); }, dispose: f.dispose };
}
