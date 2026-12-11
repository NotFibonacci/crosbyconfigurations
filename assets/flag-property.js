// Flagship: Admin automation × Keystone Property. A sample month at a 20-unit walk-up, played at dusk.
// Each unit's windows light up when its rent comes in. Late units, open repairs and renewals out show on the window
// sashes, and every message the system drafts waits on the board until the owner approves it; then an envelope leaves
// the office, a vendor van pulls up, a tenant pays. The whole month is a pure function of (day, approvals), so the
// scrubber can go back and forth; envelopes and the van are the only real-time animations.
const $ = (r, s) => r.querySelector(s);
const hasGL = () => { try { const t = document.createElement('canvas'); return !!(t.getContext('webgl2') || t.getContext('webgl')); } catch (e) { return false; } };
const reduceQ = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const money = n => '$' + Math.round(n).toLocaleString('en-US');

/* ---------- the sample month (June: the 1st is a Monday) ---------- */
const DOW = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const dayOf = t => Math.min(30, Math.max(1, Math.floor(t)));
const dateOf = t => `${DOW[dayOf(t) % 7]}, Jun ${dayOf(t)}`;
const T0 = .82, T1 = 31, SEC_PER_DAY = 1.15, HOLD = 3.4;
const LET = 'ABCD', FLOORS = 5;
const UNITS = [];
for (let f = 1; f <= FLOORS; f++) for (const L of LET) UNITS.push({ id: f + L, f, L, rent: { A: 1950, B: 1725, C: 1725, D: 2150 }[L] + (f - 1) * 25 });
const RENT = Object.fromEntries(UNITS.map(u => [u.id, u.rent])), ROLL = UNITS.reduce((a, u) => a + u.rent, 0);
// when each unit pays: a day of the month, or [the notice it waits for, days after that notice goes out]
const PAY = { '1A': 1.2, '1B': 1.6, '1C': 2.1, '1D': 1.4, '2A': 1.1, '2B': 2.6, '2C': ['r2C', 1.4], '2D': 1.8, '3A': 2.2, '3B': 1.3, '3C': 3.1, '3D': 1.5,
  '4A': 1.9, '4B': ['s4B', 1.7], '4C': 2.4, '4D': 1.25, '5A': 2.9, '5B': 1.7, '5C': ['r5C', 2.3], '5D': 3.3 };
const GRACE = 6;  // rent is late after the 5th
const KIND = { remind: 'Reminder', notice: 'Notice', repair: 'Repair', renew: 'Renewal', ledger: 'Data entry' };
// every card the system makes this month; c = the day it's created, take = days from sent to done
const CARDS = [
  { id: 'led', kind: 'ledger', c: 1, t: 'Rent posted to ledger' },
  { id: 'n3B', kind: 'renew', u: '3B', c: 2.05, t: 'Renewal offer', why: 'Lease ends Aug 1, 60 days out', take: 7.5, to: 'resident' },
  { id: 'r2C', kind: 'remind', u: '2C', c: GRACE, t: 'Friendly reminder', to: 'resident' },
  { id: 'r4B', kind: 'remind', u: '4B', c: GRACE, t: 'Friendly reminder', to: 'resident' },
  { id: 'r5C', kind: 'remind', u: '5C', c: GRACE, t: 'Friendly reminder', to: 'resident' },
  { id: 'w3C', kind: 'repair', u: '3C', c: 8.3, t: 'Kitchen sink leak', trade: 'Plumber', v: 'Rivera Plumbing', take: 2.1, to: 'vendor' },
  { id: 's4B', kind: 'notice', u: '4B', c: 11.05, t: 'Second notice', to: 'resident' },
  { id: 'w2A', kind: 'repair', u: '2A', c: 14.3, t: 'Hallway outlet dead', trade: 'Electrician', v: 'Volt Bros Electric', take: 1.6, to: 'vendor' },
  { id: 'w5D', kind: 'repair', u: '5D', c: 19.35, t: 'AC not cooling', trade: 'HVAC', v: 'Northside HVAC', take: 2.2, to: 'vendor' },
  { id: 'n1D', kind: 'renew', u: '1D', c: 22.05, t: 'Renewal offer', why: 'Lease ends Aug 21, 60 days out', take: 5.2, to: 'resident' }
];
const K = Object.fromEntries(CARDS.map(c => [c.id, c]));
const TRADE_COL = { Plumber: '#3f7fd9', Electrician: '#e07b39', HVAC: '#2fa39a' };
// sample minutes a person would have spent on each job by hand
const MIN = { post: 9, remind: 20, repairSend: 40, repairDone: 20, renew: 75 };

function model(t, A) {
  const ap = id => A[id] ?? (K[id].c + .4);            // not approved by hand: approved soon after it's drafted
  const pay = u => { const p = PAY[u]; return typeof p === 'number' ? p : ap(p[0]) + p[1]; };
  const doneAt = C => C.kind === 'remind' || C.kind === 'notice' ? pay(C.u) : ap(C.id) + C.take;
  const cards = [];
  for (const C of CARDS) {
    if (t < C.c) continue;
    if (C.kind === 'ledger') { cards.push({ C, col: 'done', d: 1 }); continue; }
    const w = C.c + .15, a = ap(C.id), d = doneAt(C);
    cards.push({ C, col: t < w ? 'new' : t < a ? 'wait' : t < d ? 'sent' : 'done', a, d, sched: C.kind === 'repair' ? a + .8 : 0 });
  }
  const units = {}; let got = 0, paid = 0, mins = 0;
  for (const u of UNITS) { const p = pay(u.id) <= t; units[u.id] = { lit: p, st: !p && t >= GRACE ? 'late' : null }; if (p) { got += u.rent; paid++; mins += MIN.post; } }
  let van = null; const tags = [];
  for (const x of cards) {
    const { C } = x; if (C.kind === 'ledger') continue;
    const sent = x.col === 'sent' || x.col === 'done', open = x.col !== 'done';
    if (sent) mins += C.kind === 'repair' ? MIN.repairSend : C.kind === 'renew' ? MIN.renew : MIN.remind;
    if (C.kind === 'repair' && x.col === 'done') mins += MIN.repairDone;
    if (!open) continue;
    const U = units[C.u];
    if (C.kind === 'repair') { if (U.st !== 'late') U.st = 'repair'; if (x.col === 'sent' && t >= x.sched) van = C; }
    if (C.kind === 'renew' && !U.st) U.st = 'renew';
    let txt;
    if (C.kind === 'repair') txt = x.col === 'new' ? `${C.t}` : x.col === 'wait' ? `${C.t} → ${C.trade.toLowerCase()}` : t < x.sched ? `${C.v} · ${dateOf(x.sched).slice(5)}` : `${C.v} on site`;
    else if (C.kind === 'renew') txt = x.col === 'sent' ? 'Renewal offer out' : 'Renewal due in 60 days';
    else txt = x.col === 'sent' ? (C.kind === 'notice' ? 'Second notice sent' : 'Reminder sent') : `Rent ${dayOf(t) - 5} day${dayOf(t) - 5 === 1 ? '' : 's'} late`;
    tags.push({ u: C.u, txt, kind: C.kind === 'notice' ? 'remind' : C.kind, c: C.c });
  }
  // one tag per unit, newest first
  const seen = new Set(), tg = tags.sort((p, q) => q.c - p.c).filter(x => !seen.has(x.u) && seen.add(x.u));
  return { cards, units, got, paid, out: t >= 1 ? ROLL - got : 0, hrs: mins / 60, van, tags: tg, ap, pay };
}

const LG_property = /*logo:property*/'<svg viewBox="0 0 169.9 42" role="img" aria-label="Keystone Property"><path d="M9.5 32.7L0.5 32.4A17.5 17.5 0 0 1 3.5 23.2L11 28.2A8.5 8.5 0 0 0 9.5 32.7Z" fill="#5c6575"/><path d="M11.3 27.8L4.2 22.2A17.5 17.5 0 0 1 12 16.6L15.1 25A8.5 8.5 0 0 0 11.3 27.8Z" fill="#5c6575"/><path d="M15.7 24.8L13.2 16.2A17.5 17.5 0 0 1 22.8 16.2L20.3 24.8A8.5 8.5 0 0 0 15.7 24.8Z" fill="#f0a35e"/><path d="M20.9 25L24 16.6A17.5 17.5 0 0 1 31.8 22.2L24.7 27.8A8.5 8.5 0 0 0 20.9 25Z" fill="#5c6575"/><path d="M25 28.2L32.5 23.2A17.5 17.5 0 0 1 35.5 32.4L26.5 32.7A8.5 8.5 0 0 0 25 28.2Z" fill="#5c6575"/><path d="M1 37H35" stroke="#5c6575" stroke-width="2"/><path d="M47.2 24h-2.8v-14.7h2.8v5.8h.3l4.8-5.8h3.6l-6.2 7.2l6.4 7.5h-3.7l-4.9-6h-.3v6m23.3 0h-9.6v-14.7h9.4v2.5h-6.6v3.5h6.1v2.5h-6.1v3.7h6.8v2.5m11.9 0h-2.7v-5.1l-5-9.6h3.1l3.1 6.3h.3l3.1-6.3h3.1l-5 9.6v5.1m14.6.3q-1.7 0-3-.6q-1.3-.6-2-1.8q-.7-1.1-.7-2.7v-.6h2.7v.6q0 1.3.8 2q.8.7 2.2.7q1.5 0 2.2-.6q.7-.6.7-1.5q0-.6-.4-.9q-.3-.4-1-.7q-.6-.2-1.6-.4l-.5-.1q-1.5-.4-2.6-.9q-1.1-.5-1.6-1.3q-.6-.9-.6-2.2q0-1.4.6-2.3q.7-1 1.8-1.5q1.2-.5 2.8-.5q1.6 0 2.8.5q1.2.6 1.9 1.6q.7 1.1.7 2.7v.6h-2.7v-.6q0-.8-.3-1.4q-.4-.5-1-.7q-.6-.3-1.4-.3q-1.3 0-1.9.5q-.6.5-.6 1.3q0 .6.3.9q.3.4.9.7q.5.2 1.4.4l.5.1q1.6.3 2.7.9q1.2.5 1.8 1.4q.7.8.7 2.2q0 1.3-.7 2.3q-.7 1-1.9 1.6q-1.3.6-3 .6m16.7-.3h-2.7v-12.2h-4.3v-2.5h11.3v2.5h-4.3v12.2m14.7.3q-2.8 0-4.4-1.5q-1.7-1.6-1.7-4.4v-3.5q0-2.8 1.7-4.4q1.6-1.5 4.4-1.5q2.8 0 4.4 1.5q1.6 1.6 1.6 4.4v3.5q0 2.8-1.6 4.4q-1.6 1.5-4.4 1.5m0-2.5q1.5 0 2.4-.9q.9-.9.9-2.4v-3.7q0-1.5-.9-2.4q-.9-.9-2.4-.9q-1.5 0-2.4.9q-.9.9-.9 2.4v3.7q0 1.5.9 2.4q.9.9 2.4.9m14.6 2.2h-2.8v-14.7h5.3l2.9 12.8h.4v-12.8h2.7v14.7h-5.2l-3-12.8h-.3v12.8m24.2 0h-9.5v-14.7h9.4v2.5h-6.7v3.5h6.1v2.5h-6.1v3.7h6.8v2.5" fill="#efe9df"/><path d="M44.7 37.5h-.6v-5.3h2q.5 0 .9.2q.4.2.6.5q.2.3.2.8v.1q0 .5-.2.8q-.2.4-.6.6q-.4.2-.9.2h-1.4v2.1m0-4.7v2h1.4q.5 0 .8-.3q.3-.2.3-.7v-.1q0-.4-.3-.7q-.3-.2-.8-.2h-1.4m7.8 4.7h-.6v-5.3h2.1q.5 0 .9.2q.4.1.6.4q.2.4.2.8v.1q0 .5-.3.8q-.2.3-.6.4v.1q.3 0 .5.2q.2.2.2.5v1.8h-.7v-1.7q0-.2-.1-.4q-.1-.1-.4-.1h-1.8v2.2m0-4.7v1.9h1.5q.5 0 .8-.2q.3-.3.3-.7v-.1q0-.4-.3-.7q-.3-.2-.8-.2h-1.5m9.3 4.8q-1 0-1.5-.5q-.6-.6-.6-1.7v-1.2q0-1 .6-1.6q.5-.5 1.5-.5q.9 0 1.5.5q.6.6.6 1.6v1.2q0 1.1-.6 1.7q-.6.5-1.5.5m0-.6q.7 0 1.1-.4q.3-.4.3-1.1v-1.3q0-.7-.3-1.1q-.4-.5-1.1-.5q-.7 0-1.1.5q-.4.4-.4 1.1v1.3q0 .7.4 1.1q.4.4 1.1.4m7 .5h-.7v-5.3h2.1q.4 0 .8.2q.4.2.6.5q.2.3.2.8v.1q0 .5-.2.8q-.2.4-.6.6q-.4.2-.8.2h-1.4v2.1m0-4.7v2h1.3q.5 0 .8-.3q.3-.2.3-.7v-.1q0-.4-.3-.7q-.3-.2-.8-.2h-1.3m10.4 4.7h-3.3v-5.3h3.3v.6h-2.7v1.7h2.5v.6h-2.5v1.8h2.7v.6m4.8 0h-.6v-5.3h2.1q.5 0 .9.2q.4.1.6.4q.2.4.2.8v.1q0 .5-.3.8q-.2.3-.6.4v.1q.3 0 .5.2q.2.2.2.5v1.8h-.7v-1.7q0-.2-.1-.4q-.1-.1-.4-.1h-1.8v2.2m0-4.7v1.9h1.5q.5 0 .8-.2q.2-.3.2-.7v-.1q0-.4-.2-.7q-.3-.2-.8-.2h-1.5m9.2 4.7h-.6v-4.7h-1.7v-.6h4v.6h-1.7v4.7m7.8 0h-.7v-2l-1.9-3.3h.8l1.4 2.5h.1l1.4-2.5h.7l-1.8 3.3v2" fill="#9aa3b2"/></svg>'/*/logo*/;
const hd = (logo, nav) => `<header class="hd" data-hd><span class="lg" data-logo>${logo}</span><nav aria-hidden="true">${nav}</nav></header>`;

export const property = {
  id: 'property', biz: 'Keystone Property', fonts: 'Space Grotesk:wght@400;500;700|Martian Mono:wght@400;500',
  css: `.w-property{--ink:#efe9df;--mute:#97a0ae;--bg:#10151d;--card:#18202b;--card2:#1e2734;--line:rgba(239,233,223,.1);--lamp:#f0a35e;--late:#ff6b57;--fix:#5b9dff;--ren:#b79cff;--ok:#5fc596;background:var(--bg);color:var(--ink);font-family:'Space Grotesk',sans-serif;font-variant-numeric:tabular-nums}
.stage>.world.w-property{display:grid;grid-template-columns:minmax(0,1fr) minmax(480px,1.08fr);grid-template-rows:auto minmax(0,1fr);column-gap:clamp(18px,2vw,28px);padding:0 clamp(18px,2.4vw,32px)}
.w-property>.hd{grid-column:1/-1;display:flex;align-items:center;gap:26px;padding:clamp(16px,1.8vw,22px) 0 clamp(12px,1.4vw,18px)}
.w-property>.hd .lg{margin-right:auto;line-height:0}.w-property>.hd .lg svg{display:block;height:40px;width:auto}
.w-property>.hd nav{display:flex;gap:24px;font:500 13.5px 'Space Grotesk';color:#cfd5de}
.w-property .mono{font:400 10.5px 'Martian Mono',monospace;letter-spacing:.04em;text-transform:uppercase}
.w-property .viz{grid-column:1;grid-row:2;display:flex;flex-direction:column;gap:10px;padding-bottom:26px;min-width:0}
.w-property .scene{position:relative;flex:1 1 auto;min-height:430px;border-radius:12px;overflow:hidden;background:linear-gradient(#141c2e 0%,#25304a 46%,#4b4a5e 78%,#2a2e38 100%);box-shadow:0 0 0 1px var(--line)}
.w-property .scene canvas{position:absolute;inset:0;display:block;width:100%;height:100%}
.w-property .hud{position:absolute;inset:0;pointer-events:none}
.w-property .hud .when{position:absolute;left:16px;top:14px;display:flex;flex-direction:column;gap:5px}
.w-property .hud .when b{font:700 clamp(22px,2vw,28px)/1 'Space Grotesk';letter-spacing:-.02em}
.w-property .hud .when span{color:#b8bfcb}
.w-property .lgd{position:absolute;left:14px;bottom:12px;right:14px;display:flex;flex-wrap:wrap;gap:6px 14px;color:#d5dae2}
.w-property .lgd span{display:flex;align-items:center;gap:6px}.w-property .lgd i{width:10px;height:10px;border-radius:2px}
.w-property .tag{position:absolute;left:0;top:0;display:flex;align-items:center;gap:0;white-space:nowrap;opacity:0;transition:opacity .35s}
.w-property .tag::before{content:"";width:16px;height:1.5px;background:currentColor;flex:none}
.w-property .tag span{padding:4px 7px;border-radius:4px;background:rgba(12,16,23,.86);box-shadow:inset 0 0 0 1px currentColor;font:500 11.5px 'Space Grotesk';color:var(--ink)}
.w-property .tag em{font-style:normal}.w-property .tag span b{font:500 10px 'Martian Mono';margin-right:6px;color:currentColor}
.w-property .tag.l{flex-direction:row-reverse}
.w-property .tag.remind{color:var(--late)}.w-property .tag.repair{color:var(--fix)}.w-property .tag.renew{color:var(--ren)}
.w-property .hold{position:absolute;right:14px;top:14px;display:flex;flex-direction:column;align-items:center;gap:6px;padding:8px 12px 7px;border-radius:6px;background:rgba(12,16,23,.88);box-shadow:inset 0 0 0 1px var(--lamp);opacity:0;transition:opacity .3s;white-space:nowrap}
.w-property .hold.on{opacity:1}.w-property .hold span{font:500 12.5px 'Space Grotesk'}
.w-property .hold i{display:block;width:100%;height:2px;background:rgba(255,255,255,.12)}.w-property .hold i b{display:block;height:100%;width:var(--k,100%);background:var(--lamp)}
.w-property .hud .when,.w-property .hold{z-index:2}
.w-property .trans{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:14px;align-items:center;padding:6px 4px 0}
.w-property .pp{display:flex;align-items:center;gap:9px;min-height:40px;padding:0 15px 0 12px;border:1px solid var(--line);border-radius:7px;background:var(--card);color:var(--ink);font:500 13.5px 'Space Grotesk';cursor:pointer}
.w-property .pp svg{width:14px;height:14px;fill:currentColor}
.w-property .scrub{position:relative;padding:4px 0 22px}
.w-property .scrub input{width:100%;margin:0;accent-color:var(--lamp);cursor:pointer}
.w-property .ticks{position:absolute;left:8px;right:8px;bottom:0;height:20px;pointer-events:none}
.w-property .ticks i{position:absolute;bottom:13px;width:6px;height:6px;margin-left:-3px;border-radius:1px}
.w-property .ticks em{position:absolute;bottom:-2px;transform:translateX(-50%);font:400 9.5px 'Martian Mono';color:#7d8696;font-style:normal}
.w-property .trans output{font:500 11px 'Martian Mono';color:#c9cfd8;min-width:8.5em;text-align:right}
.w-property .side{grid-column:2;grid-row:2;display:flex;flex-direction:column;min-width:0;padding-bottom:26px}
.w-property h4{font:700 clamp(25px,2.25vw,32px)/1.04 'Space Grotesk';letter-spacing:-.03em;margin:8px 0 8px}
.w-property h4 em{font-style:normal;color:var(--lamp)}
.w-property .side>p{margin:0 0 14px;color:var(--mute);font-size:13.5px;line-height:1.45;max-width:46ch}
.w-property .stats{display:grid;grid-template-columns:1.15fr 1fr .9fr;border-top:1px solid var(--line);border-bottom:1px solid var(--line);margin-bottom:14px}
.w-property .stats>div{padding:10px 12px 10px 0}.w-property .stats>div+div{padding-left:12px;border-left:1px solid var(--line)}
.w-property .stats b{display:block;font:700 clamp(20px,1.75vw,24px)/1.1 'Space Grotesk';letter-spacing:-.02em;margin-top:5px;white-space:nowrap}
.w-property .stats small{display:block;font-size:11.5px;color:var(--mute);margin-top:2px}
.w-property .stats .c b{color:var(--lamp)}.w-property .stats .o b{color:#f1c1b8}
.w-property .bar{height:3px;margin-top:7px;background:rgba(255,255,255,.08)}.w-property .bar i{display:block;height:100%;width:0;background:var(--lamp);transition:width .5s}
.w-property .board{display:grid;grid-template-columns:.62fr 1.16fr 1.16fr 1fr;gap:7px;align-items:start}
.w-property .lane{min-width:0;border-radius:8px;background:rgba(255,255,255,.025);padding:8px 6px 6px;transition:background .3s,box-shadow .3s}
.w-property .lane h5{display:flex;justify-content:space-between;gap:6px;margin:0 2px 8px;color:#b9c0cb;font-weight:400}
.w-property .lane h5 i{font-style:normal;color:var(--ink)}
.w-property .lane.hot{background:rgba(240,163,94,.08);box-shadow:inset 0 0 0 1px rgba(240,163,94,.5)}
.w-property .cards{display:flex;flex-direction:column;gap:6px;min-height:30px}
.w-property .cd{position:relative;padding:8px 8px 8px 10px;border-radius:6px;background:var(--card2);box-shadow:inset 3px 0 0 var(--k,#888);font-size:12px;line-height:1.3}
.w-property .cd[data-k=remind],.w-property .cd[data-k=notice]{--k:var(--late)}.w-property .cd[data-k=repair]{--k:var(--fix)}.w-property .cd[data-k=renew]{--k:var(--ren)}.w-property .cd[data-k=ledger]{--k:var(--lamp)}
.w-property .cd strong{display:flex;gap:7px;align-items:baseline;font-weight:500;font-size:12.5px}
.w-property .cd .u{flex:none;font:500 10px 'Martian Mono',monospace;color:var(--k)}.w-property .cd .u:empty{display:none}
.w-property .cd small{display:block;margin-top:3px;color:var(--mute);font-size:11px}
.w-property .cd .ap{display:flex;align-items:center;justify-content:center;gap:6px;width:100%;margin-top:7px;min-height:30px;padding:4px 6px;line-height:1.15;border:0;border-radius:5px;background:var(--lamp);color:#1b130b;font:600 12.5px 'Space Grotesk';cursor:pointer}
.w-property .cd .ap:hover{background:#f6b57a}
.w-property .lane[data-col=done] .cd{padding:6px 8px 6px 10px;background:var(--card)}.w-property .lane[data-col=done] .cd strong{font-size:11.5px;color:#cfd5de}.w-property .lane[data-col=done] .cd small{margin-top:1px}
.w-property .lane[data-col=done] .cd small{color:var(--ok)}
.w-property .more{margin:2px 4px 0;color:#7d8696;font-size:10px}
.w-property .apall{display:none;margin:0 0 6px;width:100%;min-height:26px;border:1px solid rgba(240,163,94,.6);border-radius:5px;background:transparent;color:var(--lamp);font:500 11.5px 'Space Grotesk';cursor:pointer}
.w-property .lane.many .apall{display:block}
.w-property button:focus-visible,.w-property input:focus-visible{outline:2px solid #fff;outline-offset:2px}
.w-property .fine{margin:12px 0 0;font-size:11px;line-height:1.45;color:#7d8696}
@media(max-width:1100px) and (min-width:861px){.stage>.world.w-property{grid-template-columns:minmax(0,1fr) minmax(380px,1fr)}.w-property .board{grid-template-columns:1fr 1fr}}
@media(max-width:860px){
 .stage>.world.w-property{display:flex;flex-direction:column;padding:0}
 .w-property>.hd{order:-3;padding:14px 18px 12px}.w-property>.hd .lg svg{height:34px}.w-property>.hd nav{display:none}
 .w-property .viz{order:-2;padding:0;gap:6px}
 .w-property .scene{flex:none;height:clamp(360px,96vw,520px);min-height:0;border-radius:0;box-shadow:none}
 .w-property .trans{padding:6px 14px 0;gap:10px}
 .w-property .side{padding:10px 16px 20px}
 .w-property .board{grid-template-columns:1fr;gap:10px}.w-property .cards:empty{min-height:0}.w-property .lane:has(.cards:empty) h5{margin-bottom:0}
 .w-property .cd{font-size:13px}.w-property .cd strong{font-size:14px}.w-property .cd small{font-size:12px}
 .w-property .cd .ap{min-height:42px;font-size:14px}.w-property .apall{min-height:40px;font-size:13px}
 .w-property .tag.x{display:none}
}
@media(max-width:600px){.stage .world.w-property{padding-bottom:40px}.w-property .hold .xl{display:none}.w-property .trans output{min-width:0;font-size:10px}.w-property .pp .lb{display:none}.w-property .pp{padding:0 13px}
 .w-property .stats>div{padding-right:8px}.w-property .stats>div+div{padding-left:9px}.w-property .stats b{font-size:18.5px}.w-property .stats small{font-size:11px}.w-property .stats .mono{font-size:9px;letter-spacing:0;white-space:nowrap}
 .w-property .lgd{gap:4px 10px;bottom:10px}.w-property .lgd .mono{font-size:9.5px}.w-property .hud .when b{font-size:21px}}`,
  mount(root, c) {
    const reduce = c.reduce || reduceQ();
    const ICON = { play: '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1.5v11l9.5-5.5z"/></svg>', pause: '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M2.5 1.5h3v11h-3zM8.5 1.5h3v11h-3z"/></svg>' };
    const lanes = [['new', 'New'], ['wait', 'Waiting approval'], ['sent', 'Sent'], ['done', 'Done']];
    root.insertAdjacentHTML('beforeend', hd(LG_property, '<span>Owners</span><span>Residents</span><span>Pay rent</span>') +
      `<div class="viz"><div class="scene"><div class="hud" aria-hidden="true"><div class="when"><b class="dd"></b><span class="mono">Sample month · 20 units</span></div>` +
      `<div class="hold"><span><span class="xl">Waiting on you: </span>approve to send</span><i><b></b></i></div>` +
      `${[0, 1, 2].map(i => `<span class="tag${i === 2 ? ' x' : ''}"><span><b></b><em></em></span></span>`).join('')}` +
      `<div class="lgd mono"><span><i style="background:var(--lamp)"></i>Rent in</span><span><i style="background:var(--late)"></i>Late</span><span><i style="background:var(--fix)"></i>Repair open</span><span><i style="background:var(--ren)"></i>Renewal out</span></div></div></div>` +
      `<div class="trans"><button type="button" class="pp" aria-label="Pause the month"></button><div class="scrub"><input type="range" min="${T0}" max="${T1}" step="0.05" aria-label="Day of the month"><div class="ticks" aria-hidden="true"></div></div><output class="dl" aria-live="off"></output></div></div>` +
      `<div class="side"><span class="mono" style="color:var(--mute)">Admin automation · sample June</span><h4>The month runs itself.<br><em>You just approve.</em></h4>` +
      `<p>Rent gets posted, late notices drafted, repairs routed to the right vendor, renewals sent 60 days out. Nothing reaches a resident or vendor until you approve it.</p>` +
      `<div class="stats"><div class="c"><span class="mono" style="color:var(--mute)">Collected</span><b class="sc">$0</b><small class="sp">0 of 20 paid</small><div class="bar"><i></i></div></div>` +
      `<div class="o"><span class="mono" style="color:var(--mute)">Outstanding</span><b class="so">$0</b><small>of ${money(ROLL)} rent roll</small></div>` +
      `<div class="h"><span class="mono" style="color:var(--mute)">Hours saved</span><b class="sh">0.0</b><small>this month, sample</small></div></div>` +
      `<div class="board" aria-label="Task board">${lanes.map(([k, n]) => `<section class="lane" data-col="${k}"><h5 class="mono"><span>${n}</span><i>0</i></h5>${k === 'wait' ? '<button type="button" class="apall">Approve all</button>' : ''}<div class="cards"></div>${k === 'done' ? '<p class="more mono"></p>' : ''}</section>`).join('')}</div>` +
      `</div>`);

    const box = $(root, '.scene'), pp = $(root, '.pp'), rng = $(root, '.scrub input'), holdEl = $(root, '.hold');
    // event marks on the scrubber
    $(root, '.ticks').innerHTML = CARDS.filter(C => C.kind !== 'ledger').map(C => `<i style="left:${((C.c - T0) / (T1 - T0) * 100).toFixed(2)}%;background:var(${{ remind: '--late', notice: '--late', repair: '--fix', renew: '--ren' }[C.kind]})"></i>`).join('') +
      [1, 10, 20, 30].map(d => `<em style="left:${((d + .5 - T0) / (T1 - T0) * 100).toFixed(2)}%">${d}</em>`).join('');

    let t = reduce ? 12.4 : T0, A = {}, playing = !reduce, userPaused = reduce, hold = 0, holdIds = [], view = null, dead = false, raf = 0, last = 0, visible = true, endWait = 0;
    const els = {};  // card id → element

    function cardEl(C) {
      if (els[C.id]) return els[C.id];
      const e = document.createElement('article'); e.className = 'cd'; e.dataset.k = C.kind; e.dataset.id = C.id;
      e.innerHTML = `<strong><b class="u"></b><span></span></strong><small></small>`; return els[C.id] = e;
    }
    function text(x, M) {
      const { C, col } = x, d = v => dateOf(v).slice(5);
      if (C.kind === 'ledger') return ['', C.t, `${M.paid} of 20 paid · receipts emailed`];
      const n = Math.max(1, dayOf(t) - 5), late = `${money(RENT[C.u])}, ${n} day${n > 1 ? 's' : ''} late`;
      if (C.kind === 'remind' || C.kind === 'notice') {
        if (col === 'done') return [C.u, C.kind === 'notice' ? 'Second notice' : 'Reminder', `Paid ${d(M.pay(C.u))}`];
        return [C.u, C.t, col === 'sent' ? `Sent ${d(x.a)} · ${late}` : col === 'wait' ? `Draft ready · ${late}` : late];
      }
      if (C.kind === 'repair') {
        if (col === 'done') return [C.u, `${C.trade} job`, `Fixed ${d(x.d)}`];
        if (col === 'sent') return [C.u, C.t, t < x.sched ? `${C.v} · booked ${d(x.sched)}` : `${C.v} · on site`];
        return [C.u, C.t, col === 'wait' ? `Routed to ${C.trade.toLowerCase()} · work order for ${C.v}` : 'Resident request · routing'];
      }
      if (col === 'done') return [C.u, 'Renewal', `Signed ${d(x.d)}`];
      return [C.u, C.t, col === 'sent' ? `Sent ${d(x.a)} · awaiting signature` : C.why];
    }
    const sig = {}; let lastShape = '';
    function board(M) {
      const by = { new: [], wait: [], sent: [], done: [] };
      M.cards.forEach(x => by[x.col].push(x));
      by.done.sort((p, q) => q.d - p.d);
      const hidden = Math.max(0, by.done.length - 5); by.done = by.done.slice(0, 5);
      // FLIP: where each card was before it moved
      const shape = lanes.map(([k]) => by[k].map(x => x.C.id).join()).join('|'), moved = shape !== lastShape; lastShape = shape;
      const before = {}; if (!reduce && moved) for (const id in els) if (els[id].isConnected) before[id] = els[id].getBoundingClientRect();
      const live = new Set();
      for (const [k] of lanes) {
        const ln = $(root, `.lane[data-col=${k}]`), list = ln.querySelector('.cards');
        by[k].forEach((x, i) => {
          const e = cardEl(x.C); live.add(x.C.id); const [u, s, m] = text(x, M), key = k + u + s + m;
          if (sig[x.C.id] !== key) { sig[x.C.id] = key; e.querySelector('.u').textContent = u; e.querySelector('strong span').textContent = s; e.querySelector('small').textContent = m;
            let b = e.querySelector('.ap'); if (k === 'wait' && !b) { b = document.createElement('button'); b.type = 'button'; b.className = 'ap'; b.textContent = x.C.to === 'vendor' ? 'Approve work order' : 'Approve and send'; b.setAttribute('aria-label', `Approve: ${x.C.t}, unit ${x.C.u}`); e.append(b); } else if (k !== 'wait' && b) b.remove(); }
          if (list.children[i] !== e) list.insertBefore(e, list.children[i] || null);
        });
        while (list.children.length > by[k].length) list.lastElementChild.remove();
        ln.querySelector('h5 i').textContent = k === 'done' ? by.done.length + hidden : by[k].length;
        ln.classList.toggle('many', k === 'wait' && by.wait.length > 1);
        ln.classList.toggle('hot', k === 'wait' && hold > 0);
        if (k === 'done') ln.querySelector('.more').textContent = hidden ? `+ ${hidden} earlier` : '';
      }
      for (const id in els) if (!live.has(id)) { els[id].remove(); delete sig[id]; }
      if (!reduce) for (const id in before) { const e = els[id]; if (!e || !e.isConnected) continue; const r = e.getBoundingClientRect(), dx = before[id].left - r.left, dy = before[id].top - r.top;
        if (Math.abs(dx) + Math.abs(dy) > 2) e.animate([{ transform: `translate(${dx}px,${dy}px)` }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.2,.7,.2,1)' }); }
    }
    let lastStat = '';
    function render() {
      const M = model(t, A);
      $(root, '.dd').textContent = t < 1 ? 'Sun, May 31' : dateOf(t);
      $(root, '.dl').textContent = t < 1 ? 'May 31' : `Day ${dayOf(t)} of 30`;
      if (document.activeElement !== rng) rng.value = t;
      const st = `${M.got}|${M.hrs.toFixed(1)}`;
      if (st !== lastStat) { lastStat = st; $(root, '.sc').textContent = money(M.got); $(root, '.so').textContent = money(M.out); $(root, '.sh').textContent = M.hrs.toFixed(1);
        $(root, '.sp').textContent = `${M.paid} of 20 paid`; $(root, '.bar i').style.width = (M.got / ROLL * 100) + '%'; }
      board(M);
      holdEl.classList.toggle('on', hold > 0); holdEl.style.setProperty('--k', ''); $(root, '.hold b').style.width = (hold / HOLD * 100) + '%';
      view && view.set(M);
      return M;
    }
    function setPlay(on) {
      playing = on; pp.innerHTML = (on ? ICON.pause : ICON.play) + `<span class="lb">${on ? 'Pause' : t >= T1 - .01 ? 'Replay' : 'Play'}</span>`;
      pp.setAttribute('aria-label', on ? 'Pause the month' : t >= T1 - .01 ? 'Replay the month' : 'Play the month'); if (on) kick();
    }
    function approve(ids) {
      const M = model(t, A);
      ids.forEach(id => { const x = M.cards.find(y => y.C.id === id); if (!x || x.col !== 'wait') return; A[id] = t; view && view.send(K[id]); });
      holdIds = holdIds.filter(id => !(id in A)); if (hold > 0 && !holdIds.length) hold = 0;
      render(); kick();
    }
    root.addEventListener('click', e => {
      const b = e.target.closest('.ap'); if (b) { approve([b.closest('.cd').dataset.id]); return; }
      if (e.target.closest('.apall')) approve([...root.querySelectorAll('.lane[data-col=wait] .cd')].map(x => x.dataset.id));
    });
    pp.addEventListener('click', () => { if (!playing && t >= T1 - .01) { t = T0; A = {}; } userPaused = playing; hold = 0; holdIds = []; setPlay(!playing); render(); });
    rng.addEventListener('input', () => { t = +rng.value; hold = 0; holdIds = []; if (playing) { userPaused = true; setPlay(false); } render(); });

    function kick() { if (!raf && !dead) raf = requestAnimationFrame(frame); }
    function frame(now) {
      raf = 0; if (dead) return; const dt = last ? Math.min(.05, (now - last) / 1000) : .016; last = now;
      if (!visible) { last = 0; return; }
      if (playing) {
        if (hold > 0) {
          hold -= dt;
          if (hold <= 0 || !holdIds.length) { holdIds.forEach(id => { if (!(id in A)) { A[id] = t; view && view.send(K[id]); } }); hold = 0; holdIds = []; }
        } else if (t < T1) {
          const M0 = model(t, A), nt = Math.min(T1, t + dt / SEC_PER_DAY);
          // cards drafted in this step that nobody has approved: stop the month and wait (a few seconds) for the owner
          const due = CARDS.filter(C => C.kind !== 'ledger' && !(C.id in A) && C.c + .15 > t && C.c + .15 <= nt);
          if (due.length) { t = due[0].c + .16; hold = HOLD; holdIds = due.map(C => C.id); }
          else {
            // approvals that come due as the month plays send their envelope too
            M0.cards.forEach(x => { if (x.col === 'wait' && x.a > t && x.a <= nt) view && view.send(x.C); });
            t = nt;
          }
        } else if (!userPaused) {
          endWait += dt; if (endWait > 5) { endWait = 0; t = T0; A = {}; }
        } else setPlay(false);
        if (t >= T1 && userPaused) setPlay(false);
        render();
      }
      if (playing) kick();
    }
    const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) kick(); }, { rootMargin: '60px' }); io.observe(box);

    setPlay(playing);
    const fallback = () => { if (dead || box.querySelector('canvas')) return; view = flat(box); render(); };
    if (!hasGL()) fallback(); else import('/vendor/three.module.min.js').then(THREE => {
      if (dead) return;
      try { view = build(THREE, box, reduce); render(); }
      catch (e) { view && view.dispose && view.dispose(); view = null; fallback(); }
    }).catch(fallback);
    render(); kick();
    return { destroy() { dead = true; cancelAnimationFrame(raf); io.disconnect(); view && view.dispose(); view = null; } };
  }
};

/* ---------- canvas textures ---------- */
function canvasTex(THREE, w, h, draw, texs, srgb = true) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(cv); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; texs.push(t); return t;
}
const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

/* ---------- the building ---------- */
const BAY = 1, W = 8.8, D = 5.4, G = 1.9, FH = 1.5, H = G + FLOORS * FH, WW = .54, WH = .94;
function build(THREE, box, reduce) {
  const canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true'); box.prepend(canvas);
  const phone = matchMedia('(max-width: 860px)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); renderer.setClearColor(0, 0);
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;  // only the van and envelopes move
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene(), cam = new THREE.OrthographicCamera(-1, 1, 1, -1, .1, 200);
  const texs = [], geos = [], mats = [], aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const G_ = g => (geos.push(g), g), M_ = m => (mats.push(m), m);

  // dusk sky for reflections only (the page background shows through)
  {
    const env = new THREE.Scene(), sky = canvasTex(THREE, 8, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#1a2440'); gr.addColorStop(.42, '#3d4a72'); gr.addColorStop(.5, '#e2a07e'); gr.addColorStop(.56, '#5a4a52'); gr.addColorStop(1, '#1d1d24'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }, []);
    const s = new THREE.Mesh(new THREE.SphereGeometry(50, 24, 16), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide })); env.add(s);
    const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(env, .02).texture; scene.environmentIntensity = .55; pm.dispose();
    s.geometry.dispose(); s.material.dispose(); sky.dispose();
  }
  scene.add(new THREE.HemisphereLight('#8ea2d6', '#3b2d2a', .55));
  const key = new THREE.DirectionalLight('#ffcfa6', 2.1); key.position.set(9, 11, 12); key.castShadow = true;
  const sm = phone ? 1024 : 2048; key.shadow.mapSize.set(sm, sm); Object.assign(key.shadow.camera, { left: -10, right: 10, top: 10, bottom: -6, near: 1, far: 40 }); key.shadow.bias = -.0004; key.shadow.normalBias = .02; key.shadow.radius = 3;
  scene.add(key);
  const fill = new THREE.DirectionalLight('#7f93c8', .5); fill.position.set(-10, 5, 3); scene.add(fill);

  // textures
  const brick = canvasTex(THREE, 512, 512, (g, w, h) => {
    const r = rnd(7); g.fillStyle = '#5b3f37'; g.fillRect(0, 0, w, h); const bw = 512 / 10, bh = 512 / 26;
    for (let y = 0; y < 26; y++) for (let x = -1; x < 11; x++) { const ox = y % 2 ? bw / 2 : 0, v = r();
      g.fillStyle = `hsl(${12 + v * 8},${38 + v * 14}%,${30 + r() * 10}%)`; g.fillRect(x * bw + ox + 2, y * bh + 2, bw - 3.5, bh - 3.5); }
  }, texs);
  brick.anisotropy = aniso;
  const brickFront = brick.clone(), brickSide = brick.clone(); texs.push(brickFront, brickSide);
  brickFront.repeat.set(W / 2, (H - G) / 2); brickSide.repeat.set(D / 2, (H - G) / 2);
  const stone = canvasTex(THREE, 256, 256, (g, w, h) => { const r = rnd(3); g.fillStyle = '#d9d1c3'; g.fillRect(0, 0, w, h); for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() < .5 ? '90,80,70' : '255,250,240'},${r() * .07})`; g.fillRect(r() * w, r() * h, 2 + r() * 5, 2 + r() * 3); } }, texs);
  const base = canvasTex(THREE, 512, 256, (g, w, h) => { g.fillStyle = '#cfc6b6'; g.fillRect(0, 0, w, h); const r = rnd(11); for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(80,70,60,${r() * .06})`; g.fillRect(r() * w, r() * h, 3, 2); } g.fillStyle = 'rgba(60,52,44,.55)'; for (let y = 0; y < 5; y++) g.fillRect(0, y * h / 5, w, 3); }, texs);
  base.repeat.set(W / 3, 1);
  const rooms = [0, 1, 2].map(k => canvasTex(THREE, 128, 192, (g, w, h) => {
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, ['#ffd7a3', '#ffc98c', '#ffdcb0'][k]); gr.addColorStop(.6, ['#f3a35c', '#e8955a', '#f0ad6c'][k]); gr.addColorStop(1, '#8a4a2a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    const lamp = g.createRadialGradient(w * [.3, .7, .5][k], h * .42, 2, w * [.3, .7, .5][k], h * .42, w * .6); lamp.addColorStop(0, 'rgba(255,244,220,.9)'); lamp.addColorStop(1, 'rgba(255,244,220,0)'); g.fillStyle = lamp; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(70,32,18,.5)'; g.fillRect(0, 0, w * .16, h); g.fillRect(w * .84, 0, w * .16, h);   // curtains
    if (k === 1) { g.fillStyle = 'rgba(60,30,20,.45)'; g.fillRect(w * .2, h * .72, w * .5, h * .28); }   // a sofa back
    if (k === 2) { g.fillStyle = 'rgba(60,30,20,.4)'; g.fillRect(w * .55, h * .3, w * .22, h * .3); }     // a picture
  }, texs));
  const ground = canvasTex(THREE, 1024, 1024, (g, w, h) => {
    // plan view, 1 px = 3 cm; building footprint centered at (512, 400)
    const S = 1024 / 30, z = v => 400 + v * S;
    g.fillStyle = '#56565a'; g.fillRect(0, 0, w, h);
    g.fillStyle = '#8f8b85'; g.fillRect(0, z(D / 2) - 6, w, 1.7 * S + 6);                       // sidewalk
    g.strokeStyle = 'rgba(40,40,44,.35)'; g.lineWidth = 2; for (let x = 0; x < w; x += S * .9) { g.beginPath(); g.moveTo(x, z(D / 2)); g.lineTo(x, z(D / 2 + 1.7)); g.stroke(); }
    g.fillStyle = '#b5b0a8'; g.fillRect(0, z(D / 2 + 1.7), w, .16 * S);                          // curb
    g.fillStyle = '#2d3036'; g.fillRect(0, z(D / 2 + 1.86), w, 6 * S);                              // street
    g.fillStyle = 'rgba(220,214,200,.55)'; for (let x = 0; x < w; x += S * 1.6) g.fillRect(x, z(D / 2 + 4.9), S * .8, .1 * S);
    // fade the edges into the dusk
    const m = g.createRadialGradient(512, 470, 120, 512, 470, 500); m.addColorStop(0, 'rgba(0,0,0,1)'); m.addColorStop(.75, 'rgba(0,0,0,.85)'); m.addColorStop(1, 'rgba(0,0,0,0)');
    g.globalCompositeOperation = 'destination-in'; g.fillStyle = m; g.fillRect(0, 0, w, h);
  }, texs);
  ground.wrapS = ground.wrapT = THREE.ClampToEdgeWrapping; ground.anisotropy = aniso;
  const wood = canvasTex(THREE, 256, 64, (g, w, h) => { const r = rnd(5); for (let x = 0; x < w; x += 8) { g.fillStyle = `hsl(24,${30 + r() * 10}%,${22 + r() * 8}%)`; g.fillRect(x, 0, 8, h); } g.fillStyle = 'rgba(20,14,10,.7)'; [.2, .55, .85].forEach(y => g.fillRect(0, y * h, w, 2)); }, texs);

  const mat = {
    brickF: M_(new THREE.MeshStandardMaterial({ map: brickFront, roughness: .92 })), brickS: M_(new THREE.MeshStandardMaterial({ map: brickSide, roughness: .92 })),
    stone: M_(new THREE.MeshStandardMaterial({ map: stone, roughness: .8 })), base: M_(new THREE.MeshStandardMaterial({ map: base, roughness: .85 })),
    roof: M_(new THREE.MeshStandardMaterial({ color: '#2b2c31', roughness: .95 })), dark: M_(new THREE.MeshStandardMaterial({ color: '#202329', roughness: .6, metalness: .3 })),
    sash: M_(new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .55 })), ground: M_(new THREE.MeshStandardMaterial({ map: ground, roughness: .95, transparent: true, depthWrite: false })),
    wood: M_(new THREE.MeshStandardMaterial({ map: wood, roughness: .9 })), lamp: M_(new THREE.MeshStandardMaterial({ color: '#2a2a2a', emissive: '#ffd6a0', emissiveIntensity: 1.4 })),
    office: M_(new THREE.MeshStandardMaterial({ color: '#1d2632', roughness: .12, emissive: '#ffffff', emissiveMap: rooms[0], emissiveIntensity: .95 })),
    env: M_(new THREE.MeshStandardMaterial({ color: '#f3eee4', roughness: .7 }))
  };
  const add = (geo, m, x, y, z, par = scene) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; par.add(o); return o; };
  const boxG = (w, h, d) => G_(new THREE.BoxGeometry(w, h, d));

  const gnd = new THREE.Mesh(G_(new THREE.PlaneGeometry(30, 30)), mat.ground); gnd.rotation.x = -Math.PI / 2; gnd.position.set(0, 0, 15 - 400 / (1024 / 30)); gnd.receiveShadow = true; scene.add(gnd);
  // body: brick above the stone base; faces [+x, −x, +y, −y, +z, −z]
  add(boxG(W, H - G, D), [mat.brickS, mat.brickS, mat.roof, mat.roof, mat.brickF, mat.brickS], 0, G + (H - G) / 2, 0);
  add(boxG(W + .08, G, D + .08), mat.base, 0, G / 2, 0);
  add(boxG(W + .22, .14, D + .22), mat.stone, 0, G + .02, 0);                        // belt course
  add(boxG(W + .1, .32, D + .1), mat.stone, 0, H - .16, 0);                           // frieze
  add(boxG(W + .46, .16, D + .46), mat.stone, 0, H + .08, 0);                          // cornice
  add(boxG(W + .3, .1, D + .3), mat.stone, 0, H - .02, 0);
  // parapet and its coping, a ring around the roof
  for (const [w, d, x, z] of [[W, .2, 0, D / 2 - .1], [W, .2, 0, -D / 2 + .1], [.2, D - .4, W / 2 - .1, 0], [.2, D - .4, -W / 2 + .1, 0]]) {
    add(boxG(w, .42, d), [mat.brickS, mat.brickS, mat.roof, mat.roof, mat.brickF, mat.brickS], x, H + .37, z);
    add(boxG(w + (d < w ? .1 : .06), .07, d + (d < w ? .06 : .1)), mat.stone, x, H + .61, z); }
  add(boxG(W - .3, .02, D - .3), mat.roof, 0, H + .17, 0);
  // roof: stair bulkhead and a water tower
  add(boxG(1.3, .95, 1.4), mat.brickS, -2.2, H + .65, -1.1);
  { const tw = new THREE.Group(); tw.position.set(2.1, H + .16, -1.2); scene.add(tw);
    for (const [x, z] of [[-.42, -.42], [.42, -.42], [-.42, .42], [.42, .42]]) add(boxG(.06, 1.05, .06), mat.dark, x, .52, z, tw);
    add(boxG(1.0, .05, 1.0), mat.dark, 0, 1.05, 0, tw);
    add(G_(new THREE.CylinderGeometry(.58, .6, 1.0, 28, 1, false)), mat.wood, 0, 1.58, 0, tw);
    add(G_(new THREE.ConeGeometry(.66, .48, 28)), mat.roof, 0, 2.32, 0, tw); }

  // windows: instanced sashes (colored per unit), trim, and one glass pane per window
  const sashShape = (w, h) => { const s = new THREE.Shape(), f = .05, m = .022;
    s.moveTo(-w / 2 - f, -h / 2 - f); s.lineTo(w / 2 + f, -h / 2 - f); s.lineTo(w / 2 + f, h / 2 + f); s.lineTo(-w / 2 - f, h / 2 + f); s.closePath();
    for (const [x0, x1] of [[-w / 2, -m], [m, w / 2]]) for (const [y0, y1] of [[-h / 2, .02 - m], [.02 + m, h / 2]]) { const p = new THREE.Path(); p.moveTo(x0, y0); p.lineTo(x0, y1); p.lineTo(x1, y1); p.lineTo(x1, y0); p.closePath(); s.holes.push(p); }
    return s; };
  const sashG = G_(new THREE.ExtrudeGeometry(sashShape(WW, WH), { depth: .045, bevelEnabled: false }));
  const keyS = new THREE.Shape(); keyS.moveTo(-.055, -.1); keyS.lineTo(.055, -.1); keyS.lineTo(.085, .1); keyS.lineTo(-.085, .1); keyS.closePath();
  const keyG = G_(new THREE.ExtrudeGeometry(keyS, { depth: .09, bevelEnabled: false }));
  const sillG = boxG(WW + .2, .06, .13), linG = boxG(WW + .22, .14, .06), glassG = G_(new THREE.PlaneGeometry(WW, WH));
  const wins = [];  // { unit, x, y, z, ry }
  for (let f = 1; f <= FLOORS; f++) {
    const y = G + (f - 1) * FH + .82;
    for (let i = 0; i < 8; i++) wins.push({ u: f + LET[i >> 1], x: -W / 2 + .4 + BAY * (i + .5), y, z: D / 2, ry: 0 });
    for (const z of [D / 2 - 1.0, D / 2 - 2.1, D / 2 - 3.2]) wins.push({ u: f + 'A', x: -W / 2, y, z, ry: -Math.PI / 2 });
  }
  const N = wins.length, dummy = new THREE.Object3D();
  const inst = (geo, m) => { const im = new THREE.InstancedMesh(geo, m, N); im.castShadow = true; im.receiveShadow = true; scene.add(im); return im; };
  const sashI = inst(sashG, mat.sash), sillI = inst(sillG, mat.stone), linI = inst(linG, mat.stone), keyI = inst(keyG, mat.stone);
  const unitMat = {}, unitAnchor = {}, unitWins = {};
  UNITS.forEach((u, k) => { unitMat[u.id] = M_(new THREE.MeshStandardMaterial({ color: '#1b2531', roughness: .08, metalness: .1, emissive: '#ffffff', emissiveMap: rooms[k % 3], emissiveIntensity: 0 })); unitWins[u.id] = []; });
  const place = (im, i, w, dx, dy, dz) => { dummy.position.set(w.x, w.y, w.z); dummy.rotation.set(0, w.ry, 0); dummy.updateMatrix(); dummy.translateX(dx); dummy.translateY(dy); dummy.translateZ(dz); dummy.updateMatrix(); im.setMatrixAt(i, dummy.matrix); };
  wins.forEach((w, i) => {
    place(sashI, i, w, 0, 0, 0); place(sillI, i, w, 0, -WH / 2 - .08, .065); place(linI, i, w, 0, WH / 2 + .12, .03); place(keyI, i, w, 0, WH / 2 + .13, 0);
    sashI.setColorAt(i, new THREE.Color('#ece6da'));
    const gl = new THREE.Mesh(glassG, unitMat[w.u]); gl.position.set(w.x, w.y, w.z); gl.rotation.y = w.ry; gl.translateZ(.006); gl.receiveShadow = true; scene.add(gl);
    unitWins[w.u].push(i);
  });
  UNITS.forEach(u => { const fr = wins.filter(w => w.u === u.id && w.ry === 0); unitAnchor[u.id] = new THREE.Vector3(fr.reduce((a, w) => a + w.x, 0) / fr.length, fr[0].y + .1, D / 2 + .1); });
  // ground floor: the office windows, door, transom and a big keystone
  const shop = (x, w, h, y) => { add(G_(new THREE.PlaneGeometry(w, h)), mat.office, x, y, D / 2 + .046); const t = .06;
    add(boxG(w + 2 * t, t, .07), mat.dark, x, y + h / 2 + t / 2, D / 2 + .06); add(boxG(w + 2 * t, t, .07), mat.dark, x, y - h / 2 - t / 2, D / 2 + .06);
    for (const s of [-1, 0, 1]) add(boxG(t * (s ? 1 : .6), h, .07), mat.dark, x + s * (w / 2 + t / 2), y, D / 2 + .06); };
  shop(-2.55, 1.9, 1.0, 1.0); shop(2.55, 1.9, 1.0, 1.0);
  add(G_(new THREE.PlaneGeometry(.92, 1.42)), mat.office, 0, .83, D / 2 + .046); add(boxG(.08, 1.42, .07), mat.dark, 0, .83, D / 2 + .06);
  for (const s of [-1, 1]) add(boxG(.18, 1.7, .14), mat.stone, s * .58, .9, D / 2 + .07);
  add(boxG(1.38, .18, .16), mat.stone, 0, 1.73, D / 2 + .08);
  { const k = add(keyG, mat.stone, 0, 1.73, D / 2 + .06); k.scale.set(1.9, 1.6, 1.5); }
  add(boxG(1.5, .12, .5), mat.stone, 0, .06, D / 2 + .25);   // step
  // a street lamp
  add(G_(new THREE.CylinderGeometry(.035, .05, 2.5, 10)), mat.dark, -W / 2 + .2, 1.25, D / 2 + 1.45);
  add(boxG(.22, .2, .22), mat.lamp, -W / 2 + .2, 2.58, D / 2 + 1.45);
  add(boxG(.3, .05, .3), mat.dark, -W / 2 + .2, 2.71, D / 2 + 1.45);

  // the vendor's van: body, cab, wheels, and a side panel with the trade and name
  const vanSide = document.createElement('canvas'); vanSide.width = 512; vanSide.height = 160; const vg = vanSide.getContext('2d');
  const vanTex = new THREE.CanvasTexture(vanSide); vanTex.colorSpace = THREE.SRGBColorSpace; texs.push(vanTex);
  const van = new THREE.Group(); scene.add(van);
  const vanBody = M_(new THREE.MeshStandardMaterial({ color: '#f1efe9', roughness: .45 })), vanPanel = M_(new THREE.MeshStandardMaterial({ map: vanTex, roughness: .45 }));
  add(boxG(1.75, .92, .86), [vanBody, vanBody, vanBody, vanBody, vanPanel, vanBody], .2, .62, 0, van);
  add(boxG(.6, .62, .84), vanBody, -.86, .47, 0, van);
  add(boxG(.04, .34, .7), mat.dark, -1.15, .66, 0, van);
  for (const [x, z] of [[.75, .4], [-.7, .4], [.75, -.4], [-.7, -.4]]) { const wh = add(G_(new THREE.CylinderGeometry(.17, .17, .1, 18)), mat.dark, x, .17, z, van); wh.rotation.x = Math.PI / 2; }
  const VAN_X = W / 2 + 1.1, VAN_Z = D / 2 + 2.45, VAN_OFF = VAN_X + 16, VAN_GONE = -22;
  van.position.set(VAN_OFF, 0, VAN_Z); van.visible = false;
  let vanName = '';
  function paintVan(C) {
    if (vanName === C.v) return; vanName = C.v; const col = TRADE_COL[C.trade];
    vg.fillStyle = '#f1efe9'; vg.fillRect(0, 0, 512, 160); vg.fillStyle = col; vg.fillRect(0, 108, 512, 26);
    vg.fillStyle = '#1d232c'; vg.font = '600 44px "Space Grotesk", sans-serif'; vg.fillText(C.v, 26, 72);
    vg.fillStyle = col; vg.font = '500 22px "Space Grotesk", sans-serif'; vg.fillText(C.trade.toUpperCase(), 28, 100); vanTex.needsUpdate = true;
  }

  // envelopes: from the office door to the resident's window, or out to the street for a vendor
  const envG = boxG(.5, .33, .03), envM = M_(new THREE.MeshStandardMaterial({ color: '#f6f1e6', roughness: .6, emissive: '#f6f1e6', emissiveIntensity: .25 })), flights = [];
  const DOOR = new THREE.Vector3(0, 1.0, D / 2 + .35);

  const tagEls = [...box.querySelectorAll('.tag')], P = new THREE.Vector3();
  let W0 = 1, H0 = 1, raf = 0, last = 0, visible = true, dead = false, M = null;
  const cur = {}, goal = {}; UNITS.forEach(u => { cur[u.id] = goal[u.id] = 0; });
  const colNow = {}, STC = { late: new THREE.Color('#ff6b57'), repair: new THREE.Color('#5b9dff'), renew: new THREE.Color('#b79cff'), none: new THREE.Color('#ece6da') };
  const tmpC = new THREE.Color(); UNITS.forEach(u => { colNow[u.id] = STC.none.clone(); });
  let vanX = VAN_OFF, vanGoal = VAN_OFF;
  const lean = { x: 0, y: 0, tx: 0, ty: 0 }; let shadowDirty = true;

  function fit() {
    const az = (32 + lean.x * 5) * Math.PI / 180, el = (17 + lean.y * 3) * Math.PI / 180, tgt = new THREE.Vector3(.6, 5.2, 0);
    cam.position.set(tgt.x - Math.sin(az) * 40 * Math.cos(el), tgt.y + Math.sin(el) * 40, tgt.z + Math.cos(az) * 40 * Math.cos(el)); cam.lookAt(tgt); cam.updateMatrixWorld();
    const pts = [[-W / 2 - .3, -.1, D / 2 + .3], [W / 2 + .3, -.1, D / 2 + .3], [-W / 2 - .3, -.1, -D / 2], [-W / 2, H + 2.6, -D / 2], [W / 2, H + .7, D / 2], [-W / 2, H + .7, D / 2], [VAN_X + 1.1, 0, VAN_Z + .5], [VAN_X + 1.1, 1.1, VAN_Z - .5], [-W / 2 + .2, 0, D / 2 + 2.4]];
    let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; const v = new THREE.Vector3();
    for (const p of pts) { v.set(...p).applyMatrix4(cam.matrixWorldInverse); x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y); }
    // room for the date at the top left and the legend at the bottom
    const padT = phone ? 64 : 70, padB = phone ? 56 : 46, padX = phone ? 10 : 30;
    const sx = (x1 - x0) / Math.max(1, W0 - 2 * padX), sy = (y1 - y0) / Math.max(1, H0 - padT - padB), s = Math.max(sx, sy);
    const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 + (padB - padT) / 2 * s;
    cam.left = cx - W0 / 2 * s; cam.right = cx + W0 / 2 * s; cam.top = cy + H0 / 2 * s; cam.bottom = cy - H0 / 2 * s; cam.updateProjectionMatrix();
  }
  function size() { const r = box.getBoundingClientRect(); W0 = Math.max(1, r.width); H0 = Math.max(1, r.height); renderer.setSize(W0, H0, false); fit(); kick(); }

  function placeTags() {
    const list = M ? M.tags : [], on = [];
    tagEls.forEach((el, i) => {
      const s = list[i]; if (!s || getComputedStyle(el).display === 'none') { el.style.opacity = 0; return; }
      el.className = 'tag ' + s.kind + (i === 2 ? ' x' : '');
      el.querySelector('b').textContent = s.u; el.querySelector('em').textContent = s.txt;
      P.copy(unitAnchor[s.u]).project(cam);
      const x = (P.x + 1) / 2 * W0, wdt = el.offsetWidth, hgt = el.offsetHeight, left = x + 30 + wdt > W0 - 8;
      on.push({ el, x: left ? x - wdt - 22 : x + 22, y: (1 - P.y) / 2 * H0 - hgt / 2, w: wdt, h: hgt, left });
    });
    // labels on the same floor would sit on top of each other: push the lower one down
    on.sort((p, q) => p.y - q.y);
    on.forEach((a, i) => { for (let j = 0; j < i; j++) { const b = on[j]; if (a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h + 4) a.y = b.y + b.h + 4; } });
    on.forEach(a => { a.x = Math.max(6, Math.min(W0 - a.w - 6, a.x)); a.y = Math.max(6, Math.min(H0 - a.h - 40, a.y)); a.el.classList.toggle('l', a.left); a.el.style.opacity = 1; a.el.style.transform = `translate(${Math.round(a.x)}px,${Math.round(a.y)}px)`; });
  }
  function kick() { if (!raf && !dead) raf = requestAnimationFrame(frame); }
  function frame(now) {
    raf = 0; if (dead) return; const dt = last ? Math.min(.05, (now - last) / 1000) : .016; last = now; let busy = false;
    const k = reduce ? 1 : 1 - Math.exp(-dt * 6);
    let colorDirty = false;
    for (const u of UNITS) {
      const id = u.id, d = goal[id] - cur[id]; if (Math.abs(d) > .003) { cur[id] += d * k; busy = true; } else cur[id] = goal[id];
      unitMat[id].emissiveIntensity = cur[id];
      const want = STC[(M && M.units[id].st) || 'none'], c0 = colNow[id];
      if (Math.abs(c0.r - want.r) + Math.abs(c0.g - want.g) + Math.abs(c0.b - want.b) > .004) { c0.lerp(want, k); busy = true; colorDirty = true; unitWins[id].forEach(i => sashI.setColorAt(i, c0)); }
    }
    if (colorDirty) sashI.instanceColor.needsUpdate = true;
    // the van drives in from the right and parks; leaves the same way
    if (vanGoal === VAN_X && vanX < VAN_X - .3) vanX = VAN_OFF;   // a new visit always comes in from the right
    const dv = vanGoal - vanX; if (reduce) vanX = vanGoal; else if (Math.abs(dv) > .01) { vanX += Math.sign(dv) * Math.min(Math.abs(dv), Math.min(9, Math.max(1.4, Math.abs(dv) * 2.4)) * dt); busy = true; } else vanX = vanGoal;
    van.position.x = vanX; const vv = vanX < VAN_OFF - .5 && vanX > VAN_GONE + .5; if (vv !== van.visible) shadowDirty = true; van.visible = vv;
    for (let i = flights.length - 1; i >= 0; i--) {
      const f = flights[i]; f.k += dt / 1.25; const e = Math.min(1, f.k), s = e * e * (3 - 2 * e);
      f.m.position.lerpVectors(DOOR, f.to, s); f.m.position.y += Math.sin(Math.PI * s) * 1.6; f.m.rotation.set(0, (32 * Math.PI / 180) * -1 + Math.sin(s * 6) * .15, Math.sin(s * 9) * .2);
      f.m.scale.setScalar(e < .1 ? e * 10 : e > .9 ? (1 - e) * 10 : 1);
      if (e >= 1) { scene.remove(f.m); flights.splice(i, 1); shadowDirty = true; }
      busy = true;
    }
    lean.x += (lean.tx - lean.x) * .08; lean.y += (lean.ty - lean.y) * .08; if (Math.abs(lean.tx - lean.x) + Math.abs(lean.ty - lean.y) > .002) { busy = true; fit(); }
    if (flights.length || Math.abs(dv) > .01 || shadowDirty) { renderer.shadowMap.needsUpdate = true; shadowDirty = false; }
    if (visible) { renderer.render(scene, cam); placeTags(); }
    if (busy && visible) kick();
  }
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) kick(); }, { rootMargin: '60px' }); io.observe(box);
  const ro = new ResizeObserver(size); ro.observe(box);
  const finePtr = matchMedia('(pointer: fine)').matches && !reduce;
  const onMove = e => { if (!finePtr) return; const r = box.getBoundingClientRect(); lean.tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - .5) * 2)); lean.ty = Math.max(-1, Math.min(1, -((e.clientY - r.top) / r.height - .5) * 2)); kick(); };
  const onLeave = () => { lean.tx = lean.ty = 0; kick(); };
  box.addEventListener('pointermove', onMove); box.addEventListener('pointerleave', onLeave);
  size();

  return {
    set(m) {
      const first = !M; M = m;
      UNITS.forEach((u, i) => { goal[u.id] = m.units[u.id].lit ? .8 + ((i * 7) % 5) * .07 : 0; if (first) cur[u.id] = goal[u.id]; });
      if (m.van) { paintVan(m.van); vanGoal = VAN_X; } else vanGoal = vanX > VAN_OFF - 1 ? VAN_OFF : VAN_GONE;
      if (first) { vanX = m.van ? VAN_X : VAN_OFF; vanGoal = vanX; UNITS.forEach(u => colNow[u.id].copy(STC[m.units[u.id].st || 'none'])); }
      kick();
    },
    send(C) {
      if (reduce || dead) return;
      const to = C.to === 'vendor' ? new THREE.Vector3(VAN_X + .9, 1.2, VAN_Z + .4) : unitAnchor[C.u].clone().add(new THREE.Vector3(0, 0, .25));
      const m = new THREE.Mesh(envG, envM); m.castShadow = true; m.position.copy(DOOR); scene.add(m); flights.push({ m, to, k: 0 }); kick();
    },
    dispose() {
      dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); box.removeEventListener('pointermove', onMove); box.removeEventListener('pointerleave', onLeave);
      [sashI, sillI, linI, keyI].forEach(m => m.dispose());
      geos.forEach(g => g.dispose()); mats.forEach(m => m.dispose()); texs.forEach(t => t.dispose());
      scene.environment && scene.environment.dispose(); key.shadow.map && key.shadow.map.dispose();
      renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
    }
  };
}

/* ---------- no WebGL: a flat elevation of the same building ---------- */
function flat(box) {
  const cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); box.prepend(cv);
  const g = cv.getContext('2d'); let m = null;
  const ST = { late: '#ff6b57', repair: '#5b9dff', renew: '#b79cff' };
  function draw() {
    if (!m) return; const r = box.getBoundingClientRect(), dpr = Math.min(devicePixelRatio, 2), w = r.width, h = r.height;
    cv.width = Math.max(1, w * dpr); cv.height = Math.max(1, h * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
    const sc = Math.min((w - 40) / (W + 1), (h - 120) / (H + 1)), bx = w / 2 - W / 2 * sc, gy = h - 56;
    g.fillStyle = '#2d3036'; g.fillRect(0, gy, w, h - gy);
    g.fillStyle = '#7b4a3c'; g.fillRect(bx, gy - H * sc, W * sc, (H - G) * sc); g.fillStyle = '#cfc6b6'; g.fillRect(bx, gy - G * sc, W * sc, G * sc);
    g.fillStyle = '#d9d1c3'; g.fillRect(bx - 4, gy - H * sc - 6, W * sc + 8, 8);
    for (let f = 1; f <= FLOORS; f++) for (let i = 0; i < 8; i++) {
      const u = f + LET[i >> 1], U = m.units[u], x = bx + (.4 + i + .5 - WW / 2) * sc, y = gy - (G + (f - 1) * FH + .82 + WH / 2) * sc;
      g.fillStyle = U.st ? ST[U.st] : '#ece6da'; g.fillRect(x - 3, y - 3, WW * sc + 6, WH * sc + 6);
      g.fillStyle = U.lit ? '#f3b06a' : '#1b2531'; g.fillRect(x, y, WW * sc, WH * sc);
    }
    g.fillStyle = '#f3b06a'; g.fillRect(bx + (W / 2 - .46) * sc, gy - 1.54 * sc, .92 * sc, 1.42 * sc);
  }
  const ro = new ResizeObserver(draw); ro.observe(box);
  return { set(x) { m = x; draw(); }, send() {}, dispose() { ro.disconnect(); cv.remove(); } };
}
