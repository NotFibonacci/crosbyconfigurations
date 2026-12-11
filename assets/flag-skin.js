// Flagship: Landing page × Lumen Skin. A clear glass dropper bottle of serum stands on a travertine plinth in soft daylight.
// The owner swaps headline, offer and hero shot and watches a sample conversion meter; scrolling to the ingredients turns the bottle to its back label.
import { hasGL, clamp, damp, makeTex, rnd, studioEnv, sweepGeo, viewTop, onScroll, disposeAll } from './landing-kit.js';
const $ = (r, s) => r.querySelector(s);

const LG_skin = /*logo:skin*/'<svg viewBox="0 2 170 36" role="img" aria-label="Lumen Skin"><circle cx="15" cy="19" r="13.4" fill="none" stroke="#2b2420" stroke-width="1.1"/><path d="M15 10.2C17.6 14.6 19.4 17.3 19.4 20.2A4.4 4.4 0 0 1 10.6 20.2C10.6 17.3 12.4 14.6 15 10.2Z" fill="#a5694f"/><path d="M50.3 33L37.4 33Q36.8 33 36.8 32.6L36.8 32.6Q36.8 32.2 37.3 32.1L37.3 32.1L38.2 31.9Q39.0 31.8 39.3 31.5Q39.6 31.2 39.6 30.4L39.6 30.4L39.6 6.8Q39.6 6 39.3 5.7Q39.0 5.4 38.2 5.3L38.2 5.3L37.3 5.1Q36.8 5 36.8 4.6L36.8 4.6Q36.8 4.2 37.4 4.2L37.4 4.2L44.7 4.2Q45.3 4.2 45.3 4.7L45.3 4.7Q45.3 5.0 44.8 5.1L44.8 5.1L43.8 5.3Q42.9 5.4 42.7 5.7Q42.4 6.0 42.4 6.9L42.4 6.9L42.4 29.3Q42.4 30.7 43.2 31.4Q44.0 32 45.3 32L45.3 32Q46.2 32 47.2 31.6Q48.2 31.2 49.0 30.2Q49.8 29.1 50.2 27.1L50.2 27.1L50.7 24.4Q50.8 23.9 51.3 23.9L51.3 23.9Q51.8 23.9 51.8 24.6L51.8 24.6L51.3 32.1Q51.2 33 50.3 33L50.3 33ZM59.4 33.4L59.4 33.4Q58.4 33.4 57.4 32.9Q56.5 32.5 55.9 31.5Q55.3 30.6 55.3 29.0L55.3 29.0L55.3 15.0Q55.3 14.3 55.1 14.0Q54.9 13.8 54.3 13.7L54.3 13.7L53.6 13.6Q53.0 13.6 53.0 13.1L53.0 13.1Q53.0 12.6 53.7 12.6L53.7 12.6L57.4 12.6Q58.0 12.6 58.0 13.2L58.0 13.2L58.0 28.1Q58.0 30.0 58.7 30.7Q59.4 31.5 60.7 31.5L60.7 31.5Q61.9 31.5 62.9 30.8Q63.8 30.1 64.4 28.9Q65 27.8 65 26.4L65 26.4L65 15.0Q65 14.3 64.8 14.0Q64.6 13.8 64 13.7L64 13.7L63.3 13.6Q62.6 13.6 62.6 13.1L62.6 13.1Q62.6 12.6 63.4 12.6L63.4 12.6L67.1 12.6Q67.7 12.6 67.7 13.2L67.7 13.2L67.7 28.7Q67.7 29.4 67.9 29.7Q68.2 30.0 68.7 30.0L68.7 30.0L69.6 30.2Q70.1 30.2 70.1 30.6L70.1 30.6Q70.1 30.9 69.4 31.0L69.4 31.0Q68.2 31.2 67.5 31.7Q66.7 32.2 66.2 32.8L66.2 32.8Q65.8 33.2 65.6 33.2L65.6 33.2Q65.2 33.2 65.2 32.7L65.2 32.7L65.2 30.9Q65.2 30.6 65.0 30.5Q64.8 30.4 64.5 30.7L64.5 30.7Q63.0 32.2 61.9 32.8Q60.8 33.4 59.4 33.4ZM78.6 33L71.9 33Q71.3 33 71.3 32.6L71.3 32.6Q71.3 32.2 71.8 32.1L71.8 32.1L72.3 32Q73.1 31.8 73.4 31.5Q73.6 31.2 73.6 30.3L73.6 30.3L73.6 16.9Q73.6 16.2 73.4 15.9Q73.2 15.6 72.6 15.6L72.6 15.6L71.8 15.4Q71.3 15.4 71.3 15L71.3 15Q71.3 14.7 71.9 14.6L71.9 14.6Q73.2 14.4 73.8 13.9Q74.5 13.5 75.2 12.8L75.2 12.8Q75.6 12.5 75.8 12.5L75.8 12.5Q76.2 12.5 76.2 13.0L76.2 13.0L76.2 14.8Q76.2 15.0 76.4 15.2Q76.6 15.3 76.9 15.0L76.9 15.0Q78.6 13.5 79.8 12.9Q81 12.4 82.2 12.4L82.2 12.4Q83.4 12.4 84.3 13.0Q85.2 13.6 85.6 14.8L85.6 14.8Q85.8 15.2 86.1 15.2Q86.4 15.3 86.6 15L86.6 15Q88.3 13.5 89.5 12.9Q90.7 12.4 91.9 12.4L91.9 12.4Q93.6 12.4 94.7 13.6Q95.7 14.9 95.7 17.3L95.7 17.3L95.7 30.3Q95.7 31.2 96.0 31.5Q96.2 31.8 97.1 32.0L97.1 32.0L98.0 32.1Q98.4 32.2 98.4 32.6L98.4 32.6Q98.4 33 97.9 33L97.9 33L91.1 33Q90.5 33 90.5 32.6L90.5 32.6Q90.5 32.2 91.0 32.1L91.0 32.1L91.5 32Q92.4 31.9 92.7 31.5Q93 31.2 93 30.3L93 30.3L93 17.8Q93 15.8 92.3 15Q91.6 14.2 90.4 14.2L90.4 14.2Q89.2 14.2 88.2 14.9Q87.2 15.7 86.6 16.9Q86.0 18.1 86.0 19.6L86.0 19.6L86.0 30.3Q86.0 31.2 86.3 31.5Q86.6 31.8 87.5 32.0L87.5 32.0L88.4 32.1Q88.8 32.2 88.8 32.6L88.8 32.6Q88.8 33 88.3 33L88.3 33L81.5 33Q81.0 33 81.0 32.6L81.0 32.6Q81.0 32.2 81.4 32.1L81.4 32.1L82.0 32Q82.8 31.9 83.1 31.5Q83.3 31.2 83.3 30.3L83.3 30.3L83.3 17.8Q83.3 15.8 82.6 15Q81.9 14.2 80.7 14.2L80.7 14.2Q79.5 14.2 78.5 14.9Q77.6 15.7 77.0 16.9Q76.4 18.1 76.4 19.6L76.4 19.6L76.4 30.3Q76.4 31.2 76.6 31.5Q76.9 31.9 77.7 32.0L77.7 32.0L78.8 32.1Q79.2 32.2 79.2 32.5L79.2 32.5Q79.2 33 78.6 33L78.6 33ZM106.5 33.4L106.5 33.4Q104.6 33.4 103.1 32.1Q101.6 30.8 100.7 28.5Q99.8 26.1 99.8 23.0L99.8 23.0Q99.8 19.9 100.7 17.5Q101.6 15.1 103.2 13.7Q104.8 12.4 106.8 12.4L106.8 12.4Q109.1 12.4 110.6 14.3Q112.0 16.2 112.0 20.6L112.0 20.6Q112.0 21.9 111.0 21.9L111.0 21.9L103.4 21.9Q102.6 21.9 102.6 22.8L102.6 22.8Q102.6 27.1 103.9 29.2Q105.1 31.3 107.0 31.3L107.0 31.3Q108.6 31.3 109.5 30.2Q110.5 29.2 111.1 26.6L111.1 26.6Q111.2 26.2 111.6 26.2L111.6 26.2Q112.1 26.2 112.0 27.0L112.0 27.0Q111.3 30.5 109.9 31.9Q108.5 33.4 106.5 33.4ZM103.3 20.9L103.3 20.9L107.4 20.9Q109.3 20.9 109.3 18.9L109.3 18.9Q109.3 16.3 108.6 14.8Q108.0 13.4 106.7 13.4L106.7 13.4Q105.2 13.4 104.1 15.2Q103.0 17.0 102.7 20.3L102.7 20.3Q102.6 20.9 103.3 20.9ZM121.0 33L114.2 33Q113.6 33 113.6 32.6L113.6 32.6Q113.6 32.2 114.2 32.1L114.2 32.1L114.6 32Q115.5 31.8 115.7 31.5Q116.0 31.2 116.0 30.3L116.0 30.3L116.0 16.9Q116.0 16.2 115.8 15.9Q115.6 15.6 115.0 15.6L115.0 15.6L114.2 15.4Q113.6 15.4 113.6 15L113.6 15Q113.6 14.7 114.3 14.6L114.3 14.6Q115.5 14.4 116.2 13.9Q116.8 13.5 117.6 12.8L117.6 12.8Q117.9 12.5 118.2 12.5L118.2 12.5Q118.5 12.5 118.5 13.0L118.5 13.0L118.5 14.8Q118.5 15.1 118.8 15.2Q119.0 15.3 119.4 15L119.4 15Q121.0 13.5 122.2 12.9Q123.4 12.4 124.8 12.4L124.8 12.4Q126.6 12.4 127.6 13.6Q128.7 14.9 128.7 17.3L128.7 17.3L128.7 30.3Q128.7 31.2 129.0 31.5Q129.2 31.8 130.1 32.0L130.1 32.0L131.0 32.1Q131.4 32.2 131.4 32.6L131.4 32.6Q131.4 33 130.9 33L130.9 33L124.2 33Q123.6 33 123.6 32.6L123.6 32.6Q123.6 32.2 124.1 32.1L124.1 32.1L124.6 32Q125.5 31.9 125.7 31.5Q126 31.2 126 30.3L126 30.3L126 17.8Q126 15.8 125.3 15Q124.6 14.2 123.2 14.2L123.2 14.2Q122.0 14.2 120.9 14.9Q119.9 15.7 119.3 16.9Q118.7 18.1 118.7 19.6L118.7 19.6L118.7 30.3Q118.7 31.2 119.0 31.5Q119.2 31.9 120.1 32.0L120.1 32.0L121.2 32.1Q121.6 32.2 121.6 32.5L121.6 32.5Q121.6 33 121.0 33L121.0 33Z" fill="#2b2420"/><g transform="translate(138 0)"><path d="M2.8 33.1L2.8 33.1Q1.7 33.1 1.1 32.5Q0.4 32.0 0.3 31.0L0.3 31.0L1.2 31.0Q1.3 31.7 1.7 32.0Q2.1 32.3 2.9 32.3L2.9 32.3Q3.5 32.3 3.8 32.1Q4.1 31.9 4.1 31.5L4.1 31.5Q4.1 31.1 3.9 30.9Q3.7 30.6 3.2 30.5L3.2 30.5L2.2 30.1Q1.4 29.9 1.0 29.5Q0.6 29.1 0.6 28.5L0.6 28.5Q0.6 28.0 0.9 27.6Q1.1 27.2 1.6 27.0Q2.1 26.8 2.7 26.8L2.7 26.8Q3.7 26.8 4.2 27.3Q4.8 27.8 4.9 28.6L4.9 28.6L4.0 28.6Q3.9 28.1 3.6 27.8Q3.2 27.5 2.7 27.5L2.7 27.5Q2.1 27.5 1.8 27.7Q1.5 28.0 1.5 28.4L1.5 28.4Q1.5 28.7 1.7 28.9Q1.9 29.1 2.4 29.3L2.4 29.3L3.5 29.6Q4.3 29.9 4.6 30.3Q5.0 30.7 5.0 31.4L5.0 31.4Q5.0 32.2 4.4 32.6Q3.9 33.1 2.8 33.1ZM10.2 33L9.3 33L9.3 26.9L10.2 26.9L10.2 29.6L13.1 26.9L14.3 26.9L11.2 29.8L14.5 33L13.2 33L10.2 30.0L10.2 33ZM19.6 33L18.7 33L18.7 26.9L19.6 26.9L19.6 33ZM25.1 33L24.3 33L24.3 26.9L25.3 26.9L28.3 31.8L28.3 26.9L29.2 26.9L29.2 33L28.2 33L25.1 28.1L25.1 33Z" fill="#2b2420"/></g></svg>'/*/logo*/;

const HL = {
  results: ['Clearer, calmer skin, <em>one drop</em> at a time.', 'Results'],
  curious: ['The serum your mirror <em>notices</em> first.', 'Curiosity'],
  simple: ['Less routine. <em>More glow.</em>', 'Simplicity']
};
const OF = {
  ship: { bar: 'Free shipping on every order', line: 'Free shipping, always. Free returns for 30 days.', chip: 'Free shipping', price: '$58', was: '', extra: '' },
  pct: { bar: 'First bottle 10% off · code FIRSTLIGHT', line: 'Your first bottle is 10% off, applied at checkout.', chip: '10% off', price: '$52.20', was: '$58', extra: '' },
  sample: { bar: 'A free travel size with your first order', line: 'A 10 ml travel size comes free with your first order.', chip: 'Free travel size', price: '$58', was: '', extra: '<li><span>Travel size, 10 ml</span><b>Free</b></li>' }
};
const HERO = { sunlit: 'Sunlit', studio: 'Studio', ritual: 'The drop' };
// sample conversion model: the original page is results + free shipping + sunlit (3.1% add to bag)
const BASE = 3.1, LIFT = { hl: { results: 0, curious: -.3, simple: .4 }, of: { ship: 0, pct: .6, sample: .9 }, hero: { sunlit: 0, studio: -.2, ritual: .5 } };
const STAR = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 .6l1.6 3.5 3.8.4-2.9 2.6.8 3.8L6 9 2.7 10.9l.8-3.8L.6 4.5l3.8-.4z"/></svg>';
const FALLBACK = `<svg class="fb" viewBox="0 0 300 380" aria-hidden="true"><defs><linearGradient id="sk-g" x1="0" x2="1"><stop offset="0" stop-color="#e6d6c3"/><stop offset=".5" stop-color="#f7efe6"/><stop offset="1" stop-color="#dcc9b4"/></linearGradient></defs><ellipse cx="150" cy="300" rx="118" ry="20" fill="#d9ccbb"/><rect x="32" y="300" width="236" height="62" fill="#e3d6c6"/><ellipse cx="150" cy="362" rx="118" ry="16" fill="#d3c4b2"/><rect x="104" y="150" width="92" height="150" rx="18" fill="url(#sk-g)" stroke="#cdb8a2"/><rect x="104" y="196" width="92" height="64" fill="#f6f1ea"/><text x="150" y="234" text-anchor="middle" font-family="Instrument Serif,serif" font-size="24" fill="#2b2420">Clarity</text><rect x="127" y="106" width="46" height="44" rx="4" fill="#c9ab84"/><path d="M131 106V78q0-22 19-22t19 22v28z" fill="#2c2623"/></svg>`;

export const skin = {
  id: 'skin', biz: 'Lumen Skin', fonts: 'Instrument Serif:ital@0;1|Instrument Sans:wght@400;500;600',
  css: `.w-skin{container-type:inline-size;--bone:#efe9e1;--ink:#2b2420;--mute:#75655b;--clay:#a5694f;--line:rgba(43,36,32,.16);--pinh:clamp(560px,calc(100vh - 130px),780px);background:var(--bone);color:var(--ink);font-family:'Instrument Sans',sans-serif;font-size:15px;line-height:1.5}
.w-skin em{font-style:italic}
.w-skin .ann{position:relative;z-index:3;padding:9px 16px;background:var(--ink);color:#efe9e1;font:500 11px/1.3 'Instrument Sans';letter-spacing:.16em;text-transform:uppercase;text-align:center;transition:opacity .4s}
.w-skin>.hd{position:relative;z-index:3;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:16px;padding:18px clamp(18px,3.4vw,52px);border-bottom:1px solid var(--line)}
.w-skin>.hd .lg{line-height:0}.w-skin>.hd .lg svg{display:block;height:38px;width:auto}
.w-skin>.hd nav{display:flex;gap:clamp(14px,2vw,28px);font:500 12px 'Instrument Sans';letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}
.w-skin>.hd nav.r{justify-content:flex-end}
.w-skin .story{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);border-bottom:1px solid var(--line)}
.w-skin .copy{min-width:0;border-right:1px solid var(--line)}
.w-skin .hero{min-height:var(--pinh);display:flex;flex-direction:column;padding:clamp(26px,3vw,46px) clamp(20px,3.2vw,50px) clamp(20px,2.4vw,32px)}
.w-skin .eb{display:flex;flex-wrap:wrap;gap:6px 16px;margin:0 0 18px;font:500 11px/1.4 'Instrument Sans';letter-spacing:.18em;text-transform:uppercase;color:var(--mute)}
.w-skin h4{font:400 clamp(44px,4.4vw,68px)/.98 'Instrument Serif',serif;letter-spacing:-.01em;margin:0 0 16px;max-width:11.5em;text-wrap:balance;transition:opacity .35s}
.w-skin h4 em{color:var(--clay)}
.w-skin .sub{max-width:29em;margin:0 0 22px;color:#4a3f39;font-size:15.5px}
.w-skin .buy{display:flex;flex-wrap:wrap;align-items:center;gap:12px 20px}
.w-skin .go{min-height:52px;padding:0 28px;border:0;border-radius:2px;background:var(--ink);color:#f6f1ea;font:500 13px 'Instrument Sans';letter-spacing:.14em;text-transform:uppercase;cursor:pointer;transition:background .3s}
.w-skin .go:hover{background:#4a3c35}
.w-skin .pr{font:400 30px/1 'Instrument Serif';display:flex;align-items:baseline;gap:10px}.w-skin .pr s{font-size:20px;color:var(--mute)}
.w-skin .ofl{margin:12px 0 0;font-size:14px;color:var(--clay)}
.w-skin .trust{display:flex;flex-wrap:wrap;gap:8px 22px;list-style:none;margin:20px 0 0;padding:0;font-size:13px;color:var(--mute)}
.w-skin .trust li::before{content:"";display:inline-block;width:5px;height:5px;border-radius:50%;background:var(--clay);margin:0 9px 2px 0}
.w-skin .lab{margin-top:auto;padding-top:22px}
.w-skin .lab-in{border:1px solid var(--line);background:rgba(255,255,255,.34);padding:14px 16px 12px}
.w-skin .lab-h{display:flex;justify-content:space-between;flex-wrap:wrap;gap:4px 12px;margin:0 0 12px;font:600 10.5px/1.3 'Instrument Sans';letter-spacing:.2em;text-transform:uppercase}.w-skin .lab-h span+span{color:var(--mute);font-weight:500}
.w-skin .ctl{display:grid;grid-template-columns:74px minmax(0,1fr);align-items:center;gap:8px;margin:0 0 7px}
.w-skin .ctl-l{font:500 12px 'Instrument Sans';color:var(--mute)}
.w-skin .opts{display:flex;flex-wrap:wrap;gap:6px}
.w-skin .opts button{min-height:34px;padding:0 12px;border:1px solid rgba(43,36,32,.28);border-radius:2px;background:transparent;color:var(--ink);font:500 13px 'Instrument Sans';cursor:pointer;transition:background .25s,color .25s}
.w-skin .opts button:hover{border-color:var(--ink)}
.w-skin .opts button[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:#f6f1ea}
.w-skin .meter{display:grid;grid-template-columns:auto minmax(0,1fr);align-items:end;gap:4px 18px;margin-top:10px;padding-top:11px;border-top:1px solid var(--line)}
.w-skin .meter b{grid-row:span 2;font:400 42px/.9 'Instrument Serif'}
.w-skin .meter small{font-size:12.5px;color:var(--mute);line-height:1.35}
.w-skin .meter .bar{position:relative;height:3px;background:rgba(43,36,32,.12)}
.w-skin .meter .bar i{position:absolute;left:0;top:0;bottom:0;background:var(--clay);transition:width .8s cubic-bezier(.2,.8,.2,1)}
.w-skin .meter .bar em{position:absolute;top:-4px;width:1px;height:11px;background:var(--ink)}
.w-skin .meter .dl{grid-column:1/-1;font-size:12px;color:var(--mute)}
.w-skin .track{position:relative;min-width:0}
.w-skin .pin{position:relative;height:var(--pinh);will-change:transform}
.w-skin .pin .cv{position:absolute;inset:0;overflow:hidden;background:#e7ddd0}
.w-skin .pin canvas.l3d{position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y;cursor:grab}
.w-skin .pin canvas.l3d:active{cursor:grabbing}
.w-skin .pin .fb{position:absolute;left:50%;top:50%;width:min(300px,70%);height:auto;transform:translate(-50%,-50%)}
.w-skin .turn{position:absolute;left:clamp(14px,2vw,26px);right:clamp(14px,2vw,26px);bottom:clamp(14px,2vw,24px);display:flex;align-items:center;justify-content:space-between;gap:12px;pointer-events:none}
.w-skin .turn small{font:500 11px 'Instrument Sans';letter-spacing:.16em;text-transform:uppercase;color:#5d4f46}
.w-skin .turn .tg{display:flex;pointer-events:auto;background:rgba(246,241,234,.82);backdrop-filter:blur(6px);border:1px solid var(--line)}
.w-skin .turn button{min-height:40px;padding:0 14px;border:0;background:transparent;color:var(--ink);font:500 12px 'Instrument Sans';letter-spacing:.06em;cursor:pointer}
.w-skin .turn button[aria-pressed=true]{background:var(--ink);color:#f6f1ea}
.w-skin .ingr{min-height:var(--pinh);padding:clamp(36px,5vw,80px) clamp(20px,3.6vw,56px);border-top:1px solid var(--line);display:flex;flex-direction:column;justify-content:center}
.w-skin .kick{display:block;margin:0 0 14px;font:500 11px 'Instrument Sans';letter-spacing:.2em;text-transform:uppercase;color:var(--clay)}
.w-skin h5{font:400 clamp(34px,3.4vw,54px)/1.02 'Instrument Serif';margin:0 0 26px;letter-spacing:-.005em;text-wrap:balance}
.w-skin .ingr ol{list-style:none;margin:0;padding:0;counter-reset:i}
.w-skin .ingr ol li{display:grid;grid-template-columns:34px minmax(0,1fr) auto;gap:4px 14px;align-items:baseline;padding:16px 0;border-top:1px solid var(--line)}
.w-skin .ingr ol li::before{counter-increment:i;content:"0" counter(i);font:500 11px 'Instrument Sans';letter-spacing:.1em;color:var(--mute)}
.w-skin .ingr ol li b{font:400 26px/1.1 'Instrument Serif'}
.w-skin .ingr ol li span{grid-column:2/-1;color:#5a4d45;font-size:14.5px}
.w-skin .ingr ol li i{font:500 13px 'Instrument Sans';font-style:normal;color:var(--clay);font-variant-numeric:tabular-nums}
.w-skin .ingr .nt{margin:18px 0 0;font-size:13px;color:var(--mute)}
.w-skin .rev{padding:clamp(44px,6vw,96px) clamp(20px,3.6vw,56px);border-bottom:1px solid var(--line)}
.w-skin .rev-h{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:12px 24px;margin-bottom:28px}
.w-skin .rev-h h5{margin:0}
.w-skin .avg{display:flex;align-items:center;gap:10px;font-size:13px;color:var(--mute)}
.w-skin .st{display:inline-flex;gap:2px}.w-skin .st svg{width:13px;height:13px;fill:var(--clay)}
.w-skin .cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(14px,2vw,28px)}
.w-skin .card{display:flex;flex-direction:column;gap:14px;padding:24px 22px 20px;background:#f6f2ec;border:1px solid var(--line)}
.w-skin .card q{font:400 23px/1.2 'Instrument Serif';quotes:none}
.w-skin .card small{margin-top:auto;padding-top:12px;border-top:1px solid var(--line);font-size:12px;color:var(--mute)}
.w-skin .card small b{display:block;font:600 10.5px 'Instrument Sans';letter-spacing:.18em;text-transform:uppercase;color:var(--ink);margin-bottom:2px}
.w-skin .offer{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(24px,5vw,80px);align-items:center;padding:clamp(48px,6vw,100px) clamp(20px,3.6vw,56px);background:#e6ddd1}
.w-skin .offer h5{font-size:clamp(44px,5vw,84px);margin-bottom:16px}
.w-skin .offer p{margin:0 0 22px;max-width:30em;color:#4a3f39}
.w-skin .box{border:1px solid rgba(43,36,32,.22);background:#f3ede5;padding:22px 22px 18px}
.w-skin .box ul{list-style:none;margin:0 0 16px;padding:0}
.w-skin .box li{display:flex;justify-content:space-between;gap:12px;padding:11px 0;border-bottom:1px solid var(--line);font-size:14.5px}
.w-skin .box li b{font-weight:500;color:var(--clay);white-space:nowrap}
.w-skin .box .go{width:100%}
.w-skin .box small{display:block;margin-top:12px;font-size:12.5px;color:var(--mute);text-align:center}
.w-skin .ft{display:flex;flex-wrap:wrap;align-items:center;gap:14px 30px;padding:26px clamp(20px,3.6vw,56px) 30px;font-size:12.5px;color:var(--mute)}
.w-skin .ft .lg svg{display:block;height:26px;width:auto}
.w-skin .ft span:last-child{margin-left:auto;margin-right:clamp(0px,14vw,210px)}
.w-skin .vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@container (max-width:1100px){.w-skin .cards{grid-template-columns:1fr 1fr}.w-skin .cards .card:last-child{grid-column:1/-1}}
@container (max-width:900px){
 .w-skin .story{display:flex;flex-direction:column}
 .w-skin .copy{border-right:0}
 .w-skin .track{order:-1}
 .w-skin .pin{height:auto;transform:none!important}
 .w-skin .pin .cv{position:relative;inset:auto;height:clamp(360px,62vw,520px)}
 .w-skin .turn{position:relative;left:auto;right:auto;bottom:auto;padding:10px 16px;border-bottom:1px solid var(--line);background:#e9e1d6}
 .w-skin .hero,.w-skin .ingr{min-height:0}
 .w-skin .offer{grid-template-columns:1fr}
}
@container (max-width:600px){
 .w-skin{font-size:14.5px}
 .w-skin .ann{font-size:10px;letter-spacing:.12em}
 .w-skin>.hd{grid-template-columns:1fr;justify-items:center;padding:14px 16px}
 .w-skin>.hd nav{display:none}
 .w-skin>.hd .lg svg{height:32px}
 .w-skin .pin .cv{height:380px}
 .w-skin .hero{padding:24px 18px 26px}
 .w-skin h4{font-size:44px}
 .w-skin .sub{font-size:15px}
 .w-skin .go{min-height:50px;padding:0 22px}
 .w-skin .ctl{grid-template-columns:1fr;gap:6px;margin-bottom:12px}
 .w-skin .opts button{min-height:40px}
 .w-skin .lab-in{padding:14px 14px 12px}
 .w-skin .ingr{padding:40px 18px}
 .w-skin .ingr ol li{grid-template-columns:28px minmax(0,1fr) auto}
 .w-skin .ingr ol li b{font-size:23px}
 .w-skin .rev,.w-skin .offer{padding:44px 18px}
 .w-skin .cards{grid-template-columns:1fr}.w-skin .cards .card:last-child{grid-column:auto}
 .w-skin .ft{padding:22px 18px}
 .w-skin .ft span:last-child{margin:0}
}`,
  mount(root, c) {
    root.insertAdjacentHTML('beforeend', `<p class="ann"></p>
<header class="hd" data-hd><nav aria-hidden="true"><span>Serum</span><span>Ritual</span><span>Journal</span></nav><span class="lg" data-logo>${LG_skin}</span><nav class="r" aria-hidden="true"><span>Refills</span><span>Bag (0)</span></nav></header>
<div class="in">
 <div class="story">
  <div class="copy">
   <section class="hero">
    <p class="eb"><span>Clarity serum</span><span>30 ml</span><span>Niacinamide 5%</span></p>
    <h4 class="hl"></h4>
    <p class="sub">A weightless daily serum with niacinamide and squalane. Two drops, morning and night, in refillable glass.</p>
    <div class="buy"><button type="button" class="go">Add to bag</button><span class="pr"></span></div>
    <p class="ofl"></p>
    <div class="lab"><div class="lab-in"><p class="lab-h"><span>Owner view</span><span>Try a variant</span></p><div class="ctrls"></div>
     <div class="meter"><b class="mval">0%</b><small>Sample: visitors who add to bag</small><div class="bar"><i></i><em></em></div><small class="dl"></small></div></div></div>
   </section>
   <section class="ingr">
    <span class="kick">What's inside</span>
    <h5>Four actives. Nothing to hide.</h5>
    <ol>
     <li><b>Niacinamide</b><i>5%</i><span>Evens tone and calms visible redness.</span></li>
     <li><b>Hyaluronic acid</b><i>1%</i><span>Draws in water for a plump, dewy finish.</span></li>
     <li><b>Squalane</b><i>2%</i><span>Plant-derived. Softens without a greasy feel.</span></li>
     <li><b>Green tea extract</b><i>0.5%</i><span>An antioxidant that soothes stressed skin.</span></li>
    </ol>
    <p class="nt">The full list is printed on the back of every bottle.</p>
    <ul class="trust"><li>Fragrance-free</li><li>Vegan</li><li>Refillable glass</li><li>Made in small batches</li></ul>
   </section>
  </div>
  <div class="track phone"><div class="pin"><div class="cv"></div><div class="turn"><small class="cap">Drag to turn</small><div class="tg" role="group" aria-label="Bottle side"><button type="button" data-side="front" aria-pressed="true">Front</button><button type="button" data-side="back" aria-pressed="false">Ingredients</button></div></div></div></div>
 </div>
 <section class="rev">
  <div class="rev-h"><div><span class="kick">Sample reviews</span><h5>Two drops, and people notice.</h5></div><p class="avg"><span class="st">${STAR.repeat(5)}</span>4.8 out of 5 · sample data</p></div>
  <div class="cards">
   <article class="card"><span class="st">${STAR.repeat(5)}</span><q>By the third week I stopped reaching for concealer. It sinks in fast and sits well under sunscreen.</q><small><b>Sample review</b>Combination skin · six weeks of use</small></article>
   <article class="card"><span class="st">${STAR.repeat(5)}</span><q>No scent, no sting. My cheeks are noticeably less red in the morning.</q><small><b>Sample review</b>Sensitive skin · four weeks of use</small></article>
   <article class="card"><span class="st">${STAR.repeat(4)}</span><q>Two drops and done. The bottle looks lovely on the shelf, and the refill costs less.</q><small><b>Sample review</b>Dry skin · three months of use</small></article>
  </div>
 </section>
 <section class="offer">
  <div><span class="kick">Your first bottle</span><h5>Begin the <em>ritual.</em></h5><p class="ofo"></p></div>
  <div class="box"><ul class="inbox"></ul><button type="button" class="go">Add to bag</button><small>Love it or return it within 30 days, even if the bottle is empty.</small></div>
 </section>
 <footer class="ft"><span class="lg">${LG_skin.replace('role="img"', 'aria-hidden="true"')}</span><span>Serum · Refills · Ritual · Journal</span><span>Made in small batches</span></footer>
</div><span class="vh" role="status"></span>`);

    const ctr = $(root, '.ctrls');
    const hl = c.chips({ label: 'Headline', options: Object.entries(HL).map(([k, v]) => [k, v[1]]), value: 'results' });
    const of = c.chips({ label: 'Offer', options: Object.entries(OF).map(([k, v]) => [k, v.chip]), value: 'ship' });
    const hero = c.chips({ label: 'Hero shot', options: Object.entries(HERO), value: 'sunlit' });
    [hl, of, hero].forEach(x => ctr.append(x.el));
    $(root, '.meter .bar em').style.left = (BASE / 6 * 100) + '%';

    let scene = null, dead = false, side = 'front';
    const say = t => { $(root, '[role=status]').textContent = t; };
    function render() {
      const H = HL[hl.get()], O = OF[of.get()];
      const h4 = $(root, '.hl'); if (h4.innerHTML !== H[0]) { if (!c.reduce && h4.innerHTML) { h4.style.opacity = 0; setTimeout(() => { h4.innerHTML = H[0]; h4.style.opacity = 1; }, 260); } else h4.innerHTML = H[0]; }
      $(root, '.ann').textContent = O.bar; $(root, '.ofl').textContent = O.line; $(root, '.ofo').textContent = O.line + ' Each bottle holds about three months of daily use.';
      $(root, '.pr').innerHTML = (O.was ? `<s>${O.was}</s>` : '') + O.price;
      $(root, '.inbox').innerHTML = `<li><span>Clarity serum, 30 ml</span><b>${O.price}</b></li>${O.extra}<li><span>Refills after that</span><b>15% less</b></li><li><span>Shipping</span><b>${of.get() === 'ship' ? 'Free' : '$4.95'}</b></li>`;
      const v = BASE + LIFT.hl[hl.get()] + LIFT.of[of.get()] + LIFT.hero[hero.get()], d = v - BASE;
      c.tween($(root, '.mval'), v, x => x.toFixed(1) + '%'); $(root, '.meter .bar i').style.width = (v / 6 * 100) + '%';
      $(root, '.dl').textContent = Math.abs(d) < .05 ? 'The original page. Sample numbers, not a forecast.' : `${d > 0 ? '+' : '−'}${Math.abs(d).toFixed(1)} pts vs. the original page. Sample numbers.`;
      scene && scene.hero(hero.get());
    }
    [hl, of, hero].forEach(x => x.on(render));
    root.querySelectorAll('.go').forEach(b => b.addEventListener('click', () => c.tryIt('Landing page')));

    // which side of the bottle faces the visitor: the toggle, a drag, or scrolling to the ingredients (desktop)
    const tg = [...root.querySelectorAll('.turn button')];
    function setSide(s, from) { side = s; tg.forEach(b => b.setAttribute('aria-pressed', b.dataset.side === s)); scene && scene.turn(s === 'back'); if (from === 'tap') say(s === 'back' ? 'Showing the ingredients on the back label.' : 'Showing the front of the bottle.'); }
    tg.forEach(b => b.addEventListener('click', () => setSide(b.dataset.side, 'tap')));

    // desktop: the picture column holds still while the copy column scrolls past it (sticky, done by hand: the stage clips overflow)
    const story = $(root, '.story'), track = $(root, '.track'), pin = $(root, '.pin'), ingr = $(root, '.ingr');
    let wasBack = null;
    const two = () => track.offsetLeft > 20;
    function pinUpdate() {
      if (dead) return;
      if (!two()) { pin.style.transform = ''; return; }
      const tr = track.getBoundingClientRect(), top = viewTop(root), ph = pin.offsetHeight;
      const y = clamp(top - tr.top, 0, Math.max(0, tr.height - ph)); pin.style.transform = y ? `translateY(${y}px)` : '';
      const ir = ingr.getBoundingClientRect(), mid = top + (innerHeight - top) * .55, back = ir.top < mid && ir.bottom > top + 60;
      if (back !== wasBack) { if (wasBack !== null || back) setSide(back ? 'back' : 'front', 'scroll'); wasBack = back; }
    }
    const offScroll = onScroll(pinUpdate);
    const ro = new ResizeObserver(pinUpdate); ro.observe(story);

    const host = $(root, '.pin .cv');
    const noGL = () => { host.insertAdjacentHTML('beforeend', FALLBACK); $(root, '.turn').style.display = 'none'; };
    if (!hasGL()) noGL(); else import('/vendor/three.module.min.js').then(THREE => {
      if (dead) return;
      try { scene = build(THREE, host, c, { side: (s) => setSide(s, 'drag') }); }
      catch (e) { scene = null; noGL(); return; }
      scene.hero(hero.get(), true); scene.turn(side === 'back', true);
    }).catch(() => noGL());
    render();
    return { destroy() { dead = true; offScroll(); ro.disconnect(); scene && scene.dispose(); scene = null; } };
  }
};

/* ---------- the 3D bottle ---------- */
const INK = '#2b2420';
function build(THREE, host, c, ui) {
  const V3 = THREE.Vector3, reduce = c.reduce, R = rnd(7), texs = [];
  const canvas = document.createElement('canvas'); canvas.className = 'l3d'; canvas.setAttribute('aria-hidden', 'true');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });  // throws without WebGL
  host.prepend(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.02;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0xe4d9cb);
  scene.environment = studioEnv(THREE, renderer, [{ p: [-6, 5, 4], s: [5, 7], i: 5, c: 0xfff1e2 }, { p: [7, 3, 2], s: [3, 8], i: 3 }, { p: [0, 8, -6], s: [10, 2], i: 2.5 }, { p: [2, -3, 6], s: [8, 2], i: .9, c: 0xe8d6c2 }], 0x6b5d52);
  scene.environmentIntensity = .75;
  const cam = new THREE.PerspectiveCamera(26, 1, .1, 80);

  // textures painted in code: plaster sweep, travertine, the leaf shadow for the sun, the caustic under the bottle, two labels
  const plaster = makeTex(THREE, 512, 512, (g, w, h) => { g.fillStyle = '#ece7e0'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${R() > .5 ? '255,252,248' : '140,126,112'},${R() * .045})`; g.fillRect(R() * w, R() * h, 2, 2); } }, texs);
  plaster.wrapS = plaster.wrapT = THREE.RepeatWrapping; plaster.repeat.set(6, 6);
  const trav = makeTex(THREE, 1024, 512, (g, w, h) => {
    g.fillStyle = '#e6dccd'; g.fillRect(0, 0, w, h);
    // travertine: soft horizontal bands, then small elongated pits
    for (let i = 0; i < 16; i++) { const y0 = R() * h, t = 6 + R() * 22, ph = R() * 7, am = 2 + R() * 6; g.fillStyle = `rgba(${R() > .5 ? '205,186,160' : '246,238,226'},${.04 + R() * .06})`; g.beginPath(); g.moveTo(0, y0); for (let x = 0; x <= w; x += 16) g.lineTo(x, y0 + Math.sin(x / 140 + ph) * am); for (let x = w; x >= 0; x -= 16) g.lineTo(x, y0 + t + Math.sin(x / 140 + ph) * am); g.fill(); }
    for (let i = 0; i < 190; i++) { const x = R() * w, y = R() * h, rw = 1.5 + R() * 7, rh = .7 + R() * 1.4; g.fillStyle = `rgba(160,136,108,${.18 + R() * .3})`; g.beginPath(); g.ellipse(x, y, rw, rh, 0, 0, 7); g.fill(); g.fillStyle = 'rgba(255,248,236,.35)'; g.fillRect(x - rw * .6, y - rh - .6, rw * 1.2, .7); }
    for (let i = 0; i < 6000; i++) { g.fillStyle = `rgba(120,96,70,${R() * .05})`; g.fillRect(R() * w, R() * h, 2, 1); }
  }, texs);
  // the side wraps 8 units of stone around the plinth: repeat so the pits keep their shape; the top gets its own scale
  trav.wrapS = trav.wrapT = THREE.RepeatWrapping; trav.repeat.set(6.5, 1);
  const travBump = trav.clone(); travBump.colorSpace = THREE.NoColorSpace; texs.push(travBump);
  const travTop = trav.clone(); travTop.repeat.set(.55, 1.1); texs.push(travTop);
  // the sun's pattern: palm leaves, blurred like a shadow cast from a few feet away; k fades it to plain light (studio)
  const leaf = document.createElement('canvas'); leaf.width = leaf.height = 512;
  { const g = leaf.getContext('2d'); g.fillStyle = '#000';
    const frond = (x0, y0, x1, y1, bend, n, len) => { g.save(); g.strokeStyle = '#000'; g.lineWidth = 3; g.beginPath(); const cx = (x0 + x1) / 2 + bend, cy = (y0 + y1) / 2 - bend * .4; g.moveTo(x0, y0); g.quadraticCurveTo(cx, cy, x1, y1); g.stroke();
      for (let i = 1; i < n; i++) { const t = i / n, x = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * cx + t * t * x1, y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * cy + t * t * y1, a = Math.atan2(y1 - y0, x1 - x0), l = len * Math.sin(Math.PI * (.15 + t * .8));
        for (const s of [-1, 1]) { g.save(); g.translate(x, y); g.rotate(a + s * (.75 + t * .3)); g.beginPath(); g.ellipse(l / 2, 0, l / 2, 3 + l * .05, 0, 0, 7); g.fill(); g.restore(); } } g.restore(); };
    frond(-30, 420, 330, 120, 60, 16, 92); frond(560, 470, 250, 250, -40, 12, 80); frond(120, -40, 300, 180, 30, 9, 64); }
  const gob = document.createElement('canvas'); gob.width = gob.height = 512; const gg = gob.getContext('2d');
  const goboTex = new THREE.CanvasTexture(gob); goboTex.colorSpace = THREE.SRGBColorSpace; texs.push(goboTex);
  let goboK = -1;
  function drawGobo(k) { if (Math.abs(k - goboK) < .004) return; goboK = k; gg.filter = 'none'; gg.fillStyle = '#fff'; gg.fillRect(0, 0, 512, 512); if (k > .01) { gg.globalAlpha = k; gg.filter = 'blur(4px)'; gg.drawImage(leaf, 0, 0); gg.globalAlpha = 1; gg.filter = 'none'; } goboTex.needsUpdate = true; }
  drawGobo(0);
  const caus = makeTex(THREE, 256, 256, (g, w, h) => { const gr = g.createRadialGradient(w / 2, h / 2, 4, w / 2, h / 2, w / 2); gr.addColorStop(0, 'rgba(255,214,160,1)'); gr.addColorStop(.35, 'rgba(240,170,100,.55)'); gr.addColorStop(1, 'rgba(240,170,100,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.globalCompositeOperation = 'lighter'; g.strokeStyle = 'rgba(255,230,190,.5)'; g.lineWidth = 1.6; for (let i = 0; i < 14; i++) { g.beginPath(); const a = R() * 7; g.ellipse(w / 2 + Math.cos(a) * 20, h / 2 + Math.sin(a) * 14, 18 + R() * 46, 10 + R() * 30, R() * 3, 0, 7); g.stroke(); } }, texs);
  const paper = (g, w, h) => { g.fillStyle = '#f5f0e9'; g.fillRect(0, 0, w, h); for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(120,100,80,${R() * .045})`; g.fillRect(R() * w, R() * h, 1.5, 1.5); } g.fillStyle = INK; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; };
  const track = (g, px) => { if ('letterSpacing' in g) g.letterSpacing = px + 'px'; };
  const drawFront = (g, w, h) => { paper(g, w, h); track(g, 9); g.font = '500 25px "Instrument Sans", sans-serif'; g.fillText('LUMEN SKIN', w / 2, 92); track(g, 0); g.fillRect(w / 2 - 34, 116, 68, 1.6);
    g.font = '400 172px "Instrument Serif", serif'; g.fillText('Clarity', w / 2, 296); g.font = 'italic 400 54px "Instrument Serif", serif'; g.fillStyle = '#a5694f'; g.fillText('daily serum', w / 2, 362);
    g.fillStyle = INK; track(g, 4); g.font = '500 20px "Instrument Sans", sans-serif'; g.fillText('NIACINAMIDE 5% · SQUALANE 2%', w / 2, 432); track(g, 1); g.font = '400 19px "Instrument Sans", sans-serif'; g.fillText('30 ml · 1 fl oz', w / 2, 468); track(g, 0); };
  const drawBack = (g, w, h) => { paper(g, w, h); track(g, 8); g.font = '600 21px "Instrument Sans", sans-serif'; g.fillText("WHAT'S INSIDE", w / 2, 78); track(g, 0);
    const rows = [['Niacinamide', '5%'], ['Hyaluronic acid', '1%'], ['Squalane', '2%'], ['Green tea extract', '0.5%']];
    rows.forEach(([a, b], i) => { const y = 136 + i * 50; g.textAlign = 'left'; g.font = '400 36px "Instrument Serif", serif'; g.fillText(a, w / 2 - 250, y); g.textAlign = 'right'; g.font = '500 21px "Instrument Sans", sans-serif'; g.fillStyle = '#a5694f'; g.fillText(b, w / 2 + 250, y); g.fillStyle = 'rgba(43,36,32,.25)'; g.fillRect(w / 2 - 250, y + 14, 500, 1); g.fillStyle = INK; });
    g.textAlign = 'center'; g.font = '400 16.5px "Instrument Sans", sans-serif'; g.fillStyle = '#5a4d45';
    ['Aqua, niacinamide, glycerin, squalane, sodium hyaluronate,', 'pentylene glycol, camellia sinensis leaf extract, xanthan gum.', 'Two drops, morning and night. Keep cool and out of the sun.'].forEach((t, i) => g.fillText(t, w / 2, 372 + i * 27));
    g.fillStyle = INK; track(g, 3); g.font = '500 16px "Instrument Sans", sans-serif'; g.fillText('30 ML · REFILLABLE GLASS', w / 2, 476); track(g, 0); };
  const front = makeTex(THREE, 1200, 512, drawFront, texs), back = makeTex(THREE, 1200, 512, drawBack, texs);
  // labels are painted in the brand's fonts: repaint once those have loaded
  Promise.all(['400 40px "Instrument Serif"', 'italic 400 40px "Instrument Serif"', '500 20px "Instrument Sans"', '600 20px "Instrument Sans"'].map(f => document.fonts.load(f))).then(() => {
    if (dead) return; drawFront(front.image.getContext('2d'), 1200, 512); drawBack(back.image.getContext('2d'), 1200, 512); front.needsUpdate = back.needsUpdate = true; kick(); }).catch(() => {});

  // light: a warm sun through leaves (a spot with a pattern), a soft fill, a cool rim that draws the glass edges
  scene.add(new THREE.HemisphereLight(0xf7f3ee, 0xbcae9e, .55));
  const sun = new THREE.SpotLight(0xffe8d2, 2.4, 0, .5, .8, 0); sun.position.set(-5.4, 7.4, 5.6); sun.map = goboTex;
  sun.castShadow = true; sun.shadow.mapSize.set(1024, 1024); sun.shadow.bias = -.0004; sun.shadow.normalBias = .02; sun.shadow.camera.near = 4; sun.shadow.camera.far = 22;
  scene.add(sun, sun.target); sun.target.position.set(.3, .9, -.6);
  const fill = new THREE.DirectionalLight(0xf4ece6, .5); fill.position.set(6, 3, 5); scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffffff, 1.1); rim.position.set(2.5, 4, -7); scene.add(rim);

  const M = o => new THREE.MeshStandardMaterial(o), P = o => new THREE.MeshPhysicalMaterial(o);
  const sweep = new THREE.Mesh(sweepGeo(THREE, { w: 30, front: 8, back: -2.6, r: 2.6, wall: 12 }), M({ map: plaster, color: 0xfaf6f0, roughness: .96 })); sweep.receiveShadow = true; scene.add(sweep);
  const plinthM = [M({ map: trav, bumpMap: travBump, bumpScale: .7, roughness: .8 }), M({ map: travTop, roughness: .72 })]; plinthM.push(plinthM[1]);
  const plinth = new THREE.Mesh(new THREE.CylinderGeometry(1.28, 1.28, .62, 128, 1), plinthM); plinth.position.y = .31; plinth.castShadow = plinth.receiveShadow = true; scene.add(plinth);
  const TOP = .62;
  const causM = new THREE.MeshBasicMaterial({ map: caus, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, opacity: 0 });
  const caustic = new THREE.Mesh(new THREE.PlaneGeometry(1.3, .8), causM); caustic.rotation.x = -Math.PI / 2; caustic.rotation.z = .62; caustic.position.set(.62, TOP + .003, -.5); scene.add(caustic);

  // the bottle: clear glass (transmission), honey-colored serum, two paper labels, a ribbed champagne collar and a satin bulb
  const bottle = new THREE.Group(); bottle.position.y = TOP; scene.add(bottle);
  const v2 = a => a.map(([x, y]) => new THREE.Vector2(x, y));
  const glass = P({ color: 0xffffff, transmission: 1, thickness: .5, ior: 1.5, roughness: .03, metalness: 0, attenuationColor: new THREE.Color(0xf2e7da), attenuationDistance: 3, specularIntensity: 1, envMapIntensity: 1.15 });
  const gl = new THREE.Mesh(new THREE.LatheGeometry(v2([[0, 0], [.45, 0], [.505, .018], [.53, .07], [.53, 1.17], [.52, 1.25], [.48, 1.33], [.4, 1.4], [.3, 1.45], [.225, 1.49], [.205, 1.52], [.205, 1.66], [.19, 1.66]]), 112), glass);
  bottle.add(gl);
  const serumM = P({ color: 0xedc893, roughness: .12, clearcoat: .6, emissive: 0x8a5520, emissiveIntensity: .1, envMapIntensity: .9 });
  const liquid = new THREE.Mesh(new THREE.LatheGeometry(v2([[0, .06], [.46, .06], [.494, .1], [.494, 1.0], [0, 1.0]]), 96), serumM); liquid.castShadow = true; bottle.add(liquid);
  const L = 2.4, labG = (t0) => new THREE.CylinderGeometry(.536, .536, .56, 96, 1, true, t0, L);
  const labF = new THREE.Mesh(labG(-L / 2), M({ map: front, roughness: .64 })), labB = new THREE.Mesh(labG(Math.PI - L / 2), M({ map: back, roughness: .64 }));
  [labF, labB].forEach(m => { m.position.y = .64; m.castShadow = true; bottle.add(m); });
  // the dropper lifts out as one piece
  const dropper = new THREE.Group(); dropper.position.y = 1.5; bottle.add(dropper);
  const collarG = new THREE.CylinderGeometry(.262, .262, .34, 240, 1); { const p = collarG.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), z = p.getZ(i), r = Math.hypot(x, z); if (r < .2) continue; const a = Math.atan2(z, x), k = 1 + .016 * Math.cos(a * 60); p.setX(i, x * k); p.setZ(i, z * k); } collarG.computeVertexNormals(); }
  const brass = M({ color: 0xcfb089, metalness: 1, roughness: .3, envMapIntensity: 1.2 });
  const collar = new THREE.Mesh(collarG, brass); collar.position.y = .17; collar.castShadow = true; dropper.add(collar);
  const lip = new THREE.Mesh(new THREE.TorusGeometry(.262, .014, 10, 96), brass); lip.rotation.x = Math.PI / 2; lip.position.y = .34; dropper.add(lip);
  const bulb = new THREE.Mesh(new THREE.LatheGeometry(v2([[0, 0], [.205, 0], [.21, .05], [.205, .15], [.19, .27], [.172, .33], [.15, .38], [.11, .425], [.06, .448], [0, .455]]), 64), M({ color: 0x2c2623, roughness: .52 }));
  bulb.position.y = .34; bulb.castShadow = true; dropper.add(bulb);
  const pip = new THREE.Mesh(new THREE.CylinderGeometry(.046, .036, 1.24, 24), P({ color: 0xf1ece6, roughness: .06, clearcoat: 1, envMapIntensity: 1.4 })); pip.position.y = -.62; dropper.add(pip);
  const pipS = new THREE.Mesh(new THREE.CylinderGeometry(.048, .038, .46, 24), serumM); pipS.position.y = -1.0; dropper.add(pipS);
  const dropG = new THREE.LatheGeometry(v2([[0, -.11], [.03, -.104], [.048, -.086], [.054, -.062], [.046, -.036], [.03, -.016], [.014, 0], [0, .004]]), 32);
  const drop = new THREE.Mesh(dropG, P({ color: 0xf0b77c, transmission: .9, thickness: .1, ior: 1.42, roughness: .05, attenuationColor: new THREE.Color(0xe39a52), attenuationDistance: .12 }));
  drop.position.y = -1.24; drop.scale.setScalar(.001); dropper.add(drop);
  [gl, collar, bulb].forEach(m => m.renderOrder = 1);

  /* ---------- states: each hero shot is a light, a camera and a dropper pose; everything eases toward it ---------- */
  const SHOTS = {
    sunlit: { gobo: 1, sunC: 0xffe2c4, sunI: 2.7, hemi: .5, cam: [-.16, .15, 10.5, 1.38], lift: 0, caus: .85 },
    studio: { gobo: 0, sunC: 0xfff6ee, sunI: 2.0, hemi: .72, cam: [.22, .1, 10.1, 1.36], lift: 0, caus: .3 },
    ritual: { gobo: .6, sunC: 0xffe6cc, sunI: 2.4, hemi: .58, cam: [.06, .19, 12, 2.05], lift: 1, caus: .55 }
  };
  const S = { gobo: 1, sunI: 2.7, hemi: .5, az: -.16, el: .15, dist: 10.5, ty: 1.38, lift: 0, caus: .85, rot: 0 }, T = { ...S }, sunC = new THREE.Color(0xffe2c4), sunCT = sunC.clone();
  const hemi = scene.children.find(o => o.isHemisphereLight);
  let snap = true, dragOff = 0, dropT = 0;
  function hero(k, now) { const H = SHOTS[k] || SHOTS.sunlit; Object.assign(T, { gobo: H.gobo, sunI: H.sunI, hemi: H.hemi, az: H.cam[0], el: H.cam[1], dist: H.cam[2], ty: H.cam[3], lift: H.lift, caus: H.caus }); sunCT.set(H.sunC); if (now || reduce) snap = true; kick(); }
  function turn(b, now) { T.rot = b ? Math.PI : 0; if (now || reduce) snap = true; kick(); }

  // drag sideways to turn the bottle; it settles on whichever side is nearer
  let dragging = false, px = 0;
  const pd = e => { dragging = true; px = e.clientX; canvas.setPointerCapture(e.pointerId); };
  const pm = e => { if (!dragging) return; dragOff += (e.clientX - px) * .012; px = e.clientX; kick(); };
  const pu = () => { if (!dragging) return; dragging = false; const a = S.rot + dragOff, back = Math.cos(a) < 0; S.rot = a; dragOff = 0; T.rot = back ? Math.PI : 0; if (Math.abs(S.rot - T.rot) > Math.PI) S.rot -= Math.sign(S.rot - T.rot) * Math.PI * 2; ui.side(back ? 'back' : 'front'); kick(); };
  canvas.addEventListener('pointerdown', pd); canvas.addEventListener('pointermove', pm); canvas.addEventListener('pointerup', pu); canvas.addEventListener('pointercancel', pu);

  let W0 = 1, H0 = 1;
  function size() { const r = host.getBoundingClientRect(); W0 = Math.max(1, r.width); H0 = Math.max(1, r.height); renderer.setSize(W0, H0, false); cam.aspect = W0 / H0; cam.updateProjectionMatrix(); kick(); }
  const ro = new ResizeObserver(size); ro.observe(host);

  /* ---------- render on demand: transitions at full rate, the idle breeze at about 30 fps, nothing while off screen ---------- */
  let raf = 0, last = 0, lastDraw = 0, visible = true, dead = false;
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) kick(); }); io.observe(canvas);
  function kick() { if (!raf && !dead) raf = requestAnimationFrame(frame); }
  const tgt = new V3();
  function frame(ms) {
    raf = 0; if (dead || !visible) return;
    const now = ms / 1000, dt = Math.min(.1, last ? now - last : .016); last = now;
    const k = snap ? 1 : 0; let busy = false;
    for (const key of ['gobo', 'sunI', 'hemi', 'az', 'el', 'dist', 'ty', 'lift', 'caus', 'rot']) {
      const rate = key === 'rot' ? 1.7 : key === 'lift' ? 1.1 : 1.4;
      S[key] = k ? T[key] : damp(S[key], T[key], rate, dt); if (Math.abs(S[key] - T[key]) > .0015) busy = true; }
    sunC.lerp(sunCT, k || 1 - Math.exp(-1.4 * dt)); snap = false;
    const idle = !reduce, t = idle ? now : 3;
    drawGobo(S.gobo); sun.intensity = S.sunI; sun.color.copy(sunC); hemi.intensity = S.hemi; causM.opacity = S.caus * (.85 + Math.sin(t * .7) * .1);
    // the breeze: the leaf shadows drift, the camera breathes
    sun.target.position.set(.3 + Math.sin(t * .45) * .16 + Math.sin(t * 1.27) * .05, .9, -.6 + Math.cos(t * .38) * .08);
    bottle.rotation.y = S.rot + dragOff;
    // the dropper rises out of the neck, then drifts up and over a little; a drop swells at the tip and falls, slowly
    const lf = S.lift, up = Math.min(1, lf * 1.25);
    dropper.position.set(lf * .08, 1.5 + up * 1.5, 0); dropper.rotation.z = -lf * .05;
    if (lf > .9 && !dragging) { dropT = idle ? (dropT + dt) % 6 : 2.6; const g = dropT < 4 ? Math.min(1, dropT / 3.4) : 1, fall = Math.max(0, dropT - 4);
      drop.scale.setScalar(.25 + .75 * g); drop.position.y = -1.24 - 2.2 * fall * fall; drop.visible = drop.position.y > -3.2; busy = true; }
    else { drop.scale.setScalar(.001); dropT = 0; }
    const narrow = (cam.aspect < .78 ? .78 / cam.aspect : 1) * (W0 < 520 ? .9 : 1), a = S.az + (idle ? Math.sin(now * .21) * .035 : 0), e = S.el + (idle ? Math.sin(now * .17) * .012 : 0), d = S.dist * Math.min(1.35, narrow);
    tgt.set(0, S.ty, 0); cam.position.set(Math.sin(a) * Math.cos(e) * d, S.ty + Math.sin(e) * d, Math.cos(a) * Math.cos(e) * d); cam.lookAt(tgt);
    if (busy || ms - lastDraw > 30 || !idle) { renderer.render(scene, cam); lastDraw = ms; }
    if (busy || idle || dragging) kick();
  }
  size();
  return {
    hero, turn,
    dispose() {
      dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      canvas.removeEventListener('pointerdown', pd); canvas.removeEventListener('pointermove', pm); canvas.removeEventListener('pointerup', pu); canvas.removeEventListener('pointercancel', pu);
      disposeAll(scene, [...texs, scene.environment, sun.shadow.map]); renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
    }
  };
}
