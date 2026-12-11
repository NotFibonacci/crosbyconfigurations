// Flagship: Product configurator × Summit Bottle Co. Four insulated bottles turned on a lathe in code, each with its own lids.
// Powder coat, gloss or brushed steel; the size changes the proportions; the engraving is lasered into the coat as you type.
import { hasGL, reduceQ, makeStudio, fillet, flat2d, drawProfile } from './flag-studio.js';
const $ = (r, s) => r.querySelector(s);

const TYPES = {
  tumbler: { n: 'Trail Tumbler', tab: 'Tumbler', ref: 30, sizes: [20, 30, 40], def: 30, price: { 20: 32, 30: 38, 40: 44 }, spec: 'Tapers to fit a cup holder. Lid and straw included.',
    lids: [['straw', 'Straw lid', 0], ['slide', 'Slide sip lid', 0]] },
  slim: { n: 'Ridge Slim', tab: 'Slim', ref: 18, sizes: [12, 18, 24], def: 18, price: { 12: 28, 18: 32, 24: 36 }, spec: 'Standard mouth. Slides into a pack pocket.',
    lids: [['loop', 'Loop cap', 0], ['sport', 'Sport spout', 4]] },
  wide: { n: 'Basecamp Wide Mouth', tab: 'Wide mouth', ref: 32, sizes: [32, 40, 64], def: 32, price: { 32: 40, 40: 45, 64: 58 }, spec: 'Takes ice cubes and a scrub brush.',
    lids: [['loop', 'Loop cap', 0], ['chug', 'Chug cap', 4], ['straw', 'Straw handle lid', 6]] },
  kids: { n: 'Little Summit', tab: 'Kids', ref: 12, sizes: [12, 16], def: 12, price: { 12: 26, 16: 29 }, spec: 'Flip straw that locks shut. Easy for small hands.',
    lids: [['flip', 'Flip straw', 0], ['loop', 'Loop cap', 0]] }
};
const COLORS = { summit: ['#c4452f', 'Summit red'], glacier: ['#cadde4', 'Glacier'], pine: ['#2e5747', 'Pine'], night: ['#1b1f28', 'Night'], sand: ['#d3c09f', 'Sand'], dusk: ['#8c84b3', 'Dusk'], ridge: ['#3a5a7c', 'Ridge blue'], snow: ['#eeede8', 'Snow'] };
const FIN = { powder: ['Powder coat', 0], gloss: ['Gloss', 4], steel: ['Stainless', 0] };
const LIDT = { black: ['#1c1e21', 'Black'], stone: ['#e6e3dc', 'Stone'], match: [null, 'Matched'] };
const ENG_FEE = 8;
let ENGID = 0;

const LG_bottle = /*logo:bottle*/'<svg viewBox="0 0 143.6 44" role="img" aria-label="Summit Bottle Co."><rect x="11" y="1.5" width="10" height="5" rx="1.2" fill="#0f1b2b"/><path d="M12.5 7.5H19.5V10.5Q27 12.5 27 19V37Q27 42 22 42H10Q5 42 5 37V19Q5 12.5 12.5 10.5Z" fill="none" stroke="#0f1b2b" stroke-width="2.2" stroke-linejoin="round"/><path d="M7.5 36L14.5 22.5L18 28L20.5 25L25 36Z" fill="#e2553d"/><path d="M12.6 26.2L14.5 22.5L16.6 25.8L15 25L14 26.6Z" fill="#0f1b2b"/><path d="M42.3 25.2q-2 0-3.4-.6q-1.5-.5-2.7-1.8l2.5-2.5q.8.8 1.8 1.3q.9.4 2.1.4q.9 0 1.5-.3q.5-.4.5-.9q0-.6-.4-1q-.4-.3-1-.6q-.7-.3-1.4-.5q-.8-.3-1.6-.6q-.8-.4-1.4-.9q-.7-.6-1.1-1.4q-.4-.7-.4-1.9q0-1.5.7-2.6q.8-1 2-1.6q1.3-.6 3-.6q1.7 0 3.1.6q1.5.6 2.4 1.6l-2.5 2.5q-.7-.7-1.5-1.1q-.7-.3-1.5-.3q-.9 0-1.3.3q-.5.2-.5.8q0 .5.4.8q.4.4 1.1.6q.6.3 1.4.5q.8.3 1.5.6q.8.4 1.5.9q.6.6 1 1.4q.4.9.4 2.1q0 2.3-1.6 3.6q-1.7 1.2-4.6 1.2m18.4 0q-2 0-3.5-.8q-1.5-.8-2.3-2.3q-.9-1.5-.9-3.3v-9.4h4v9.7q0 .8.3 1.4q.4.6 1 .9q.6.3 1.4.3q.8 0 1.4-.3q.6-.3.9-.9q.4-.6.4-1.4v-9.7h4v9.4q0 1.9-.9 3.3q-.8 1.5-2.3 2.3q-1.5.8-3.5.8m16.6-.2h-3.9v-15.6h2.8l5.3 8l5.3-8h2.9v15.6h-3.9v-8l-3 4.5h-2.6l-2.9-4.5v8m22.6 0h-3.9v-15.6h2.8l5.3 8l5.3-8h2.8v15.6h-3.9v-8l-2.9 4.5h-2.6l-2.9-4.5v8m22.6 0h-4v-15.6h4v15.6m14 0h-4v-12.2h-4.7v-3.4h13.4v3.4h-4.7v12.2" fill="#0f1b2b"/><path d="M39.4 39h-2.2v-5.8h2.2q.5 0 .9.2q.4.2.6.5q.2.4.2.8q0 .5-.3.8q-.2.3-.5.4q.4.2.7.5q.3.4.3 1q0 .4-.2.8q-.2.4-.7.6q-.4.2-1 .2m.1-2.8h-1.6v2.3h1.6q.5 0 .9-.4q.3-.3.3-.8q0-.3-.2-.5q-.1-.3-.4-.4q-.2-.2-.6-.2m-.1-2.4h-1.5v1.9h1.5q.5 0 .8-.3q.2-.2.2-.7q0-.4-.3-.7q-.2-.2-.7-.2m8.7 5.3q-.6 0-1.1-.2q-.5-.3-.9-.7q-.4-.4-.7-.9q-.2-.6-.2-1.2q0-.6.2-1.2q.3-.5.7-.9q.3-.4.9-.6q.5-.3 1.1-.3q.6 0 1.1.3q.6.2 1 .6q.4.4.6.9q.2.6.2 1.2q0 .6-.2 1.2q-.2.5-.6.9q-.4.4-.9.7q-.6.2-1.2.2m0-.6q.7 0 1.2-.3q.5-.3.8-.9q.3-.5.3-1.2q0-.5-.2-.9q-.2-.5-.5-.8q-.3-.3-.7-.5q-.4-.2-.9-.2q-.6 0-1.2.3q-.5.3-.8.9q-.2.5-.2 1.2q0 .5.1 1q.2.4.5.7q.3.3.7.5q.4.2.9.2m8.9.5h-.7v-5.2h-2v-.6h4.7v.6h-2v5.2m7.9 0h-.6v-5.2h-2.1v-.6h4.7v.6h-2v5.2m9.7 0h-3.6v-5.8h.6v5.2h3v.6m7.9 0h-3.8v-5.8h3.7v.6h-3.1v2h2.9v.5h-2.9v2.1h3.2v.6m11.6.1q-.6 0-1.2-.2q-.5-.3-.9-.7q-.4-.4-.6-.9q-.2-.6-.2-1.2q0-.6.2-1.2q.2-.5.6-.9q.4-.4.9-.6q.6-.3 1.2-.3q.6 0 1.2.3q.5.2.9.6l-.4.4q-.3-.3-.8-.5q-.4-.2-.9-.2q-.5 0-.9.2q-.4.2-.7.5q-.3.3-.5.8q-.2.4-.2.9q0 .5.2 1q.2.4.5.7q.3.3.7.5q.4.2.9.2q.5 0 1-.2q.4-.2.7-.5l.4.4q-.4.4-.9.6q-.5.3-1.2.3m8.6 0q-.6 0-1.2-.2q-.5-.3-.9-.7q-.4-.4-.6-.9q-.2-.6-.2-1.2q0-.6.2-1.2q.2-.5.6-.9q.4-.4.9-.6q.6-.3 1.2-.3q.6 0 1.1.3q.5.2.9.6q.4.4.6.9q.3.6.3 1.2q0 .6-.3 1.2q-.2.5-.6.9q-.4.4-.9.7q-.5.2-1.1.2m0-.6q.6 0 1.1-.3q.5-.3.8-.9q.3-.5.3-1.2q0-.5-.2-.9q-.1-.5-.4-.8q-.3-.3-.7-.5q-.4-.2-.9-.2q-.7 0-1.2.3q-.5.3-.8.9q-.3.5-.3 1.2q0 .5.2 1q.2.4.5.7q.3.3.7.5q.4.2.9.2m7.2.6q-.2 0-.3-.2q-.1-.1-.1-.3q0-.2.1-.3q.1-.2.3-.2q.2 0 .4.2q.1.1.1.3q0 .2-.1.3q-.2.2-.4.2" fill="#0f1b2b" fill-opacity=".75"/></svg>'/*/logo*/;
const hd = (logo, nav) => `<header class="hd" data-hd><span class="lg" data-logo>${logo}</span><nav aria-hidden="true">${nav}</nav></header>`;

/* ---------- the bottles, as lathe profiles in inches ---------- */
// height grows faster than girth as the size goes up (h ∝ k^.62, r ∝ k^.19, so the volume tracks the ounces)
function shape(type, oz) {
  const k = oz / TYPES[type].ref, hs = Math.pow(k, .62), rs = Math.pow(k, .19);
  if (type === 'tumbler') { const R = 1.98 * rs, Rb = 1.4 * rs, Hb = 2.35 * hs, H = 8.2 * hs;
    return { pts: fillet([[0, 0], [Rb, 0], [Rb, Hb], [Rb + (R - Rb) * .72, Hb + .75], [R, H - .3], [R, H]], [0, .3, .55, .7, 0, 0]), top: H, R, neck: R, engY: Hb + (H - Hb) * .52, engR: R * .96, band: [Hb + .9, H - .5] }; }
  const D = { slim: [1.42, 7.6, .92, .85, .4, [0, .32, 1.0, .22, 0]], wide: [1.8, 7.9, 1.46, .55, .32, [0, .38, .55, .14, 0]], kids: [1.36, 4.9, 1.12, .45, .3, [0, .5, .5, .14, 0]] }[type];
  const R = D[0] * rs, Hs = D[1] * hs, Rn = D[2], top = Hs + D[3] + D[4];
  return { pts: fillet([[0, 0], [R, 0], [R, Hs], [Rn, Hs + D[3]], [Rn, top]], D[5]), top, R, neck: Rn, engY: Hs * .5, engR: R, band: [.7, Hs - .4] };
}
// the 2D silhouette of a type for its tab: the body and a block for the lid
function iconSvg(type) {
  const T = TYPES[type], S = shape(type, T.ref), H = S.top + (type === 'tumbler' ? 3 : type === 'kids' ? 1.6 : 1.3), s = 30 / 13.5;
  const p = S.pts.map(([r, y]) => [r * s, (H - y) * s]), L = [...p, ...p.slice().reverse().map(([x, y]) => [-x, y])];
  const d = 'M' + L.map(([x, y]) => (x + 12).toFixed(1) + ' ' + y.toFixed(1)).join('L') + 'Z';
  const cr = (S.neck + .08) * s, ct = (H - S.top) * s;
  const lid = type === 'tumbler' ? `<rect x="${(12 - cr).toFixed(1)}" y="${(ct - 1.4).toFixed(1)}" width="${(cr * 2).toFixed(1)}" height="1.8" rx=".8"/><rect x="11.2" y="${(ct - 7).toFixed(1)}" width="1.6" height="6"/>`
    : `<rect x="${(12 - cr).toFixed(1)}" y="${(ct - 2.4).toFixed(1)}" width="${(cr * 2).toFixed(1)}" height="2.9" rx="1"/>`;
  return `<svg viewBox="0 0 24 32" aria-hidden="true"><path d="${d}"/>${lid}</svg>`;
}

export const bottle = {
  id: 'bottle', biz: 'Summit Bottle Co.', fonts: 'Outfit:wght@300;400;500;600;800',
  css: `.w-bottle{background:#dfe4e7;color:#0f1b2b;font-family:Outfit,sans-serif}
.w-bottle .studio{position:absolute;inset:0;z-index:0;cursor:grab;touch-action:pan-y}
.w-bottle .studio.dragging{cursor:grabbing}
.w-bottle .studio canvas{position:absolute;inset:0;display:block;width:100%;height:100%}
.w-bottle>.hd{position:relative;z-index:3;display:flex;align-items:center;gap:clamp(14px,2vw,28px);width:100%;padding:clamp(14px,1.8vw,22px) clamp(18px,3vw,40px) 0;pointer-events:none}
.w-bottle>.hd .lg{display:block;margin-right:auto;line-height:0}.w-bottle>.hd .lg svg{display:block;height:42px;width:auto}
.w-bottle>.hd nav{display:flex;gap:clamp(14px,2vw,28px);font:500 13px Outfit;letter-spacing:.04em;white-space:nowrap}
.w-bottle>.hd nav b{font-weight:600;padding:9px 14px;border:1.5px solid #0f1b2b;border-radius:2px}
.w-bottle .in{position:relative;z-index:2;display:grid;grid-template-columns:minmax(0,1fr) minmax(320px,372px);gap:24px;padding:14px clamp(18px,3vw,40px) 48px;pointer-events:none}
.w-bottle .lead{display:flex;flex-direction:column;justify-content:space-between;min-width:0}
.w-bottle .kick{font:600 11px Outfit;letter-spacing:.22em;text-transform:uppercase;color:#c4452f;margin:10px 0 10px}
.w-bottle h4{font:800 clamp(32px,3.3vw,48px)/.95 Outfit;letter-spacing:-.035em;margin:0 0 12px;max-width:6.2em}
.w-bottle .model{max-width:250px;margin:0;font-size:14.5px;line-height:1.45;color:#3e4b5b}
.w-bottle .model b{display:block;color:#0f1b2b;font-size:16px;font-weight:600}
.w-bottle .types{pointer-events:auto;margin-top:20px}
.w-bottle .types .ctl-l{display:none}
.w-bottle .types .opts{display:flex;gap:6px;flex-wrap:wrap}
.w-bottle .types button{display:flex;align-items:center;gap:8px;padding:8px 14px 8px 10px;border:1.5px solid rgba(15,27,43,.18);border-radius:2px;background:rgba(247,248,249,.78);color:#0f1b2b;font:600 14px Outfit;cursor:pointer;backdrop-filter:blur(6px)}
.w-bottle .types button svg{width:20px;height:27px;fill:currentColor;flex:none}
.w-bottle .types button small{display:block;font:400 11.5px Outfit;color:#5b6876;text-align:left}
.w-bottle .types button span{text-align:left;line-height:1.15}
.w-bottle .types button[aria-pressed=true]{background:#0f1b2b;border-color:#0f1b2b;color:#fff}.w-bottle .types button[aria-pressed=true] small{color:#b9c4d0}
.w-bottle .hint{font:500 11px Outfit;letter-spacing:.16em;text-transform:uppercase;color:#5b6876;margin:0 0 10px}
.w-bottle .panel{pointer-events:auto;align-self:start;background:#f7f8f9;border-top:4px solid #0f1b2b;padding:18px 20px 18px;box-shadow:0 24px 48px rgba(15,27,43,.14)}
.w-bottle .ctl{margin:0 0 14px}
.w-bottle .ctl-l{display:flex!important;justify-content:space-between;gap:10px;font:600 11px Outfit;letter-spacing:.16em;text-transform:uppercase;color:#5b6876;margin-bottom:7px}
.w-bottle .ctl-l em{font-style:normal;color:#0f1b2b;letter-spacing:.04em;text-transform:none;font-size:13px;font-weight:500}
.w-bottle .panel .opts{display:flex;flex-wrap:wrap;gap:5px}
.w-bottle .panel .opts button{padding:8px 11px;border:1.5px solid #cfd6dc;border-radius:2px;background:#fff;color:#0f1b2b;font:500 13.5px Outfit;cursor:pointer}
.w-bottle .panel .opts button small{margin-left:5px;color:#7a8692;font-size:12px}
.w-bottle .panel .opts button[aria-pressed=true]{border-color:#0f1b2b;background:#0f1b2b;color:#fff}.w-bottle .panel .opts button[aria-pressed=true] small{color:#b9c4d0}
.w-bottle .sz .opts,.w-bottle .fin .opts{display:grid;grid-template-columns:repeat(3,1fr)}
.w-bottle .col .opts button{width:30px;height:30px;padding:0;font-size:0;border-radius:50%;border:2px solid #f7f8f9;box-shadow:0 0 0 1px #cfd6dc}
.w-bottle .col .opts button[aria-pressed=true]{border-color:#f7f8f9;box-shadow:0 0 0 2px #0f1b2b}
.w-bottle .col.off .opts{opacity:.35;pointer-events:none}
.w-bottle .lidrow{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:12px;align-items:end}
.w-bottle .lt .opts button{width:30px;height:30px;padding:0;font-size:0;border-radius:2px;border:2px solid #f7f8f9;box-shadow:0 0 0 1px #cfd6dc}
.w-bottle .lt .opts button[aria-pressed=true]{box-shadow:0 0 0 2px #0f1b2b}
.w-bottle .lt .opts button[data-v=match]{background:conic-gradient(#c4452f 0 25%,#cadde4 0 50%,#2e5747 0 75%,#d3c09f 0)}
.w-bottle .eng{margin:0 0 14px}
.w-bottle .eng label{display:flex;justify-content:space-between;font:600 11px Outfit;letter-spacing:.16em;text-transform:uppercase;color:#5b6876;margin-bottom:7px}
.w-bottle .eng label em{font-style:normal;letter-spacing:.04em;text-transform:none;color:#7a8692;font-weight:400;font-size:12.5px}
.w-bottle .eng .row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px}
.w-bottle .eng input{min-width:0;padding:10px 12px;border:1.5px solid #cfd6dc;border-radius:2px;background:#fff;color:#0f1b2b;font:500 15px Outfit;letter-spacing:.06em}
.w-bottle .eng input:focus{outline:2px solid #c4452f;outline-offset:1px}
.w-bottle .es .opts{display:flex;gap:0}.w-bottle .es .opts button{padding:8px 10px}
.w-bottle .es .ctl-l{display:none!important}.w-bottle .es{margin:0}
.w-bottle .sum{border-top:1px solid #cfd6dc;padding-top:12px}
.w-bottle .sum p{margin:0 0 10px;font-size:13px;line-height:1.45;color:#3e4b5b}
.w-bottle .tot{display:flex;align-items:center;justify-content:space-between;gap:12px}
.w-bottle .tot b{font:800 40px/1 Outfit;letter-spacing:-.03em}
.w-bottle .go{flex:1;max-width:200px;padding:14px 16px;border:0;border-radius:2px;background:#c4452f;color:#fff;font:600 15px Outfit;letter-spacing:.02em;cursor:pointer}
.w-bottle .go:hover{background:#a93824}
.w-bottle .fallback{position:absolute;inset:0;width:100%;height:100%}
.w-bottle .vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media(max-width:900px){.w-bottle>.hd nav .x{display:none}}
@media(max-width:700px){.w-bottle>.hd{order:-3;padding-bottom:6px}.w-bottle>.hd .lg svg{height:36px}
 .w-bottle .studio{position:relative;inset:auto;order:-2;flex:none;height:390px}
 .w-bottle .in{grid-template-columns:minmax(0,1fr);padding:10px 14px 16px;gap:14px}
 .w-bottle .lead{order:-1}.w-bottle .lead .top{order:2}.w-bottle .types{margin:0 0 6px;order:1}
 .w-bottle .types .opts{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}
 .w-bottle .types button{flex-direction:column;gap:3px;padding:8px 2px 7px;font-size:12.5px;text-align:center}.w-bottle .types button span{text-align:center}.w-bottle .types button small{display:none}
 .w-bottle .kick,.w-bottle h4{display:none}.w-bottle .model{max-width:none}
 .w-bottle .panel{padding:16px 14px}.w-bottle .fin .opts{display:flex}.w-bottle .lidrow{grid-template-columns:minmax(0,1fr)}.w-bottle .lidrow .ctl{margin-bottom:12px}.w-bottle .col .opts button,.w-bottle .lt .opts button{width:40px;height:40px}.w-bottle .tot b{font-size:34px}}`,
  mount(root, c) {
    const reduce = c.reduce || reduceQ();
    root.insertAdjacentHTML('beforeend', `<div class="studio" aria-hidden="true"></div>` + hd(LG_bottle, '<span class="x">Bottles</span><span class="x">Custom</span><span class="x">Teams</span><b>Cart</b>') +
      `<div class="in"><div class="lead"><div class="top"><p class="kick">Build your bottle</p><h4>Built for the long haul.</h4><p class="model"></p></div><div class="types"><p class="hint">Drag the bottle to turn it</p></div></div>
      <div class="panel"><div class="ctrls"></div>
      <div class="eng"><label for="eng-${ENGID + 1}">Laser engraving <em>+$${ENG_FEE} · up to 16 letters</em></label><div class="row"><input id="eng-${++ENGID}" maxlength="16" autocomplete="off" spellcheck="false" value="BASE CAMP"><div class="es"></div></div></div>
      <div class="sum"><p class="line"></p><div class="tot"><b class="p">$0</b><button class="go" type="button">Add to cart</button></div></div><span class="vh" role="status"></span></div></div>`);
    const st = { type: 'wide', oz: 32, fin: 'powder', col: 'summit', lid: 'loop', lidT: 'black', text: 'BASE CAMP', style: 'block' };
    const ctr = $(root, '.ctrls');
    const type = c.chips({ label: 'Bottle', options: Object.keys(TYPES).map(k => [k, `${iconSvg(k)}<span>${TYPES[k].tab}<small>from $${TYPES[k].price[TYPES[k].sizes[0]]}</small></span>`]), value: st.type });
    $(root, '.types').prepend(type.el);
    const szBox = c.el('div'), lidBox = c.el('div', 'lidrow');
    const fin = c.chips({ label: 'Finish', options: Object.keys(FIN).map(k => [k, FIN[k][0] + (FIN[k][1] ? `<small>+$${FIN[k][1]}</small>` : '')]), value: st.fin, cls: 'fin' });
    const col = c.chips({ label: `Color <em>${COLORS[st.col][1]}</em>`, options: Object.keys(COLORS).map(k => [k, COLORS[k][1]]), value: st.col, cls: 'col' });
    col.el.querySelectorAll('button').forEach(b => { b.style.background = COLORS[b.dataset.v][0]; b.setAttribute('aria-label', COLORS[b.dataset.v][1]); });
    const lidT = c.chips({ label: 'Lid color', options: Object.keys(LIDT).map(k => [k, LIDT[k][1]]), value: st.lidT, cls: 'lt' });
    lidT.el.querySelectorAll('button').forEach(b => { if (LIDT[b.dataset.v][0]) b.style.background = LIDT[b.dataset.v][0]; b.setAttribute('aria-label', LIDT[b.dataset.v][1] + ' lid'); });
    const es = c.chips({ label: 'Lettering', options: [['block', 'Block'], ['fine', 'Fine']], value: st.style });
    $(root, '.es').append(es.el);
    [szBox, fin.el, col.el, lidBox].forEach(e => ctr.append(e));
    let size, lid;
    const colLabel = () => { const L = col.el.querySelector('.ctl-l em'); L.textContent = st.fin === 'steel' ? 'Brushed steel, no coat' : COLORS[st.col][1]; col.el.classList.toggle('off', st.fin === 'steel'); };
    function rebuild() {
      const T = TYPES[st.type];
      if (!T.sizes.includes(st.oz)) st.oz = T.def;
      if (!T.lids.some(l => l[0] === st.lid)) st.lid = T.lids[0][0];
      size = c.chips({ label: 'Size', options: T.sizes.map(z => [String(z), z + ' oz']), value: String(st.oz), cls: 'sz' });
      lid = c.chips({ label: 'Lid', options: T.lids.map(([k, n, p]) => [k, n + (p ? `<small>+$${p}</small>` : '')]), value: st.lid });
      szBox.replaceChildren(size.el); lidBox.replaceChildren(lid.el, lidT.el);
      size.on(() => { st.oz = +size.get(); set('size'); });
      lid.on(() => { st.lid = lid.get(); set('lid'); });
    }
    const eng = $(root, '.eng input'), status = $(root, '.vh');
    type.on(() => { st.type = type.get(); rebuild(); set('type'); });
    fin.on(() => { st.fin = fin.get(); colLabel(); set('fin'); });
    col.on(() => { st.col = col.get(); colLabel(); set('col'); });
    lidT.on(() => { st.lidT = lidT.get(); set('lid'); });
    es.on(() => { st.style = es.get(); set('text'); });
    eng.addEventListener('input', () => { st.text = eng.value.replace(/\s+/g, ' ').slice(0, 16); set('text'); });
    eng.addEventListener('focus', () => view && view.focus && view.focus(true));
    eng.addEventListener('blur', () => view && view.focus && view.focus(false));
    $(root, '.go').addEventListener('click', () => c.tryIt('Product configurator'));

    function price() {
      const T = TYPES[st.type], L = T.lids.find(l => l[0] === st.lid), txt = st.text.trim();
      const p = T.price[st.oz] + FIN[st.fin][1] + L[2] + (txt ? ENG_FEE : 0);
      c.tween($(root, '.p'), p);
      const finish = st.fin === 'steel' ? 'brushed stainless' : `${COLORS[st.col][1]} ${FIN[st.fin][0].toLowerCase()}`;
      $(root, '.line').textContent = `${T.n}, ${st.oz} oz, ${finish}, ${L[1].toLowerCase()} in ${st.lidT === 'match' ? 'a matched color' : LIDT[st.lidT][1].toLowerCase()}${txt ? `, engraved “${txt}”` : ''}.`;
      $(root, '.model').innerHTML = `<b>${T.n} · ${st.oz} oz</b>${T.spec}`;
      status.textContent = `${T.n}, ${st.oz} ounces, $${p}`;
    }
    let view = null, dead = false;
    function set(what) { price(); view && view.set(st, what); }
    rebuild(); colLabel(); price();

    const host = $(root, '.studio');
    const fallback = () => { if (dead || host.querySelector('.fallback')) return; view = flat(host, root); view.set(st); };
    if (!hasGL()) fallback(); else import('/vendor/three.module.min.js').then(THREE => {
      if (dead) return;
      try { view = build(THREE, host, root, reduce); view.set(st, 'all'); }
      catch (e) { view && view.dispose && view.dispose(); view = null; fallback(); }
    }).catch(fallback);
    return { destroy() { dead = true; view && view.dispose(); view = null; } };
  }
};

/* ---------- the 3D studio ---------- */
function build(THREE, host, root, reduce) {
  let onResize = null;
  const panel = $(root, '.panel'), types = $(root, '.types');
  const S = makeStudio(THREE, host, {
    reduce, bg: 0xdfe4e7, exposure: 1.02, fov: 26,
    env: { room: [.16, .17, .18], floor: [.42, .44, .45], boxes: [{ p: [-30, 22, 26], s: [24, 34], i: 3.6 }, { p: [34, 12, 14], s: [10, 36], i: 1.8 }, { p: [0, 44, 4], s: [36, 8], i: 2.2 }, { p: [22, 14, -32], s: [5, 40], i: 4.5 }, { p: [-26, 10, -26], s: [5, 30], i: 2.6 }] },
    envI: 1, hemi: [0xf4f8fb, 0xb9c1c7, .85], key: { p: [-20, 40, 12], i: 2.8, c: 0xfffaf4, box: 13, soft: 14 },
    cyc: { mat: new THREE.MeshStandardMaterial({ color: 0xd6dce0, roughness: .96 }), back: 24, r: 30 }, contact: .42,
    view: { t: [0, 7, 0], d: 58, p: .1 }, yaw0: 0,
    // the product sits in the open space left of the panel (desktop) or in its band (phone)
    layout(W, H) { const r = host.getBoundingClientRect(), pr = panel.getBoundingClientRect(), side = pr.top < r.bottom - 60 && pr.left > r.left + W * .4;
      const tr = types.getBoundingClientRect(), lift = side && tr.top < r.bottom ? Math.max(0, (r.bottom - tr.top) * .45) : 0;
      const tx = $(root, '.lead h4').getBoundingClientRect().right, cx = side ? (Math.max(tx, r.left + W * .3) + pr.left) / 2 - r.left : W / 2;
      return { x: cx - W / 2, y: side ? -lift + 18 : 6 }; },
    watch: [panel], onSize: () => onResize && onResize()
  });
  const { prod } = S, V2 = THREE.Vector2;

  // fine noise for the powder coat's sheen; brushing lines for the steel
  const noise = S.tex(512, 512, (g, w, h) => { const im = g.createImageData(w, h); for (let i = 0; i < w * h; i++) { const v = 200 + Math.random() * 55; im.data[i * 4] = im.data[i * 4 + 1] = im.data[i * 4 + 2] = v; im.data[i * 4 + 3] = 255; } g.putImageData(im, 0, 0); }, { rep: true, data: true });
  noise.repeat.set(6, 10);
  const brush = S.tex(1024, 64, (g, w, h) => { g.fillStyle = '#c8c8c8'; g.fillRect(0, 0, w, h); for (let i = 0; i < 1400; i++) { const v = 215 + Math.random() * 40; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, Math.random() * h, w, .6 + Math.random()); } }, { rep: true, data: true });
  brush.repeat.set(1, 16);

  // the engraving: a mask painted to the body's (u = around, v = height) space; it drives color, metal, roughness and a shallow bump
  const EW = 2048, EH = 1024, ecv = document.createElement('canvas'); ecv.width = EW; ecv.height = EH;
  const etex = new THREE.CanvasTexture(ecv); etex.colorSpace = THREE.NoColorSpace; etex.anisotropy = 8; S.track(etex);
  const U = { uEngCol: { value: new THREE.Color() }, uEngR: { value: .4 }, uEngM: { value: 1 } };
  const body = new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .55, bumpMap: etex, bumpScale: 1.6 });
  body.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uEngCol;uniform float uEngR;uniform float uEngM;')
      .replace('#include <map_fragment>', '#include <map_fragment>\nfloat engM = texture2D(bumpMap, vBumpMapUv).x;\ndiffuseColor.rgb = mix(diffuseColor.rgb, uEngCol, engM);')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = mix(roughnessFactor, uEngR, engM);')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = mix(metalnessFactor, uEngM, engM);')
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\n#ifdef USE_CLEARCOAT\nmaterial.clearcoat *= 1.0 - engM;\n#endif');
  };
  const steel = new THREE.MeshPhysicalMaterial({ color: 0xd2d5d8, metalness: 1, roughness: .26, roughnessMap: brush });
  const lidMat = new THREE.MeshPhysicalMaterial({ color: 0x1c1e21, roughness: .5, clearcoat: .15, clearcoatRoughness: .6 });
  const softMat = new THREE.MeshPhysicalMaterial({ color: 0xece9e3, roughness: .38, transmission: 0, transparent: true, opacity: .92 });  // silicone bite valve
  const strawMat = new THREE.MeshPhysicalMaterial({ color: 0x1c1e21, roughness: .35, clearcoat: .3 });
  const slotMat = new THREE.MeshStandardMaterial({ color: 0x0b0c0d, roughness: .6 });
  [body, steel, lidMat, softMat, strawMat, slotMat].forEach(S.track);  // freed on destroy even when the current model doesn't use them

  const lathe = (pts, seg = 96, mat = body) => { const g = new THREE.LatheGeometry(pts.map(p => new V2(Math.max(p[0], .0001), p[1])), seg, -Math.PI, Math.PI * 2); const m = new THREE.Mesh(g, mat); m.castShadow = true; m.receiveShadow = true; return m; };
  const mesh = (g, mat) => { const m = new THREE.Mesh(g, mat); m.castShadow = true; m.receiveShadow = true; return m; };
  // v by height (not by point index) so the engraving keeps its shape on any profile
  const heightUV = (g, y0, y1) => { const p = g.attributes.position, uv = g.attributes.uv; for (let i = 0; i < p.count; i++) uv.setY(i, (p.getY(i) - y0) / (y1 - y0)); uv.needsUpdate = true; };

  /* ---------- lids, built at the mouth (y = 0 at the top of the neck) ---------- */
  function makeLid(type, lid, sh) {
    const g = new THREE.Group(), r = sh.neck + .07;
    const cap = (h, top = .2, skirt = .45) => { const m = lathe(fillet([[r - .04, -skirt], [r, -skirt + .05], [r, h], [0, h]], [0, 0, top, 0]), 64, lidMat); g.add(m); return m; };
    const ribs = (h0, h1, rr = r) => { const n = 40, geo = new THREE.BoxGeometry(.05, h1 - h0, .06); for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, m = mesh(geo, lidMat); m.position.set(Math.sin(a) * rr, (h0 + h1) / 2, Math.cos(a) * rr); m.rotation.y = a; g.add(m); } };
    if (type === 'tumbler') {
      const R = sh.R + .05;
      g.add(lathe(fillet([[R - .06, -.34], [R + .02, -.3], [R + .02, .08], [R - .25, .3], [0, .34]], [0, .04, .1, .5, 0]), 96, lidMat));
      if (lid === 'straw') {
        const col = mesh(new THREE.CylinderGeometry(.42, .5, .3, 40), lidMat); col.position.y = .42; g.add(col);
        const s = mesh(new THREE.CylinderGeometry(.2, .2, 4.2, 28), strawMat); s.position.y = .7; g.add(s);
        const tip = mesh(new THREE.TorusGeometry(.2, .03, 10, 28), strawMat); tip.rotation.x = Math.PI / 2; tip.position.y = 2.8; g.add(tip);
      } else {
        const slot = mesh(new THREE.CapsuleGeometry(.14, .62, 6, 16), slotMat); slot.rotation.z = Math.PI / 2; slot.scale.set(1, 1, .4); slot.position.set(0, .3, R - .55); g.add(slot);
        const tab = mesh(new THREE.BoxGeometry(.9, .14, .5), lidMat); tab.position.set(0, .37, R - 1.25); g.add(tab);
      }
      return g;
    }
    if (lid === 'loop') {
      const h = type === 'wide' ? .62 : .78; cap(h); ribs(-.3, h - .22);
      const loop = mesh(new THREE.TorusGeometry(type === 'wide' ? r * .62 : .5, .12, 14, 40, Math.PI), lidMat); loop.position.y = h - .06; loop.scale.set(1, type === 'wide' ? .8 : 1.05, 1.5); g.add(loop);
    } else if (lid === 'sport') {
      cap(.5); ribs(-.3, .3);
      g.add(lathe(fillet([[.62, .48], [.42, .8], [.36, 1.25], [0, 1.25]], [0, .12, .06, 0]), 48, lidMat));
      const v = lathe(fillet([[.36, 1.05], [.36, 1.55], [.2, 1.6], [0, 1.6]], [0, .1, 0, 0]), 40, softMat); g.add(v);
    } else if (lid === 'chug') {
      cap(.55, .12); ribs(-.3, .38);
      g.add(lathe(fillet([[.78, .5], [.78, .9], [0, .92]], [0, .14, 0]), 48, lidMat));
      const tab = mesh(new THREE.TorusGeometry(.28, .08, 10, 24, Math.PI), lidMat); tab.position.set(0, .86, 0); tab.rotation.y = Math.PI / 2; g.add(tab);
    } else if (lid === 'straw') {  // wide-mouth straw lid: carry handle across, straw at the front
      cap(.6, .14); ribs(-.3, .42);
      const hdl = mesh(new THREE.TorusGeometry(r * .78, .15, 14, 48, Math.PI), lidMat); hdl.position.y = .5; hdl.scale.set(1, .85, 1.4); g.add(hdl);
      const s = mesh(new THREE.CylinderGeometry(.18, .18, 1.6, 24), strawMat); s.position.set(0, 1.2, r * .45); g.add(s);
      const b = mesh(new THREE.CylinderGeometry(.3, .34, .18, 28), lidMat); b.position.set(0, .64, r * .45); g.add(b);
    } else if (lid === 'flip') {  // kids: a dome, a soft straw flipped up, a small carry loop behind
      g.add(lathe(fillet([[r - .04, -.4], [r, -.35], [r, .42], [r * .55, .8], [0, .86]], [0, 0, .32, .25, 0]), 64, lidMat));
      const curve = new THREE.CatmullRomCurve3([new THREE.Vector3(0, .62, .35), new THREE.Vector3(0, 1.1, .38), new THREE.Vector3(0, 1.55, .2), new THREE.Vector3(0, 1.8, -.05)]);
      g.add(mesh(new THREE.TubeGeometry(curve, 32, .19, 18), softMat));
      const tip = mesh(new THREE.SphereGeometry(.19, 20, 12), softMat); tip.position.set(0, 1.8, -.05); g.add(tip);
      const hinge = mesh(new THREE.CylinderGeometry(.22, .22, .7, 20), lidMat); hinge.rotation.z = Math.PI / 2; hinge.position.set(0, .66, .35); g.add(hinge);
      const loop = mesh(new THREE.TorusGeometry(.38, .1, 12, 32, Math.PI), lidMat); loop.position.set(0, .66, -r * .55); loop.rotation.x = -.5; g.add(loop);
    }
    return g;
  }

  /* ---------- the model ---------- */
  let cur = null, bodyMesh = null, sh = null;
  function model(st) {
    if (cur) { prod.remove(cur); cur.traverse(o => { if (o.isMesh) o.geometry.dispose(); }); }
    sh = shape(st.type, st.oz); cur = new THREE.Group();
    bodyMesh = lathe(sh.pts, 128, body); heightUV(bodyMesh.geometry, 0, sh.top); cur.add(bodyMesh);
    if (st.type === 'tumbler') { const ring = lathe([[sh.R + .006, sh.top - .3], [sh.R + .006, sh.top]], 96, steel); cur.add(ring); }
    else { const n = lathe([[sh.neck + .004, sh.top - .5], [sh.neck + .004, sh.top]], 64, steel); cur.add(n); }
    const L = makeLid(st.type, st.lid, sh); L.position.y = sh.top; cur.add(L);
    prod.add(cur);
    S.setContact(sh.R * 1.75, sh.R * 1.5, .3, .2);
  }
  // the camera frames the biggest size of each type, so a size change reads as the bottle growing
  const frameFor = (t, near) => { const T = TYPES[t], big = shape(t, T.sizes[T.sizes.length - 1]), h = big.top + (t === 'tumbler' ? 3 : 1.9);
    const [w, hh] = S.size2, k = w / hh < 1.3 ? .8 : 1;  // the phone band is nearly square: come in closer
    return near ? { t: [0, sh.engY + .6, 0], d: 25 * k, p: .05 } : { t: [0, h * .5, 0], d: (h * 2.75 + 4) * k, p: .15 }; };

  async function drawEng(st) {
    const g = ecv.getContext('2d'), txt = st.text.trim(), block = st.style === 'block';
    const font = block ? '800 120px Outfit' : '300 140px Outfit';
    try { await document.fonts.load(font, txt || 'A'); } catch (e) { }
    if (dead) return;
    g.fillStyle = '#000'; g.fillRect(0, 0, EW, EH);
    if (txt) {
      // canvas px per inch around and up the body differ: scale so the letters keep their shape
      const pxU = EW / (2 * Math.PI * sh.engR), pxV = EH / sh.top, capIn = block ? .62 : .78, maxIn = Math.PI * sh.engR * .62;
      g.save(); g.translate(EW / 2, EH * (1 - sh.engY / sh.top)); g.scale(pxU / pxV, 1);
      g.font = font; g.textAlign = 'center'; g.textBaseline = 'middle'; const t = block ? txt.toUpperCase() : txt;
      if ('letterSpacing' in g) g.letterSpacing = block ? '14px' : '2px';
      const w = g.measureText(t).width; let s = capIn * pxV / (block ? 86 : 100); s = Math.min(s, maxIn * pxV / w);
      g.scale(s, s); g.filter = 'blur(.8px)'; g.fillStyle = '#fff'; g.fillText(t, 0, block ? 6 : 4); g.restore(); g.filter = 'none';
    }
    etex.needsUpdate = true; S.kick();
  }
  function finish(st) {
    const f = st.fin, col = COLORS[st.col][0];
    if (f === 'steel') Object.assign(body, { color: new THREE.Color(0xdfe2e5), metalness: 1, roughness: .18, roughnessMap: brush, clearcoat: 0, anisotropy: 0 });
    else Object.assign(body, { color: new THREE.Color(col), metalness: 0, roughness: f === 'gloss' ? .3 : .62, roughnessMap: f === 'gloss' ? null : noise, clearcoat: f === 'gloss' ? 1 : 0, clearcoatRoughness: .06, anisotropy: 0 });
    // the laser burns the coat off to bright steel; on bare steel it frosts the surface darker
    if (f === 'steel') { U.uEngCol.value.set(0x7d8186); U.uEngR.value = .78; U.uEngM.value = .55; } else { U.uEngCol.value.set(0xc5c8cb); U.uEngR.value = .36; U.uEngM.value = 1; }
    body.needsUpdate = true;
    const lt = LIDT[st.lidT][0];
    if (lt) Object.assign(lidMat, { color: new THREE.Color(lt), metalness: 0, roughness: .5, roughnessMap: null, clearcoat: .15 });
    else if (f === 'steel') Object.assign(lidMat, { color: new THREE.Color(0xd4d7da), metalness: 1, roughness: .32, roughnessMap: brush, clearcoat: 0 });
    else Object.assign(lidMat, { color: new THREE.Color(col), metalness: 0, roughness: f === 'gloss' ? .3 : .6, roughnessMap: f === 'gloss' ? null : noise, clearcoat: f === 'gloss' ? .8 : 0 });
    lidMat.needsUpdate = true;
    strawMat.color.set(lt === LIDT.stone[0] ? 0xd9d6cf : 0x1c1e21);
  }
  let dead = false, focused = false, last = {};
  onResize = () => { if (last.type) S.setView(frameFor(last.type, focused), true); };
  return {
    set(st, what) {
      const geo = what === 'all' || last.type !== st.type || last.oz !== st.oz || last.lid !== st.lid || last.lidT !== st.lidT;
      if (geo) model(st);
      finish(st);
      if (geo || what === 'text' || what === 'all') drawEng(st);
      if (what === 'all') S.setView(frameFor(st.type), true);
      else if (last.type !== st.type) { S.setView(frameFor(st.type, focused)); S.bump(); }
      else if (what === 'size' || what === 'lid') { S.bump(); if (focused) S.setView(frameFor(st.type, true)); }
      last = { ...st }; S.kick();
    },
    focus(on) { focused = on; S.setView(frameFor(last.type, on), false); if (on) S.faceFront(); },
    dispose() { dead = true; S.dispose(); }
  };
}

/* ---------- no WebGL: the silhouette, in its color ---------- */
function flat(host) {
  let st = null;
  const f = flat2d(host, (g, w, h) => { if (!st) return; const sh = shape(st.type, st.oz), narrow = w < 700, cx = narrow ? w / 2 : w * .5 - 30, s = Math.min(h * .62 / (sh.top + 2.5), 34), by = h * (narrow ? .9 : .78);
    g.fillStyle = 'rgba(15,27,43,.12)'; g.beginPath(); g.ellipse(cx, by, sh.R * s * 1.4, sh.R * s * .3, 0, 0, 7); g.fill();
    drawProfile(g, sh.pts, cx, by, s, st.fin === 'steel' ? '#c9ccd0' : COLORS[st.col][0]);
    g.fillStyle = LIDT[st.lidT][0] || (st.fin === 'steel' ? '#b9bcc0' : COLORS[st.col][0]); const r = (st.type === 'tumbler' ? sh.R + .05 : sh.neck + .07) * s; g.fillRect(cx - r, by - (sh.top + .7) * s, r * 2, .9 * s);
    if (st.text.trim()) { g.save(); g.font = `${st.style === 'block' ? 800 : 300} ${Math.round(.5 * s)}px Outfit`; g.textAlign = 'center'; g.fillStyle = 'rgba(220,224,228,.9)'; g.fillText(st.style === 'block' ? st.text.toUpperCase() : st.text, cx, by - sh.engY * s, sh.R * s * 1.7); g.restore(); } });
  return { set(s) { st = { ...s }; f.redraw(); }, dispose: f.dispose };
}
