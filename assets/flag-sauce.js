// Flagship: Landing page × Diablo Drip. A wax-dipped hot sauce bottle with a glossy label on colored seamless paper.
// The heat slider repaints the label and the sauce, swaps the peppers and warms the whole set, with a faint heat shimmer rising off it.
import { hasGL, clamp, damp, makeTex, rnd, studioEnv, sweepGeo, disposeAll } from './landing-kit.js';
const $ = (r, s) => r.querySelector(s);

const LG_sauce = /*logo:sauce*/'<svg viewBox="0 -1 222 47" role="img" aria-label="Diablo Drip"><path d="M9.6 10.6Q5.8 5.6 9.2 -.4Q10.4 5 14.6 9.4Z" fill="#d4321a"/><path d="M28 9.4Q32.4 5.4 31.4 -1Q35.4 5 32.4 10.8Z" fill="#d4321a"/><path d="M15.1 36L0.6 36L0.6 35.3L4.0 35.3L9.7 9.7L6.3 9.7L6.3 9.0L20.5 9.0Q23.5 9.0 26.0 10.0Q28.5 11.1 30.0 13.2Q31.5 15.4 31.5 18.9L31.5 18.9Q31.5 22.2 30.4 25.2Q29.2 28.3 27.0 30.7Q24.9 33.2 21.8 34.6Q18.8 36 15.1 36L15.1 36ZM17.5 9.7L11.7 35.3L13.7 35.3Q15.4 35.3 16.7 34.3Q18.1 33.2 19.1 31.5Q20.2 29.8 21.0 27.7Q21.7 25.5 22.3 23.3Q22.8 21.1 23.0 19.1Q23.3 17.1 23.3 15.7L23.3 15.7Q23.3 14.4 23.2 13.3Q23.0 12.3 22.6 11.4Q22.3 10.6 21.5 10.2Q20.8 9.7 19.5 9.7L19.5 9.7L17.5 9.7ZM36.5 36.4L36.5 36.4Q34.4 36.4 33.5 35.6Q32.6 34.9 32.6 33.7L32.6 33.7Q32.6 33.0 32.7 32.4Q32.9 31.9 32.9 31.6L32.9 31.6L35.9 20.1L33.5 20.1L33.5 19.4L42.6 19.4L38.7 33.9Q38.7 34.0 38.6 34.2Q38.6 34.3 38.6 34.5L38.6 34.5Q38.6 34.7 38.7 34.8Q38.8 34.9 39.0 34.9L39.0 34.9Q39.3 34.9 39.8 34.5Q40.4 34.2 41.2 33.1Q42.0 32.1 42.9 30.1L42.9 30.1L43.6 30.3Q42.7 32.4 41.6 33.7Q40.6 35.0 39.3 35.7Q38.1 36.4 36.5 36.4ZM40.8 16.6L40.8 16.6Q39.6 16.6 38.7 16.0Q37.9 15.5 37.3 14.6Q36.8 13.6 36.8 12.6L36.8 12.6Q36.8 11.6 37.3 10.7Q37.9 9.8 38.7 9.2Q39.6 8.6 40.8 8.6L40.8 8.6Q41.9 8.6 42.8 9.2Q43.7 9.8 44.2 10.7Q44.8 11.6 44.8 12.6L44.8 12.6Q44.8 13.6 44.2 14.6Q43.7 15.5 42.8 16.0Q41.9 16.6 40.8 16.6ZM49.7 36.4L49.7 36.4Q47.1 36.4 45.9 34.7Q44.8 33.1 44.8 30.5L44.8 30.5Q44.8 28.4 45.6 26.4Q46.4 24.4 47.7 22.7Q49.0 21.1 50.6 20.1Q52.2 19.1 53.9 19.1L53.9 19.1Q54.9 19.1 55.6 19.5Q56.3 19.9 56.7 20.8L56.7 20.8Q57.0 21.4 57.1 22.3L57.1 22.3L57.8 19.4L64.4 19.4L60.6 34.0Q60.5 34.3 60.5 34.5L60.5 34.5Q60.5 34.7 60.6 34.8Q60.7 34.9 60.9 34.9L60.9 34.9Q61.2 34.9 61.7 34.5Q62.3 34.2 63.1 33.1Q63.9 32.1 64.8 30.1L64.8 30.1L65.5 30.3Q64.6 32.4 63.5 33.7Q62.5 35.0 61.3 35.7Q60.1 36.4 58.7 36.4L58.7 36.4Q56.6 36.4 55.7 35.5Q54.7 34.7 54.7 33.1L54.7 33.1Q54.7 32.8 54.7 32.5Q54.8 32.2 54.8 32.0L54.8 32.0L54.9 31.8Q54.5 32.6 54.0 33.4L54.0 33.4Q53.2 34.7 52.1 35.5Q51.0 36.4 49.7 36.4ZM52.2 34.3L52.2 34.3Q52.7 34.3 53.3 33.4Q53.8 32.6 54.4 31.3Q55.0 30.0 55.5 28.4Q56.0 26.9 56.3 25.4Q56.6 23.8 56.6 22.6L56.6 22.6Q56.6 22.2 56.5 21.9Q56.4 21.5 56.2 21.4Q56.1 21.2 55.9 21.2L55.9 21.2Q55.4 21.2 54.8 22.0Q54.2 22.9 53.6 24.2Q53.0 25.5 52.5 27.1Q52.1 28.7 51.8 30.2Q51.5 31.7 51.5 32.8L51.5 32.8Q51.5 33.4 51.7 33.8Q51.8 34.3 52.2 34.3ZM73.8 36.4L73.8 36.4Q72.4 36.4 70.9 35.8Q69.4 35.3 68.1 34.2Q66.8 33.2 65.9 31.7L65.9 31.7L71.8 9.7L69.1 9.7L69.1 9.0L78.4 9.0L75.0 21.9Q75.7 20.6 76.7 19.8L76.7 19.8Q77.7 19.1 79.3 19.1L79.3 19.1Q81.9 19.1 83.1 20.7Q84.3 22.3 84.3 24.9L84.3 24.9Q84.3 27.0 83.5 29.1Q82.7 31.1 81.2 32.8Q79.8 34.4 77.9 35.4Q76.0 36.4 73.8 36.4ZM73.4 27.7L73.4 27.7L71.6 34.4Q71.7 34.8 71.8 35.2Q72.0 35.5 72.3 35.5L72.3 35.5Q72.9 35.5 73.6 34.6Q74.3 33.7 75.0 32.1Q75.7 30.6 76.3 28.9Q76.9 27.1 77.2 25.4Q77.6 23.7 77.6 22.5L77.6 22.5Q77.6 21.8 77.4 21.4Q77.2 20.9 76.8 20.9L76.8 20.9Q76.2 20.9 75.7 21.8Q75.1 22.6 74.6 23.9Q74.1 25.3 73.7 26.7L73.7 26.7Q73.5 27.2 73.4 27.7ZM89.7 36.4L89.7 36.4Q87.7 36.4 86.8 35.6Q85.9 34.9 85.9 33.7L85.9 33.7Q85.9 33.0 86.0 32.5Q86.1 31.9 86.2 31.6L86.2 31.6L92.1 9.7L89.2 9.7L89.2 9.0L98.7 9.0L92.0 33.9Q91.9 34.0 91.9 34.2Q91.9 34.3 91.9 34.4L91.9 34.4Q91.9 34.9 92.2 34.9L92.2 34.9Q92.5 34.9 93.1 34.5Q93.7 34.2 94.4 33.1Q95.2 32.1 96.2 30.1L96.2 30.1L96.9 30.3Q95.9 32.4 94.9 33.7Q93.9 35.0 92.6 35.7Q91.4 36.4 89.7 36.4ZM104.4 36.4L104.4 36.4Q101.3 36.4 99.4 35.1Q97.6 33.8 97.6 30.8L97.6 30.8Q97.6 28.6 98.5 26.5Q99.5 24.5 101.1 22.8Q102.8 21.1 104.9 20.1Q107.0 19.1 109.4 19.1L109.4 19.1Q112.5 19.1 114.5 20.5Q116.4 21.9 116.4 24.8L116.4 24.8Q116.4 26.9 115.5 29.0Q114.6 31.0 113.0 32.7Q111.3 34.4 109.1 35.4Q107.0 36.4 104.4 36.4ZM104.4 35.7L104.4 35.7Q104.9 35.7 105.5 34.9Q106.1 34.1 106.7 32.8Q107.3 31.5 107.9 29.9Q108.5 28.3 108.9 26.6Q109.4 24.9 109.7 23.4Q109.9 21.9 109.9 20.9L109.9 20.9Q109.9 20.3 109.8 20.1Q109.7 19.8 109.4 19.8L109.4 19.8Q108.9 19.8 108.3 20.6Q107.7 21.3 107.1 22.7Q106.5 24.0 105.9 25.6Q105.3 27.2 104.9 28.8Q104.4 30.5 104.1 32.0Q103.9 33.5 103.9 34.6L103.9 34.6Q103.9 35.1 104.0 35.4Q104.1 35.7 104.4 35.7ZM139.3 36L124.7 36L124.7 35.3L128.1 35.3L133.9 9.7L130.5 9.7L130.5 9.0L144.7 9.0Q147.6 9.0 150.1 10.0Q152.7 11.1 154.2 13.2Q155.7 15.4 155.7 18.9L155.7 18.9Q155.7 22.2 154.6 25.2Q153.4 28.3 151.2 30.7Q149.0 33.2 146.0 34.6Q143.0 36 139.3 36L139.3 36ZM141.7 9.7L135.9 35.3L137.9 35.3Q139.5 35.3 140.9 34.3Q142.2 33.2 143.3 31.5Q144.4 29.8 145.2 27.7Q145.9 25.5 146.4 23.3Q147.0 21.1 147.2 19.1Q147.5 17.1 147.5 15.7L147.5 15.7Q147.5 14.4 147.3 13.3Q147.2 12.3 146.8 11.4Q146.4 10.6 145.7 10.2Q144.9 9.7 143.7 9.7L143.7 9.7L141.7 9.7ZM162.1 36L155.7 36L159.8 20.1L156.9 20.1L156.9 19.4L166.3 19.4L165.0 24.7Q165.6 23.2 166.4 21.9L166.4 21.9Q167.3 20.6 168.3 19.9Q169.4 19.1 170.7 19.1L170.7 19.1Q172.3 19.1 173.4 20.1Q174.5 21.1 174.5 22.7L174.5 22.7Q174.5 24.3 173.5 25.4Q172.5 26.5 170.9 26.5L170.9 26.5Q169.4 26.5 168.4 25.5Q167.4 24.6 167.4 23.1L167.4 23.1Q167.4 21.7 168.3 20.8L168.3 20.8Q167.5 21.5 166.8 22.6L166.8 22.6Q165.9 23.8 165.3 25.4Q164.6 26.9 164.1 28.4L164.1 28.4Q163.8 29.6 163.5 30.6L163.5 30.6L162.1 36ZM178.6 36.4L178.6 36.4Q176.6 36.4 175.7 35.6Q174.7 34.9 174.7 33.7L174.7 33.7Q174.7 33.0 174.9 32.4Q175.0 31.9 175.1 31.6L175.1 31.6L178.1 20.1L175.6 20.1L175.6 19.4L184.7 19.4L180.9 33.9Q180.8 34.0 180.8 34.2Q180.8 34.3 180.8 34.5L180.8 34.5Q180.8 34.7 180.8 34.8Q180.9 34.9 181.1 34.9L181.1 34.9Q181.4 34.9 182.0 34.5Q182.5 34.2 183.3 33.1Q184.1 32.1 185.1 30.1L185.1 30.1L185.8 30.3Q184.8 32.4 183.8 33.7Q182.7 35.0 181.5 35.7Q180.2 36.4 178.6 36.4ZM182.9 16.6L182.9 16.6Q181.8 16.6 180.9 16.0Q180.0 15.5 179.5 14.6Q179.0 13.6 179.0 12.6L179.0 12.6Q179.0 11.6 179.5 10.7Q180.0 9.8 180.9 9.2Q181.8 8.6 182.9 8.6L182.9 8.6Q184.1 8.6 185.0 9.2Q185.9 9.8 186.4 10.7Q186.9 11.6 186.9 12.6L186.9 12.6Q186.9 13.6 186.4 14.6Q185.9 15.5 185.0 16.0Q184.1 16.6 182.9 16.6ZM193.3 45L181.3 45L181.3 44.3L184.0 44.3L190.5 20.1L188.2 20.1L188.2 19.4L196.8 19.4L195.7 24.0Q196.1 23.0 196.7 22.1L196.7 22.1Q197.5 20.7 198.6 19.9Q199.6 19.1 201.0 19.1L201.0 19.1Q203.5 19.1 204.7 20.7Q205.8 22.3 205.8 24.9L205.8 24.9Q205.8 27 205.0 29.0Q204.3 31.1 203.0 32.7Q201.7 34.4 200.0 35.4Q198.4 36.4 196.7 36.4L196.7 36.4Q195.8 36.4 195.1 35.9Q194.3 35.5 193.9 34.7L193.9 34.7Q193.6 33.9 193.5 32.9L193.5 32.9L190.5 44.3L193.3 44.3L193.3 45ZM194.8 34.2L194.8 34.2Q195.3 34.2 195.9 33.4Q196.4 32.6 197.0 31.2Q197.6 29.9 198.1 28.3Q198.6 26.8 198.9 25.3Q199.2 23.8 199.2 22.6L199.2 22.6Q199.2 22.0 199.0 21.6Q198.9 21.2 198.5 21.2L198.5 21.2Q198.1 21.2 197.5 22.0Q196.9 22.8 196.3 24.1Q195.7 25.5 195.2 27.0Q194.7 28.6 194.4 30.1Q194.1 31.6 194.1 32.8L194.1 32.8Q194.1 33.5 194.2 33.9Q194.4 34.2 194.8 34.2Z" fill="#2a0907"/><path d="M214 20.5C216.4 25 218.4 28 218.4 31.2A4.6 4.6 0 0 1 209.2 31.2C209.2 28 211.4 25 214 20.5Z" fill="#d4321a"/></svg>'/*/logo*/;

// five sauces, mild to wild. SHU are sample estimates for the finished sauce, not the raw pepper
const LV = [
  { n: 'Garden Party', p: 'Jalapeño & lime', note: 'Bright and green. Eggs, tacos, everything.', col: '#4f7a2a', sauce: 0x5f7f22, back: 0xd9d4b2, pep: 'jalapeno' },
  { n: 'Slow Burn', p: 'Chipotle & roasted garlic', note: 'Smoky and deep, with a warmth that builds.', col: '#a24a1a', sauce: 0x8a3512, back: 0xdcb593, pep: 'chipotle' },
  { n: 'Scorched', p: 'Habanero & mango', note: 'Fruit first, then the fire. Our best seller.', col: '#d94c18', sauce: 0xd4501a, back: 0xe6955a, pep: 'habanero' },
  { n: 'Diablo', p: 'Ghost pepper & smoked salt', note: 'A slow, rolling heat. Start with one drop.', col: '#b81d16', sauce: 0xa8150e, back: 0xb8301e, pep: 'ghost' },
  { n: 'Last Rites', p: 'Carolina Reaper & black garlic', note: 'For the people who read the label twice.', col: '#6c0f12', sauce: 0x5a080b, back: 0x4a0d0c, pep: 'reaper' }
];
const lvOf = v => Math.min(4, Math.floor(v / 20));
const shu = v => Math.round(1500 * Math.pow(650000 / 1500, v / 100) / (v > 50 ? 1000 : 100)) * (v > 50 ? 1000 : 100);
const HL = { dare: ['Feel the <em>burn.</em>', 'Dare'], flavor: ['All flavor. <em>Then the fire.</em>', 'Flavor'], ritual: ['One drop <em>changes dinner.</em>', 'Ritual'] };
const OF = {
  bundle: { chip: 'Trio, 20% off', line: 'Bundle the trio and save 20%.', price: '<s>$36</s> $28.80', pl: 'Three bottles, 20% off' },
  ship: { chip: 'Free shipping', line: 'Free shipping on orders over $30.', price: '$36', pl: 'Three bottles, ships free' },
  free: { chip: 'Fourth bottle free', line: 'Buy three, the fourth bottle is on us.', price: '$36', pl: 'Three bottles, plus a fourth free' }
};
const HERO = { bottle: 'Bottle', harvest: 'Harvest', close: 'Close-up' };
// sample conversion model: visitors who add to cart. The original page is dare + trio 20% off + bottle (3.4%)
const BASE = 3.4, LIFT = { hl: { dare: 0, flavor: .5, ritual: .2 }, of: { bundle: 0, ship: -.2, free: .7 }, hero: { bottle: 0, harvest: .6, close: .3 } };
// the Scoville scale, log10 from 100 to 2.2 million
const SX = s => clamp((Math.log10(Math.max(100, s)) - 2) / (Math.log10(2.2e6) - 2), 0, 1) * 100;
const REF = [['Bell pepper', 100, 'd1 l'], ['Jalapeño', 5000, 'd2'], ['Habanero', 250000, 'd1'], ['Carolina Reaper', 2.2e6, 'd2 r']];
const miniBottle = (c, w) => `<svg viewBox="0 0 60 150" aria-hidden="true"><path d="M24 14h12v26c14 9 18 18 18 30v66q0 8-8 8H14q-8 0-8-8V70c0-12 4-21 18-30z" fill="${c}"/><path d="M22 4h16v16H22z" fill="#7e1012"/><path d="M22 18q1 9 3 2q2 10 4 1q3 8 5 0q2 8 4-1z" fill="#7e1012"/><rect x="6" y="80" width="48" height="40" fill="#f3e9d8"/><text x="30" y="104" text-anchor="middle" font-family="Bodoni Moda,serif" font-style="italic" font-weight="800" font-size="9" fill="${c}">${w}</text></svg>`;

export const sauce = {
  id: 'sauce', biz: 'Diablo Drip', fonts: 'Bodoni Moda:ital,wght@0,500;0,800;1,500;1,800|Schibsted Grotesk:wght@400;500;700;900',
  css: `.w-sauce{container-type:inline-size;--paper:#f1e7d8;--ink:#241008;--red:#c8321b;--deep:#7d1410;--mute:#7b5f52;--line:rgba(36,16,8,.18);--lv:#d94c18;background:var(--paper);color:var(--ink);font-family:'Schibsted Grotesk',sans-serif;font-size:15.5px;line-height:1.5}
.w-sauce em{font-style:italic}
.w-sauce>.hd{position:relative;z-index:3;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:16px;padding:16px clamp(18px,3vw,44px)}
.w-sauce>.hd .lg{line-height:0}.w-sauce>.hd .lg svg{display:block;height:42px;width:auto}
.w-sauce>.hd nav{display:flex;gap:clamp(14px,2vw,30px);font:700 11.5px 'Schibsted Grotesk';letter-spacing:.14em;text-transform:uppercase;white-space:nowrap}
.w-sauce>.hd nav.r{justify-content:flex-end}
.w-sauce .mast{margin:0;display:flex;justify-content:space-between;gap:8px 20px;flex-wrap:wrap;padding:9px clamp(18px,3vw,44px);border-top:2px solid var(--ink);border-bottom:1px solid var(--ink);font:700 10.5px/1.4 'Schibsted Grotesk';letter-spacing:.16em;text-transform:uppercase}
.w-sauce .mast span:first-child{color:var(--red)}
.w-sauce .hero{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.05fr) minmax(0,.95fr);border-bottom:2px solid var(--ink)}
.w-sauce .pitch{display:flex;flex-direction:column;padding:clamp(24px,3vw,44px) clamp(18px,2.6vw,40px);min-width:0}
.w-sauce .kick{display:block;margin:0 0 14px;font:900 10.5px/1.4 'Schibsted Grotesk';letter-spacing:.18em;text-transform:uppercase;color:var(--red)}
.w-sauce h4{font:800 clamp(44px,4.5vw,76px)/.92 'Bodoni Moda',serif;letter-spacing:-.025em;margin:0 0 18px;text-wrap:balance;transition:opacity .3s}
.w-sauce h4 em{font-style:italic;color:var(--red)}
.w-sauce .sub{margin:0 0 24px;max-width:24em;color:#4b3328}
.w-sauce .go{display:inline-flex;align-items:center;justify-content:center;gap:12px;min-height:54px;padding:0 26px;border:0;background:var(--ink);color:var(--paper);font:900 13px 'Schibsted Grotesk';letter-spacing:.14em;text-transform:uppercase;cursor:pointer;transition:background-color .3s}
.w-sauce .go:hover{background:var(--red)}
.w-sauce .go svg{width:14px;height:14px}
.w-sauce .buy{display:flex;flex-wrap:wrap;align-items:center;gap:12px 18px}
.w-sauce .pr{font:500 26px/1 'Bodoni Moda'}.w-sauce .pr s{font-size:18px;color:var(--mute);margin-right:6px}
.w-sauce .ofl{margin:14px 0 0;font:700 13px/1.4 'Schibsted Grotesk';color:var(--red)}
.w-sauce .pitch .fine{margin-top:auto;padding-top:22px;font-size:12.5px;color:var(--mute)}
.w-sauce .bot{position:relative;min-width:0;min-height:clamp(520px,74vh,700px);border-left:2px solid var(--ink);border-right:2px solid var(--ink);overflow:hidden;background:#e6955a;transition:background-color .6s}
.w-sauce .bot canvas.s3d{position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y}
.w-sauce .bot .fb{position:absolute;left:50%;top:50%;height:72%;width:auto;transform:translate(-50%,-50%)}
.w-sauce .heat{display:flex;flex-direction:column;padding:clamp(24px,3vw,44px) clamp(18px,2.6vw,40px);min-width:0}
.w-sauce .rng label{display:flex;justify-content:space-between;align-items:baseline;gap:10px;margin-bottom:10px;font:900 10.5px 'Schibsted Grotesk';letter-spacing:.18em;text-transform:uppercase}
.w-sauce .rng output{font:500 14px 'Schibsted Grotesk';letter-spacing:.02em;text-transform:none;font-variant-numeric:tabular-nums}
.w-sauce input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:40px;margin:0;background:transparent;cursor:pointer}
.w-sauce input[type=range]::-webkit-slider-runnable-track{height:3px;background:linear-gradient(90deg,var(--lv) var(--p,50%),rgba(36,16,8,.22) var(--p,50%))}
.w-sauce input[type=range]::-moz-range-track{height:3px;background:rgba(36,16,8,.22)}
.w-sauce input[type=range]::-moz-range-progress{height:3px;background:var(--lv)}
.w-sauce input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:30px;height:30px;margin-top:-13.5px;border-radius:50%;background:var(--lv);border:3px solid var(--paper);box-shadow:0 0 0 2px var(--ink);transition:background-color .3s}
.w-sauce input[type=range]::-moz-range-thumb{width:24px;height:24px;border-radius:50%;background:var(--lv);border:3px solid var(--paper);box-shadow:0 0 0 2px var(--ink)}
.w-sauce .rng{--p:50%}
.w-sauce .lvn{margin:18px 0 4px;font:800 italic clamp(38px,3.6vw,58px)/.95 'Bodoni Moda';color:var(--lv);transition:color .4s}
.w-sauce .lvp{margin:0 0 4px;font:700 14px 'Schibsted Grotesk'}
.w-sauce .lvd{margin:0;color:#4b3328;font-size:14.5px}
.w-sauce .dots{display:flex;gap:6px;margin:14px 0 0}.w-sauce .dots i{width:22px;height:6px;background:rgba(36,16,8,.16);transition:background-color .3s}.w-sauce .dots i.on{background:var(--lv)}
.w-sauce .sco{position:relative;margin-top:auto;padding-top:26px}
.w-sauce .sco h5{margin:0 0 12px;font:900 10.5px 'Schibsted Grotesk';letter-spacing:.18em;text-transform:uppercase}
.w-sauce .sco-in{position:relative;height:76px}
.w-sauce .sco-bar{position:absolute;left:0;right:0;top:24px;height:8px;background:repeating-linear-gradient(90deg,rgba(36,16,8,.28) 0 1px,transparent 1px 10%),rgba(36,16,8,.08)}
.w-sauce .sco-bar i{position:absolute;left:0;top:0;bottom:0;background:var(--lv);transition:width .5s cubic-bezier(.2,.8,.2,1),background-color .4s}
.w-sauce .sco-mk{position:absolute;top:0;width:0;transform:translateX(-50%);transition:left .5s cubic-bezier(.2,.8,.2,1)}
.w-sauce .sco-mk b{display:block;transform:translateX(-50%);font:900 10px 'Schibsted Grotesk';letter-spacing:.12em;text-transform:uppercase;white-space:nowrap;color:var(--lv)}
.w-sauce .sco-mk b::after{content:"";display:block;width:0;height:0;margin:2px auto 0;border:5px solid transparent;border-top:6px solid var(--lv);border-bottom:0}
.w-sauce .sco-t{position:absolute;font:500 10.5px/1.2 'Schibsted Grotesk';color:var(--mute);white-space:nowrap;transform:translateX(-50%)}
.w-sauce .sco-t::before{content:"";position:absolute;left:50%;width:1px;height:6px;background:rgba(36,16,8,.4)}
.w-sauce .sco-t.d1{top:42px}.w-sauce .sco-t.d1::before{top:-9px;height:7px}
.w-sauce .sco-t.d2{top:60px}.w-sauce .sco-t.d2::before{top:-27px;height:25px}
.w-sauce .sco-t.l{transform:none}.w-sauce .sco-t.l::before{left:0}
.w-sauce .sco-t.r{transform:translateX(-100%)}.w-sauce .sco-t.r::before{left:auto;right:0}
.w-sauce .sco p{margin:8px 0 0;font-size:12px;color:var(--mute)}
.w-sauce .lab{display:grid;grid-template-columns:auto auto auto minmax(0,1fr);align-items:end;gap:14px 26px;padding:20px clamp(18px,3vw,44px) 22px;border-bottom:2px solid var(--ink);background:#e9dcc8}
.w-sauce .lab>b{grid-column:1/4;grid-row:1;align-self:center;font:900 10.5px/1.5 'Schibsted Grotesk';letter-spacing:.18em;text-transform:uppercase}
.w-sauce .lab>b span{display:block;font-weight:500;letter-spacing:.06em;color:var(--mute)}
.w-sauce .lab .ctl{margin:0;min-width:0}
.w-sauce .lab .ctl-l{display:block;margin-bottom:7px;font:900 10px 'Schibsted Grotesk';letter-spacing:.16em;text-transform:uppercase;color:var(--mute)}
.w-sauce .lab .opts{display:flex;flex-wrap:wrap;gap:0;width:max-content;max-width:100%;border:1.5px solid var(--ink)}
.w-sauce .lab .opts button{min-height:38px;padding:0 12px;border:0;border-left:1.5px solid var(--ink);background:transparent;color:var(--ink);font:700 12.5px 'Schibsted Grotesk';cursor:pointer;white-space:nowrap}
.w-sauce .lab .opts button:first-child{border-left:0}
.w-sauce .lab .opts button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
.w-sauce .meter{grid-column:4;grid-row:1/span 2;align-self:center;min-width:0;padding-left:26px;border-left:1px solid var(--line)}
.w-sauce .lab .ctl{grid-row:2}
.w-sauce .meter small{display:block;font:500 11.5px/1.35 'Schibsted Grotesk';color:var(--mute)}
.w-sauce .meter .mv{display:flex;align-items:center;gap:14px;margin:2px 0}
.w-sauce .meter b{flex:none;font:800 italic 40px/1 'Bodoni Moda';color:var(--red)}
.w-sauce .meter .bar{position:relative;flex:1;height:4px;background:rgba(36,16,8,.14)}
.w-sauce .meter .bar i{position:absolute;left:0;top:0;bottom:0;background:var(--red);transition:width .8s cubic-bezier(.2,.8,.2,1)}
.w-sauce .meter .bar em{position:absolute;top:-5px;bottom:-5px;width:2px;background:var(--ink)}
.w-sauce .sec{padding:clamp(48px,6vw,96px) clamp(18px,3vw,44px);border-bottom:2px solid var(--ink)}
.w-sauce h5.big{font:800 clamp(40px,4.6vw,76px)/.95 'Bodoni Moda';letter-spacing:-.02em;margin:0 0 26px;text-wrap:balance}
.w-sauce h5.big em{color:var(--red)}
.w-sauce .made ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--ink)}
.w-sauce .made li{padding:22px 24px 4px 0}
.w-sauce .made li+li{padding-left:24px;border-left:1px solid var(--line)}
.w-sauce .made li b{display:block;font:500 italic 40px/1 'Bodoni Moda';color:var(--red);margin-bottom:12px}
.w-sauce .made li strong{display:block;font:900 13px 'Schibsted Grotesk';letter-spacing:.12em;text-transform:uppercase;margin-bottom:6px}
.w-sauce .made li span{color:#4b3328;font-size:14.5px}
.w-sauce .trio{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(24px,5vw,80px);align-items:center;background:var(--ink);color:var(--paper)}
.w-sauce .trio .kick{color:#ff7a4d}
.w-sauce .trio h5.big em{color:#ff7a4d}
.w-sauce .trio p{margin:0 0 22px;max-width:28em;color:#d9c8b5}
.w-sauce .trio .pr{font-size:34px;margin:0 0 18px;display:block}.w-sauce .trio .tps{font:500 13px 'Schibsted Grotesk';color:#d9c8b5}.w-sauce .trio .pr s{color:#a48b7a}
.w-sauce .trio .go{background:var(--red);color:#fff6ea}.w-sauce .trio .go:hover{background:#e0461f}
.w-sauce .bots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(10px,2vw,26px);align-items:start}
.w-sauce .bots figure{margin:0;text-align:center}
.w-sauce .bots svg{display:block;width:min(100%,120px);height:auto;margin:0 auto 12px}
.w-sauce .bots figcaption{font:700 11px/1.4 'Schibsted Grotesk';letter-spacing:.12em;text-transform:uppercase;color:#d9c8b5}
.w-sauce .bots figcaption b{display:block;font:800 italic 20px/1.1 'Bodoni Moda';letter-spacing:0;text-transform:none;color:#fff6ea;margin-bottom:2px}
.w-sauce .burn{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:24px;background:var(--red);color:#fff6ea;border-bottom:0}
.w-sauce .burn h5{margin:0;font:800 italic clamp(64px,9vw,150px)/.86 'Bodoni Moda';letter-spacing:-.03em}
.w-sauce .burn .go{background:#fff6ea;color:var(--ink)}.w-sauce .burn .go:hover{background:var(--ink);color:#fff6ea}
.w-sauce .ft{display:flex;flex-wrap:wrap;align-items:center;gap:12px 28px;padding:24px clamp(18px,3vw,44px) 28px;font:700 11px 'Schibsted Grotesk';letter-spacing:.14em;text-transform:uppercase;color:var(--mute)}
.w-sauce .ft span:last-child{margin-right:clamp(0px,14vw,210px)}
.w-sauce .vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@container (max-width:1060px){.w-sauce .lab{grid-template-columns:repeat(3,auto)}.w-sauce .lab>b{grid-column:1/-1}.w-sauce .lab .ctl{grid-row:auto}.w-sauce .meter{grid-column:1/-1;grid-row:auto;padding:14px 0 0;border-left:0;border-top:1px solid var(--line)}}
@container (max-width:1000px){
 .w-sauce .hero{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}
 .w-sauce .bot{grid-column:1/-1;grid-row:1;border:0;border-bottom:2px solid var(--ink);min-height:0;height:clamp(420px,70vw,560px)}
 .w-sauce .pitch{border-right:1px solid var(--line)}
 .w-sauce .lab{grid-template-columns:1fr 1fr}
 .w-sauce .trio{grid-template-columns:1fr}
}
@container (max-width:700px){
 .w-sauce{font-size:15px}
 .w-sauce>.hd{grid-template-columns:1fr;justify-items:center;padding:14px 16px}
 .w-sauce>.hd nav{display:none}
 .w-sauce>.hd .lg svg{height:36px}
 .w-sauce .mast{justify-content:center;text-align:center;padding:8px 16px}.w-sauce .mast span+span{display:none}
 .w-sauce .hero{grid-template-columns:1fr}
 .w-sauce .bot{height:420px}
 .w-sauce .pitch{border-right:0;border-bottom:1px solid var(--line);padding:26px 18px}
 .w-sauce .heat{padding:26px 18px 30px}
 .w-sauce h4{font-size:52px}
 .w-sauce .lab{grid-template-columns:1fr;padding:20px 18px}
 .w-sauce .lab .opts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));width:auto}
 .w-sauce .lab .opts button{min-height:46px;padding:4px 8px;font-size:12px;line-height:1.2;white-space:normal}
 .w-sauce .trio .tps{display:block;margin-top:6px}
 .w-sauce .sec{padding:48px 18px}
 .w-sauce .made ol{grid-template-columns:1fr}.w-sauce .made li,.w-sauce .made li+li{padding:20px 0;border-left:0;border-bottom:1px solid var(--line)}
 .w-sauce .ft span:last-child{margin:0}
}`,
  mount(root, c) {
    const ARW = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M1 7h11M8 2.5L12.5 7 8 11.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>';
    root.insertAdjacentHTML('beforeend', `<header class="hd" data-hd><nav aria-hidden="true"><span>Sauces</span><span>Bundles</span><span>Stockists</span></nav><span class="lg" data-logo>${LG_sauce}</span><nav class="r" aria-hidden="true"><span>Our story</span><span>Cart (0)</span></nav></header>
<p class="mast"><span>No. 05 · The heat issue</span><span>Small batch · Fermented 30 days · Bottled by hand</span></p>
<div class="in">
 <section class="hero">
  <div class="pitch"><span class="kick">Small-batch hot sauce</span><h4 class="hl"></h4><p class="sub">Five fermented sauces, from a gentle green to a reaper that means it. Pick your heat and watch the bottle change.</p>
   <div class="buy"><button type="button" class="go">Add to cart ${ARW}</button><span class="pr">$12</span></div><p class="ofl"></p><p class="fine">5 fl oz bottles. Wax-dipped by hand, so no two drips match.</p></div>
  <div class="bot"></div>
  <div class="heat"><div class="hctl"></div><p class="lvn"></p><p class="lvp"></p><p class="lvd"></p><div class="dots" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
   <div class="sco"><h5>Where it sits on the Scoville scale</h5><div class="sco-in" aria-hidden="true"><div class="sco-bar"><i></i></div><span class="sco-mk"><b>Ours</b></span>${REF.map(([n, s, k]) => `<span class="sco-t ${k}" style="left:${SX(s)}%">${n}</span>`).join('')}</div><p class="shu"></p></div></div>
 </section>
 <section class="lab"><b>Owner view<span>Try a variant · sample</span></b><div class="ctrls" style="display:contents"></div>
  <div class="meter"><small>Sample: visitors who add to cart</small><div class="mv"><b class="mval">0%</b><div class="bar"><i></i><em></em></div></div><small class="dl"></small></div></section>
 <section class="sec made"><span class="kick">How it's made</span><h5 class="big">Grown hot. <em>Aged slow.</em></h5>
  <ol><li><b>I.</b><strong>Grown hot</strong><span>Peppers from small farms, picked ripe and trucked in within a day.</span></li><li><b>II.</b><strong>Fermented slow</strong><span>Thirty days in crocks with salt and garlic, for depth that plain heat can't fake.</span></li><li><b>III.</b><strong>Bottled by hand</strong><span>Every bottle is dipped in red wax, so no two drips are the same.</span></li></ol></section>
 <section class="sec trio"><div><span class="kick">The bundle</span><h5 class="big">The Inferno <em>Trio.</em></h5><p class="tl"></p><span class="pr tp"></span><button type="button" class="go">Feel the burn ${ARW}</button></div>
  <div class="bots">${[[LV[0].col, 'Garden', 'Garden Party', 'Mild'], [LV[2].col, 'Scorched', 'Scorched', 'Hot'], [LV[4].col, 'Last Rites', 'Last Rites', 'Extreme']].map(([col, w, n, k]) => `<figure>${miniBottle(col, w)}<figcaption><b>${n}</b>${k}</figcaption></figure>`).join('')}</div></section>
 <section class="sec burn"><h5>Feel the burn.</h5><button type="button" class="go">Shop all five sauces ${ARW}</button></section>
 <footer class="ft"><span>Diablo Drip Hot Sauce</span><span>Sauces · Bundles · Stockists</span><span>Handle with care</span></footer>
</div><span class="vh" role="status"></span>`);

    const heat = c.range({ label: 'Pick your heat', min: 0, max: 100, value: 50, out: v => '≈ ' + shu(v).toLocaleString('en-US') + ' SHU' });
    $(root, '.hctl').append(heat.el);
    const hl = c.chips({ label: 'Headline', options: Object.entries(HL).map(([k, v]) => [k, v[1]]), value: 'dare' });
    const of = c.chips({ label: 'Offer', options: Object.entries(OF).map(([k, v]) => [k, v.chip]), value: 'bundle' });
    const hero = c.chips({ label: 'Hero shot', options: Object.entries(HERO), value: 'bottle' });
    $(root, '.ctrls').append(hl.el, of.el, hero.el);
    $(root, '.meter .bar em').style.left = (BASE / 7 * 100) + '%';

    let scene = null, dead = false, lastLv = -1;
    const say = t => { $(root, '[role=status]').textContent = t; };
    function heatUI(quiet) {
      const v = heat.get(), i = lvOf(v), L = LV[i], s = shu(v);
      root.style.setProperty('--lv', L.col); heat.el.style.setProperty('--p', v + '%');
      $(root, '.lvn').textContent = L.n; $(root, '.lvp').textContent = L.p; $(root, '.lvd').textContent = L.note;
      root.querySelectorAll('.dots i').forEach((d, k) => d.classList.toggle('on', k <= i));
      $(root, '.sco-bar i').style.width = SX(s) + '%'; $(root, '.sco-mk').style.left = SX(s) + '%';
      $(root, '.shu').textContent = `About ${s.toLocaleString('en-US')} Scoville heat units. A sample estimate.`;
      if (i !== lastLv && !quiet) say(`Heat level ${i + 1} of 5: ${L.n}, ${L.p}.`); lastLv = i;
      scene && scene.heat(v / 100, i);
      const fb = $(root, '.bot .fb'); if (fb) fb.querySelector('.bd').setAttribute('fill', L.col);
    }
    function render() {
      const H = HL[hl.get()], O = OF[of.get()];
      const h4 = $(root, '.hl'); if (h4.innerHTML !== H[0]) { if (!c.reduce && h4.innerHTML) { h4.style.opacity = 0; setTimeout(() => { h4.innerHTML = H[0]; h4.style.opacity = 1; }, 220); } else h4.innerHTML = H[0]; }
      $(root, '.ofl').textContent = O.line; $(root, '.tl').textContent = `Garden Party, Scorched and Last Rites: a mild, a hot and a dare. ${O.line}`; $(root, '.tp').innerHTML = O.price + ` <small class="tps">· ${O.pl}</small>`;
      const v = BASE + LIFT.hl[hl.get()] + LIFT.of[of.get()] + LIFT.hero[hero.get()], d = v - BASE;
      c.tween($(root, '.mval'), v, x => x.toFixed(1) + '%'); $(root, '.meter .bar i').style.width = (v / 7 * 100) + '%';
      $(root, '.dl').textContent = Math.abs(d) < .05 ? 'The original page. Sample numbers, not a forecast.' : `${d > 0 ? '+' : '−'}${Math.abs(d).toFixed(1)} pts vs. the original page. Sample numbers.`;
      scene && scene.hero(hero.get());
    }
    heat.on(() => heatUI()); [hl, of, hero].forEach(x => x.on(render));
    root.querySelectorAll('.go').forEach(b => b.addEventListener('click', () => c.tryIt('Landing page')));

    const host = $(root, '.bot');
    const noGL = () => host.insertAdjacentHTML('beforeend', `<svg class="fb" viewBox="0 0 120 320" aria-hidden="true"><path d="M48 40h24v30c22 16 30 34 30 60v160q0 16-16 16H34q-16 0-16-16V130c0-26 8-44 30-60z" class="bd" fill="${LV[lvOf(heat.get())].col}"/><path d="M44 8h32v36H44z" fill="#7e1012"/><path d="M44 40q2 18 6 4q4 22 8 2q5 16 10 0q4 18 8-2z" fill="#7e1012"/><rect x="18" y="168" width="84" height="84" fill="#f3e9d8"/><text x="60" y="206" text-anchor="middle" font-family="Bodoni Moda,serif" font-style="italic" font-weight="800" font-size="17" fill="#241008">Diablo</text><text x="60" y="228" text-anchor="middle" font-family="Bodoni Moda,serif" font-style="italic" font-weight="800" font-size="17" fill="#241008">Drip</text></svg>`);
    if (!hasGL()) noGL(); else import('/vendor/three.module.min.js').then(THREE => {
      if (dead) return;
      try { scene = build(THREE, host, c); }
      catch (e) { scene = null; noGL(); return; }
      scene.hero(hero.get(), true); scene.heat(heat.get() / 100, lvOf(heat.get()), true);
    }).catch(() => noGL());
    heatUI(true); render();
    return { destroy() { dead = true; scene && scene.dispose(); scene = null; } };
  }
};

/* ---------- peppers, grown from a bent tube ---------- */
const PEP = {
  jalapeno: { len: 1.05, r: .19, bend: .14, taper: .25, tip: .82, wr: 0, lobes: 0, color: 0x3d6a1f, rough: .3, coat: 1, stem: 0x5d7a2e },
  chipotle: { len: .82, r: .13, bend: .08, taper: .45, tip: .78, wr: .2, lobes: 0, color: 0x5b2412, rough: .75, coat: .1, stem: 0x6b5030 },
  habanero: { len: .5, r: .2, bend: .03, taper: 0, tip: .6, wr: .03, lobes: .12, lantern: 1, color: 0xf07413, rough: .28, coat: 1, stem: 0x5d7a2e },
  ghost: { len: .82, r: .14, bend: .16, taper: .6, tip: .7, wr: .16, lobes: .05, color: 0xc0190f, rough: .32, coat: .9, stem: 0x587428 },
  reaper: { len: .58, r: .19, bend: .1, taper: .35, tip: .55, wr: .2, lobes: .08, tail: 1, color: 0x8c0a0e, rough: .3, coat: 1, stem: 0x587428 }
};
function pepperGeo(THREE, o) {
  const N = 56, Mr = 30, pos = [], idx = [], L = o.len;
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    // profile: a quick shoulder at the stem, a taper, a rounded tip (a lantern for habaneros, a stinger for reapers)
    let r = o.lantern ? Math.pow(Math.sin(Math.PI * Math.min(1, t * 1.02)), .55) * (1 - .25 * Math.exp(-Math.pow((1 - t) / .12, 2)))
      : Math.pow(Math.sin(Math.min(1, t / .14) * Math.PI / 2), .7) * (1 - o.taper * t) * (t > o.tip ? Math.sqrt(Math.max(0, 1 - Math.pow((t - o.tip) / (1 - o.tip), 2))) : 1);
    if (o.tail && t > .78) r = Math.max(r, .0) * 1, r *= 1 - (t - .78) / .22 * .55;
    r *= o.r;
    // spine: along x, bowed in z, the tip curling up a little (more for the reaper's tail)
    const x = t * L - L / 2, z = o.bend * Math.sin(Math.PI * t) * L, y = (o.tail ? Math.pow(Math.max(0, t - .75) / .25, 2) * .12 : 0) + Math.pow(t, 3) * .03;
    const dx = L, dz = o.bend * Math.PI * Math.cos(Math.PI * t) * L, l = Math.hypot(dx, dz), nx = -dz / l, nz = dx / l;
    for (let j = 0; j <= Mr; j++) {
      const a = j / Mr * Math.PI * 2;
      const wr = o.wr * (Math.sin(a * 5 + t * 19) * .5 + Math.sin(a * 9 - t * 27) * .3 + Math.sin(t * 43 + a * 2) * .2) * Math.sin(Math.PI * t);
      const k = r * (1 + o.lobes * Math.cos(a * 4) * Math.sin(Math.PI * t) + wr);
      pos.push(x + nx * Math.cos(a) * k, y + Math.sin(a) * k, z + nz * Math.cos(a) * k);
    }
  }
  for (let i = 0; i < N; i++) for (let j = 0; j < Mr; j++) { const a = i * (Mr + 1) + j, b = a + Mr + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g;
}

/* ---------- the 3D set ---------- */
function build(THREE, host, c) {
  const V3 = THREE.Vector3, reduce = c.reduce, R = rnd(13), texs = [];
  const canvas = document.createElement('canvas'); canvas.className = 's3d'; canvas.setAttribute('aria-hidden', 'true');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });  // throws without WebGL; the shimmer pass does the anti-aliasing
  host.prepend(canvas);
  const DPR = Math.min(devicePixelRatio, 1.75);
  renderer.setPixelRatio(DPR); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1;
  const scene = new THREE.Scene();
  scene.environment = studioEnv(THREE, renderer, [{ p: [-6, 4, 5], s: [5, 6], i: 5 }, { p: [6, 3, 3], s: [1.2, 7], i: 3.5 }, { p: [0, 8, 2], s: [8, 2], i: 2 }, { p: [2, 2, -6], s: [3, 4], i: 2.5, c: 0xffb08a }], 0x2a2220);
  scene.environmentIntensity = .85;
  const cam = new THREE.PerspectiveCamera(24, 1, .1, 80);

  // the set: seamless paper in the heat's color
  const paperT = makeTex(THREE, 512, 512, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${R() > .5 ? '255,255,255' : '120,110,100'},${R() * .06})`; g.fillRect(R() * w, R() * h, 2, 2); } }, texs);
  paperT.wrapS = paperT.wrapT = THREE.RepeatWrapping; paperT.repeat.set(5, 5);
  const setM = new THREE.MeshStandardMaterial({ color: 0xe6955a, map: paperT, roughness: .92 });
  const set = new THREE.Mesh(sweepGeo(THREE, { w: 26, front: 7, back: -2.2, r: 2.4, wall: 12 }), setM); set.receiveShadow = true; scene.add(set);

  // label, painted in the brand's fonts for the current heat
  const LW = 1224, LH = 600, label = makeTex(THREE, LW, LH, () => {}, texs);
  let lvShown = -1;
  const track = (g, px) => { if ('letterSpacing' in g) g.letterSpacing = px + 'px'; };
  function paintLabel(i) {
    const L = LV[i], g = label.image.getContext('2d'), w = LW, h = LH, cx = w / 2;
    g.fillStyle = '#f3e9d8'; g.fillRect(0, 0, w, h); for (let k = 0; k < 4000; k++) { g.fillStyle = `rgba(90,60,40,${R() * .05})`; g.fillRect(R() * w, R() * h, 1.5, 1.5); }
    g.fillStyle = L.col; g.fillRect(0, 0, w, 150); g.fillRect(0, h - 64, w, 64);
    g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = '#f7eedf';
    g.font = 'italic 800 92px "Bodoni Moda", serif'; g.fillText('Diablo Drip', cx, 112);
    g.fillStyle = '#241008'; track(g, 6); g.font = '900 22px "Schibsted Grotesk", sans-serif'; g.fillText('SMALL-BATCH HOT SAUCE', cx, 204); track(g, 0);
    g.fillStyle = L.col; g.font = 'italic 800 104px "Bodoni Moda", serif'; g.fillText(L.n, cx, 330);
    g.fillStyle = '#241008'; g.font = '500 30px "Schibsted Grotesk", sans-serif'; g.fillText(L.p, cx, 384);
    for (let k = 0; k < 5; k++) { g.fillStyle = k <= i ? L.col : 'rgba(36,16,8,.15)'; g.fillRect(cx - 150 + k * 62, 420, 52, 12); }
    track(g, 4); g.font = '700 20px "Schibsted Grotesk", sans-serif'; g.fillStyle = '#241008'; g.fillText(`HEAT ${i + 1} OF 5`, cx, 478); track(g, 0);
    g.fillStyle = '#f7eedf'; track(g, 5); g.font = '700 22px "Schibsted Grotesk", sans-serif'; g.fillText('5 FL OZ · 148 ML · FERMENTED', cx, h - 24); track(g, 0);
    label.needsUpdate = true; lvShown = i;
  }
  const neckPaint = (g, w, h) => { g.fillStyle = '#f3e9d8'; g.fillRect(0, 0, w, h); g.fillStyle = '#8e0f12'; g.fillRect(0, 0, w, 5); g.fillRect(0, h - 5, w, 5); g.fillStyle = '#241008'; g.textAlign = 'center'; track(g, 6); g.font = 'italic 800 34px "Bodoni Moda", serif'; g.fillText('Diablo Drip  ·  Diablo Drip  ·', w / 2, 45); track(g, 0); };
  const neckT = makeTex(THREE, 512, 64, neckPaint, texs);
  neckT.wrapS = THREE.RepeatWrapping;

  const P = o => new THREE.MeshPhysicalMaterial(o), M = o => new THREE.MeshStandardMaterial(o), v2 = a => a.map(([x, y]) => new THREE.Vector2(x, y));
  const bottle = new THREE.Group(); scene.add(bottle);
  const glassM = P({ color: 0xffffff, transmission: 1, thickness: .3, ior: 1.5, roughness: .03, specularIntensity: 1, envMapIntensity: 1.3 });
  const OUT = [[0, 0], [.36, 0], [.4, .02], [.42, .07], [.42, 1.05], [.41, 1.13], [.37, 1.22], [.29, 1.32], [.2, 1.42], [.15, 1.52], [.13, 1.62], [.125, 1.75], [.125, 2.1], [.142, 2.12], [.142, 2.17], [.12, 2.19]];
  const glass = new THREE.Mesh(new THREE.LatheGeometry(v2(OUT), 112), glassM); bottle.add(glass);
  const sauceM = P({ color: 0xd4501a, roughness: .22, clearcoat: .7, emissive: 0xd4501a, emissiveIntensity: .06 });
  const IN = OUT.filter(p => p[1] > .04 && p[1] <= 1.93).map(([r, y]) => [Math.max(0, r - .02), y]);
  const sauceMesh = new THREE.Mesh(new THREE.LatheGeometry(v2([[0, .045], ...IN, [.105, 1.93], [0, 1.93]]), 96), sauceM); sauceMesh.castShadow = true; bottle.add(sauceMesh);
  const LA = 3.6, labelM = P({ map: label, roughness: .32, clearcoat: 1, clearcoatRoughness: .06 });
  const lab = new THREE.Mesh(new THREE.CylinderGeometry(.425, .425, .78, 112, 1, true, -LA / 2, LA), labelM); lab.position.y = .58; lab.castShadow = true; bottle.add(lab);
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(.129, .129, .14, 64, 1, true), P({ map: neckT, roughness: .35, clearcoat: 1 })); neck.position.y = 1.83; bottle.add(neck);
  // the wax cap and its drips: each dipped by hand, so lengths vary
  const wax = P({ color: 0x8e0f12, roughness: .38, clearcoat: 1, clearcoatRoughness: .12, sheen: .3, sheenColor: new THREE.Color(0xff6a4a) });
  const cap = new THREE.Mesh(new THREE.LatheGeometry(v2([[.12, 1.99], [.158, 2.0], [.168, 2.06], [.166, 2.28], [.155, 2.33], [.11, 2.36], [0, 2.366]]), 80), wax); cap.castShadow = true; bottle.add(cap);
  const collar = new THREE.Mesh(new THREE.TorusGeometry(.15, .03, 16, 80), wax); collar.rotation.x = Math.PI / 2; collar.position.y = 2.01; bottle.add(collar);
  const dripG = []; [[.3, .26], [1.25, .12], [2.1, .34], [2.9, .18], [3.8, .4], [4.7, .14], [5.5, .22]].forEach(([a, len]) => {
    const g = new THREE.CapsuleGeometry(.032 + len * .02, len, 6, 14); g.translate(0, -len / 2, 0); dripG.push(g);
    const d = new THREE.Mesh(g, wax); const rr = .131; d.position.set(Math.sin(a) * rr, 2.02, Math.cos(a) * rr); d.scale.set(1, 1, .62); d.rotation.y = a; d.castShadow = true; bottle.add(d);
  });
  [glass].forEach(m => m.renderOrder = 1);

  // peppers: one at the foot of the bottle, or a harvest scattered around it
  const SPOTS = [[-.82, .72, .5], [.86, .5, -2.5], [-.78, -.62, .25], [.42, 1.3, 2.7], [1.0, -.5, -1.15], [-.3, 1.5, 1.65], [-1.25, .1, -.75]];
  const peps = []; let pepKey = '', pepGeo = null, pepMat = null, stemMat = null, stemGeo = null, calGeo = null;
  function makePeppers(key) {
    if (key === pepKey) return; pepKey = key; const o = PEP[key];
    peps.forEach(p => scene.remove(p.g)); peps.length = 0;
    pepGeo && pepGeo.dispose(); pepMat && pepMat.dispose(); stemMat && stemMat.dispose(); stemGeo && stemGeo.dispose(); calGeo && calGeo.dispose();
    pepGeo = pepperGeo(THREE, o); pepMat = P({ color: o.color, roughness: o.rough, clearcoat: o.coat, clearcoatRoughness: .1 }); stemMat = M({ color: o.stem, roughness: .7 });
    stemGeo = new THREE.CylinderGeometry(.025, .035, .22, 10); stemGeo.rotateZ(Math.PI / 2 - .5); stemGeo.translate(-.09, .05, 0);
    calGeo = new THREE.SphereGeometry(o.r * .52, 16, 10, 0, Math.PI * 2, 0, Math.PI / 2.6); calGeo.rotateZ(Math.PI / 2); calGeo.scale(.4, 1, 1);
    SPOTS.forEach(([x, z, ry], i) => {
      const g = new THREE.Group(), m = new THREE.Mesh(pepGeo, pepMat), s = new THREE.Mesh(stemGeo, stemMat), cl = new THREE.Mesh(calGeo, stemMat);
      m.castShadow = s.castShadow = true; m.receiveShadow = true; s.position.x = -o.len / 2 - .02; cl.position.x = -o.len / 2 + .01; g.add(m, s, cl);
      const sc = 1.12 + (i * .37 % 1) * .22; g.scale.setScalar(sc); g.position.set(x, o.r * sc * (o.lantern ? 1 : .95), z); g.rotation.y = ry; g.rotation.x = (i % 2 ? .25 : -.2);
      g.userData.k = 0; scene.add(g); peps.push({ g, sc, i });
    });
  }

  // light: a big soft key from the left, a fill, and a rim from behind that runs hotter as the heat goes up
  scene.add(new THREE.HemisphereLight(0xfff6ee, 0x6a4a3a, .5));
  const key = new THREE.DirectionalLight(0xfff3e6, 2.4); key.position.set(-4.5, 6.5, 5); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); Object.assign(key.shadow.camera, { left: -3, right: 3, top: 4, bottom: -2, near: 1, far: 20 }); key.shadow.bias = -.0005; key.shadow.normalBias = .02; key.shadow.radius = 4; scene.add(key);
  const fill = new THREE.DirectionalLight(0xffeee0, .55); fill.position.set(5, 2.5, 4); scene.add(fill);
  const rim = new THREE.SpotLight(0xffffff, 2, 0, .6, .8, 0); rim.position.set(3.2, 4.2, -4.5); rim.target.position.set(0, 1.1, 0); scene.add(rim, rim.target);

  // heat shimmer: the frame is drawn off screen, then warped by a rising noise field on the way out
  const rt = new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 });
  const post = new THREE.ShaderMaterial({
    uniforms: { tScene: { value: rt.texture }, uTime: { value: 0 }, uHeat: { value: 0 }, uAspect: { value: 1 } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }',
    fragmentShader: `uniform sampler2D tScene; uniform float uTime, uHeat, uAspect; varying vec2 vUv;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float noise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f);
        return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
      void main(){
        // cells are tall and thin and drift upward, like air over a hot pan; the warp fades out toward the floor
        vec2 p = vec2(vUv.x * 9. * uAspect, vUv.y * 3.2 - uTime * .6);
        vec2 d = vec2(noise(p) - .5, noise(p * 1.9 + 7.31) - .5) + .5 * vec2(noise(p * 2.7 + 3.1) - .5, 0.);
        float m = smoothstep(.2, .62, vUv.y) * uHeat;
        gl_FragColor = texture2D(tScene, vUv + d * vec2(.0055, .0032) * m);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
    depthTest: false, depthWrite: false
  });
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), post); quad.frustumCulled = false; const postScene = new THREE.Scene(); postScene.add(quad); const postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

  /* ---------- states ---------- */
  const SHOTS = { bottle: { cam: [.12, .1, 8.2, 1.12], n: 1 }, harvest: { cam: [-.2, .2, 9.4, .95], n: 7 }, close: { cam: [.38, .05, 6.3, 1.24], n: 1 } };
  const S = { az: .12, el: .1, dist: 8.2, ty: 1.12, heat: .5 }, T = { ...S }, backC = new THREE.Color(0xe6955a), backT = backC.clone(), sauceC = new THREE.Color(0xd4501a), sauceT = sauceC.clone(), rimC = new THREE.Color(), tmp = new THREE.Color();
  let snap = true, nPep = 1, lvNow = 2, swap = 0;  // swap: 1 -> 0 as the new peppers grow in
  function hero(k, now) { const H = SHOTS[k] || SHOTS.bottle; [T.az, T.el, T.dist, T.ty] = H.cam; nPep = H.n; if (now || reduce) snap = true; kick(); }
  function heat(h, i, now) {
    T.heat = h; const L = LV[i];
    // the set color follows the heat continuously, between the five sauces' backdrops
    const f = h * 4, a = Math.min(3, Math.floor(f)); backT.set(LV[a].back).lerp(tmp.set(LV[a + 1].back), f - a); sauceT.set(L.sauce);
    if (i !== lvNow || !pepKey) { lvNow = i; if (lvShown !== i) paintLabel(i); if (!pepKey || reduce || now) makePeppers(L.pep); else swap = 1; }
    if (now || reduce) snap = true; kick();
  }

  let W0 = 1, H0 = 1;
  function size() { const r = host.getBoundingClientRect(); W0 = Math.max(1, r.width); H0 = Math.max(1, r.height); renderer.setSize(W0, H0, false); rt.setSize(Math.round(W0 * DPR), Math.round(H0 * DPR)); cam.aspect = W0 / H0; cam.updateProjectionMatrix(); post.uniforms.uAspect.value = cam.aspect; kick(); }
  const ro = new ResizeObserver(size); ro.observe(host);

  /* ---------- render on demand: the shimmer runs at ~30 fps while it's hot, nothing runs off screen ---------- */
  let raf = 0, last = 0, lastDraw = 0, visible = true, dead = false;
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) kick(); }); io.observe(canvas);
  function kick() { if (!raf && !dead) raf = requestAnimationFrame(frame); }
  const tgt = new V3();
  function frame(ms) {
    raf = 0; if (dead || !visible) return;
    const now = ms / 1000, dt = Math.min(.1, last ? now - last : .016); last = now; let busy = false;
    for (const k of ['az', 'el', 'dist', 'ty', 'heat']) { S[k] = snap ? T[k] : damp(S[k], T[k], k === 'heat' ? 3 : 1.6, dt); if (Math.abs(S[k] - T[k]) > .001) busy = true; }
    const kc = snap ? 1 : 1 - Math.exp(-dt * 3); backC.lerp(backT, kc); sauceC.lerp(sauceT, kc); snap = false;
    if (Math.abs(backC.r - backT.r) + Math.abs(backC.g - backT.g) + Math.abs(backC.b - backT.b) > .002) busy = true;
    setM.color.copy(backC); sauceM.color.copy(sauceC); sauceM.emissive.copy(sauceC); host.style.backgroundColor = '#' + backC.getHexString();
    // the rim warms from white to chili as the heat climbs; it never glows, it just lights the edges hotter
    rimC.setRGB(1, 1 - S.heat * .45, 1 - S.heat * .75); rim.color.copy(rimC); rim.intensity = 1.6 + S.heat * 2.2;
    key.intensity = 2.5 - S.heat * .5;
    // peppers: on a swap the old ones shrink away, then the new variety grows in; the shot decides how many show
    if (swap > 0) { swap = Math.max(-1, swap - dt * 2.6); if (swap <= 0 && swap > -1) { makePeppers(LV[lvNow].pep); swap = -1; } busy = true; }
    peps.forEach(p => { const want = p.i < nPep ? 1 : 0, k0 = p.g.userData.k, k1 = reduce ? want : damp(k0, swap > 0 ? 0 : want, 6, dt); p.g.userData.k = k1; if (Math.abs(k1 - want) > .004) busy = true; p.g.scale.setScalar(p.sc * Math.max(.001, k1)); p.g.visible = k1 > .01; });
    if (swap === -1) swap = 0;
    const a = S.az + (reduce ? 0 : Math.sin(now * .23) * .03), e = S.el, d = S.dist * (cam.aspect < .7 ? .7 / cam.aspect : 1);
    tgt.set(0, S.ty, 0); cam.position.set(Math.sin(a) * Math.cos(e) * d, S.ty + Math.sin(e) * d, Math.cos(a) * Math.cos(e) * d); cam.lookAt(tgt);
    const hot = !reduce && S.heat > .04;
    post.uniforms.uTime.value = reduce ? 0 : now; post.uniforms.uHeat.value = reduce ? 0 : Math.pow(S.heat, 1.4);
    if (busy || ms - lastDraw > 32 || reduce) { renderer.setRenderTarget(rt); renderer.render(scene, cam); renderer.setRenderTarget(null); renderer.render(postScene, postCam); lastDraw = ms; }
    if (busy || hot || !reduce) kick();
  }
  // the label is painted in the brand's fonts: repaint once they've loaded
  Promise.all(['italic 800 40px "Bodoni Moda"', '900 20px "Schibsted Grotesk"', '500 20px "Schibsted Grotesk"', '700 20px "Schibsted Grotesk"'].map(f => document.fonts.load(f))).then(() => {
    if (dead) return; if (lvShown >= 0) paintLabel(lvShown); neckPaint(neckT.image.getContext('2d'), 512, 64); neckT.needsUpdate = true; kick(); }).catch(() => {});
  size();
  return {
    hero, heat,
    dispose() {
      dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
      peps.forEach(p => scene.remove(p.g)); [pepGeo, pepMat, stemMat, stemGeo, calGeo].forEach(x => x && x.dispose());
      disposeAll(scene, [...texs, scene.environment, key.shadow.map, rt, post, quad.geometry]); renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
    }
  };
}
