// Flagship: Lead dashboard × Harbor Realty. A miniature harbor town on a plinth: every listing carries a pin whose
// height is its share of inquiries, and a new lead sends a ring out from the house it asked about. Under the model,
// a light report page: the funnel from visit to contract, cost per lead, speed to reply, commission by source.
// Updates are deliberately slow (one event every five or so seconds) and pause off screen or in a hidden tab.
import { minuteMax, $, esc, hasGL, reduceQ, money, kmoney, int, pct, sample, period, weeks, weekLabels, ratio, liveClock, liveButton, tweener, tips, lineChart, hBars, funnel, splitBar, segmented, chanToggles, feed, FIRST, INIT, pick, pickChan, rng, sizer, stage3d, ease } from './dash-kit.js';

const LG_realty = /*logo:realty*/'<svg viewBox="0 0 143.6 44" role="img" aria-label="Harbor Realty"><path d="M3 21L18 7L33 21" fill="none" stroke="#ffc857" stroke-width="3.2" stroke-linejoin="round" stroke-linecap="round"/><path d="M25 10V5.5H29V14" fill="none" stroke="#ffc857" stroke-width="2.4" stroke-linejoin="round"/><path d="M3 28q3.75-3.5 7.5 0t7.5 0t7.5 0t7.5 0M3 34.5q3.75-3.5 7.5 0t7.5 0t7.5 0t7.5 0" fill="none" stroke="#e8eef6" stroke-width="2" stroke-linecap="round"/><path d="M58.6 16l1.9-7.1q.3-1.1.3-1.6q-.1-.5-.6-.7q-.4-.2-1.5-.2l.2-.6q.8 0 2 0q1.2.1 2.4.1q1.4 0 2.6-.1q1.2 0 2 0l-.2.6q-1 0-1.6.2q-.5.2-.9.7q-.3.5-.6 1.6l-3.9 14.9q-.3 1.1-.3 1.6q.1.6.5.8q.5.1 1.5.2l-.1.6q-.7-.1-1.9-.1q-1.2 0-2.6 0q-1.2 0-2.4 0q-1.2 0-2.1.1l.2-.6q1-.1 1.6-.2q.5-.2.9-.8q.3-.5.6-1.6l1.9-7.2h-8.5l-1.9 7.2q-.2 1.1-.2 1.6q0 .6.5.8q.5.1 1.5.2l-.1.6q-.8-.1-2-.1q-1.2 0-2.4 0q-1.4 0-2.6 0q-1.2 0-2 .1l.2-.6q1-.1 1.5-.2q.6-.2.9-.8q.3-.5.6-1.6l4-14.9q.3-1.1.2-1.6q0-.5-.5-.7q-.5-.2-1.5-.2l.2-.6q.7 0 1.9 0q1.2.1 2.6.1q1.2 0 2.4-.1q1.2 0 2 0l-.1.6q-1 0-1.6.2q-.6.2-.9.7q-.3.5-.6 1.6l-1.9 7.1h8.4m18.4-2.9l.5-1.6q1 0 2-.1q.9-.1 1.8-.3l-3.9 13.3q-.1.4-.1.8q-.1.3 0 .6q.1.2.5.2q.5 0 1-.5q.5-.5 1.1-2l.4-1.4h.6l-.8 2.2q-.4 1.2-1 1.9q-.7.7-1.4 1q-.7.2-1.3.2q-1.5 0-2.1-.9q-.4-.6-.3-1.6q.1-1 .4-2.1l.1-.4q-.5 1.3-1.1 2.2q-1 1.5-2 2.2q-1.1.6-2.3.6q-1.6 0-2.3-1q-.8-1-.8-2.7q0-1.5.5-3.3q.5-1.7 1.4-3.3q.9-1.7 2.1-3q1.2-1.4 2.5-2.2q1.3-.8 2.6-.8q1 0 1.6.8q.3.5.3 1.2m-6.3 12.9q.6 0 1.2-.6q.7-.6 1.5-1.8q.7-1.2 1.3-2.8q.7-1.6 1.2-3.5l-.1.5l.8-3.3q.2-1.1-.1-1.7q-.3-.8-1-.8q-.7 0-1.5.8q-.7.7-1.5 1.9q-.7 1.2-1.4 2.8q-.6 1.6-.9 3.2q-.4 1.7-.4 3.3q0 1.1.2 1.6q.3.4.7.4m17.2-3.4l-1.1 4.4h-3.7l3.6-12.9q.3-.9.2-1.3q-.1-.3-.6-.3q-.5 0-1 .5q-.5.6-1 2l-.5 1.4h-.6l.8-2.2q.4-1.2 1.1-1.9q.6-.7 1.3-.9q.8-.3 1.6-.3q.9 0 1.4.4q.5.4.6 1q.1.6 0 1.4q0 .7-.2 1.4l-.5 2q.1-.3.2-.5q.8-2.1 1.6-3.3q.8-1.3 1.7-1.9q.9-.5 1.9-.5q1.1 0 1.7.6q.6.7.6 1.6q0 .7-.4 1.4q-.4.6-.9 1q-.6.4-1.4.4q-.7 0-1.2-.4q-.4-.4-.4-1.1q0-.7.3-1.2q.3-.6.8-1q.5-.3 1-.5q0 0-.1-.1q-.1 0-.2 0q-.7 0-1.4.5q-.7.4-1.4 1.4q-.8 1.1-1.5 2.7q-.8 1.7-1.6 4.1q-.3 1-.7 2.1m11.7 3.3q-.8.2-1.6.6q-1 .4-1.9 1l-.4-.2q.2-.4.3-.9q.1-.4.3-.9l5.3-18.5q.3-1-.1-1.5q-.3-.5-1.8-.5l.2-.6q2 0 3.5-.4q1.5-.3 2.9-.8l-3.7 12.9q.3-.7.6-1.2q1.1-2 2.2-2.9q1.1-.9 2.3-.9q1.7 0 2.6 1.1q.9 1.2.9 3.4q0 1.4-.3 3q-.4 1.6-1.2 3.1q-.8 1.6-1.9 2.9q-1.1 1.3-2.5 2.1q-1.4.7-3.2.7q-.9 0-1.6-.4q-.6-.4-.9-1.1m6.8-13.4q-.7 0-1.5.9q-.8.8-1.6 2.3q-.8 1.6-1.5 3.4q0 0 0 .1l-1.9 6.4q.3.5.7.7q.4.3 1 .3q.9 0 1.8-.8q.8-.7 1.6-2q.7-1.3 1.3-2.9q.6-1.5.9-3.2q.3-1.6.3-3q0-1.2-.3-1.7q-.3-.5-.8-.5m15.6-.8q-.8 0-1.6.8q-.8.8-1.5 2.2q-.7 1.3-1.3 3q-.6 1.7-.9 3.5q-.4 1.8-.4 3.4q0 1.2.4 1.7q.3.5.9.5q.8 0 1.6-.8q.8-.7 1.5-2.1q.7-1.3 1.3-3q.6-1.6.9-3.4q.3-1.8.3-3.5q0-1.3-.3-1.8q-.3-.5-.9-.5m-9.2 10.9q0-1.4.4-2.9q.4-1.6 1.1-3.1q.8-1.5 1.9-2.8q1.1-1.2 2.6-2q1.5-.7 3.4-.7q2.2 0 3.4 1.2q1.2 1.2 1.2 3.7q0 1.3-.4 2.9q-.4 1.5-1.1 3q-.8 1.6-1.9 2.8q-1.1 1.3-2.6 2q-1.5.7-3.4.7q-2.2 0-3.4-1.2q-1.2-1.2-1.2-3.6m20.7 0l-1.2 4.4h-3.7l3.6-12.9q.3-.9.2-1.3q-.1-.3-.5-.3q-.6 0-1.1.5q-.4.6-1 2l-.5 1.4h-.5l.7-2.2q.5-1.2 1.1-1.9q.6-.7 1.4-.9q.7-.3 1.5-.3q1 0 1.4.4q.5.4.6 1q.2.6.1 1.4q-.1.7-.3 1.4l-.5 2q.1-.3.2-.5q.8-2.1 1.6-3.3q.8-1.3 1.7-1.9q.9-.5 2-.5q1 0 1.6.6q.6.7.6 1.6q0 .7-.4 1.4q-.3.6-.9 1q-.6.4-1.3.4q-.8 0-1.2-.4q-.5-.4-.5-1.1q0-.7.3-1.2q.3-.6.8-1q.5-.3 1.1-.5q-.1 0-.2-.1q-.1 0-.2 0q-.6 0-1.3.5q-.7.4-1.5 1.4q-.7 1.1-1.5 2.7q-.8 1.7-1.6 4.1q-.3 1-.6 2.1" fill="#e8eef6"/><path d="M44.5 39.5h-1v-5.3h2.3q0 0 .2 0q.1 0 .2 0q.5.1.8.3q.3.3.4.6q.2.4.2.8q0 .7-.3 1.2q-.3.3-.6.4l1 2h-1.2l-.9-1.8h-1.1v1.8m0-4.4v1.7h1.2q.1 0 .2-.1q.1 0 .2 0q.2 0 .3-.2q.1-.1.1-.3q.1-.1.1-.3q0-.1-.1-.3q0-.1-.1-.3q-.1-.1-.3-.2q-.1 0-.2 0q-.1 0-.2 0h-1.2m11.2 4.4h-3.5v-5.3h3.5v.9h-2.5v1.2h2v.9h-2v1.4h2.5v.9m5.2 0h-1l1.6-5.3h1.5l1.6 5.3h-1l-.3-1.1h-2.1l-.3 1.1m.6-2h1.5l-.8-2.4l-.7 2.4m10.9 2h-3.3v-5.3h1v4.4h2.3v.9m5.8 0h-1v-4.4h-1.7v-.9h4.4v.9h-1.7v4.4m8.5 0h-1v-2.2l-1.8-3.1h1.2l1.1 2l1.2-2h1.1l-1.8 3.1v2.2" fill="#ffc857"/></svg>'/*/logo*/;

/* ---------- sample business (all numbers are samples) ---------- */
// visits/day, lead rate, toured rate, under-contract rate, $ per lead, commission per deal, minutes to first reply
const CH = [
  { id: 'zil', name: 'Zillow', color: '#2468c9', v: 60, lr: .035, br: .3, wr: .1, cpl: 52, val: 12600, rt: 6 },
  { id: 'rdc', name: 'Realtor.com', color: '#e06a2b', v: 38, lr: .03, br: .3, wr: .1, cpl: 41, val: 12600, rt: 8 },
  { id: 'web', name: 'Website', color: '#0e9a7a', v: 45, lr: .025, br: .4, wr: .1, cpl: 16, val: 12600, rt: 7 },
  { id: 'oh', name: 'Open houses', color: '#6a4ce2', v: 6, lr: .6, br: .25, wr: .06, cpl: 9, val: 12600, rt: 11 },
  { id: 'ref', name: 'Referrals', color: '#c2457f', v: 2, lr: .8, br: .6, wr: .2, cpl: 6, val: 12600, rt: 9 }
];
const TARGET = 5;  // minutes: speed to lead
const GOLD = '#ffc857';
const T = { ink: '#13233a', mute: '#5d6b7e', grid: '#e2dccf', surf: '#f6f2ea', font: 'Manrope, sans-serif' };
// the seven listings: address, area, price, where the pin stands (x, z on the model)
const LIST = [
  ['14 Wharf St', 'Harbor', '$1.24M', 1.4, .2], ['9 Bay View Ct', 'Harbor', '$865K', 5.2, 2.2], ['3 Ferry Pl', 'Harbor', '$639K', -4.6, -.7],
  ['220 Elm Ave', 'Uptown', '$712K', -2.2, -6], ['41 Oak Hill', 'Uptown', '$935K', 3.6, -7], ['5 Cedar Ln', 'Uptown', '$548K', -8.6, -6.4], ['77 Mill Rd', 'Riverside', '$489K', 9.6, -1.2]
];
// how each channel's inquiries spread over the listings (portals lean to the cheaper homes, referrals to the dearest)
const W = (() => { const R = rng(31), base = [.22, .17, .11, .15, .1, .12, .13]; const tilt = { zil: [-.04, 0, .03, 0, -.02, .03, .03], rdc: [-.03, 0, .02, .01, -.01, .02, .02], web: [.02, .01, 0, 0, .01, -.01, 0], oh: [.04, .03, 0, .02, 0, -.02, -.02], ref: [.08, .04, -.03, .02, .06, -.04, -.04] };
  return Object.fromEntries(CH.map(c => { const w = base.map((b, i) => Math.max(.02, b + tilt[c.id][i] + (R() - .5) * .03)), s = w.reduce((a, b) => a + b, 0); return [c.id, w.map(x => x / s)]; })); })();

export const realty = {
  id: 'realty', biz: 'Harbor Realty', fonts: 'Manrope:wght@400;500;600;700;800|Playfair Display:ital,wght@1,500;1,600',
  css: `.w-realty{--navy:#0c1a2b;--navy2:#13263c;--ln:#24405e;--ink:#e8eef6;--mute:#93a6bd;--paper:#f6f2ea;--pink:#13233a;--gold:${GOLD};background:var(--navy);color:var(--ink);font-family:Manrope,sans-serif;font-variant-numeric:tabular-nums}
.w-realty>.hd{display:flex;align-items:center;gap:26px;padding:18px clamp(18px,2.6vw,34px) 0}
.w-realty>.hd .lg{margin-right:auto;line-height:0}.w-realty>.hd .lg svg{height:42px;width:auto;display:block}
.w-realty>.hd nav{display:flex;gap:24px;font:600 13.5px Manrope}
.w-realty .live{display:flex;align-items:center;gap:8px;height:34px;padding:0 13px;border:1px solid var(--ln);border-radius:17px;background:transparent;color:var(--ink);font:700 12.5px Manrope;letter-spacing:.04em;cursor:pointer}
.w-realty .live i{width:7px;height:7px;border-radius:50%;background:var(--gold);animation:hrP 2.4s ease-in-out infinite}
.w-realty .live[aria-pressed=true] i{background:var(--mute);animation:none}
@keyframes hrP{50%{opacity:.25}}
.w-realty button:focus-visible{outline:2px solid var(--gold);outline-offset:2px}
.w-realty .eb{font:800 11px Manrope;letter-spacing:.16em;text-transform:uppercase;color:var(--mute)}
.w-realty h4{margin:6px 0 0;font:italic 600 clamp(30px,3vw,42px)/1.02 'Playfair Display';letter-spacing:-.01em}
.w-realty .ttl{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:14px 24px;padding:22px clamp(18px,2.6vw,34px) 16px}
.w-realty .ctl{display:flex;flex-wrap:wrap;align-items:center;gap:8px 14px}
.w-realty .seg{display:flex;padding:3px;border-radius:9px;background:var(--navy2)}
.w-realty .seg button{height:32px;padding:0 13px;border:0;border-radius:7px;background:transparent;color:var(--mute);font:700 13px Manrope;cursor:pointer}
.w-realty .seg button[aria-pressed=true]{background:var(--ink);color:var(--navy)}
.w-realty .chs{display:flex;flex-wrap:wrap;gap:6px}
.w-realty .chs button{display:flex;align-items:center;gap:7px;height:38px;padding:0 12px;border:1px solid var(--ln);border-radius:9px;background:transparent;color:var(--ink);font:600 12.5px Manrope;cursor:pointer}
.w-realty .chs i{width:9px;height:9px;border-radius:2px}
.w-realty .chs button[aria-pressed=false]{color:#6d819a;border-style:dashed}.w-realty .chs button[aria-pressed=false] i{background:transparent!important;box-shadow:inset 0 0 0 1.5px #6d819a}
.w-realty .hero{display:grid;grid-template-columns:minmax(0,1fr) 330px;gap:0;margin:0 clamp(18px,2.6vw,34px);border:1px solid var(--ln);border-radius:14px;overflow:hidden;background:#17304a}
.w-realty .scene{position:relative;min-height:440px;overflow:hidden;touch-action:pan-y}
.w-realty .scene canvas,.w-realty .scene .flat{position:absolute;inset:0;width:100%;height:100%;display:block}
.w-realty .pins{position:absolute;inset:0;pointer-events:none}
.w-realty .chip{position:absolute;left:0;top:0;transform:translate(-50%,-100%);padding:3px 7px;border-radius:5px;background:rgba(12,26,43,.86);color:#fff;font:700 11.5px Manrope;white-space:nowrap;transition:background-color .4s}
.w-realty .chip.hot{background:var(--gold);color:var(--navy)}
.w-realty .chip small{font-weight:500;color:#b8c6d8;margin-left:4px}.w-realty .chip.hot small{color:#13233a}
.w-realty .sclab{position:absolute;left:16px;bottom:14px;font:600 11.5px Manrope;color:#a9bad0;pointer-events:none}
.w-realty .board{background:var(--navy2);border-left:1px solid var(--ln);padding:16px 18px 14px;display:flex;flex-direction:column}
.w-realty .board h5,.w-realty .rep h5{margin:0;font:italic 600 20px/1.15 'Playfair Display'}
.w-realty .board .sub{display:block;margin:3px 0 8px;font-size:12px;color:var(--mute)}
.w-realty .lst{list-style:none;margin:0;padding:0;flex:1;display:flex;flex-direction:column;justify-content:space-between}
.w-realty .lst li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1px 10px;padding:7px 8px;margin:0 -8px;border-radius:7px;transition:background-color .6s}
.w-realty .lst li.hot{background:rgba(255,200,87,.09);box-shadow:inset 3px 0 0 var(--gold)}
.w-realty .lst b{font-size:13.5px;font-weight:700}.w-realty .lst .n{font-size:15px;font-weight:800;text-align:right}
.w-realty .lst small{font-size:11.5px;color:var(--mute)}.w-realty .lst .t{text-align:right}
.w-realty .lst .br{grid-column:1/3;height:4px;border-radius:2px;background:#203a57;margin-top:4px;overflow:hidden}.w-realty .lst .br i{display:block;height:100%;border-radius:2px;background:var(--gold)}
.w-realty .kpis{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));margin:0 clamp(18px,2.6vw,34px);padding:18px 0 26px}
.w-realty .kpi{padding:0 18px;border-left:1px solid var(--ln);min-width:0}.w-realty .kpi:first-child{padding-left:0;border-left:0}
.w-realty .kpi b{display:block;margin:7px 0 3px;font:700 30px/1.05 Manrope;letter-spacing:-.03em;white-space:nowrap}
.w-realty .kpi small{font-size:12px;color:var(--mute)}
.w-realty .rep{background:var(--paper);color:#13233a;padding:30px clamp(18px,2.6vw,34px) 60px;flex:1 0 auto}
.w-realty .rep>.eb{color:#7b6a4a}
.w-realty .rep h4{margin-bottom:20px}
.w-realty .grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) 290px;grid-template-areas:"fun trend trend feed" "cpl resp rev feed";gap:26px 30px}
.w-realty .rep section{min-width:0}.w-realty .rep .sub{display:block;margin:3px 0 14px;font-size:12px;color:#5d6b7e}
.w-realty .a-fun{grid-area:fun}.w-realty .a-trend{grid-area:trend}.w-realty .a-feed{grid-area:feed}.w-realty .a-cpl{grid-area:cpl}.w-realty .a-resp{grid-area:resp}.w-realty .a-rev{grid-area:rev}
.w-realty .cv{width:100%;line-height:0}.w-realty .cv svg{display:block;overflow:visible}
.w-realty .a-feed{border-left:1px solid #e2dccf;padding-left:24px}
.w-realty .fd{list-style:none;margin:6px 0 0;padding:0;position:relative}
.w-realty .fd:before{content:'';position:absolute;left:4px;top:8px;bottom:8px;width:1px;background:#d8d0bf}
.w-realty .fd li{position:relative;padding:0 0 15px 20px;font-size:13px;line-height:1.4}
.w-realty .fd li:before{content:'';position:absolute;left:0;top:5px;width:9px;height:9px;border-radius:50%;background:var(--c,#13233a);box-shadow:0 0 0 3px var(--paper)}
.w-realty .fd li.new{animation:hrIn .9s cubic-bezier(.2,.8,.2,1)}
@keyframes hrIn{from{opacity:0;transform:translateY(-8px)}}
.w-realty .fd .h{display:flex;justify-content:space-between;gap:8px}.w-realty .fd b{font-weight:700}.w-realty .fd time{font-size:11.5px;color:#5d6b7e;white-space:nowrap}
.w-realty .fd .d{color:#3e4c5f}.w-realty .fd .v{font-size:12px;color:#5d6b7e}
.w-realty .rv{display:flex;flex-direction:column;gap:12px}
.w-realty .rv ul{list-style:none;margin:0;padding:0;display:grid;gap:7px}
.w-realty .rv li{display:grid;grid-template-columns:10px minmax(0,1fr) auto auto;align-items:center;gap:8px;font-size:12.5px}
.w-realty .rv li i{width:10px;height:10px;border-radius:2px}.w-realty .rv li b{font-weight:700}.w-realty .rv li small{color:#5d6b7e;width:3.2em;text-align:right}
.w-realty .rv .tot{font:700 26px/1 Manrope;letter-spacing:-.02em}.w-realty .rv .tot small{display:block;margin-top:4px;font:500 12px Manrope;color:#5d6b7e;letter-spacing:0}
.w-realty .tip{position:absolute;left:0;top:0;z-index:20;pointer-events:none;opacity:0;transition:opacity .15s;padding:8px 11px;border-radius:8px;background:#13233a;color:#fff;font:500 12px/1.4 Manrope;box-shadow:0 8px 24px rgba(0,0,0,.3);max-width:260px}
.w-realty .tip.on{opacity:1}.w-realty .tip b{display:block;font-size:13px}.w-realty .tip span{display:block;color:#b8c6d8}
@media(max-width:1060px){.w-realty .grid{grid-template-columns:1fr 1fr;grid-template-areas:"fun trend" "cpl resp" "rev feed"}.w-realty .a-feed{border-left:0;padding-left:0}.w-realty .kpis{grid-template-columns:repeat(3,minmax(0,1fr));row-gap:18px}.w-realty .kpi:nth-child(4){border-left:0;padding-left:0}.w-realty .hero{grid-template-columns:1fr}.w-realty .board{border-left:0;border-top:1px solid var(--ln)}}
@media(max-width:760px){
 .w-realty>.hd{padding:14px 16px 0}.w-realty>.hd nav{display:none}.w-realty>.hd .lg svg{height:36px}
 .w-realty .top{display:flex;flex-direction:column}
 .w-realty .ttl{display:contents}.w-realty .ttl>div:first-child{order:0;padding:18px 16px 14px}.w-realty .ctl{order:4;padding:18px 16px 6px}
 .w-realty .kpis{order:1;grid-template-columns:1fr 1fr;margin:0 16px;padding:0 0 16px;row-gap:14px}.w-realty .kpi{padding:0 12px}.w-realty .kpi:nth-child(odd){border-left:0;padding-left:0}.w-realty .kpi:nth-child(4){border-left:1px solid var(--ln);padding-left:12px}.w-realty .kpi:last-child{grid-column:1/3}.w-realty .kpi b{font-size:26px}
 .w-realty .hero{order:2;margin:0 12px;border-radius:12px}.w-realty .scene{min-height:0;height:330px}.w-realty .chip small{display:none}.w-realty .sclab{left:12px;right:12px;bottom:10px;font-size:11px}
 .w-realty .seg{width:100%}.w-realty .seg button{flex:1;height:40px}.w-realty .chs button{height:42px}
 .w-realty .rep{padding:26px 16px 30px}.w-realty .grid{grid-template-columns:1fr;grid-template-areas:"fun" "trend" "feed" "cpl" "resp" "rev";gap:30px}
 .w-realty h4{font-size:30px}
}`,
  mount(root, c) {
    const reduce = c.reduce || reduceQ();
    const S = sample({ seed: 2026, chans: CH, dow: [1.35, .85, .9, .95, 1, 1.1, 1.4], rtFrom: 1.8 });
    const R = rng(1906);
    root.insertAdjacentHTML('beforeend', `<header class="hd" data-hd><span class="lg" data-logo>${LG_realty}</span><nav aria-hidden="true"><span>Buy</span><span>Sell</span><span>Agents</span></nav><button class="live" type="button"><i aria-hidden="true"></i><span>Live</span></button></header>
<div class="top"><div class="ttl"><div><span class="eb">Lead dashboard</span><h4>Who's asking about what</h4></div><div class="ctl"></div></div>
<div class="hero"><div class="scene" aria-hidden="true"><div class="pins"></div><span class="sclab">Pin height = share of inquiries · rings mark a new lead</span></div>
<div class="board"><h5>Listings</h5><span class="sub bsub"></span><ol class="lst" aria-label="Inquiries by listing"></ol></div></div>
<div class="kpis" aria-label="Key numbers"></div></div>
<div class="rep"><span class="eb">Pipeline report</span><h4>From first click to contract</h4><div class="grid">
<section class="a-fun"><h5>The funnel</h5><span class="sub fsub"></span><div class="cv c-fun"></div></section>
<section class="a-trend"><h5>Twelve weeks</h5><span class="sub">Leads and tours per week · shaded weeks are the selected range</span><div class="cv c-trend"></div></section>
<section class="a-feed"><h5>Latest inquiries</h5><span class="sub">Newest first, as they arrive</span><ol class="fd" aria-label="Latest inquiries"></ol></section>
<section class="a-cpl"><h5>Cost per lead</h5><span class="sub">By channel · dashed line is the average</span><div class="cv c-cpl"></div></section>
<section class="a-resp"><h5>Speed to lead</h5><span class="sub">Average minutes to first reply · target ${TARGET}</span><div class="cv c-resp"></div></section>
<section class="a-rev"><h5>Commission by source</h5><span class="sub rsub"></span><div class="rv"></div></section></div></div>`);

    const range = segmented({ label: 'Date range', options: [['7', '7 days'], ['30', '30 days'], ['90', '90 days']], value: '30' });
    const chans = chanToggles({ label: 'Channels', chans: CH });
    $(root, '.ctl').append(range.el, chans.el);
    const KP = [['leads', 'Leads', int], ['booked', 'Tours', int], ['won', 'Under contract', int], ['cpl', 'Cost per lead', v => money(v)], ['reply', 'Speed to lead', v => v.toFixed(1) + ' min']];
    $(root, '.kpis').innerHTML = KP.map(([k, l]) => `<div class="kpi"><span class="eb">${l}</span><b class="k-${k}">0</b><small class="d-${k}"></small></div>`).join('');
    $(root, '.lst').innerHTML = LIST.map(([a, area, price], i) => `<li data-i="${i}"><b>${a}</b><span class="n l-n">0</span><small>${area} · ${price}</small><small class="t l-t">0 tours</small><span class="br"><i class="l-b" style="width:0"></i></span></li>`).join('');
    const liEls = [...root.querySelectorAll('.lst li')];

    /* ---------- the numbers ---------- */
    // live leads per listing and channel, so a lead lands on the exact listing it asked about
    const liveL = LIST.map(() => Object.fromEntries(CH.map(ch => [ch.id, 0]))), liveB = LIST.map(() => Object.fromEntries(CH.map(ch => [ch.id, 0]))), liveC = Object.fromEntries(CH.map(ch => [ch.id, [0, 0]]));
    const XS = weekLabels(S);
    function model() {
      const n = +range.get(), ids = chans.get(), { cur, prev } = period(S, ids, n), Wk = weeks(S, ids);
      const per = CH.map(ch => { const s = period(S, [ch.id], n).cur; return { on: ids.includes(ch.id) ? 1 : 0, leads: s.leads, booked: s.booked, cpl: ratio(s.spend, s.leads), rev: s.rev }; });
      const lst = LIST.map((_, i) => { let l = 0, b = 0; CH.forEach((ch, k) => { if (!ids.includes(ch.id)) return; l += (per[k].leads - liveC[ch.id][0]) * W[ch.id][i] + liveL[i][ch.id]; b += (per[k].booked - liveC[ch.id][1]) * W[ch.id][i] + liveB[i][ch.id]; }); return { l, b }; });
      const k = { leads: cur.leads, booked: cur.booked, won: cur.won, cpl: ratio(cur.spend, cur.leads), reply: ratio(cur.resp, cur.leads) }, p = { leads: prev.leads, booked: prev.booked, won: prev.won, cpl: ratio(prev.spend, prev.leads), reply: ratio(prev.resp, prev.leads) };
      return { n, k, p, per, lst, fun: [cur.visits, cur.leads, cur.booked, cur.won], wl: Wk.map(w => w.leads), wb: Wk.map(w => w.booked), wr: Wk.map(w => ratio(w.resp, w.leads)), rev: cur.rev };
    }
    const cv = k => $(root, '.c-' + k), wOf = el => Math.max(120, Math.floor(el.clientWidth));
    const delta = (k, v, pv, n) => { if (!(pv > 0)) return ''; const d = v - pv;
      if (k === 'reply') return `${d <= 0 ? '▼' : '▲'} ${Math.abs(d).toFixed(1)} min ${d <= 0 ? 'faster' : 'slower'}`;
      if (k === 'cpl') return Math.abs(d) < .5 ? `Flat vs prior ${n} days` : `${d <= 0 ? '▼' : '▲'} ${money(Math.abs(d))} vs prior ${n} days`;
      return `${d >= 0 ? '▲' : '▼'} ${Math.abs(d / pv * 100).toFixed(0)}% vs prior ${n} days`; };
    let view = null;
    function render(v, to) {
      const n = to.n;
      KP.forEach(([k, , f]) => { $(root, '.k-' + k).textContent = f(v.k[k]); $(root, '.d-' + k).textContent = delta(k, to.k[k], to.p[k], n); });
      const mx = Math.max(1, ...v.lst.map(x => x.l));
      liEls.forEach((li, i) => { li.querySelector('.l-n').textContent = int(v.lst[i].l); li.querySelector('.l-t').textContent = int(v.lst[i].b) + ' tours'; li.querySelector('.l-b').style.width = (v.lst[i].l / mx * 100).toFixed(1) + '%'; });
      view && view.heights(v.lst.map(x => x.l / mx), v.lst.map(x => Math.round(x.l)));
      const steps = [{ label: 'Visits', v: v.fun[0] }, { label: 'Leads', v: v.fun[1] }, { label: 'Toured', v: v.fun[2] }, { label: 'Contract', v: v.fun[3] }];
      cv('fun').innerHTML = funnel({ w: wOf(cv('fun')), h: 214, steps, color: '#13233a', T, mode: 'cols', title: 'Funnel: ' + steps.map(s => s.label + ' ' + int(s.v)).join(', ') });
      const band = [Math.max(0, 12 - Math.ceil(n / 7)), 11];
      cv('trend').innerHTML = lineChart({ w: wOf(cv('trend')), h: 214, xs: XS, T, band, endW: 64, title: 'Leads and tours per week, last 12 weeks',
        series: [{ name: 'Leads', vals: v.wl, color: '#13233a', ends: true }, { name: 'Tours', vals: v.wb, color: '#c08a1e', area: true, ends: true }] });
      const on = CH.map((ch, i) => [ch, v.per[i]]).filter((_, i) => to.per[i].on);
      const avg = ratio(on.reduce((a, [, p]) => a + p.cpl * p.leads, 0), on.reduce((a, [, p]) => a + p.leads, 0));
      cv('cpl').innerHTML = hBars({ w: wOf(cv('cpl')), T, labelW: 92, rows: on.map(([ch, p]) => ({ label: ch.name, v: p.cpl, color: ch.color, tip: `${money(p.cpl)} per lead|${ch.name}|${int(p.leads)} leads` })), fmt: x => money(x), ref: { v: avg, label: 'Avg ' + money(avg) }, title: 'Cost per lead by channel' });
      cv('resp').innerHTML = lineChart({ w: wOf(cv('resp')), h: 176, xs: XS, T, band, fmt: x => x.toFixed(1) + ' min', yfmt: x => Math.round(x) + 'm', ref: { v: TARGET, label: `Target ${TARGET} min` }, max: minuteMax(v.wr, TARGET), title: 'Average minutes to first reply, per week',
        series: [{ name: 'avg reply', vals: v.wr, color: '#13233a' }] });
      const tot = on.reduce((a, [, p]) => a + p.rev, 0), parts = on.map(([ch, p]) => ({ ch, v: p.rev })).sort((a, b) => b.v - a.v);
      $(root, '.rv').innerHTML = `<div class="tot">${kmoney(tot)}<small>gross commission, last ${n} days</small></div>` + splitBar({ w: wOf($(root, '.rv')), h: 16, T, parts: parts.map(p => ({ v: p.v, color: p.ch.color, tip: `${kmoney(p.v)}|${p.ch.name}|${pct(ratio(p.v, tot))} of commission` })) }) +
        `<ul>${parts.map(p => `<li><i style="background:${p.ch.color}"></i><span>${esc(p.ch.name)}</span><b>${p.v > 0 ? kmoney(p.v) : '—'}</b><small>${p.v > 0 ? pct(ratio(p.v, tot)) : ''}</small></li>`).join('')}</ul>`;
      $(root, '.fsub').textContent = `Last ${n} days · visits drawn off scale`; $(root, '.rsub').textContent = 'Closed and under contract, sample 2.5% side';
      $(root, '.bsub').textContent = `Inquiries in the last ${n} days`;
    }
    const tw = tweener(render, reduce);
    const update = instant => tw.set(model(), instant);

    /* ---------- the feed ---------- */
    const ASK = ['Asked for a showing Saturday', 'Wants the HOA details', 'Asked if the price is firm', 'Pre-approved, wants a tour', 'Asked about parking', 'Wants the disclosure packet', 'Asked about the school district'];
    const fd = feed($(root, '.fd'), { max: 6, reduce, row: it => `<div class="h"><b>${esc(it.head)}</b><time data-t="${it.t}"></time></div><div class="d">${esc(it.name)} · ${esc(LIST[it.li][0])}</div><div class="v">${esc(it.det)} · via ${esc(it.ch.name)}</div>` });
    const li0 = () => { const x = R(); let a = 0; for (let i = 0; i < LIST.length; i++) { a += [.22, .17, .11, .15, .1, .12, .13][i]; if (x <= a) return i; } return 0; };
    [420, 380, 333, 290, 251, 214, 180, 151, 122, 95, 71, 48, 33, 19, 8, 3].forEach(m => { const ch = pickChan(R, CH, CH.map(x => x.id)), tour = m % 2 === 1; fd.push({ t: Date.now() - m * 6e4, ch, li: li0(), name: pick(R, FIRST) + ' ' + pick(R, INIT) + '.', head: tour ? 'Tour booked' : 'New lead', det: tour ? 'Tour set for this weekend' : pick(R, ASK) }, true); });
    const keep = it => chans.get().includes(it.ch.id);
    fd.filter(keep);
    // the <li> dot takes the channel's color
    const colorDots = () => root.querySelectorAll('.fd li').forEach((li, i) => { const it = fd.hist.filter(keep)[i]; if (it) li.style.setProperty('--c', it.ch.color); });
    colorDots();

    range.on(() => update()); chans.on(() => { update(); fd.filter(keep); colorDots(); });
    update(true);
    const ro = sizer([root], () => tw.redraw());
    const tp = tips(root);

    /* ---------- the model town ---------- */
    let dead = false;
    const sceneEl = $(root, '.scene');
    const flatView = () => { if (dead || view) return; view = flat(sceneEl); tw.redraw(); };
    if (!hasGL()) flatView(); else import('/vendor/three.module.min.js').then(THREE => {
      if (dead) return;
      try { view = town(THREE, sceneEl, reduce); tw.redraw(); }
      catch (e) { view && view.dispose && view.dispose(); view = null; flatView(); }
    }).catch(flatView);

    /* ---------- live: a new inquiry every five or so seconds ---------- */
    let lastHot = -1, hotT = 0;
    function step() {
      const ch = pickChan(R, CH, CH.map(x => x.id)), i = li0(), d = S.D[ch.id][S.last], tour = R() < .28;
      d.visits += 8 + Math.floor(R() * 12); d.leads++; d.spend += ch.cpl * (.8 + R() * .4); d.resp += ch.rt * (.5 + R()); liveL[i][ch.id]++; liveC[ch.id][0]++;
      if (tour) { d.booked++; liveB[i][ch.id]++; liveC[ch.id][1]++; }
      const it = { t: Date.now(), ch, li: i, name: pick(R, FIRST) + ' ' + pick(R, INIT) + '.', head: tour ? 'Lead + tour' : 'New lead', det: tour ? 'Booked a tour for this weekend' : pick(R, ASK) };
      const shown = keep(it); fd.push(it, !shown); colorDots();
      update();
      if (shown) {
        view && view.ping(i, `${LIST[i][0]} · ${ch.name}`);
        liEls.forEach((li, k) => li.classList.toggle('hot', k === i)); lastHot = i; clearTimeout(hotT); hotT = setTimeout(() => liEls[lastHot] && liEls[lastHot].classList.remove('hot'), 2600);
      }
    }
    const live = liveClock(root, { step, delay: () => 4200 + R() * 2600 });
    liveButton($(root, '.live'), live);
    const ageT = setInterval(() => fd.ages(), 30000);
    return { destroy() { dead = true; live.destroy(); tw.stop(); tp.destroy(); ro.disconnect(); clearInterval(ageT); clearTimeout(hotT); view && view.dispose(); view = null; } };
  }
};

/* ---------- the town, in three.js: about 24 × 17 model units on a navy plinth ---------- */
const COAST = [[12.6, 5.4], [9.4, 5.5], [6.8, 4.5], [4.7, 2.7], [2.3, 1.7], [-.4, 1.4], [-3.4, 1], [-6, -.3], [-8.6, -1.5], [-12.6, -1.8]];
const coastZ = x => { for (let i = 0; i < COAST.length - 1; i++) { const [x0, z0] = COAST[i], [x1, z1] = COAST[i + 1]; if (x <= x0 && x >= x1) return z0 + (z1 - z0) * (x - x0) / (x1 - x0); } return -1.8; };
const ROADS_X = [-6.6, -.6, 6.4], ROAD_Z = -3.3;
function town(THREE, host, reduce) {
  const st = stage3d(THREE, host, { bg: '#17304a', exposure: 1.02, env: [.36, .4, .46], envI: .55 });
  const { scene, cam } = st, R = rng(77);
  const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .85, ...o });
  scene.add(new THREE.HemisphereLight('#e4ecf5', '#24384e', 1.15));
  const sun = new THREE.DirectionalLight('#fff1dc', 2.3); sun.position.set(-10, 18, 9); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -16, right: 16, top: 13, bottom: -13, near: 1, far: 60 }); sun.shadow.bias = -.0005; sun.shadow.normalBias = .03; sun.shadow.radius = 4; scene.add(sun);
  const add = (geo, m, x, y, z, cast = true) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = cast; o.receiveShadow = true; scene.add(o); return o; };
  // plinth and water
  add(new THREE.BoxGeometry(27, 1.6, 19.4), mat('#0b1828', { roughness: .7 }), 0, -.7, -.2, false);
  const waterTex = st.tex(512, 512, (g, w, h) => { g.fillStyle = '#21486b'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(190,214,236,.10)'; g.lineWidth = 2; for (let i = 0; i < 70; i++) { const x = (i * 97) % w, y = (i * 53) % h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 18 + (i % 5) * 6, y); g.stroke(); } }, true);
  waterTex.repeat.set(3, 2);
  const water = add(new THREE.PlaneGeometry(26.4, 18.8), new THREE.MeshStandardMaterial({ map: waterTex, roughness: .28, metalness: .05 }), 0, .14, -.2, false); water.rotation.x = -Math.PI / 2;
  // the land: a shape extruded upward, its front edge following the coast
  const sh = new THREE.Shape(); sh.moveTo(-12.6, 8.6); sh.lineTo(12.6, 8.6); sh.lineTo(COAST[0][0], -COAST[0][1]); sh.splineThru(COAST.slice(1).map(([x, z]) => new THREE.Vector2(x, -z))); sh.lineTo(-12.6, 8.6);
  const landG = new THREE.ExtrudeGeometry(sh, { depth: .42, bevelEnabled: true, bevelThickness: .05, bevelSize: .06, bevelSegments: 2, curveSegments: 40 });
  const land = add(landG, [mat('#d7cfba', { roughness: .95 }), mat('#a99d83', { roughness: .95 })], 0, .1, 0, false); land.rotation.x = -Math.PI / 2;
  const TOP = .57;
  // streets
  const road = mat('#efe9dc', { roughness: .9 });
  add(new THREE.BoxGeometry(25, .03, .62), road, 0, TOP + .01, ROAD_Z, false);
  for (const x of ROADS_X) { const z1 = coastZ(x) - .35, len = z1 + 8.5; add(new THREE.BoxGeometry(.56, .03, len), road, x, TOP + .012, -8.5 + len / 2, false); }
  // pier, breakwater and lighthouse
  const wood = mat('#8a6f55', { roughness: .8 });
  add(new THREE.BoxGeometry(.9, .1, 4.8), wood, -.4, .44, 3.6);
  for (let z = 1.8; z < 6; z += .9) for (const x of [-.78, -.02]) add(new THREE.CylinderGeometry(.05, .05, .4, 6), wood, x, .27, z);
  const stone = mat('#7d8590', { roughness: .9 });
  const bw = add(new THREE.BoxGeometry(.8, .34, 5.6), stone, -8.7, .3, 1.2); bw.rotation.y = .18;
  add(new THREE.CylinderGeometry(.34, .42, 1.9, 20), mat('#f2efe8', { roughness: .6 }), -8.2, 1.4, 3.8);
  add(new THREE.CylinderGeometry(.36, .36, .34, 20), mat('#b5523b', { roughness: .6 }), -8.2, 1.25, 3.8);
  add(new THREE.CylinderGeometry(.26, .26, .3, 12), mat('#2b3b4f', { roughness: .4, metalness: .3 }), -8.2, 2.5, 3.8);
  add(new THREE.ConeGeometry(.36, .34, 20), mat('#b5523b', { roughness: .6 }), -8.2, 2.82, 3.8);
  // boats by the pier
  const hullG = new THREE.BoxGeometry(.5, .22, 1.3), cabG = new THREE.BoxGeometry(.36, .2, .46), hullM = mat('#f4f1ea', { roughness: .5 }), cabM = mat('#2c3e55', { roughness: .5 });
  [[.75, 3.2, .1], [.8, 4.9, -.08], [-1.6, 4.3, .12], [3.6, 5.9, .9]].forEach(([x, z, r]) => { const b = add(hullG, hullM, x, .22, z); b.rotation.y = r; const cb = add(cabG, cabM, x, .42, z + .1); cb.rotation.y = r; });
  // houses: a loose grid of blocks, kept off the streets and back from the water
  const roofShape = new THREE.Shape([new THREE.Vector2(-.5, 0), new THREE.Vector2(.5, 0), new THREE.Vector2(0, .46)]);
  const roofG = new THREE.ExtrudeGeometry(roofShape, { depth: 1, bevelEnabled: false }); roofG.translate(0, 0, -.5);
  const boxG = new THREE.BoxGeometry(1, 1, 1); boxG.translate(0, .5, 0);
  const WALLS = ['#ece5d4', '#dccfb5', '#bfc9cd', '#cdb8a4', '#e5ddcc', '#b0bca2', '#d7c6a6'].map(c => mat(c, { roughness: .9 })), ROOFS = ['#4a5563', '#5d4b42', '#7f4431', '#3f4b5b'].map(c => mat(c, { roughness: .75 }));
  const treeG = new THREE.IcosahedronGeometry(1, 1), trunkG = new THREE.CylinderGeometry(.06, .08, .4, 6), leafM = [mat('#5a7752'), mat('#4a6545')], trunkM = mat('#6b543f');
  const houses = [];
  for (let x = -11.6; x <= 11.7; x += 1.55) for (let z = -7.7; z < 5; z += 1.5) {
    const hx = x + (R() - .5) * .3, hz = z + (R() - .5) * .3;
    if (hz > coastZ(hx) - 1.1 || Math.abs(hz - ROAD_Z) < 1 || ROADS_X.some(rx => Math.abs(hx - rx) < 1)) continue;
    if (hx < -7.6 && hz > -2.6) continue;
    const r = R();
    if (r < .2) { const s = .34 + R() * .18; add(trunkG, trunkM, hx, TOP + .2, hz); const t = add(treeG, leafM[R() < .5 ? 0 : 1], hx, TOP + .42 + s * .8, hz); t.scale.setScalar(s); continue; }
    if (r < .27) continue;
    const w = .85 + R() * .4, d = .85 + R() * .35, h = (hz < -5 ? .9 : .6) + R() * .5, rot = R() < .5 ? 0 : Math.PI / 2;
    const b = add(boxG, WALLS[Math.floor(R() * WALLS.length)], hx, TOP, hz); b.scale.set(w, h, d); b.rotation.y = rot;
    const rf = add(roofG, ROOFS[Math.floor(R() * ROOFS.length)], hx, TOP + h, hz); rf.scale.set(w + .12, .7 + R() * .4, d + .1); rf.rotation.y = rot;
    houses.push({ x: hx, z: hz, top: TOP + h + .46 * rf.scale.y });
  }
  // the listings: the nearest house to each address point
  const goldM = new THREE.MeshStandardMaterial({ color: GOLD, roughness: .32, metalness: .35 }), stemM = new THREE.MeshStandardMaterial({ color: '#f4e7c4', roughness: .4, metalness: .2 });
  const stemG = new THREE.CylinderGeometry(.045, .045, 1, 8); stemG.translate(0, .5, 0);
  const headG = new THREE.SphereGeometry(.23, 24, 16), ringG = new THREE.RingGeometry(.84, 1, 64); ringG.rotateX(-Math.PI / 2);
  const pins = LIST.map(([, , , px, pz]) => {
    let best = houses[0], bd = 1e9; for (const hh of houses) { const dd = (hh.x - px) ** 2 + (hh.z - pz) ** 2; if (dd < bd && !hh.used) { bd = dd; best = hh; } } best.used = true;
    const stem = add(stemG, stemM, best.x, best.top, best.z), head = add(headG, goldM, best.x, best.top + 1, best.z);
    return { h: best, stem, head, cur: .2, to: .2, from: .2, t0: 0, bounce: -9, count: 0 };
  });
  // the chips over the pins, and the ping label
  const layer = host.querySelector('.pins'); const chips = pins.map(() => { const s = document.createElement('span'); s.className = 'chip'; layer.append(s); return s; });
  const rings = [];
  const camDir = new THREE.Vector3(0, 17, 20).normalize();
  st.onSize = (w, h) => { const a = w / h, dist = Math.max(34, (a < 1.4 ? 12.6 : 16.2) / (Math.tan(15 * Math.PI / 180) * a)); cam.position.copy(camDir).multiplyScalar(dist); cam.lookAt(0, a < 1.4 ? .6 : -1.1, -.2); cam.updateProjectionMatrix(); placeChips(); };
  function placeChips() { pins.forEach((p, i) => { const [x, y] = st.project(p.h.x, p.h.top + .5 + p.cur * 3.4 + .32, p.h.z); chips[i].style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`; }); }
  let hot = -1, hotUntil = 0;
  st.frame = t => {
    let busy = false;
    pins.forEach(p => {
      if (p.to !== p.cur) { const k = reduce ? 1 : Math.min(1, (t - p.t0) / .8); p.cur = p.from + (p.to - p.from) * ease.inOut(k); if (k < 1) busy = true; else p.cur = p.to; }
      const len = .5 + p.cur * 3.4, bt = t - p.bounce, by = bt < 1.1 && !reduce ? Math.sin(bt / 1.1 * Math.PI * 3) * .22 * (1 - bt / 1.1) : 0; if (bt < 1.1 && !reduce) busy = true;
      p.stem.scale.y = len; p.head.position.y = p.h.top + len + by;
    });
    for (let i = rings.length - 1; i >= 0; i--) { const r = rings[i], k = (t - r.t0) / 1.8; if (k >= 1) { scene.remove(r.m); r.m.material.dispose(); rings.splice(i, 1); continue; } busy = true; const s = .5 + ease.out(k) * 2.6; r.m.scale.set(s, 1, s); r.m.material.opacity = 1 - k * k * k; }
    chips.forEach((c, i) => c.classList.toggle('hot', i === hot && t < hotUntil)); if (hot >= 0 && t < hotUntil) busy = true;
    placeChips();
    return busy;
  };
  st.size();
  return {
    heights(arr, counts) { const t = performance.now() / 1000; pins.forEach((p, i) => { const v = Math.max(.04, arr[i]); if (Math.abs(v - p.to) > .001) { p.from = p.cur; p.to = v; p.t0 = t; } chips[i].innerHTML = `${counts[i]}<small>${esc(LIST[i][0].replace(/ (St|Ct|Pl|Ave|Ln|Rd|Hill)$/, ''))}</small>`; }); st.kick(); },
    ping(i) {
      const t = performance.now() / 1000, p = pins[i]; p.bounce = t; hot = i; hotUntil = t + 2.6;
      if (!reduce) { const m = new THREE.Mesh(ringG, new THREE.MeshBasicMaterial({ color: '#d9961c', transparent: true, opacity: 1, depthWrite: false })); m.position.set(p.h.x, p.h.top + .04, p.h.z); /* at roof height, so neighbors never hide it */ scene.add(m); rings.push({ m, t0: t }); }
      st.kick();
    },
    dispose() { rings.forEach(r => { scene.remove(r.m); r.m.material.dispose(); }); ringG.dispose(); st.dispose(); layer.innerHTML = ''; }
  };
}

/* ---------- no WebGL: the same town as a flat chart, pins as gold dots sized by inquiries ---------- */
function flat(sceneEl) {
  const X = x => (x + 13) / 26 * 100, Z = z => (z + 9.4) / 18.8 * 100;
  const coast = `M${X(-13)} ${Z(-9.4)}H${X(13)}V${Z(5.4)}` + COAST.map(([x, z]) => `L${X(x).toFixed(1)} ${Z(z).toFixed(1)}`).join('') + `L${X(-13)} ${Z(-1.8)}Z`;
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'); svg.setAttribute('class', 'flat'); svg.setAttribute('viewBox', '0 0 100 100'); svg.setAttribute('preserveAspectRatio', 'none');
  svg.innerHTML = `<rect width="100" height="100" fill="#21486b"/><path d="${coast}" fill="#d7cfba"/><path d="M0 ${Z(ROAD_Z)}H100" stroke="#efe9dc" stroke-width="1.4"/>${ROADS_X.map(x => `<path d="M${X(x)} 0V${Z(coastZ(x))}" stroke="#efe9dc" stroke-width="1.2"/>`).join('')}`;
  sceneEl.prepend(svg); const lab = sceneEl.querySelector('.sclab'); if (lab) lab.textContent = 'Dot size = share of inquiries';
  const layer = sceneEl.querySelector('.pins'); let hot = -1, hotT = 0;
  // dots are HTML so they stay round however the box is shaped
  const dot = 'position:absolute;border-radius:50%;background:' + GOLD + ';border:2px solid #0c1a2b;transform:translate(-50%,-50%)';
  return {
    heights(arr, counts) { layer.innerHTML = LIST.map(([a, , , x, z], i) => { const d = Math.round(12 + arr[i] * 22); return `<i style="${dot};left:${X(x)}%;top:${Z(z)}%;width:${d}px;height:${d}px"></i><span class="chip${i === hot ? ' hot' : ''}" style="left:${X(x)}%;top:calc(${Z(z)}% - ${d / 2 + 4}px)">${counts[i]}<small>${esc(a.replace(/ (St|Ct|Pl|Ave|Ln|Rd|Hill)$/, ''))}</small></span>`; }).join(''); },
    ping(i) { hot = i; const c = layer.querySelectorAll('.chip')[i]; c && c.classList.add('hot'); clearTimeout(hotT); hotT = setTimeout(() => { hot = -1; layer.querySelectorAll('.chip.hot').forEach(x => x.classList.remove('hot')); }, 2400); },
    dispose() { clearTimeout(hotT); svg.remove(); layer.innerHTML = ''; }
  };
}
