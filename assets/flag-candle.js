// Flagship: Product configurator × Wick & Ember. A hand-poured candle on a walnut table: eight scents, five vessels,
// three wicks. The wick decides the flame (a small shader, no glow halo); the label prints the scent and your message.
import { hasGL, reduceQ, makeStudio, fillet, flat2d, drawProfile, rnd } from './flag-studio.js';
const $ = (r, s) => r.querySelector(s);

const SCENTS = {
  library: ['Fireside Library', ['Leather', 'Cedar', 'Smoked vanilla'], '#8a5a3c'],
  fig: ['Fig & Vetiver', ['Green fig', 'Vetiver', 'Cream'], '#7d8a58'],
  neroli: ['Sea Salt Neroli', ['Neroli', 'Sea salt', 'Driftwood'], '#86a9ad'],
  tea: ['Black Tea Ember', ['Black tea', 'Bergamot', 'Birch smoke'], '#5a4536'],
  orchard: ['Winter Orchard', ['Baked apple', 'Clove', 'Oak'], '#a8553a'],
  linen: ['Linen & Rain', ['White musk', 'Petrichor', 'Iris'], '#a9aab0'],
  tobacco: ['Tobacco Bloom', ['Tobacco leaf', 'Honey', 'Rose'], '#9a6a3c'],
  sandal: ['Midnight Sandalwood', ['Sandalwood', 'Amber', 'Cardamom'], '#6d4a5c']
};
const WAX = { bone: ['#eee4d0', 'Bone'], blush: ['#e5c3b7', 'Blush'], sage: ['#b9c4a5', 'Sage'], mist: ['#c7d0d3', 'Mist'], amber: ['#d29f5c', 'Honey'], clay: ['#b5735a', 'Clay'], smoke: ['#8d8984', 'Smoke'], char: ['#3a3835', 'Charcoal'] };
const VESSELS = {
  amber: ['Amber jar', 38, '9 oz', 55], tin: ['Travel tin', 24, '6 oz', 35], ceramic: ['Ceramic tumbler', 46, '10 oz', 60],
  concrete: ['Concrete vessel', 44, '11 oz', 65], glass: ['Clear glass, oak lid', 42, '10 oz', 60]
};
const WICKS = { single: ['Cotton', 0, 'One steady flame'], double: ['Double cotton', 6, 'Two flames, a wider melt'], wood: ['Wood wick', 4, 'A low, wide flame that crackles'] };
const MSG_FEE = 5;
let UID = 0;

const LG_candle = /*logo:candle*/'<svg viewBox="-1 0 161.6 42" role="img" aria-label="Wick and Ember"><path d="M16.3 27l-2.1-9.1l-4.8 9.1q-.1.1-.4.1q-.4 0-.4-.1l-4.2-17.9q-.3-1.3-.7-1.8q-.4-.5-1.3-.5q-.1 0-.1-.2q0-.2.1-.2q.7 0 1.5 0q.8.1 1.4.1q1.1 0 1.9-.1q.8 0 1.4 0q.1 0 .1.2q0 .2-.1.2q-.7 0-1.2.4q-.4.4-.2 1.6l3.4 14.3l3.3-6.4l-1.8-7.6q-.3-1.3-.7-1.8q-.3-.5-1-.5q-.1 0-.1-.2q0-.2.1-.2q.6 0 1.3 0q.7.1 1.3.1q.8 0 1.4-.1q.6 0 1 0q.2 0 .2.2q0 .2-.2.2q-.6 0-.7.3q-.1.3.2 1.7l1.1 4.6l1.9-3.6q.7-1.5.7-2.3q-.1-.7-1.1-.7q0 0 0-.2q0-.2 0-.2q.6 0 1 0q.5.1 1.3.1q.7 0 1.2-.1q.5 0 1.2 0q.1 0 .1.2q0 .2-.1.2q-.6 0-1.1.2q-.5.2-1.1.9q-.5.7-1.3 2.1l-2.4 4.7l1.9 8.4l6.8-13.3q.7-1.3.4-2.2q-.3-.8-1.6-.8q-.1 0-.1-.2q0-.2.1-.2q.8 0 1.4 0q.7.1 1.8.1q.9 0 1.4-.1q.6 0 1.4 0q.1 0 .1.2q0 .2-.1.2q-.6 0-1.2.2q-.6.2-1.3.9q-.6.7-1.3 2.1l-8.9 17q-.1.1-.5.1q-.3 0-.3-.1m15 .3q-1 0-1.3-.8q-.3-.8 0-2.4l1.4-6.9q.2-1.3-.2-1.6q-.2-.1-.4-.1q-.3 0-.8.3q-.6.4-1.2 1.1q-.1 0-.1 0q-.1 0-.2-.1q-.1-.1 0-.2q1.2-1.4 2.1-2q1-.6 1.9-.6q1 0 1.3.7q.3.7 0 2.2l-1.4 7.2q-.2.9 0 1.3q.1.3.5.3q.3 0 .8-.3q.5-.3 1.1-.9q.1-.1.2 0q.2.1 0 .3q-1 1.2-1.9 1.8q-.9.7-1.8.7m2.1-16.9q-.8 0-1.2-.5q-.5-.4-.5-1.3q0-.7.5-1.2q.4-.4 1.2-.4q.8 0 1.3.4q.4.5.4 1.2q0 1.8-1.7 1.8m8 17q-1.4 0-2.3-.6q-1-.6-1.5-1.7q-.4-1-.5-2.3q-.1-1.2.1-2.5q.4-2 1.6-3.4q1.1-1.5 2.7-2.3q1.5-.8 3-.8q.8 0 1.5.3q.7.2 1.1.7q.5.4.4 1.1q0 .6-.4 1q-.4.4-1.1.4q-.7 0-1-.4q-.4-.4-.4-1q-.2-.4-.5-.8q-.2-.4-.9-.4q-.9 0-1.5.6q-.6.6-1.1 1.6q-.4 1-.6 2.3q-.4 1.8-.2 3.4q.3 1.5 1.1 2.5q.8.9 2.3.9q.9 0 1.7-.4q.9-.3 1.5-.8q0-.1.2.1q.1.1 0 .2q-1.3 1.2-2.6 1.8q-1.3.5-2.6.5m8.6-.1q-.6 0-.8-.1q-.2-.1-.2-.2q0-.1.2-.8q.1-.8.3-1.6l3.2-17.4q.2-1.4-.2-1.7q-.5-.4-1.9.3q0 0-.1 0q0 0-.1-.1q0-.1 0-.2q.1 0 .1 0l4.8-2.4q.1-.1.3 0q.1.1.1.2l-2.3 13.1q0 0 0 0q1.1-1.2 2.6-1.9q1.4-.7 2.8-.7q1 0 1.4.4q.5.3.6.8q.2.5.1.8q-.2 1-1.3 2.1q-1.2 1-3.1 1.9q-.5.2-1.1.4l2.1 3.5q.7 1.2 1.2 1.5q.4.3.9.3q.3 0 .8-.2q.5-.2 1.1-.8q.1 0 .1 0q.1 0 .2 0q0 .1 0 .2q0 .1 0 .1q-2.2 2.5-3.5 2.5q-.8 0-1.4-.5q-.7-.5-1.4-1.7l-1.9-3.2q-.4-.6-.7-.8q-.1 0-.4 0l-1 5.6q-.1.6-1.5.6m2.7-7.1l-.1.3q1.5-.4 2.6-.8q1.3-.6 1.9-1.3q.7-.7.7-1.8q.1-.7-.1-1.1q-.2-.4-.8-.4q-1.4 0-2.6 1.4q-1.1 1.4-1.6 3.7" fill="#f1e7d8"/><path d="M70.6 6C77.1 13 77.1 19 75.2 23C74 25.6 67.2 25.6 66 23C64.1 19 68.6 15 70.6 6Z" fill="#c99a5b"/><path d="M70.9 15.5C73.2 18.5 73 21.5 70.9 23.2C68.6 21.5 69.2 18.5 70.9 15.5Z" fill="#141110"/><path d="M93.8 27h-13.6q-.1 0-.1-.2q0-.2.1-.2q1 0 1.5-.2q.5-.1.7-.6q.2-.5.4-1.5l2.7-15.3q.2-1.4-.1-1.8q-.3-.4-1.7-.4q0 0 0-.2q0-.2 0-.2h12.9q.1 0 .2 0q0 .1 0 .3q-.1.6-.2 1.4q-.2.8-.3 1.6q-.1.8-.2 1.3q0 0 0 .1q-.1 0-.2 0q-.2-.1-.2-.1q0-1.9-1-2.9q-1-1.1-2.6-1.1h-1.4q-.9 0-1.4.2q-.4.1-.7.5q-.2.5-.3 1.4l-1.2 6.7h4q1.4 0 2.2-.5q.7-.6 1-1.9q.1-.2.3-.2q.1.1.1.1q0 .1 0 .1q-.1 1.1-.3 1.7q-.1.5-.2 1.2q-.2.8-.3 1.6q-.1.8-.2 1.7q-.1.1-.3.1q-.1 0-.1-.1q0 0 0-.1q.2-1.4-.4-2.1q-.6-.7-2-.7h-4l-1.3 7.5q-.2 1.3.1 1.7q.3.4 1.6.4h1.8q1.7 0 3.3-1.2q1.6-1.2 2.7-3.2q0-.1.2-.1q.1.1.2.1q0 0-.1 0q-.2.9-.5 2.2q-.3 1.3-.5 2.4q-.1.5-.6.5m21.6.3q-1 0-1.3-.8q-.3-.8 0-2.4l1-5.3q.3-1.7.1-2.5q-.3-.8-1-.8q-.9 0-1.9 1.3q-1 1.2-1.9 3.7q-.8 2-1.4 4.9l-.2 1.3q-.1.6-1.6.6q-.5 0-.7-.1q-.2-.1-.2-.2q0-.1.2-.9q.1-.7.3-1.5l1-5.8q.3-1.7.1-2.5q-.3-.8-1-.8q-.9 0-2 1.3q-1 1.3-1.9 3.8q-.8 2.2-1.3 5.2l-.2.9q-.1.6-1.6.6q-.6 0-.8-.1q-.2-.1-.2-.2q0-.1.2-.8q.2-.8.3-1.6l1.4-7.4q.2-1.4-.2-1.7q-.1 0-.3 0q-.4 0-.9.3q-.5.4-1.1 1.1q-.1 0-.1 0q-.1 0-.2-.1q-.1-.1 0-.2q1.1-1.4 2.1-2q1-.6 1.9-.6q.9 0 1.2.7q.3.7 0 2.2l-.5 3q0 0 0-.1q1.1-2.8 2.6-4.4q1.5-1.6 3.1-1.6q1.2 0 1.8 1.1q.5 1 .1 3.3l-.3 1.7q0-.1.1-.1q1.1-2.9 2.5-4.4q1.5-1.6 3.1-1.6q1.3 0 1.8 1.1q.5 1 .1 3.3l-1.1 5.9q-.1.9 0 1.3q.2.3.5.3q.4 0 .8-.3q.5-.4 1-.9q.2-.2.3 0q.1.1 0 .2q-1 1.2-1.9 1.9q-.9.7-1.8.7m9.7.1q-1.8 0-2.8-.8q-.9-.9-.7-2.4l3.2-17q.2-1.4-.2-1.7q-.5-.4-1.9.3q0 0-.1 0q0 0-.1-.1q0-.1 0-.2q.1 0 .1 0l4.8-2.4q.2-.1.3 0q.1.2.1.2l-2.9 16.2q.7-1.6 1.8-2.9q1-1.3 2.3-2q1.2-.8 2.5-.8q1.6 0 2.3 1.4q.7 1.4.3 3.5q-.4 2.2-1.4 3.8q-1 1.6-2.3 2.7q-1.4 1.1-2.7 1.7q-1.4.5-2.6.5m-1-3.6q-.2 1.2.5 2q.6.7 1.8.7q1 0 2-.8q.9-.7 1.7-2.3q.8-1.5 1.2-3.7q.2-1 .1-1.9q0-.9-.4-1.5q-.4-.5-1.2-.5q-1.2 0-2.4 1q-1.1 1-2 2.8q-.8 1.9-1.3 4.2m16.2 3.6q-1.8 0-2.9-.9q-1-1-1.3-2.5q-.4-1.5 0-3.1q.2-1.3.9-2.5q.7-1.3 1.7-2.3q1.1-1 2.4-1.7q1.3-.6 2.8-.6q1.3 0 2 .5q.6.5.5 1.3q-.1.8-.9 1.6q-.7.8-2 1.4q-1.3.6-2.8 1q-1 .3-1.9.5q-.2 1.6 0 2.8q.2 1.5 1.1 2.3q.8.8 2.1.8q.7 0 1.6-.2q.8-.2 1.5-.8q0 0 .1 0q0 0 .1.1q.1.1.1.2q-1.3 1.1-2.6 1.6q-1.2.5-2.5.5m-1.4-7.8q1.5-.4 2.7-1q1.6-.8 1.9-2.3q.1-.8-.2-1.2q-.4-.4-1-.4q-.9 0-1.6.7q-.7.7-1.1 1.8q-.5 1.1-.7 2.4m12.3 7.1q-.1.6-1.6.6q-.6 0-.8-.1q-.2-.1-.2-.2q0-.1.2-.9q.2-.7.4-1.5l1.2-7q.2-.8.1-1.3q0-.4-.2-.6q-.1-.2-.4-.2q-.4 0-.9.3q-.5.4-1 1q-.1.1-.3-.1q-.1-.1 0-.2q1.1-1.3 2-1.9q1-.6 1.9-.6q.6 0 1 .3q.3.4.4 1.1q.1.7-.1 2l-.7 3.8q.2-.7.4-1.4q.6-1.7 1.2-3q.7-1.3 1.4-2.1q.8-.7 1.6-.7q.5 0 1 .2q.5.3.8.7q.4.5.3 1q-.1.4-.4.8q-.4.4-.9.4q-.5 0-.9-.2q-.3-.3-.5-.6q-.3-.2-.7-.2q-.4 0-.8.7q-.5.8-1.1 2q-.5 1.1-1 2.6q-.5 1.4-.8 2.8q-.4 1.4-.6 2.5" fill="#f1e7d8"/><path d="M39.9 39h-.7v-4.8h.7v2h2.4v-2h.7v4.8h-.7v-2.1h-2.4v2.1m7.9 0h-.8l1.7-4.8h.9l1.8 4.8h-.8l-.5-1.3h-1.8l-.5 1.3m.7-1.9h1.4l-.2-.8q-.2-.3-.3-.7q-.1-.4-.2-.8q-.1.4-.2.8q-.2.4-.3.7l-.2.8m7.6 1.9h-.7v-4.8h.8l1.8 2.9q.1.1.2.3q.1.2.3.4q0 .2.1.3q0-.1 0-.3q0-.2 0-.5q0-.2 0-.4v-2.7h.7v4.8h-.8l-1.7-2.6q-.1-.2-.2-.4q-.1-.2-.3-.5q-.1-.2-.2-.4q0 .2 0 .4q0 .3 0 .6q0 .2 0 .3v2.6m9.1 0h-1.5v-4.8h1.6q.7 0 1.2.3q.5.3.8.8q.2.5.2 1.3q0 .7-.2 1.3q-.3.5-.8.8q-.5.3-1.3.3m-.8-4.2v3.6h.8q.5 0 .9-.2q.4-.3.5-.6q.2-.4.2-1q0-.6-.2-1q-.1-.4-.5-.6q-.3-.2-.9-.2h-.8m13.1 4.2h-.7v-4.8h1.7q.6 0 .9.2q.4.2.6.6q.2.3.2.8q0 .4-.2.8q-.2.3-.6.5q-.3.2-.9.2h-1v1.7m0-4.2v1.9h.9q.4 0 .6-.1q.2-.1.3-.4q.1-.2.1-.4q0-.3-.1-.5q-.1-.2-.3-.4q-.2-.1-.6-.1h-.9m8.8 4.3q-.6 0-1.1-.3q-.5-.3-.8-.9q-.2-.5-.2-1.3q0-.8.2-1.3q.3-.6.8-.9q.5-.3 1.1-.3q.7 0 1.1.3q.5.3.8.9q.3.5.3 1.3q0 .8-.3 1.3q-.3.6-.8.9q-.4.3-1.1.3m0-.7q.4 0 .8-.2q.3-.2.5-.6q.2-.4.2-1q0-.6-.2-1q-.2-.4-.5-.6q-.4-.2-.8-.2q-.4 0-.7.2q-.3.2-.5.6q-.2.4-.2 1q0 .6.2 1q.2.4.5.6q.3.2.7.2m8.3.7q-.6 0-1-.2q-.4-.3-.7-.7q-.2-.3-.2-.8v-3.2h.7v3.1q0 .3.2.6q.1.2.4.4q.2.1.6.1q.4 0 .6-.1q.3-.2.4-.4q.2-.3.2-.6v-3.1h.7v3.2q0 .5-.2.8q-.3.4-.7.7q-.4.2-1 .2m7-.1h-.7v-4.8h1.7q.5 0 .9.2q.4.2.6.5q.2.4.2.8q0 .5-.2.8q-.2.3-.6.5q0 0-.1.1l1 1.9h-.8l-1-1.8q0 0 0 0h-1v1.8m0-4.2v1.8h.9q.4 0 .6-.1q.2-.1.3-.3q.1-.2.1-.5q0-.3-.1-.5q-.1-.2-.3-.3q-.2-.1-.6-.1h-.9m9.9 4.2h-3.1v-4.8h3.1v.6h-2.3v1.5h2.1v.6h-2.1v1.5h2.3v.6m5.8 0h-1.6v-4.8h1.6q.7 0 1.3.3q.5.3.7.8q.3.5.3 1.3q0 .7-.3 1.3q-.2.5-.8.8q-.5.3-1.2.3m-.8-4.2v3.6h.8q.5 0 .9-.2q.3-.3.5-.6q.2-.4.2-1q0-.6-.2-1q-.2-.4-.5-.6q-.4-.2-.9-.2h-.8" fill="#c99a5b"/><path d="M24.7 36.7H33.7M125 36.7H134" stroke="#c99a5b" stroke-width=".7"/></svg>'/*/logo*/;

// vessel profiles (inches): outer up from the base center, over the rim, down the inside to the floor; fill = wax top; label band
function vessel(k) {
  if (k === 'amber') return { pts: fillet([[0, 0], [1.66, 0], [1.7, 3.25], [1.56, 3.55], [1.56, 3.72], [1.45, 3.72], [1.45, 3.5], [1.58, 3.25], [1.58, .32], [0, .32]], [0, .2, .28, .06, .04, .04, .06, .25, .12, 0]), inR: 1.57, floor: .32, fill: 2.95, top: 3.72, glass: true, lab: [1.705, .9, 2.45] };
  if (k === 'tin') return { pts: fillet([[0, 0], [1.74, 0], [1.8, .1], [1.8, 2.2], [1.86, 2.28], [1.8, 2.36], [1.74, 2.3], [1.74, .12], [0, .12]], [0, .06, .04, .04, .04, .04, .02, .04, 0]), inR: 1.73, floor: .12, fill: 1.9, top: 2.36, lab: [1.805, .5, 1.75] };
  if (k === 'ceramic') return { pts: fillet([[0, 0], [1.38, 0], [1.44, .22], [1.76, 3.36], [1.74, 3.5], [1.56, 3.5], [1.56, 3.3], [1.24, .45], [0, .45]], [0, .05, .14, .1, .05, .05, .1, .2, 0]), inR: 1.52, floor: .45, fill: 3.05, top: 3.5, lab: [1.66, 1.05, 2.45], taper: [1.44, .22, 1.76, 3.36] };
  if (k === 'concrete') return { pts: fillet([[0, 0], [1.98, 0], [1.98, 2.95], [1.6, 2.95], [1.6, .55], [0, .55]], [0, .08, .1, .06, .1, 0]), inR: 1.6, floor: .55, fill: 2.6, top: 2.95, lab: [1.985, .7, 1.95] };
  return { pts: fillet([[0, 0], [1.6, 0], [1.6, 3.9], [1.5, 3.9], [1.5, .3], [0, .3]], [0, .1, .04, .04, .1, 0]), inR: 1.49, floor: .3, fill: 3.15, top: 3.9, glass: true, clear: true, lab: [1.605, 1.0, 2.55] };
}

const LEFT = `<div class="col l"><p class="kick">Hand poured in small batches</p><h4>Pour your own evening.</h4><div class="scents"></div></div>`;
export const candle = {
  id: 'candle', biz: 'Wick & Ember', fonts: 'Cormorant:ital,wght@0,500;0,600;1,500;1,600|Inter:wght@400;500;600',
  css: `.w-candle{background:#16110e;color:#f1e7d8;font-family:Inter,sans-serif}
.w-candle .studio{position:absolute;inset:0;z-index:0;cursor:grab;touch-action:pan-y}
.w-candle .studio.dragging{cursor:grabbing}
.w-candle .studio canvas{position:absolute;inset:0;display:block;width:100%;height:100%}
.w-candle .fallback{position:absolute;inset:0;width:100%;height:100%}
.w-candle>.hd{position:relative;z-index:3;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:20px;padding:clamp(14px,1.8vw,22px) clamp(18px,3vw,40px) 0;pointer-events:none}
.w-candle>.hd .lg{grid-column:2;line-height:0}.w-candle>.hd .lg svg{display:block;height:44px;width:auto}
.w-candle>.hd nav{display:flex;gap:26px;font:500 11px Inter;letter-spacing:.22em;text-transform:uppercase;color:#c9b9a2}
.w-candle>.hd nav.r{justify-content:flex-end}
.w-candle .in{position:relative;z-index:2;display:grid;grid-template-columns:minmax(250px,300px) minmax(0,1fr) minmax(270px,310px);gap:20px;padding:8px clamp(18px,3vw,40px) 46px;pointer-events:none}
.w-candle .col{pointer-events:auto;min-width:0}
.w-candle .kick{font:500 10.5px Inter;letter-spacing:.24em;text-transform:uppercase;color:#c99a5b;margin:8px 0 8px}
.w-candle h4{font:italic 500 clamp(34px,3.2vw,46px)/.95 Cormorant,serif;margin:0 0 16px;color:#f6ecdd}
.w-candle .scents .ctl-l{display:none}
.w-candle .scents .opts{display:flex;flex-direction:column;border-top:1px solid rgba(241,231,216,.14)}
.w-candle .scents button{display:grid;grid-template-columns:12px minmax(0,1fr);gap:2px 12px;align-items:center;text-align:left;padding:7px 4px 7px 2px;border:0;border-bottom:1px solid rgba(241,231,216,.14);background:transparent;color:#e9dccb;cursor:pointer}
.w-candle .scents button i{grid-row:1/3;width:10px;height:10px;border-radius:50%;box-shadow:0 0 0 1px rgba(241,231,216,.25)}
.w-candle .scents button span{font:italic 500 19px/1.1 Cormorant}
.w-candle .scents button small{font:500 9.5px/1.3 Inter;letter-spacing:.14em;text-transform:uppercase;color:#9d8e7b}
.w-candle .scents button[aria-pressed=true]{background:linear-gradient(90deg,rgba(201,154,91,.16),rgba(201,154,91,0));color:#fff}
.w-candle .scents button[aria-pressed=true] span{color:#f3c98d}
.w-candle .mid{display:flex;flex-direction:column;justify-content:flex-end;align-items:center}
.w-candle .lit{pointer-events:auto;display:inline-flex;align-items:center;gap:10px;padding:11px 18px;border:1px solid rgba(241,231,216,.35);background:rgba(22,17,14,.55);color:#f1e7d8;font:500 11px Inter;letter-spacing:.22em;text-transform:uppercase;cursor:pointer;backdrop-filter:blur(6px)}
.w-candle .lit svg{width:12px;height:16px}
.w-candle .lit[aria-pressed=true]{border-color:#c99a5b;color:#f3c98d}
.w-candle .hint{margin:10px 0 0;font:500 10px Inter;letter-spacing:.2em;text-transform:uppercase;color:#8c7e6c}
.w-candle .r .ctl{margin:0 0 14px}
.w-candle .ctl-l{display:flex!important;justify-content:space-between;gap:10px;font:500 10.5px Inter;letter-spacing:.22em;text-transform:uppercase;color:#c99a5b;margin-bottom:8px}
.w-candle .ctl-l em{font:italic 500 15px Cormorant;letter-spacing:0;text-transform:none;color:#e9dccb}
.w-candle .r .opts{display:flex;flex-wrap:wrap;gap:5px}
.w-candle .r .opts button{padding:7px 11px;border:1px solid rgba(241,231,216,.22);background:transparent;color:#efe3d2;font:italic 500 16.5px Cormorant;cursor:pointer}
.w-candle .r .opts button small{font:500 10px Inter;font-style:normal;color:#a3937f;margin-left:6px;letter-spacing:.06em}
.w-candle .r .opts button[aria-pressed=true]{background:#f1e7d8;color:#16110e;border-color:#f1e7d8}.w-candle .r .opts button[aria-pressed=true] small{color:#6d5c48}
.w-candle .wax .opts button{width:28px;height:28px;padding:0;font-size:0;border-radius:50%;border:2px solid #16110e;box-shadow:0 0 0 1px rgba(241,231,216,.25)}
.w-candle .wax .opts button[aria-pressed=true]{border-color:#16110e;box-shadow:0 0 0 2px #c99a5b}
.w-candle .msg{margin:0 0 14px}
.w-candle .msg label{display:flex;justify-content:space-between;font:500 10.5px Inter;letter-spacing:.22em;text-transform:uppercase;color:#c99a5b;margin-bottom:8px}
.w-candle .msg label em{font:500 10.5px Inter;letter-spacing:.04em;text-transform:none;color:#a3937f;font-style:normal}
.w-candle .msg input{width:100%;padding:10px 12px;border:1px solid rgba(241,231,216,.25);background:rgba(241,231,216,.05);color:#f6ecdd;font:italic 500 18px Cormorant}
.w-candle .msg input::placeholder{color:#8c7e6c}
.w-candle .msg input:focus{outline:1px solid #c99a5b;outline-offset:2px}
.w-candle .tot{border-top:1px solid rgba(241,231,216,.16);padding-top:12px}
.w-candle .tot p{margin:0 0 8px;font-size:12.5px;line-height:1.5;color:#b9ab97}
.w-candle .tot .row{display:flex;align-items:center;justify-content:space-between;gap:12px}
.w-candle .tot b{font:500 44px/1 Cormorant}
.w-candle .go{padding:14px 18px;border:1px solid #c99a5b;background:#c99a5b;color:#16110e;font:600 11px Inter;letter-spacing:.22em;text-transform:uppercase;cursor:pointer}
.w-candle .go:hover{background:#ddb077}
.w-candle .vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media(max-width:1000px){.w-candle .in{grid-template-columns:minmax(230px,270px) minmax(0,1fr) minmax(250px,280px)}.w-candle>.hd nav{display:none}}
@media(max-width:760px){.w-candle>.hd{order:-3;padding-bottom:8px}.w-candle>.hd .lg svg{height:38px}
 .w-candle .studio{position:relative;inset:auto;order:-2;flex:none;height:380px}
 .w-candle .in{grid-template-columns:minmax(0,1fr);padding:12px 16px 16px;gap:18px}
 .w-candle .mid{order:-1;flex-direction:row;justify-content:space-between;gap:12px}.w-candle .hint{margin:0;text-align:right}
 .w-candle h4{font-size:34px}.w-candle .scents button{padding:9px 4px 9px 2px}
 .w-candle .wax .opts button{width:40px;height:40px}.w-candle .tot b{font-size:38px}}`,
  mount(root, c) {
    const reduce = c.reduce || reduceQ(), uid = ++UID;
    root.insertAdjacentHTML('beforeend', `<div class="studio" aria-hidden="true"></div><header class="hd" data-hd><nav aria-hidden="true"><span>Candles</span><span>Gifts</span></nav><span class="lg" data-logo>${LG_candle}</span><nav class="r" aria-hidden="true"><span>Journal</span><span>Bag</span></nav></header>
<div class="in">${LEFT}<div class="mid"><button class="lit" type="button" aria-pressed="true"><svg viewBox="0 0 12 16" aria-hidden="true"><path d="M6 1C7.5 4 10 6 10 9.5A4 4 0 0 1 2 9.5C2 7.5 3.5 6.5 4 4.5C5 6 5.5 6.5 6 6.5C6 5 5.5 3 6 1Z" fill="currentColor"/></svg><span>Blow it out</span></button><p class="hint">Drag to turn</p></div>
<div class="col r"><div class="ctrls"></div><div class="msg"><label for="msg-${uid}">Your label <em>+$${MSG_FEE} · a name or a line</em></label><input id="msg-${uid}" maxlength="28" autocomplete="off" placeholder="For Mara, on her new place" value="For Mara, on her new place"></div>
<div class="tot"><p class="line"></p><div class="row"><b class="p">$0</b><button class="go" type="button">Add to bag</button></div></div><span class="vh" role="status"></span></div></div>`);
    const st = { scent: 'library', wax: 'bone', vessel: 'amber', wick: 'single', msg: 'For Mara, on her new place', lit: true };
    const scent = c.chips({ label: 'Scent', options: Object.keys(SCENTS).map(k => [k, `<i style="background:${SCENTS[k][2]}"></i><span>${SCENTS[k][0]}</span><small>${SCENTS[k][1].join(' · ')}</small>`]), value: st.scent });
    $(root, '.scents').append(scent.el);
    const ves = c.chips({ label: 'Vessel', options: Object.keys(VESSELS).map(k => [k, VESSELS[k][0]]), value: st.vessel });
    const wax = c.chips({ label: `Wax <em>${WAX[st.wax][1]}</em>`, options: Object.keys(WAX).map(k => [k, WAX[k][1]]), value: st.wax, cls: 'wax' });
    wax.el.querySelectorAll('button').forEach(b => { b.style.background = WAX[b.dataset.v][0]; b.setAttribute('aria-label', WAX[b.dataset.v][1] + ' wax'); });
    const wick = c.chips({ label: `Wick <em>${WICKS[st.wick][2]}</em>`, options: Object.keys(WICKS).map(k => [k, WICKS[k][0] + (WICKS[k][1] ? `<small>+$${WICKS[k][1]}</small>` : '')]), value: st.wick });
    [ves.el, wax.el, wick.el].forEach(e => $(root, '.ctrls').append(e));
    const msg = $(root, '.msg input'), litB = $(root, '.lit'), status = $(root, '.vh');
    scent.on(() => { st.scent = scent.get(); set('scent'); });
    ves.on(() => { st.vessel = ves.get(); set('vessel'); });
    wax.on(() => { st.wax = wax.get(); wax.el.querySelector('.ctl-l em').textContent = WAX[st.wax][1]; set('wax'); });
    wick.on(() => { st.wick = wick.get(); wick.el.querySelector('.ctl-l em').textContent = WICKS[st.wick][2]; set('wick'); });
    msg.addEventListener('input', () => { st.msg = msg.value.replace(/\s+/g, ' ').slice(0, 28); set('msg'); });
    litB.addEventListener('click', () => { st.lit = !st.lit; litB.setAttribute('aria-pressed', st.lit); litB.querySelector('span').textContent = st.lit ? 'Blow it out' : 'Light the wick'; set('lit'); });
    $(root, '.go').addEventListener('click', () => c.tryIt('Product configurator'));
    function price() {
      const V = VESSELS[st.vessel], m = st.msg.trim(), p = V[1] + WICKS[st.wick][1] + (m ? MSG_FEE : 0);
      c.tween($(root, '.p'), p);
      $(root, '.line').textContent = `${SCENTS[st.scent][0]} in ${WAX[st.wax][1].toLowerCase()} wax, ${V[0].toLowerCase()}, ${{ single: 'cotton wick', double: 'double cotton wick', wood: 'wood wick' }[st.wick]}. ${V[2]}, about ${V[3]} hours.`;
      status.textContent = `${SCENTS[st.scent][0]}, ${V[0]}, $${p}`;
    }
    let view = null, dead = false;
    function set(what) { price(); view && view.set(st, what); }
    price();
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

/* ---------- the flame: a camera-facing card, shaped and colored in the shader ---------- */
const FLAME_V = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const FLAME_F = `uniform float uT, uSeed, uOn, uWide, uCrackle; varying vec2 vUv;
float h1(float n){ return fract(sin(n) * 43758.5453); }
float n1(float x){ float i = floor(x), f = fract(x); return mix(h1(i), h1(i + 1.0), f * f * (3.0 - 2.0 * f)); }
void main(){
  float t = uT + uSeed * 10.0;
  vec2 p = vec2(vUv.x * 2.0 - 1.0, vUv.y);
  // sway grows with height; a slow lean plus quick shivers
  float sway = (n1(t * 1.3) - .5) * .5 + (n1(t * 6.0) - .5) * .25 + sin(t * 9.0) * .04;
  p.x -= sway * p.y * p.y * .55;
  // the flame breathes: its height flickers a few percent, the wood wick jumps more
  float fl = .94 + .06 * n1(t * 8.0) + uCrackle * .22 * pow(n1(t * 15.0), 6.0);
  float y = p.y / (fl * uOn + .0001);
  // teardrop: round shoulders near the wick, a long tapering tip
  float w = 1.0 * pow(clamp(y * 1.25, 0.0, 1.0), .5) * pow(clamp(1.0 - y, 0.0, 1.0), 1.15) * 1.15;
  float d = abs(p.x) / max(w, .001);
  float body = (1.0 - smoothstep(.62, 1.0, d)) * smoothstep(.0, .05, y) * (1.0 - smoothstep(.9, 1.0, y));
  // colors: a dim blue cup at the root, a hot pale core, amber to orange toward the edge and tip
  float core = (1.0 - smoothstep(.1, .62, d)) * smoothstep(.1, .3, y) * (1.0 - smoothstep(.45, .78, y));
  vec3 col = mix(vec3(1.0, .42, .1), vec3(1.0, .7, .3), 1.0 - smoothstep(.3, .95, d));
  col = mix(col, vec3(1.0, .93, .78), core);
  col = mix(col, vec3(1.0, .55, .18), smoothstep(.55, .95, y) * .7);
  float root = 1.0 - smoothstep(.04, .22, y);
  col = mix(col, vec3(.18, .26, .9), root * .75);
  // the dark zone around the wick, low in the flame
  float dark = (1.0 - smoothstep(.0, .3, d)) * (1.0 - smoothstep(.08, .24, y)) * .6;
  float a = body * (1.0 - root * .55) * (1.0 - dark) * mix(.75, 1.0, 1.0 - d);
  gl_FragColor = vec4(col * a * 1.25, a);
}`;

function build(THREE, host, root, reduce) {
  const V3 = THREE.Vector3, V2 = THREE.Vector2;
  const cols = [$(root, '.col.l'), $(root, '.col.r')];
  let onResize = null;
  const S = makeStudio(THREE, host, {
    reduce, bg: 0x16110e, exposure: 1.05, fov: 24,
    env: { room: [.05, .04, .035], floor: [.09, .07, .05], boxes: [{ p: [-24, 20, 18], s: [16, 20], i: 1.4, c: [1, .92, .82] }, { p: [-14, 10, 26], s: [3, 22], i: 9, c: [1, .95, .88] }, { p: [26, 12, 6], s: [3, 26], i: 5, c: [1, .9, .8] }, { p: [0, 30, -10], s: [22, 6], i: .5 }] },
    envI: 1, hemi: [0xffe9d0, 0x2a1d14, .35], key: { p: [-12, 22, 10], i: 1.5, c: 0xffead2, box: 7, soft: 12 },
    contact: .7, view: { t: [0, 2.1, 0], d: 22, p: .3 }, yaw0: 0,
    layout(W) { const r = host.getBoundingClientRect(), a = cols[0].getBoundingClientRect(), b = cols[1].getBoundingClientRect(), side = b.left > a.right + 100 && a.top < r.bottom - 100;
      return { x: side ? (a.right + b.left) / 2 - r.left - W / 2 : 0, y: side ? 10 : 0 }; },
    onSize: () => onResize && onResize()
  });
  const { prod, scene } = S, R = rnd(11);
  /* the table and the wall behind it */
  const walnut = S.tex(1024, 1024, (g, w, h) => { g.fillStyle = '#3a271a'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 7; i++) { g.fillStyle = `rgba(${R() > .5 ? '70,45,28' : '30,20,12'},.35)`; g.fillRect(0, i * h / 7, w, h / 7); }
    for (let i = 0; i < 1400; i++) { const y = R() * h, a = .04 + R() * .12; g.strokeStyle = `rgba(${R() > .45 ? '22,13,8' : '96,64,40'},${a})`; g.lineWidth = .6 + R() * 2.2; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 64) g.lineTo(x, y + Math.sin(x * .004 + y) * 5 + (R() - .5) * 2); g.stroke(); }
    g.fillStyle = 'rgba(10,6,4,.7)'; g.fillRect(0, h / 2 - 1, w, 2); }, { rep: true });
  walnut.repeat.set(2.2, 2.2);
  const table = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), new THREE.MeshStandardMaterial({ map: walnut, roughness: .68, metalness: 0, envMapIntensity: .9 }));
  table.rotation.x = -Math.PI / 2; table.position.z = -4; table.receiveShadow = true; scene.add(table);
  const plaster = S.tex(512, 512, (g, w, h) => { g.fillStyle = '#4a3d33'; g.fillRect(0, 0, w, h); for (let i = 0; i < 260; i++) { const x = R() * w, y = R() * h, r = 20 + R() * 90, gr = g.createRadialGradient(x, y, 0, x, y, r); const c = R() > .5 ? '255,240,225' : '20,12,8'; gr.addColorStop(0, `rgba(${c},${.03 + R() * .04})`); gr.addColorStop(1, `rgba(${c},0)`); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); } }, { rep: true });
  plaster.repeat.set(3, 2);
  const wallMat = new THREE.MeshStandardMaterial({ map: plaster, roughness: .95, color: 0xffffff });
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(80, 40), wallMat); wall.position.set(0, 18, -14); wall.receiveShadow = true; scene.add(wall);

  /* materials */
  const brush = S.tex(1024, 64, (g, w, h) => { g.fillStyle = '#d8d8d8'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { const v = 170 + R() * 85; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, R() * h, w, .7); } }, { rep: true, data: true });
  brush.repeat.set(1, 8);
  const glaze = S.tex(512, 512, (g, w, h) => {  // speckled oat glaze that stops short of the foot, in a wavy drip line
    g.fillStyle = '#e4d9c6'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${R() > .3 ? '92,70,52' : '150,120,90'},${.3 + R() * .5})`; const s = .6 + R() * 1.8; g.fillRect(R() * w, R() * h, s, s); }
    g.fillStyle = '#a86f4b'; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 8) g.lineTo(x, h - h * .085 - Math.sin(x * .05) * 3 - (Math.sin(x * .013) > .7 ? 10 : 0)); g.lineTo(w, h); g.fill();
    for (let i = 0; i < 1200; i++) { g.fillStyle = `rgba(70,40,25,${R() * .2})`; g.fillRect(R() * w, h - R() * h * .08, 2, 2); } });
  const conc = S.tex(512, 512, (g, w, h) => { g.fillStyle = '#9d9890'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${R() > .5 ? '235,232,225' : '60,56,50'},${R() * .16})`; const s = 1 + R() * 3; g.fillRect(R() * w, R() * h, s, s); } for (let i = 0; i < 120; i++) { g.fillStyle = 'rgba(40,36,32,.5)'; g.beginPath(); g.arc(R() * w, R() * h, .8 + R() * 2.2, 0, 7); g.fill(); } }, { rep: true });
  conc.repeat.set(2, 1);
  const oak = S.tex(512, 512, (g, w, h) => { g.fillStyle = '#b48a5e'; g.fillRect(0, 0, w, h); for (let i = 0; i < 320; i++) { const x = R() * w; g.strokeStyle = `rgba(${R() > .5 ? '120,84,50' : '214,180,140'},${.1 + R() * .25})`; g.lineWidth = .6 + R() * 2; g.beginPath(); g.moveTo(x, 0); g.bezierCurveTo(x + (R() - .5) * 20, h * .3, x + (R() - .5) * 20, h * .7, x + (R() - .5) * 10, h); g.stroke(); } });
  const M = {
    amber: [new THREE.MeshPhysicalMaterial({ color: 0x4a1e04, roughness: .06, transparent: true, opacity: .55, side: THREE.BackSide, depthWrite: false }), new THREE.MeshPhysicalMaterial({ color: 0x6a2c08, roughness: .03, transparent: true, opacity: .58, depthWrite: false, clearcoat: 1, clearcoatRoughness: .02, envMapIntensity: 2.2 })],
    clear: [new THREE.MeshPhysicalMaterial({ color: 0xdfe8e4, roughness: .05, transparent: true, opacity: .12, side: THREE.BackSide, depthWrite: false }), new THREE.MeshPhysicalMaterial({ color: 0xeef4f1, roughness: .03, transparent: true, opacity: .16, depthWrite: false, clearcoat: 1, envMapIntensity: 2 })],
    tin: new THREE.MeshPhysicalMaterial({ color: 0xcfcbc3, metalness: 1, roughness: .3, roughnessMap: brush }),
    ceramic: new THREE.MeshPhysicalMaterial({ map: glaze, roughness: .38, clearcoat: .4, clearcoatRoughness: .3 }),
    concrete: new THREE.MeshStandardMaterial({ map: conc, roughness: .92, bumpMap: conc, bumpScale: .6 }),
    oak: new THREE.MeshStandardMaterial({ map: oak, roughness: .62 }),
    gasket: new THREE.MeshStandardMaterial({ color: 0xe8e2d6, roughness: .6 }),
    wick: new THREE.MeshStandardMaterial({ color: 0x1b1612, roughness: .9 }),
    wood: new THREE.MeshStandardMaterial({ color: 0xc49a6c, roughness: .8 })
  };
  // wax: soft and a touch translucent; near a lit flame it glows from within, and a pool of melt spreads from the wick
  const U = { uGlow: { value: 0 }, uFlame: { value: new V3() }, uPool: { value: 0 }, uPoolR: { value: 1.5 } };
  const waxGlow = sh => { Object.assign(sh.uniforms, U);
    sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;').replace('#include <worldpos_vertex>', '#include <worldpos_vertex>\nvW = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;uniform float uGlow;uniform vec3 uFlame;uniform float uPool;uniform float uPoolR;')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nfloat pr = length(vW.xz - uFlame.xz) / uPoolR;\nfloat pool = (1.0 - smoothstep(uPool - .08, uPool, pr)) * step(uFlame.y - .9, vW.y);\nroughnessFactor = mix(roughnessFactor, .08, pool);\ndiffuseColor.rgb *= mix(1.0, .82, pool);')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nfloat gd = distance(vW, uFlame);\ntotalEmissiveRadiance += vec3(1.0, .56, .26) * uGlow * (exp(-gd * 1.8) * .36 + pool * .05);');
  };
  const waxSide = new THREE.MeshPhysicalMaterial({ color: 0xeee4d0, roughness: .62, sheen: .4, sheenRoughness: .6 }); waxSide.onBeforeCompile = waxGlow;
  const waxTop = new THREE.MeshPhysicalMaterial({ color: 0xeee4d0, roughness: .55, sheen: .4, sheenRoughness: .6, clearcoat: 0 }); waxTop.onBeforeCompile = waxGlow;
  const labelTex = new THREE.CanvasTexture(document.createElement('canvas')); labelTex.colorSpace = THREE.SRGBColorSpace; labelTex.anisotropy = 8; S.track(labelTex);
  const labelMat = new THREE.MeshStandardMaterial({ map: labelTex, roughness: .82, polygonOffset: true, polygonOffsetFactor: -2 });
  const ghost = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false });
  [...M.amber, ...M.clear, M.tin, M.ceramic, M.concrete, M.oak, M.gasket, M.wick, M.wood, waxSide, waxTop, labelMat, ghost].forEach(S.track);
  M.amber.forEach(m => m.onBeforeCompile = waxGlow); M.clear.forEach(m => m.onBeforeCompile = waxGlow);  // the glass picks up the glow too

  const lathe = (pts, mat, seg = 96, a0 = -Math.PI, len = Math.PI * 2) => { const m = new THREE.Mesh(new THREE.LatheGeometry(pts.map(p => new V2(Math.max(p[0], .0001), p[1])), seg, a0, len), mat); m.castShadow = true; m.receiveShadow = true; return m; };
  const heightUV = (g, y0, y1) => { const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setY(i, (p.getY(i) - y0) / (y1 - y0)); uv.needsUpdate = true; };

  /* flames live in the scene (not on the turntable) and follow their wicks */
  const flameMats = [], flames = [];
  const flameGeo = S.track(new THREE.PlaneGeometry(1, 1)); flameGeo.translate(0, .5, 0);
  for (let i = 0; i < 2; i++) { const m = new THREE.ShaderMaterial({ vertexShader: FLAME_V, fragmentShader: FLAME_F, uniforms: { uT: { value: 0 }, uSeed: { value: i * .37 + .1 }, uOn: { value: 1 }, uWide: { value: 1 }, uCrackle: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false });
    S.track(m); const f = new THREE.Mesh(flameGeo, m); f.renderOrder = 5; f.frustumCulled = false; scene.add(f); flameMats.push(m); flames.push(f); }
  const glowL = new THREE.PointLight(0xff9a4a, 0, 14, 2); scene.add(glowL);
  const embers = [];

  let cur = null, V = null, wicks = [];
  function model(st) {
    if (cur) { prod.remove(cur); cur.traverse(o => { if (o.isMesh) o.geometry.dispose(); }); }
    V = vessel(st.vessel); cur = new THREE.Group(); wicks = []; embers.length = 0;
    const k = st.vessel;
    if (V.glass) { const pair = k === 'amber' ? M.amber : M.clear; const back = lathe(V.pts, pair[0]); back.castShadow = false; back.renderOrder = 1; const front = lathe(V.pts, pair[1]); front.renderOrder = 4; front.castShadow = false; cur.add(back, front);
      // the glass still throws a light shadow: a shadow-only twin
      const sh = lathe(V.pts, ghost); sh.castShadow = true; cur.add(sh); }
    else { const m = lathe(V.pts, M[k]); if (k === 'ceramic' || k === 'concrete') heightUV(m.geometry, 0, V.top); cur.add(m); }
    // the wax: a column inside the vessel and its top
    const wr = V.inR - .012;
    if (V.glass) cur.add(lathe([[wr, V.floor + .01], [wr, V.fill]], waxSide, 72));  // only glass shows the wax column
    const top = new THREE.Mesh(new THREE.CircleGeometry(wr, 72), waxTop); top.rotation.x = -Math.PI / 2; top.position.y = V.fill; top.receiveShadow = true; cur.add(top);
    // wicks
    const wk = st.wick, spots = wk === 'double' ? [[-.62, 0], [.62, 0]] : [[0, 0]];
    for (const [x, z] of spots) { const g = new THREE.Group(); g.position.set(x, V.fill, z);
      if (wk === 'wood') { const b = new THREE.Mesh(new THREE.BoxGeometry(.5, .32, .035), M.wood); b.position.y = .16; b.castShadow = true; g.add(b); const ch = new THREE.Mesh(new THREE.BoxGeometry(.5, .06, .04), M.wick); ch.position.y = .32; g.add(ch); g.userData.tip = .3; g.userData.wood = true; }
      else { const curve = new THREE.CatmullRomCurve3([new V3(0, 0, 0), new V3(0, .22, 0), new V3(.03, .36, 0), new V3(.07, .42, 0)]); const t = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, .024, 8), M.wick); t.castShadow = true; g.add(t); g.userData.tip = .3; }
      cur.add(g); wicks.push(g); }
    // lids rest on the table beside their vessel
    if (k === 'tin') { const l = lathe(fillet([[1.8, 0], [1.86, .02], [1.86, .26], [0, .26]], [0, .03, .06, 0]), M.tin, 96); l.position.set(3.9, 0, -1.8); cur.add(l); }
    if (k === 'glass') { const l = new THREE.Mesh(new THREE.CylinderGeometry(1.64, 1.64, .55, 72), M.oak); l.position.set(3.7, .275, -1.6); l.castShadow = l.receiveShadow = true; cur.add(l);
      const gk = lathe([[1.66, .2], [1.66, .34]], M.gasket, 72); gk.position.set(3.7, 0, -1.6); cur.add(gk); }
    // the label: a band of paper on the front of the vessel
    const [lr, y0, y1] = V.lab, span = 1.25, tp = V.taper, rAt = y => tp ? tp[0] + (tp[2] - tp[0]) * (y - tp[1]) / (tp[3] - tp[1]) + .012 : lr;  // a tapered vessel: the paper follows the wall
    const lab = lathe([[rAt(y0), y0], [rAt(y1), y1]], labelMat, 48, -span / 2, span);
    // lathe uv: u runs around from a0, v up the profile; both already 0..1 over the band
    lab.castShadow = false; cur.add(lab);
    prod.add(cur);
    S.setContact(V.lab[0] * 1.3, V.lab[0] * 1.3);
  }
  async function drawLabel(st) {
    try { await Promise.all(['italic 500 60px Cormorant', '500 20px Inter'].map(f => document.fonts.load(f))); } catch (e) { }
    if (dead || !V) return;
    const [lr, y0, y1] = V.lab, aw = 1.25 * lr, ah = y1 - y0, W = 1024, H = Math.round(W * ah / aw), cv = labelTex.image;
    if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; labelTex.dispose(); }  // a new size needs fresh GPU storage
    const g = cv.getContext('2d'), S0 = SCENTS[st.scent], u = W / aw;  // u: px per inch
    g.fillStyle = '#efe6d6'; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 1800; i++) { g.fillStyle = `rgba(120,100,80,${Math.random() * .05})`; g.fillRect(Math.random() * W, Math.random() * H, 2, 2); }
    g.strokeStyle = 'rgba(58,42,28,.55)'; g.lineWidth = 2; g.strokeRect(.09 * u, .09 * u, W - .18 * u, H - .18 * u);
    g.textAlign = 'center'; g.fillStyle = '#3a2a1c'; const cx = W / 2;
    const fit = (txt, font, px, max) => { g.font = font.replace('$', px); let p = px; while (g.measureText(txt).width > max && p > 8) { p -= 2; g.font = font.replace('$', p); } };
    if ('letterSpacing' in g) g.letterSpacing = '6px';
    fit('WICK & EMBER', '600 $px Inter', Math.round(.085 * u), W * .7); g.fillText('WICK & EMBER', cx, H * .16);
    if ('letterSpacing' in g) g.letterSpacing = '0px';
    g.fillStyle = S0[2]; g.fillRect(cx - .3 * u, H * .22, .6 * u, Math.max(3, .018 * u));
    g.fillStyle = '#2a1e14'; fit(S0[0], 'italic 500 $px Cormorant', Math.round(.27 * u), W * .84); g.fillText(S0[0], cx, H * .44);
    if ('letterSpacing' in g) g.letterSpacing = '3px';
    g.fillStyle = '#6a5642'; fit(S0[1].join(' · ').toUpperCase(), '500 $px Inter', Math.round(.072 * u), W * .8); g.fillText(S0[1].join(' · ').toUpperCase(), cx, H * .57);
    if ('letterSpacing' in g) g.letterSpacing = '0px';
    const m = st.msg.trim(); g.fillStyle = '#3a2a1c'; fit(m || 'Hand poured in small batches', 'italic 500 $px Cormorant', Math.round(.15 * u), W * .8); g.fillText(m || 'Hand poured in small batches', cx, H * .75);
    if ('letterSpacing' in g) g.letterSpacing = '3px';
    const Vv = VESSELS[st.vessel]; g.fillStyle = '#7a6650'; fit(`${Vv[2]} · ${Vv[3]} HR BURN`.toUpperCase(), '500 $px Inter', Math.round(.06 * u), W * .7); g.fillText(`${Vv[2]} · ${Vv[3]} HR BURN`.toUpperCase(), cx, H * .89);
    labelTex.needsUpdate = true; S.kick();
  }
  function colors(st) {
    const wc = new THREE.Color(WAX[st.wax][0]); waxSide.color.copy(wc); waxTop.color.copy(wc);
    // the scent sets the mood of the room: the wall takes a little of its color
    wallMat.color.set(0xffffff).lerp(new THREE.Color(SCENTS[st.scent][2]), .35);
  }
  /* ---------- lit / unlit ---------- */
  let litK = 0, litTo = 1, litT0 = 0, lit0 = 0, ign = [0, 0], dead = false;
  const tmp = new V3(), camP = new V3();
  function setLit(on, instant) { litTo = on ? 1 : 0; lit0 = litK; litT0 = performance.now() / 1000; if (instant || reduce) litK = litTo; S.keepAlive(on && !reduce); S.kick(); }
  S.onFrame(now => {
    const k = Math.min(1, (now - litT0) / (litTo ? 1.4 : .6)); if (!reduce) litK = lit0 + (litTo - lit0) * (1 - Math.pow(1 - k, 3));
    const t = reduce ? 1.3 : now;
    S.key.intensity = 1.5 * (1 - .72 * litK); S.hemi.intensity = .35 * (1 - .6 * litK); S.scene.environmentIntensity = 1 - .55 * litK;
    // place the flames on their wicks, turned to the camera around the vertical
    camP.copy(S.cam.position); const wood = !!(wicks[0] && wicks[0].userData.wood);
    let fx = 0, fy = 0, fz = 0;
    flames.forEach((f, i) => { const w = wicks[i]; f.visible = !!w && litK > .01; if (!w) return;
      w.localToWorld(tmp.set(wood ? 0 : .07, w.userData.tip + .08, 0)); f.position.copy(tmp); fx += tmp.x; fy += tmp.y; fz += tmp.z;
      f.rotation.set(0, Math.atan2(camP.x - tmp.x, camP.z - tmp.z), 0);
      const dbl = wicks.length > 1 ? .86 : 1, sw = wood ? 2.1 : 1, sh = wood ? .58 : 1;
      f.scale.set(.36 * sw * dbl, 1.25 * sh * dbl * Math.max(.001, litK), 1);
      const u = flameMats[i].uniforms; u.uT.value = t; u.uOn.value = Math.min(1, litK * 1.4); u.uCrackle.value = wood ? 1 : 0; });
    const n = wicks.length || 1; U.uFlame.value.set(fx / n, fy / n - .1, fz / n);
    // the light flickers with the flame (a slow drift and quick dips)
    const fl = reduce ? 1 : .86 + .1 * Math.sin(t * 7.3) * Math.sin(t * 2.1) + .06 * Math.sin(t * 23.1) + (wood ? .12 * Math.max(0, Math.sin(t * 31) * Math.sin(t * 4.7) - .6) : 0);
    glowL.position.set(fx / n, fy / n + .5, fz / n); glowL.intensity = 7 * litK * fl * (wicks.length > 1 ? 1.35 : 1);
    U.uGlow.value = litK * (.75 + .25 * fl); U.uPool.value = reduce ? .72 * litTo : Math.min(.72, U.uPool.value + (litTo ? .004 : -.02)); if (U.uPool.value < 0) U.uPool.value = 0;
    U.uPoolR.value = V ? V.inR : 1.5;
    return k < 1 || (!reduce && litK > 0 && U.uPool.value < .72);
  });
  // the close view for the lit candle: in toward the flame (used by the phone band too)
  const frame = (k) => { const [w, h] = S.size2, near = w / h < 1.3 ? .74 : 1, top = vessel(k).top; return { t: [0, top * .62, 0], d: (19 + top * 2.6) * near, p: .3 }; };
  onResize = () => { if (V) S.setView(frame(last.vessel), true); };
  let last = {};
  return {
    set(st, what) {
      const geo = what === 'all' || last.vessel !== st.vessel || last.wick !== st.wick;
      if (geo) model(st);
      colors(st);
      if (geo || what === 'scent' || what === 'msg' || what === 'all') drawLabel(st);
      if (what === 'all') { S.setView(frame(st.vessel), true); setLit(st.lit, true); }
      else { if (last.vessel !== st.vessel) { S.setView(frame(st.vessel)); S.bump(); } else if (last.wick !== st.wick) S.bump(); if (last.lit !== st.lit) setLit(st.lit); }
      last = { ...st }; S.kick();
    },
    dispose() { dead = true; S.dispose(); }
  };
}

/* ---------- no WebGL ---------- */
function flat(host) {
  let st = null;
  const f = flat2d(host, (g, w, h) => { if (!st) return; const V = vessel(st.vessel), narrow = w < 760, cx = w / 2, s = Math.min(h * .34 / V.top, 60), by = h * (narrow ? .82 : .7);
    g.fillStyle = 'rgba(0,0,0,.35)'; g.beginPath(); g.ellipse(cx, by, V.lab[0] * s * 1.3, V.lab[0] * s * .25, 0, 0, 7); g.fill();
    drawProfile(g, [[0, 0], [V.lab[0], 0], [V.lab[0], V.top], [0, V.top]], cx, by, s, { amber: '#6b3a14', tin: '#b9b5ad', ceramic: '#e4d9c6', concrete: '#9d9890', glass: '#5a5a55' }[st.vessel]);
    g.fillStyle = WAX[st.wax][0]; g.fillRect(cx - V.inR * s, by - V.fill * s, V.inR * 2 * s, .12 * s);
    g.fillStyle = '#efe6d6'; g.fillRect(cx - V.lab[0] * .6 * s, by - V.lab[2] * s, V.lab[0] * 1.2 * s, (V.lab[2] - V.lab[1]) * s);
    g.fillStyle = '#2a1e14'; g.textAlign = 'center'; g.font = `italic 500 ${Math.round(.2 * s)}px Cormorant`; g.fillText(SCENTS[st.scent][0], cx, by - (V.lab[1] + V.lab[2]) / 2 * s, V.lab[0] * 1.1 * s);
    if (st.lit) { const fy = by - V.fill * s - .3 * s; g.fillStyle = '#ffc46b'; g.beginPath(); g.moveTo(cx, fy - .9 * s); g.quadraticCurveTo(cx + .2 * s, fy - .2 * s, cx, fy); g.quadraticCurveTo(cx - .2 * s, fy - .2 * s, cx, fy - .9 * s); g.fill(); } });
  return { set(s) { st = { ...s }; f.redraw(); }, dispose: f.dispose };
}
