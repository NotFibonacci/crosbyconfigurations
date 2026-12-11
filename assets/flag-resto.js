// Flagship: Lead dashboard × Ember Kitchen. Tonight's service, drawn as the dining room's floor plan: tables fill as
// parties are seated, dashed rings mark reservations about to arrive, and new bookings drop into open gaps.
// A paper service sheet keeps the night's count; below, the last 7, 30 or 90 days of bookings by channel.
import { $, esc, reduceQ, money, kmoney, int, pct, sample, period, weeks, weekLabels, ratio, liveClock, liveButton, tweener, tips, lineChart, hBars, cols, funnel, segmented, chanToggles, feed, pick, pickChan, rng, sizer } from './dash-kit.js';

const LG_resto = /*logo:resto*/'<svg viewBox="0 0 213.2 42" role="img" aria-label="Ember Kitchen"><circle cx="19" cy="21" r="17.5" fill="none" stroke="#f6eadb" stroke-width="2"/><path d="M19 10.5V31.5M19 11.5H11.5M19 21H13M19 30.5H11.5M19.5 21.5L27.5 11M21.5 19L27.5 31" fill="none" stroke="#f6eadb" stroke-width="2.6" stroke-linecap="square"/><circle cx="19" cy="38.5" r="2.3" fill="#ff8a3d"/><path d="M57 27h-12.4v-.2l.5-.3q.5-.1.6-.4q.2-.3.2-.8v-13.1q0-.5-.2-.8q-.1-.3-.6-.4l-.5-.2v-.3h11.9l.2 3.9h-.3l-1-2.4q-.3-.5-.5-.7q-.3-.3-.8-.3h-4.5v7.2h2.7q.5 0 .8-.2q.2-.3.4-.7l.5-1h.3v4.5h-.3l-.5-1.1q-.2-.4-.4-.7q-.3-.3-.8-.3h-2.7v7.8h5.1q.5 0 .8-.3q.2-.2.4-.7l1-2.3h.3l-.2 3.8m7.4 0h-5.9v-.2l.4-.1q.4-.2.6-.5q.2-.3.2-.8v-7.8q0-.6-.1-.8q-.2-.3-.7-.4l-.4-.1v-.2l4.3-1.5l.2.3l.2 1.7q.9-.8 1.9-1.4q1.1-.6 2.2-.6q1.2 0 2 .5q.7.5 1.1 1.5q.9-.9 2.1-1.5q1.1-.5 2.2-.5q1.8 0 2.6.9q.8.8.8 2.6v7.4q0 .9.9 1.2l.3.1v.2h-5.8v-.2l.3-.1q.5-.2.6-.5q.2-.3.2-.8v-7.6q0-1.1-.3-1.5q-.4-.3-1.2-.3q-.7 0-1.3.2q-.6.3-1.3.9q.1.4.2.9q0 .5 0 1v6.5q0 .9.9 1.2l.2.1v.2h-5.8v-.2l.4-.1q.5-.2.6-.5q.2-.3.2-.8v-7.6q0-1-.3-1.4q-.4-.4-1.3-.4q-.5 0-1.1.2q-.6.3-1.2.9v8.4q0 .9.9 1.2l.2.1v.2m20.7-.6l-.4.9l-4.2-.3v-.2l.2-.1q1-.2 1-1.2v-13.4q0-.6-.2-.8q-.1-.3-.6-.4l-.4-.1v-.2l4.5-1.1l.3.2l-.1 3.5v2.6q.8-.6 1.8-.9q.9-.3 1.9-.3q1.5 0 2.6.7q1.1.6 1.7 2q.6 1.4.6 3.6q0 2.2-.7 3.6q-.7 1.4-1.9 2.2q-1.2.7-2.6.7q-.9 0-1.9-.3q-.9-.2-1.6-.7m2.3.1q.8 0 1.4-.5q.6-.5.9-1.7q.4-1.2.4-3.3q0-2.1-.4-3.3q-.3-1.2-.9-1.6q-.6-.4-1.4-.4q-1.2 0-2.2.6v9.6q.5.3 1 .5q.5.1 1.2.1m13.9-11.9q1.7 0 2.8.7q1.2.6 1.8 1.8q.6 1.1.6 2.6q0 .2 0 .5q-.1.3-.1.5h-7.5q0 2.7 1 3.9q.9 1.2 2.8 1.2q1.2 0 2-.4q.8-.4 1.4-1.2l.3.3q-.8 1.3-2.1 2.1q-1.3.8-3.1.8q-1.7 0-3.1-.8q-1.4-.7-2.2-2.2q-.7-1.4-.7-3.4q0-2 .9-3.5q.9-1.4 2.3-2.1q1.4-.8 2.9-.8m0 .5q-.8 0-1.3.4q-.5.5-.8 1.6q-.3 1.1-.3 3.1h4.3q.2-2.7-.2-3.9q-.5-1.2-1.7-1.2m13 11.9h-6.4v-.2l.3-.1q.5-.2.7-.5q.2-.3.2-.8v-7.8q0-.6-.2-.8q-.2-.3-.7-.4l-.3-.1v-.2l4.3-1.5l.2.3l.2 2.1v.2q.4-.7.9-1.3q.6-.5 1.3-.9q.7-.4 1.4-.4q.9 0 1.4.5q.5.6.5 1.4q0 .8-.5 1.3q-.5.4-1.1.4q-1.1 0-1.9-1v-.1q-.3-.3-.6-.4q-.3 0-.6.3q-.3.3-.4.6q-.2.3-.3.7v7q0 1 .8 1.2l.8.3v.2m16.6 0h-6.3v-.2l.6-.2q.5-.2.6-.5q.2-.3.2-.8v-13.1q0-.5-.2-.8q-.1-.3-.6-.4l-.6-.2v-.3h6.3v.3l-.6.2q-.4.1-.6.4q-.1.3-.1.9v13q0 .5.1.8q.2.3.7.5l.5.2v.2m9.3 0h-6.3v-.2l.3-.1q.5-.2.5-.5q0-.4-.3-.8l-4.8-6.9l6.3-6.4q.4-.4.4-.7q.1-.3-.5-.5l-.4-.1v-.3h3.7v.3l-.7.2q-.5.1-.9.4q-.3.2-.7.6l-4.5 4.6l5.9 8.6q.4.6.7.9q.3.4 1 .6l.3.1v.2m3.9-13.7q-.9 0-1.5-.5q-.6-.6-.6-1.4q0-.8.6-1.4q.6-.5 1.5-.5q.8 0 1.4.5q.6.6.6 1.4q0 .8-.6 1.4q-.6.5-1.4.5m2.9 13.7h-5.9v-.2l.4-.1q.5-.2.6-.5q.2-.3.2-.8v-7.8q0-.6-.2-.8q-.1-.3-.6-.4h-.4v-.3l4.6-1.5l.2.3v3.5v7q0 .5.1.8q.2.3.7.5l.3.1v.2m5.9.4q-1.6 0-2.5-.8q-.8-.8-.8-2.6v-8.5h-1.8v-.3l.6-.1q.8-.1 1.4-.5q.5-.3 1.1-.8l2-2.3h.3l-.1 3.5h2.8v.5h-2.8v9q0 .9.4 1.3q.4.5 1 .5q.5 0 .9-.3q.4-.3.8-.7l.2.2q-.5.9-1.3 1.4q-.9.5-2.2.5m10.6 0q-1.7 0-3.1-.8q-1.3-.7-2.2-2.1q-.8-1.4-.8-3.5q0-2 .9-3.4q.9-1.5 2.4-2.2q1.5-.8 3.3-.8q1.4 0 2.4.5q1 .5 1.5 1.2q.6.8.6 1.6q0 .7-.5 1.1q-.4.4-1.1.4q-.7 0-1.1-.5q-.5-.6-.6-1.4q0-.6.1-1q0-.3 0-.7q-.1-.5-.4-.6q-.2-.1-.5-.1q-1.6 0-2.4 1.3q-.8 1.3-.8 4.2q0 2.5.9 3.9q.9 1.3 2.9 1.3q1.2 0 1.9-.4q.7-.4 1.4-1.3l.2.2q-.6 1.5-1.9 2.3q-1.3.8-3.1.8m12.2-.4h-5.8v-.2l.3-.1q.9-.3.9-1.3v-13.4q0-.5-.2-.7q-.2-.3-.7-.4l-.3-.1v-.2l4.4-1.1l.4.2l-.1 3.5v3.2q.8-.8 1.8-1.3q1.1-.5 2.3-.5q1.6 0 2.6.9q.9 1 .9 2.9v7q0 .5.2.8q.2.3.7.5l.2.1v.2h-5.8v-.2l.3-.1q.9-.3.9-1.3v-7.9q0-1-.4-1.3q-.3-.4-1.1-.4q-.6 0-1.2.2q-.7.2-1.4.8v8.7q0 .9.9 1.2l.2.1v.2m15-12.4q1.6 0 2.8.7q1.1.6 1.7 1.8q.7 1.1.7 2.6q0 .2-.1.5q0 .3-.1.5h-7.4q0 2.7.9 3.9q1 1.2 2.8 1.2q1.3 0 2.1-.4q.7-.4 1.4-1.2l.3.3q-.8 1.3-2.1 2.1q-1.3.8-3.1.8q-1.8 0-3.1-.8q-1.4-.7-2.2-2.2q-.8-1.4-.8-3.4q0-2 .9-3.5q.9-1.4 2.3-2.1q1.5-.8 3-.8m-.1.5q-.7 0-1.2.4q-.5.5-.8 1.6q-.3 1.1-.3 3.1h4.3q.2-2.7-.2-3.9q-.5-1.2-1.8-1.2m12.5 11.9h-5.9v-.2l.4-.1q.9-.3.9-1.3v-7.8q0-.6-.2-.8q-.2-.3-.7-.4l-.4-.1v-.2l4.3-1.5l.3.3l.2 1.5q.8-.8 1.9-1.3q1.1-.5 2.2-.5q1.7 0 2.5.9q.9.9.9 2.8v7.2q0 .9 1 1.2l.2.1v.2h-5.9v-.2l.3-.1q.9-.3.9-1.3v-7.9q0-1.6-1.6-1.6q-1.1 0-2.4 1.1v8.5q0 .9.9 1.2l.2.1v.2" fill="#f6eadb"/></svg>'/*/logo*/;

/* ---------- sample business (all numbers are samples) ---------- */
// visits/day, request rate, confirmed rate, showed-up rate, $ per reservation, sales per seated party, minutes to reply
const CH = [
  { id: 'web', name: 'Website', color: '#e2672e', v: 160, lr: .07, br: .9, wr: .92, cpl: 1.2, val: 174, rt: 5 },
  { id: 'goog', name: 'Google', color: '#2ea58a', v: 120, lr: .05, br: .85, wr: .9, cpl: 3.8, val: 168, rt: 11 },
  { id: 'app', name: 'Booking app', color: '#bd8a12', v: 90, lr: .09, br: .95, wr: .82, cpl: 7.5, val: 170, rt: 2 },
  { id: 'ig', name: 'Instagram', color: '#c5579a', v: 70, lr: .025, br: .7, wr: .85, cpl: 5.2, val: 182, rt: 38 },
  { id: 'phone', name: 'Phone', color: '#6f8fe0', v: 12, lr: .55, br: .8, wr: .9, cpl: 2.4, val: 176, rt: 21 }
];
const WALK = { id: 'walk', name: 'Walk-in', color: '#8c7462' };
const TARGET = 15, CHECK = 62;  // minutes to reply; average check per cover
const T = { ink: '#f6eadb', mute: '#bba792', grid: '#43332a', surf: '#211813', font: "'Courier Prime', monospace" };
const NAMES = ['Patel', 'Nguyen', "O'Brien", 'Garcia', 'Kim', 'Rossi', 'Haddad', 'Smith', 'Novak', 'Lopez', 'Okafor', 'Silva', 'Becker', 'Moreau', 'Tanaka', 'Walsh', 'Ibrahim', 'Costa', 'Larsen', 'Reyes'];
const OPEN = 17 * 60, CLOSE = 330;  // service runs 5:00 pm to 10:30 pm (minutes after opening)
const clock = m => { const t = OPEN + Math.round(m), h = Math.floor(t / 60), mm = t % 60; return `${(h + 11) % 12 + 1}:${String(mm).padStart(2, '0')} pm`; };

/* ---------- the room, in plan units (640 × 400) ---------- */
// kind: r2 round two-top, r4 round four-top, q2 square two-top, b4 booth, s6 long six-top
const TABLES = [
  ['1', 'b4', 66, 140], ['2', 'b4', 66, 222], ['3', 'b4', 66, 304],
  ['4', 'r2', 172, 138], ['5', 'r4', 262, 140], ['6', 'r4', 352, 140], ['7', 'r2', 440, 138],
  ['8', 'q2', 172, 222], ['9', 's6', 300, 224], ['10', 'q2', 440, 222],
  ['11', 'r4', 176, 306], ['12', 'r2', 262, 306], ['13', 'r4', 352, 306], ['14', 'r2', 440, 306],
  ['15', 'q2', 566, 150], ['16', 'q2', 566, 226], ['17', 'q2', 566, 302]
].map(([id, k, x, y]) => ({ id, k, x, y, seats: { r2: 2, q2: 2, r4: 4, b4: 4, s6: 6 }[k] }));
function tableSvg(t) {
  const ch = [], c = (x, y) => ch.push(`<circle cx="${t.x + x}" cy="${t.y + y}" r="5.5" class="chr"/>`);
  let shape = '';
  if (t.k === 'r2') { shape = `<circle cx="${t.x}" cy="${t.y}" r="16" class="tt"/>`; c(-24, 0); c(24, 0); }
  if (t.k === 'r4') { shape = `<circle cx="${t.x}" cy="${t.y}" r="21" class="tt"/>`; c(0, -29); c(29, 0); c(0, 29); c(-29, 0); }
  if (t.k === 'q2') { shape = `<rect x="${t.x - 15}" y="${t.y - 15}" width="30" height="30" rx="3" class="tt"/>`; c(0, -23); c(0, 23); }
  if (t.k === 's6') { shape = `<rect x="${t.x - 48}" y="${t.y - 18}" width="96" height="36" rx="3" class="tt"/>`; [-30, 0, 30].forEach(x => { c(x, -26); c(x, 26); }); }
  if (t.k === 'b4') { shape = `<rect x="${t.x - 30}" y="${t.y - 25}" width="60" height="9" rx="4" class="bench"/><rect x="${t.x - 30}" y="${t.y + 16}" width="60" height="9" rx="4" class="bench"/><rect x="${t.x - 26}" y="${t.y - 13}" width="52" height="26" rx="3" class="tt"/>`; }
  return `<g class="tb" data-id="${t.id}">${ch.join('')}${shape}<text x="${t.x}" y="${t.y + 4.5}" class="pz" text-anchor="middle"></text><text x="${t.x}" y="${t.y + (t.k === 'r4' ? 49 : t.k === 'b4' ? 39 : t.k === 's6' ? 44 : 38)}" class="tm" text-anchor="middle"></text><text x="${t.x + (t.k === 'r4' ? -27 : t.k === 's6' ? -54 : t.k === 'b4' ? -36 : -22)}" y="${t.y + (t.k === 'r4' ? -21 : t.k === 'b4' ? 4 : -16)}" class="no" text-anchor="end">${t.id}</text></g>`;
}
const ROOM = `<svg class="room" viewBox="0 0 640 400" role="img" aria-label="Dining room floor plan">
<rect x="12" y="12" width="616" height="376" rx="4" class="floor"/>
<path d="M84 388H12V12H628V388H150" class="wall"/><path d="M84 388A66 66 0 0 1 150 388" class="door"/>
<rect x="40" y="28" width="300" height="24" rx="3" class="bar"/><text x="190" y="44.5" class="lb" text-anchor="middle">BAR</text>
${Array.from({ length: 8 }, (_, i) => `<circle cx="${62 + i * 37}" cy="68" r="7" class="stool"/>`).join('')}
<rect x="470" y="12" width="158" height="72" class="kit"/><path d="M470 84H628" class="pass"/><text x="549" y="52" class="lb" text-anchor="middle">KITCHEN</text>
<rect x="160" y="350" width="40" height="22" rx="3" class="bar"/><text x="214" y="366" class="lb">HOST</text><text x="117" y="378" class="lb" text-anchor="middle">ENTRY</text>
${TABLES.map(tableSvg).join('')}</svg>`;

export const resto = {
  id: 'resto', biz: 'Ember Kitchen', fonts: 'Courier Prime:wght@400;700|DM Serif Display',
  css: `.w-resto{--bg:#211813;--s1:#2a1f19;--ln:#43332a;--ink:#f6eadb;--mute:#bba792;--paper:#f4ead9;--pink:#2b201a;--ember:#ff8a3d;background:var(--bg);color:var(--ink);font-family:'Courier Prime',monospace;font-variant-numeric:tabular-nums}
.w-resto>.hd{display:flex;align-items:center;gap:26px;padding:18px clamp(18px,2.6vw,34px) 16px;border-bottom:1px solid var(--ln)}
.w-resto>.hd .lg{margin-right:auto;line-height:0}.w-resto>.hd .lg svg{height:40px;width:auto;display:block}
.w-resto>.hd nav{display:flex;gap:24px;font-size:13px;letter-spacing:.08em;text-transform:uppercase}
.w-resto .live{display:flex;align-items:center;gap:8px;height:34px;padding:0 12px;border:1px solid var(--ln);border-radius:2px;background:transparent;color:var(--ink);font:700 13px 'Courier Prime';letter-spacing:.08em;text-transform:uppercase;cursor:pointer}
.w-resto .live i{width:8px;height:8px;border-radius:50%;background:var(--ember);animation:emP 1.8s ease-in-out infinite}
.w-resto .live[aria-pressed=true] i{background:var(--mute);animation:none}
@keyframes emP{50%{opacity:.3}}
.w-resto button:focus-visible{outline:2px solid var(--ember);outline-offset:2px}
.w-resto h4{margin:0;font:400 clamp(30px,3vw,42px)/1 'DM Serif Display';letter-spacing:-.005em}
.w-resto h5{margin:0;font:400 21px/1.1 'DM Serif Display'}
.w-resto .eb{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--mute)}
.w-resto .sub{display:block;margin:4px 0 12px;font-size:12.5px;color:var(--mute)}
.w-resto .top{display:grid;grid-template-columns:minmax(0,1.6fr) minmax(0,1fr);gap:22px;padding:22px clamp(18px,2.6vw,34px) 26px}
.w-resto .svh{display:flex;align-items:flex-end;justify-content:space-between;gap:16px;margin-bottom:14px}
.w-resto .svh .eb{display:block;margin-bottom:8px}
.w-resto .clk{text-align:right;line-height:1;white-space:nowrap}.w-resto .clk b{display:block;font:700 30px 'Courier Prime';letter-spacing:-.02em}.w-resto .clk small{font-size:12px;color:var(--mute)}
.w-resto .plan{position:relative;background:var(--s1);border:1px solid var(--ln);border-radius:3px;padding:8px}
.w-resto .room{display:block;width:100%;height:auto}
.w-resto .room .floor{fill:#30241d}
.w-resto .room .wall{fill:none;stroke:#d8c7b0;stroke-width:4;stroke-linecap:square}
.w-resto .room .door{fill:none;stroke:#8a7663;stroke-width:1.2;stroke-dasharray:3 3}
.w-resto .room .bar{fill:#3d2e25;stroke:#6b5646;stroke-width:1}.w-resto .room .kit{fill:#271d17;stroke:#6b5646}.w-resto .room .pass{stroke:#d8c7b0;stroke-width:2.5}
.w-resto .room .stool{fill:none;stroke:#6b5646;stroke-width:1.5}
.w-resto .room .lb{font:700 10px 'Courier Prime';letter-spacing:.18em;fill:#9c8773}
.w-resto .room .chr{fill:#30241d;stroke:#7d6856;stroke-width:1.3;transition:fill .6s,stroke .6s}
.w-resto .room .bench{fill:#3d2e25;stroke:#6b5646}
.w-resto .room .tt{fill:#3a2c23;stroke:#8a7663;stroke-width:1.4;transition:fill .6s,stroke .6s,opacity .4s}
.w-resto .room .pz{font:700 13px 'Courier Prime';fill:#211813}
.w-resto .room .tm{font:700 11px 'Courier Prime';fill:var(--ink)}
.w-resto .room .no{font:400 10px 'Courier Prime';fill:#9c8773}
.w-resto .room .tb.seat .chr{fill:#d8c7b0;stroke:#d8c7b0}
.w-resto .room .tb.soon .tt{stroke-dasharray:4 3;stroke-width:2.2;fill:#30241d}
.w-resto .room .tb.dim{opacity:.32}
.w-resto .room .tb.pop .tt{animation:emPop .9s cubic-bezier(.2,.8,.2,1);transform-box:fill-box;transform-origin:center}
@keyframes emPop{0%{transform:scale(1.25)}100%{transform:scale(1)}}
.w-resto .lgd{display:flex;flex-wrap:wrap;gap:6px 18px;margin:12px 2px 0;font-size:12px;color:var(--mute)}
.w-resto .lgd span{display:flex;align-items:center;gap:7px}.w-resto .lgd i{width:14px;height:14px;border-radius:50%;flex:none}
.w-resto .lgd .sn{border:2px dashed #d8c7b0}.w-resto .lgd .op{border:1.4px solid #8a7663;background:#3a2c23}
.w-resto .cvr{margin-top:20px}
.w-resto .cv{width:100%;line-height:0}.w-resto .cv svg{display:block;overflow:visible}
.w-resto .side{display:flex;flex-direction:column;gap:22px;min-width:0}
.w-resto .sheet{background:var(--paper);color:#2b201a;padding:20px 22px 22px;border-radius:2px;box-shadow:0 18px 40px rgba(0,0,0,.35);position:relative}
.w-resto .sheet:after{content:'';position:absolute;left:0;right:0;bottom:-8px;height:8px;background:linear-gradient(135deg,var(--paper) 50%,transparent 50%) 0 0/12px 8px,linear-gradient(225deg,var(--paper) 50%,transparent 50%) 0 0/12px 8px}
.w-resto .sheet h5{font-size:24px;color:#2b201a}.w-resto .sheet .eb{color:#7a6552}
.w-resto .sk{list-style:none;margin:14px 0 0;padding:0}
.w-resto .sk li{display:flex;align-items:baseline;gap:8px;padding:7px 0;font-size:14px}
.w-resto .sk li:after{content:'';order:1;flex:1;border-bottom:1.5px dotted #b9a790;transform:translateY(-4px)}
.w-resto .sk li b{order:2;font-size:20px;font-weight:700}
.w-resto .sk li.big b{font-size:28px;color:#b8471a}
.w-resto .sheet hr{border:0;border-top:1.5px dashed #b9a790;margin:14px 0}
.w-resto .fd{list-style:none;margin:10px 0 0;padding:0;display:flex;flex-direction:column;gap:8px}
.w-resto .fd li{background:#fffaf0;border:1px solid #e3d5bf;padding:9px 12px 9px;font-size:13px;line-height:1.35}
.w-resto .fd li.new{animation:emIn .8s cubic-bezier(.2,.8,.2,1)}
@keyframes emIn{from{opacity:0;transform:translateY(-10px) rotate(-1deg)}}
.w-resto .fd .h{display:flex;justify-content:space-between;gap:8px}.w-resto .fd .h b{text-transform:uppercase;letter-spacing:.08em;font-size:12px}.w-resto .fd time{font-size:12px;color:#7a6552;white-space:nowrap}
.w-resto .fd .v{display:flex;align-items:center;gap:7px;color:#5c4a3b;font-size:12.5px}.w-resto .fd .v i{width:9px;height:9px;border-radius:50%;flex:none}
.w-resto .an{border-top:1px solid var(--ln);padding:26px clamp(18px,2.6vw,34px) 58px}
.w-resto .anh{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:16px 24px;margin-bottom:18px}
.w-resto .anh .eb{display:block;margin-bottom:8px}
.w-resto .ctl{display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px}
.w-resto .seg{display:flex;border:1px solid #6b5646;border-radius:2px}
.w-resto .seg button{height:38px;padding:0 14px;border:0;border-right:1px solid #6b5646;background:transparent;color:var(--ink);font:700 13px 'Courier Prime';cursor:pointer}
.w-resto .seg button:last-child{border-right:0}.w-resto .seg button[aria-pressed=true]{background:var(--paper);color:#2b201a}
.w-resto .chs{display:flex;flex-wrap:wrap;gap:6px}
.w-resto .chs button{display:flex;align-items:center;gap:7px;height:38px;padding:0 12px;border:1px solid #6b5646;border-radius:2px;background:transparent;color:var(--ink);font:400 13px 'Courier Prime';cursor:pointer}
.w-resto .chs i{width:10px;height:10px;border-radius:50%}
.w-resto .chs button[aria-pressed=false]{color:#8a7663;border-style:dashed}.w-resto .chs button[aria-pressed=false] i{background:transparent!important;box-shadow:inset 0 0 0 1.5px #8a7663}
.w-resto .kr{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1px solid var(--ln);border-bottom:1px solid var(--ln);margin-bottom:22px}
.w-resto .kr div{padding:14px 16px 14px 0}.w-resto .kr div+div{padding-left:18px;border-left:1px solid var(--ln)}
.w-resto .kr b{display:block;font:400 34px/1.05 'DM Serif Display';margin:6px 0 4px;white-space:nowrap}.w-resto .kr small{display:block;font-size:12px;line-height:1.4;color:var(--mute)}
.w-resto .g1{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.45fr);gap:30px;margin-bottom:28px}
.w-resto .g2{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:30px}
.w-resto .an section{min-width:0}
.w-resto .tip{position:absolute;left:0;top:0;z-index:20;pointer-events:none;opacity:0;transition:opacity .15s;padding:8px 10px;background:var(--paper);color:#2b201a;font:400 12.5px/1.4 'Courier Prime';box-shadow:0 8px 24px rgba(0,0,0,.45);max-width:260px}
.w-resto .tip.on{opacity:1}.w-resto .tip b{display:block;font-size:14px}.w-resto .tip span{display:block;color:#5c4a3b}
@media(max-width:980px){.w-resto .top{grid-template-columns:1fr}.w-resto .g1{grid-template-columns:1fr}.w-resto .g2{grid-template-columns:1fr 1fr}.w-resto .kr{grid-template-columns:1fr 1fr}.w-resto .kr div:nth-child(3){border-left:0;padding-left:0}.w-resto .kr div:nth-child(n+3){border-top:1px solid var(--ln)}}
@media(max-width:760px){
 .w-resto>.hd{padding:14px 16px}.w-resto>.hd nav{display:none}.w-resto>.hd .lg svg{height:34px}
 .w-resto .side{display:contents}
 .w-resto .top{display:flex;flex-direction:column;gap:16px;padding:18px 14px 22px}
 .w-resto .svw{display:contents}.w-resto .svh{order:0;margin:0}.w-resto .sheet{order:1;padding:16px 16px 18px;align-self:stretch}.w-resto .plan{order:2;padding:4px}.w-resto .lgd{order:3;margin-top:-4px}.w-resto .cvr{order:4;margin:0}.w-resto .fdw{order:5}
 .w-resto .room .pz{font-size:20px}.w-resto .room .tm{font-size:17px}.w-resto .room .no{display:none}.w-resto .room .lb{font-size:14px;letter-spacing:.1em}
 .w-resto .clk b{font-size:24px}.w-resto h4{font-size:30px}
 .w-resto .sk li{padding:5px 0}.w-resto .sk li.big b{font-size:24px}
 .w-resto .an{padding:22px 14px 30px}
 .w-resto .seg{width:100%}.w-resto .seg button{flex:1;height:42px}.w-resto .chs button{height:42px}
 .w-resto .g2{grid-template-columns:1fr}
 .w-resto .kr b{font-size:28px}
}`,
  mount(root, c) {
    const reduce = c.reduce || reduceQ();
    const S = sample({ seed: 5150, chans: CH, dow: [1.05, .6, .7, .85, 1, 1.3, 1.4], rtFrom: 1.6 });
    let R = rng(777), svc = 0;
    const dayName = new Date().toLocaleDateString('en-US', { weekday: 'long' });
    root.insertAdjacentHTML('beforeend', `<header class="hd" data-hd><span class="lg" data-logo>${LG_resto}</span><nav aria-hidden="true"><span>Menu</span><span>Reservations</span><span>Private dining</span></nav><button class="live" type="button"><i aria-hidden="true"></i><span>Live</span></button></header>
<div class="top"><div class="svw"><div class="svh"><div><span class="eb">Tonight · ${dayName} service</span><h4>The room, live</h4></div><div class="clk" aria-live="off"><b class="now">5:00 pm</b><small>service clock</small></div></div>
<div class="plan">${ROOM}</div>
<div class="lgd" aria-hidden="true"><span><i style="background:${CH[0].color}"></i>Seated, colored by how they booked</span><span><i style="background:${WALK.color}"></i>Walk-in</span><span><i class="sn"></i>Arriving soon</span><span><i class="op"></i>Open</span></div>
<section class="cvr"><h5>Covers vs walk-ins</h5><span class="sub">Guests seated each half hour · outlined bars are still on the book</span><div class="cv c-cov"></div></section></div>
<div class="side"><div class="sheet"><span class="eb">Service sheet</span><h5>${dayName}, ${new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</h5>
<ul class="sk"><li class="big">Covers so far<b class="s-cov">0</b></li><li>Still on the book<b class="s-book">0</b></li><li>Walk-in covers<b class="s-walk">0</b></li><li>Tables open now<b class="s-open">0</b></li><li>Sales so far<b class="s-sales">$0</b></li></ul>
</div><div class="sheet fdw"><span class="eb">On the book</span><ol class="fd" aria-label="Latest reservations and seatings"></ol></div></div></div>
<div class="an"><div class="anh"><div><span class="eb">Reservations</span><h4>Where the covers come from</h4></div><div class="ctl"></div></div>
<div class="kr"><div><span class="eb">Requests</span><b class="k-leads">0</b><small class="d-leads"></small></div><div><span class="eb">Seated</span><b class="k-won">0</b><small class="d-won"></small></div><div><span class="eb">Cost per booking</span><b class="k-cpl">$0</b><small class="d-cpl"></small></div><div><span class="eb">Avg reply</span><b class="k-reply">0</b><small class="d-reply"></small></div></div>
<div class="g1"><section><h5>From visit to table</h5><span class="sub fsub"></span><div class="cv c-fun"></div></section><section><h5>12 weeks of bookings</h5><span class="sub">Reservation requests and parties seated, per week</span><div class="cv c-trend"></div></section></div>
<div class="g2"><section><h5>Cost per booking</h5><span class="sub">By channel · dashed line is the average</span><div class="cv c-cpl"></div></section><section><h5>Reply time</h5><span class="sub">Average minutes to answer · target ${TARGET}</span><div class="cv c-resp"></div></section><section><h5>Sales by source</h5><span class="sub rsub"></span><div class="cv c-rev"></div></section></div></div>`);

    const range = segmented({ label: 'Date range', options: [['7', '7 days'], ['30', '30 days'], ['90', '90 days']], value: '30' });
    const chans = chanToggles({ label: 'Channels', chans: CH });
    $(root, '.ctl').append(range.el, chans.el);

    /* ---------- tonight: a seeded service, table by table ---------- */
    let P = [];  // parties: { t, start, dur, size, ch, name, res }
    function service() {
      P = [];
      for (const t of TABLES) {
        // the room fills from about 6 pm; most tables turn twice
        let s = Math.floor(Math.pow(R(), .7) * 110);
        while (s < 285) {
          const size = t.seats === 2 ? 2 : Math.max(2, t.seats - (R() < .4 ? 1 : 0) - (t.seats > 4 && R() < .5 ? 1 : 0)), dur = 62 + size * 7 + Math.floor(R() * 24), res = R() < .72;
          P.push({ t, start: s, dur, size, res, ch: res ? pickChan(R, CH, CH.map(x => x.id)) : WALK, name: pick(R, NAMES) });
          s += dur + 12 + Math.floor(R() * 40);
        }
      }
    }
    service();
    let st = reduce ? 165 : 150;
    const gEls = Object.fromEntries([...root.querySelectorAll('.room .tb')].map(g => [g.dataset.id, g]));
    function drawRoom(pop) {
      const on = chans.get();
      for (const t of TABLES) {
        const g = gEls[t.id], now = P.find(p => p.t === t && p.start <= st && st < p.start + p.dur), soon = !now && P.find(p => p.t === t && p.res && p.start > st && p.start <= st + 45);
        const tt = g.querySelectorAll('.tt'), p = now || soon;
        g.classList.toggle('seat', !!now); g.classList.toggle('soon', !!soon); g.classList.toggle('dim', !!(p && p.res && !on.includes(p.ch.id)));
        tt.forEach(e => { e.style.fill = now ? now.ch.color : ''; e.style.stroke = now ? now.ch.color : soon ? soon.ch.color : ''; });
        g.querySelector('.pz').textContent = now ? now.size : '';
        g.querySelector('.pz').style.fill = now && !now.res ? '#f6eadb' : '';
        g.querySelector('.tm').textContent = soon ? clock(soon.start).replace(' pm', '') : '';
        if (pop && now && now.start > st - 8 && !reduce) { g.classList.remove('pop'); void g.getBBox(); g.classList.add('pop'); }
      }
      $(root, '.now').textContent = clock(st);
      $(root, '.room').setAttribute('aria-label', `Dining room floor plan at ${clock(st)}: ${TABLES.length - openNow()} of ${TABLES.length} tables seated`);
    }
    const openNow = () => TABLES.filter(t => !P.some(p => p.t === t && p.start <= st && st < p.start + p.dur)).length;
    function night() {
      const done = P.filter(p => p.start <= st), cov = done.reduce((a, p) => a + p.size, 0);
      const slots = Array.from({ length: 10 }, (_, k) => k * 30), res = slots.map(() => 0), walk = slots.map(() => 0), ghost = slots.map(() => 0);
      for (const p of P) { const k = Math.min(9, Math.floor(p.start / 30)); if (p.start <= st) (p.res ? res : walk)[k] += p.size; else if (p.res) ghost[k] += p.size; }
      return { cov, book: P.filter(p => p.start > st && p.res).reduce((a, p) => a + p.size, 0), walk: done.filter(p => !p.res).reduce((a, p) => a + p.size, 0), open: openNow(), sales: cov * CHECK, res, walk2: walk, ghost, hi: Math.min(9, Math.floor(st / 30)) };
    }

    /* ---------- the feed ---------- */
    const fd = feed($(root, '.fd'), { max: 4, reduce, row: it => `<div class="h"><b>${esc(it.head)}</b><time data-t="${it.t}"></time></div>${esc(it.body)}<div class="v"><i style="background:${it.ch.color}"></i>${esc(it.via)}</div>` });
    const seatItem = (p, t) => ({ t, ch: p.ch, head: p.res ? 'Seated' : 'Walk-in', body: p.res ? `${p.name}, party of ${p.size} · table ${p.t.id}` : `Party of ${p.size} · table ${p.t.id}`, via: p.res ? `Booked via ${p.ch.name}` : 'No booking' });
    P.filter(p => p.start <= st).sort((a, b) => a.start - b.start).slice(-18).forEach(p => fd.push(seatItem(p, Date.now() - (st - p.start) * 6e4 / 6), true));
    const keep = it => it.ch === WALK || chans.get().includes(it.ch.id);
    fd.filter(keep);

    /* ---------- the numbers ---------- */
    const XS = weekLabels(S), SLOTS = Array.from({ length: 10 }, (_, k) => clock(k * 30).replace(' pm', ''));
    function model() {
      const n = +range.get(), ids = chans.get(), { cur, prev } = period(S, ids, n), W = weeks(S, ids);
      const per = CH.map(ch => { const s = period(S, [ch.id], n).cur; return { on: ids.includes(ch.id) ? 1 : 0, leads: s.leads, cpl: ratio(s.spend, s.booked), rt: ratio(s.resp, s.leads), rev: s.rev }; });
      return { n, cur: { leads: cur.leads, won: cur.won, cpl: ratio(cur.spend, cur.booked), reply: ratio(cur.resp, cur.leads) }, prev: { leads: prev.leads, won: prev.won, cpl: ratio(prev.spend, prev.booked), reply: ratio(prev.resp, prev.leads) },
        fun: [cur.visits, cur.leads, cur.booked, cur.won], wl: W.map(w => w.leads), ww: W.map(w => w.won), per, nt: night() };
    }
    const cv = k => $(root, '.c-' + k), wOf = el => Math.max(120, Math.floor(el.clientWidth));
    const chg = (v, pv, n, lowGood, f) => { if (!(pv > 0)) return ''; const d = v - pv, up = d >= 0; return lowGood ? `${up ? '▲' : '▼'} ${f(Math.abs(d))} ${up ? 'more' : 'less'} than prior ${n} days` : `${up ? '▲' : '▼'} ${Math.abs(d / pv * 100).toFixed(0)}% vs prior ${n} days`; };
    function render(v, to) {
      const n = to.n, nt = v.nt;
      $(root, '.s-cov').textContent = int(nt.cov); $(root, '.s-book').textContent = int(nt.book); $(root, '.s-walk').textContent = int(nt.walk); $(root, '.s-open').textContent = `${Math.round(nt.open)} of ${TABLES.length}`; $(root, '.s-sales').textContent = money(nt.sales);
      cv('cov').innerHTML = cols({ w: wOf(cv('cov')), h: 150, cats: SLOTS, T, hi: to.nt.hi, every: 2, title: 'Covers seated per half hour: reserved, walk-in, still on the book',
        stacks: [{ name: 'reserved', color: '#f0e0c8', vals: nt.res }, { name: 'walk-in', color: WALK.color, vals: nt.walk2 }, { name: 'still on the book', color: '#f0e0c8', vals: nt.ghost, ghost: true }] });
      $(root, '.k-leads').textContent = int(v.cur.leads); $(root, '.k-won').textContent = int(v.cur.won); $(root, '.k-cpl').textContent = money(v.cur.cpl, 2); $(root, '.k-reply').textContent = v.cur.reply.toFixed(1) + ' min';
      $(root, '.d-leads').textContent = chg(to.cur.leads, to.prev.leads, n); $(root, '.d-won').textContent = `${pct(ratio(to.cur.won, to.fun[2]))} of confirmed showed up`;
      $(root, '.d-cpl').textContent = chg(to.cur.cpl, to.prev.cpl, n, true, x => money(x, 2)); $(root, '.d-reply').textContent = chg(to.cur.reply, to.prev.reply, n, true, x => x.toFixed(1) + ' min');
      const steps = [{ label: 'Site visits', v: v.fun[0] }, { label: 'Requests', v: v.fun[1] }, { label: 'Confirmed', v: v.fun[2] }, { label: 'Seated', v: v.fun[3] }];
      cv('fun').innerHTML = funnel({ w: wOf(cv('fun')), steps, color: '#e2672e', T, mode: 'left', labelW: 104, rowH: 50, title: 'Funnel: ' + steps.map(s => s.label + ' ' + int(s.v)).join(', ') });
      cv('trend').innerHTML = lineChart({ w: wOf(cv('trend')), h: 206, xs: XS, T, band: [Math.max(0, 12 - Math.ceil(n / 7)), 11], endW: 84, title: 'Reservation requests and parties seated per week',
        series: [{ name: 'Requests', vals: v.wl, color: '#f0e0c8', ends: true }, { name: 'Seated', vals: v.ww, color: '#e2672e', area: true, ends: true }] });
      const on = CH.map((ch, i) => [ch, v.per[i]]).filter((_, i) => to.per[i].on);
      const avg = ratio(on.reduce((a, [, p]) => a + p.cpl * p.leads, 0), on.reduce((a, [, p]) => a + p.leads, 0));
      cv('cpl').innerHTML = hBars({ w: wOf(cv('cpl')), T, labelW: 104, rows: on.map(([ch, p]) => ({ label: ch.name, v: p.cpl, color: ch.color, text: money(p.cpl, 2), tip: `${money(p.cpl, 2)} per booking|${ch.name}` })), fmt: x => money(x, 2), ref: { v: avg, label: 'Avg ' + money(avg, 2) }, title: 'Cost per booking by channel' });
      cv('resp').innerHTML = hBars({ w: wOf(cv('resp')), T, labelW: 104, rows: on.map(([ch, p]) => ({ label: ch.name, v: p.rt, color: ch.color, text: p.rt.toFixed(0) + ' min', tip: `${p.rt.toFixed(1)} min to reply|${ch.name}` })), ref: { v: TARGET, label: `Target ${TARGET} min` }, title: 'Average reply time by channel' });
      cv('rev').innerHTML = hBars({ w: wOf(cv('rev')), T, labelW: 104, rows: on.map(([ch, p]) => ({ label: ch.name, v: p.rev, color: ch.color, tip: `${kmoney(p.rev)} in sales|${ch.name}` })).sort((a, b) => b.v - a.v), fmt: kmoney, title: 'Sales by booking source' });
      $(root, '.fsub').textContent = `Last ${n} days · the first bar is off scale`; $(root, '.rsub').textContent = `Sales from booked parties · last ${n} days`;
    }
    const tw = tweener(render, reduce);
    const update = instant => tw.set(model(), instant);
    range.on(() => update()); chans.on(() => { update(); drawRoom(); fd.filter(keep); });
    drawRoom(); update(true);
    const ro = sizer([root], () => tw.redraw());
    const tp = tips(root);

    /* ---------- live: the service clock moves on; parties are seated; new bookings drop into open gaps ---------- */
    const D = id => S.D[id][S.last];
    function step() {
      const prevSt = st; st += 6;
      if (st > CLOSE) { svc++; R = rng(777 + svc * 31); service(); st = 0; fd.push({ t: Date.now(), ch: WALK, head: 'Doors open', body: 'A new service starts at 5:00 pm', via: 'Ember Kitchen' }); }
      for (const p of P.filter(p => p.start > prevSt && p.start <= st && st > 6)) {
        if (p.res) { const d = D(p.ch.id); d.won++; d.rev += p.size * CHECK; }
        fd.push(seatItem(p, Date.now()), !keep({ ch: p.ch }));
      }
      // a new booking: often for tonight, into the first gap that fits, otherwise for later in the week
      if (R() < .6) {
        const ch = pickChan(R, CH, CH.map(x => x.id)), d = D(ch.id); d.visits += 6 + Math.floor(R() * 10); d.leads++; d.booked++; d.spend += ch.cpl; d.resp += ch.rt * (.5 + R());
        const at = Math.ceil((st + 35) / 15) * 15, size = 2 + Math.floor(R() * 3), name = pick(R, NAMES);
        const fit = at < 280 && TABLES.filter(t => t.seats >= size && t.seats <= size + 2 && !P.some(p => p.t === t && p.start < at + 95 && at < p.start + p.dur + 10));
        if (fit && fit.length) { const t = pick(R, fit); P.push({ t, start: at, dur: 70 + size * 7, size, res: true, ch, name });
          fd.push({ t: Date.now(), ch, head: 'New booking', body: `${name}, party of ${size} · tonight ${clock(at)} · table ${t.id}`, via: `via ${ch.name}` }, !keep({ ch })); }
        else { const dd = ['Saturday', 'Sunday', 'Thursday', 'next Friday'][Math.floor(R() * 4)];
          fd.push({ t: Date.now(), ch, head: 'New booking', body: `${name}, party of ${size} · ${dd} ${clock(90 + Math.floor(R() * 8) * 15)}`, via: `via ${ch.name}` }, !keep({ ch })); }
      }
      drawRoom(true); update();
    }
    const live = liveClock(root, { step, delay: () => 2200 + R() * 900 });
    liveButton($(root, '.live'), live);
    const ageT = setInterval(() => fd.ages(), 30000);
    return { destroy() { live.destroy(); tw.stop(); tp.destroy(); ro.disconnect(); clearInterval(ageT); } };
  }
};
