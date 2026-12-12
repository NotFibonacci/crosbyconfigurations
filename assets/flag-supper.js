// Flagship: Lead qualifier × The Gilded Spoon. A conversation with the maître d' under a candlelit table that sets
// itself for the party: round for two to six, long for eight to twelve, glasses for the pairing, a ring box for a
// proposal. Answers branch (a proposal asks about the moment, a business dinner asks who approves, allergies open a
// follow-up). Older replies fold into a ledger so the thread stays short. Ends in a scored fit, a walk-through picker
// and the email the reservations desk receives.
import { hasGL, reduceQ, makeStudio, flat2d, rnd, ease3 } from './flag-studio.js';
import { esc, live, isDone, total, tierOf, openDays, slotPicker, inbox, longDay } from './intake-kit.js';
const $ = (r, s) => r.querySelector(s);
const LG_supper = /*logo:supper*/'<svg viewBox="0 0 223.9 42" role="img" aria-label="The Gilded Spoon"><path d="M9 36L0 36M9.3 33.7L3.5 32.1M10.2 31.5L2.4 27M11.6 29.6L7.4 25.4M13.5 28.2L9 20.4M15.7 27.3L14.1 21.5M18 27L18 18M20.3 27.3L21.9 21.5M22.5 28.2L27 20.4M24.4 29.6L28.6 25.4M25.8 31.5L33.6 27M26.7 33.7L32.5 32.1M27 36L36 36" stroke="#d4af6a" stroke-width="1"/><path d="M1 36H35" stroke="#d4af6a" stroke-width="1"/><ellipse cx="18" cy="13" rx="5.6" ry="8" fill="#0b0a09" stroke="#d4af6a" stroke-width="1.6"/><path d="M18 21V39" stroke="#0b0a09" stroke-width="4.4"/><path d="M18 21V39" stroke="#d4af6a" stroke-width="1.8" stroke-linecap="round"/><path d="M42.3 15h6.1v.5h-2.8v11.5h-.5v-11.5h-2.8v-.5m19.5 7v-7h.6v12h-.6v-4.6h-8.2v4.6h-.5v-12h.5v7h8.2m6.2 5v-12h4.3v.5h-3.8v6.5h3.1v.5h-3.1v4h3.8v.5h-4.3m26.3-4.6h-3.9v-.4h4.5v4.3q-1.4.9-3.2.9h-.2q-1.6 0-3.1-.9q-1.4-.9-2.2-2.3q-.8-1.4-.8-3q0-2.6 1.8-4.4q1.9-1.8 4.4-1.8q1.7 0 3.3.9v.5q-1.5-1-3.3-1q-2.3 0-4 1.7q-1.7 1.7-1.7 4.1q0 2.3 1.7 4q1.7 1.7 4 1.7q1.3 0 2.7-.7v-3.6m5.9 4.6v-12h.6v12h-.6m6.2-12h.6v11.5h3.7v.5h-4.3v-12m9 12v-12h.5q2.7 0 4.3 1.8q1.7 1.7 1.7 4.2q0 2.5-1.7 4.2q-1.6 1.8-4.3 1.8h-.5m.6-11.5h-.1v11h.1q2.4 0 3.9-1.6q1.5-1.6 1.5-3.9q0-2.3-1.5-3.9q-1.5-1.6-3.9-1.6m11 11.5v-12h4.3v.5h-3.8v6.5h3.2v.5h-3.2v4h3.8v.5h-4.3m9.1 0v-12h.5q2.7 0 4.4 1.8q1.6 1.7 1.6 4.2q0 2.5-1.6 4.2q-1.7 1.8-4.4 1.8h-.5m.7-11.5h-.2v11h.2q2.3 0 3.8-1.6q1.5-1.6 1.5-3.9q0-2.3-1.5-3.9q-1.5-1.6-3.8-1.6m24.6 1.2q-.4-.7-1-1.1q-.7-.3-1.5-.3q-.7 0-1.3.4q-.5.5-.5 1.4v.1q0 1 1.1 1.8q.5.4 1.1.7q.6.3 1.2.7q.6.4 1 .9q.5.4.8 1q.4.7.4 1.5v.1q0 1.5-1.1 2.4q-1 .9-2.5.9q-2 0-3.1-1.6v-.9q.4.9 1.2 1.5q.8.6 2 .6q1.2 0 2.1-.8q.9-.8.9-2.1v-.1q0-.8-.5-1.4q-.4-.7-1-1.1q-.6-.4-1.4-.9q-.7-.5-1.3-.9q-.6-.4-1.1-1q-.4-.6-.4-1.3v-.1q0-1.1.7-1.7q.8-.6 1.8-.6q1.5 0 2.4 1.1v.8m6.3 10.3v-12h.5q1.7 0 2.8 1.1q1.2 1.2 1.2 2.7q0 1.6-1.2 2.7q-1.2 1.1-2.7 1.1h-.1v4.4h-.5m.5-11.5v6.7h.1q1.4 0 2.4-1q1-1 1-2.4q0-1.3-1-2.3q-1.1-1-2.4-1h-.1m14.6 11.7q-2.5 0-4.3-1.9q-1.8-1.8-1.8-4.3q0-2.5 1.8-4.4q1.8-1.8 4.4-1.8q2.6 0 4.4 1.8q1.8 1.8 1.8 4.4q0 2.5-1.8 4.3q-1.8 1.9-4.3 1.9h-.2m5.8-6.2q0-2.4-1.7-4.1q-1.6-1.6-4-1.6q-2.4 0-4 1.6q-1.7 1.7-1.7 4.1q0 2.4 1.7 4q1.6 1.7 4 1.7q2.3 0 4-1.7q1.7-1.6 1.7-4m11.3 6.2q-2.5 0-4.3-1.9q-1.8-1.8-1.8-4.3q0-2.5 1.8-4.4q1.9-1.8 4.4-1.8q2.6 0 4.4 1.8q1.9 1.8 1.9 4.4q0 2.5-1.9 4.3q-1.8 1.9-4.3 1.9h-.2m5.8-6.2q0-2.4-1.6-4.1q-1.7-1.6-4.1-1.6q-2.3 0-4 1.6q-1.7 1.7-1.7 4.1q0 2.4 1.7 4q1.7 1.7 4 1.7q2.4 0 4-1.7q1.7-1.6 1.7-4m14.5 4.7v-10.7h.5v12.2l-8.9-10.9v10.7h-.4v-12.2l8.8 10.9" fill="#d4af6a"/><path d="M42 33.5H221.9" stroke="#d4af6a" stroke-width=".6"/></svg>'/*/logo*/;

const WORD = { 2: 'two', 4: 'four', 6: 'six', 8: 'eight', 10: 'ten', 12: 'twelve', 13: 'twelve' };
const DAY3 = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MON3 = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const ALG = [['shell', 'Shellfish'], ['nut', 'Tree nuts'], ['gluten', 'Gluten (celiac)'], ['dairy', 'Dairy'], ['other', 'Something else']];
const WINE = { classic: 'Classic pairing, $95', reserve: 'Reserve pairing, $160', zero: 'Zero-proof pairing, $55', glass: 'By the glass' };

function questions(dates) {
  return [
    { k: 'n', t: 'Party', bot: () => 'Good evening, and welcome to The Gilded Spoon. How many will be joining you?', o: [['2', 'Two'], ['4', 'Four'], ['6', 'Six'], ['8', 'Eight'], ['10', 'Ten'], ['12', 'Twelve'], ['13', 'More than twelve']] },
    { k: 'occ', t: 'Occasion', bot: a => a.n === '13' ? "Our room seats twelve, but let's see what we can do. Is it a special occasion?" : `A table for ${WORD[a.n]}. Lovely. Is it a special occasion?`, o: [['anniv', 'Our anniversary'], ['bday', 'A birthday'], ['prop', 'A proposal'], ['biz', 'A business dinner'], ['just', 'Simply dinner']] },
    { k: 'prop', t: 'The moment', when: a => a.occ === 'prop', bot: () => 'How wonderful. How can we help with the moment?', o: [['ring', 'Bring the ring with dessert'], ['champ', 'Champagne waiting at the table'], ['quiet', 'Keep it quiet, just a good table']] },
    { k: 'who', t: 'Approval', when: a => a.occ === 'biz', bot: () => 'Of course. Who approves the dinner?', o: [['me', 'I do'], ['mgr', 'I book, my manager approves'], ['fin', 'Finance has to sign off']] },
    { k: 'date', t: 'Evening', bot: () => 'Which evening suits you? These are our next openings for the private room.', o: [...dates.map((d, i) => ['d' + i, `${DAY3[d.date.getDay()]}, ${MON3[d.date.getMonth()]} ${d.date.getDate()}`]), ['later', 'A later date']] },
    { k: 'diet', t: 'Dietary', bot: () => "Is there anything the chef should know? It's one tasting menu for the whole table.", o: [['none', 'Nothing at all'], ['veg', 'Some of us are vegetarian'], ['alg', 'Allergies or celiac']] },
    { k: 'alg', t: 'Allergies', when: a => a.diet === 'alg', type: 'multi', bot: () => 'Thank you for telling us. Which ones?', o: ALG },
    { k: 'wine', t: 'Wine', bot: () => 'Would you like wine with the menu?', o: Object.entries(WINE) },
    { k: 'bud', t: 'Budget', bot: () => 'One honest question: the menu is $165 a guest before wine. Does that suit your evening?', o: [['yes', 'Yes, that suits us'], ['high', "It's a little high"], ['low', 'We hoped for under $100']] },
    { k: 'ct', t: 'Name', type: 'fields', need: ['nm', 'em'], bot: () => "Perfect. A name and an email, and I'll see what I can hold.", f: [['nm', 'Name', 'Eleanor Hart'], ['em', 'Email', 'eleanor@example.com', 'email']] }
  ];
}
const ansText = (q, a) => { const v = a[q.k]; if (v === undefined) return ''; if (q.type === 'multi') return v.map(x => ALG.find(y => y[0] === x)[1]).join(', '); if (q.type === 'fields') return `${v.nm}, ${v.em}`; return (q.o.find(o => o[0] === v) || [])[1] || ''; };

function score(a, dates) {
  const P = [], n = +a.n;
  if (n > 12) P.push([0, 25, 'More than our twelve seats']);
  else if (n >= 10) P.push([20, 25, `${WORD[n][0].toUpperCase() + WORD[n].slice(1)} takes the whole room: a buyout`]);
  else P.push([25, 25, `A party of ${WORD[n]} suits the room`]);
  P.push({ yes: [30, 30, 'Comfortable with the $165 menu'], high: [14, 30, 'The menu is a stretch on budget'], low: [0, 30, 'Hoped for under $100 a guest'] }[a.bud]);
  if (a.date === 'later') P.push([12, 15, 'Booking well ahead']);
  else { const d = dates[+a.date.slice(1)].date.getDay(); P.push(d === 5 || d === 6 ? [10, 15, 'Fridays and Saturdays fill first'] : [15, 15, 'A Thursday or Sunday: easy to hold']); }
  P.push({ anniv: [15, 15, 'An anniversary, our favorite kind of evening'], prop: [15, 15, 'A proposal: we love to help'], bday: [13, 15, 'A birthday dinner'], biz: [12, 15, 'A business dinner'], just: [10, 15, 'Dinner for its own sake'] }[a.occ]);
  P.push({ reserve: [10, 10, 'Reserve pairing'], classic: [9, 10, 'Classic pairing'], zero: [8, 10, 'Zero-proof pairing'], glass: [5, 10, 'Wine by the glass'] }[a.wine]);
  if (a.diet === 'alg') P.push((a.alg || []).includes('gluten') ? [3, 5, 'Celiac: the chef needs 72 hours notice'] : [4, 5, 'Allergies the chef can plan around']);
  else P.push([5, 5, a.diet === 'veg' ? 'Vegetarian menu ready' : 'No dietary changes']);
  if (a.occ === 'biz') P.push({ me: [5, 5, 'Speaking with the person who approves'], mgr: [4, 5, 'A manager approves'], fin: [1, 5, 'Finance signs off: slower to confirm'] }[a.who]);
  return total(P, n > 12 ? 30 : a.bud === 'low' ? 46 : null);
}

export const supper = {
  id: 'supper', biz: 'The Gilded Spoon', fonts: 'Poiret One|Josefin Sans:wght@300;400;600',
  css: `.w-supper{background:#0b0a09;color:#e9dcc0;font-family:'Josefin Sans',sans-serif}
.w-supper [hidden]{display:none!important}
.w-supper>.hd{position:relative;z-index:3;display:flex;justify-content:center;align-items:center;gap:40px;padding:clamp(14px,1.8vw,22px) 20px 12px}
.w-supper>.hd .lg{line-height:0}.w-supper>.hd .lg svg{display:block;height:44px;width:auto}
.w-supper>.hd nav{display:flex;gap:30px;font:400 10.5px 'Josefin Sans';letter-spacing:.3em;text-transform:uppercase;color:#a8977a}
.w-supper .dining{position:relative;height:clamp(300px,46vh,400px);margin:0 clamp(18px,3vw,44px);border-top:1px solid rgba(212,175,106,.35);border-bottom:1px solid rgba(212,175,106,.35);background:#0b0a09}
.w-supper .cv{position:absolute;inset:0;touch-action:pan-y;cursor:grab}.w-supper .cv.dragging{cursor:grabbing}
.w-supper .cv canvas,.w-supper .cv .fallback{position:absolute;inset:0;width:100%;height:100%;display:block}
.w-supper .set{position:absolute;left:22px;bottom:16px;margin:0;z-index:2;pointer-events:none}
.w-supper .set b{display:block;font:400 30px/1 'Poiret One';color:#e9dcc0;letter-spacing:.04em}
.w-supper .set span{display:block;margin-top:6px;font:400 10.5px 'Josefin Sans';letter-spacing:.24em;text-transform:uppercase;color:#d4af6a}
.w-supper .in{position:relative;z-index:1;width:100%;max-width:700px;margin:0 auto;padding:22px clamp(16px,3vw,24px) 48px}
.w-supper .course{display:flex;align-items:center;gap:14px;margin:0 0 16px;font:400 10.5px 'Josefin Sans';letter-spacing:.28em;text-transform:uppercase;color:#a8977a}
.w-supper .course::before,.w-supper .course::after{content:"";flex:1;height:1px;background:rgba(212,175,106,.25)}
.w-supper .course span{white-space:nowrap}.w-supper .course i{display:inline-block;width:6px;height:6px;margin:0 3px;transform:rotate(45deg);border:1px solid #d4af6a;vertical-align:1px}.w-supper .course i.d{background:#d4af6a}
.w-supper .ledger{display:flex;flex-wrap:wrap;align-items:center;gap:6px;margin:0 0 14px}
.w-supper .ledger span{font:400 10.5px 'Josefin Sans';letter-spacing:.24em;text-transform:uppercase;color:#7d6f5a;margin-right:4px}
.w-supper .ledger button{min-height:40px;padding:0 12px;border:1px solid rgba(212,175,106,.25);background:transparent;color:#cdbf9f;font:300 13.5px 'Josefin Sans';cursor:pointer}
.w-supper .ledger button em{font-style:normal;color:#8d7f66;margin-right:6px;font-size:10.5px;letter-spacing:.16em;text-transform:uppercase}
.w-supper .ledger button:hover{border-color:#d4af6a}
.w-supper .msg{display:flex;gap:12px;margin:0 0 12px;animation:sIn .5s ease both}
@keyframes sIn{from{opacity:0;transform:translateY(6px)}}
.w-supper .msg p{margin:0}
.w-supper .bot .av{flex:none;width:34px;height:34px;border:1px solid #d4af6a;border-radius:50%;display:flex;align-items:center;justify-content:center;font:400 13px 'Poiret One';color:#d4af6a;letter-spacing:.04em}
.w-supper .bot p{padding-top:6px;font:300 18px/1.5 'Josefin Sans';color:#efe4cc;max-width:560px}
.w-supper .me{justify-content:flex-end}.w-supper .me p{padding:9px 16px 8px;border:1px solid rgba(212,175,106,.5);background:rgba(212,175,106,.08);font:400 16px/1.4 'Josefin Sans';color:#f2e6cb}
.w-supper .typing{display:flex;gap:5px;padding:14px 0 0}.w-supper .typing i{width:5px;height:5px;border-radius:50%;background:#d4af6a;animation:sDot 1s infinite}.w-supper .typing i:nth-child(2){animation-delay:.15s}.w-supper .typing i:nth-child(3){animation-delay:.3s}
@keyframes sDot{0%,100%{opacity:.25}50%{opacity:1}}
.w-supper .replies{display:flex;flex-wrap:wrap;justify-content:flex-end;gap:8px;margin:4px 0 6px 46px;animation:sIn .5s .1s ease both}
.w-supper .replies button{min-height:44px;padding:0 18px;border:1px solid rgba(212,175,106,.55);background:transparent;color:#e9dcc0;font:400 14.5px 'Josefin Sans';letter-spacing:.02em;cursor:pointer;transition:background .2s,color .2s}
.w-supper .replies button:hover{background:rgba(212,175,106,.12)}
.w-supper .replies button[aria-pressed=true]{background:#d4af6a;color:#0b0a09;border-color:#d4af6a}
.w-supper .replies .send{background:#d4af6a;color:#0b0a09;border-color:#d4af6a;font-weight:600;letter-spacing:.2em;text-transform:uppercase;font-size:11px}
.w-supper .replies .send:disabled{opacity:.4;cursor:not-allowed}
.w-supper .compose{display:flex;flex-wrap:wrap;gap:8px;justify-content:flex-end;margin:4px 0 6px 46px}
.w-supper .compose label{display:flex;flex-direction:column;gap:4px;flex:1 1 180px;font:400 10px 'Josefin Sans';letter-spacing:.24em;text-transform:uppercase;color:#a8977a}
.w-supper .compose input,.w-supper .gf input{height:44px;padding:0 12px;border:1px solid rgba(212,175,106,.45);background:rgba(233,220,192,.04);color:#f2e6cb;font:300 16px 'Josefin Sans';min-width:0}
.w-supper input:focus{outline:1px solid #d4af6a;outline-offset:1px}
.w-supper .compose .send{align-self:flex-end;height:44px;padding:0 22px;border:1px solid #d4af6a;background:#d4af6a;color:#0b0a09;font:600 11px 'Josefin Sans';letter-spacing:.2em;text-transform:uppercase;cursor:pointer}
.w-supper .tools{display:flex;justify-content:space-between;align-items:center;gap:10px;margin:10px 0 0 46px}
.w-supper .undo,.w-supper .lnk{white-space:nowrap;min-height:40px;padding:0;border:0;background:none;color:#a8977a;font:400 10.5px 'Josefin Sans';letter-spacing:.22em;text-transform:uppercase;cursor:pointer;text-decoration:underline;text-underline-offset:5px;text-decoration-color:rgba(212,175,106,.4)}
.w-supper .undo:hover,.w-supper .lnk:hover{color:#e9dcc0}
.w-supper .keys{margin-left:auto;text-align:right;font:300 12px 'Josefin Sans';color:#6f634f}
.w-supper button:focus-visible{outline:1px solid #f0d9a4;outline-offset:3px}
.w-supper .fit{position:relative;margin:6px 0 0 46px;padding:22px 22px 18px;border:1px solid rgba(212,175,106,.55);animation:sIn .6s ease both}
.w-supper .fit::before,.w-supper .fit::after{content:"";position:absolute;width:22px;height:22px;border:1px solid #d4af6a}
.w-supper .fit::before{top:5px;left:5px;border-right:0;border-bottom:0}.w-supper .fit::after{bottom:5px;right:5px;border-left:0;border-top:0}
.w-supper .sc{display:flex;align-items:center;gap:18px;margin-bottom:14px}
.w-supper .ring{position:relative;flex:none;width:96px;height:96px}.w-supper .ring svg{position:absolute;inset:0;width:100%;height:100%}
.w-supper .ring b{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font:400 38px/1 'Poiret One';color:#f2e6cb}
.w-supper .ring b small{font:400 8.5px 'Josefin Sans';letter-spacing:.24em;text-transform:uppercase;color:#a8977a;margin-top:4px}
.w-supper .tier{margin:0;font:400 30px/1.05 'Poiret One';color:#d4af6a;letter-spacing:.03em}
.w-supper .tl{margin:6px 0 0;font:400 10.5px 'Josefin Sans';letter-spacing:.26em;text-transform:uppercase;color:#a8977a}
.w-supper .why{list-style:none;margin:0 0 16px;padding:0;display:grid;gap:5px}
.w-supper .why li{display:grid;grid-template-columns:20px 1fr;font:300 15.5px/1.4 'Josefin Sans';color:#e2d6bb}
.w-supper .why li::before{content:"";width:5px;height:5px;margin-top:8px;transform:rotate(45deg);background:#d4af6a}.w-supper .why li.m::before{background:transparent;border:1px solid #8d7f66}
.w-supper .nx{padding-top:14px;border-top:1px solid rgba(212,175,106,.25)}
.w-supper .nx h5{margin:0 0 4px;font:400 24px/1.1 'Poiret One';color:#f2e6cb;letter-spacing:.03em}.w-supper .nx p{margin:0 0 12px;font:300 15px/1.5 'Josefin Sans';color:#cdbf9f}
.w-supper .sp-t{margin:0 0 8px!important;font:400 10.5px 'Josefin Sans';letter-spacing:.26em;text-transform:uppercase;color:#d4af6a}
.w-supper .sp-days{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:4px;margin-bottom:8px}
.w-supper .sp-days button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;min-height:58px;border:1px solid rgba(212,175,106,.3);background:transparent;color:#e9dcc0;cursor:pointer;padding:0}
.w-supper .sp-days small{font:400 8.5px 'Josefin Sans';letter-spacing:.16em;text-transform:uppercase;color:#a8977a}.w-supper .sp-days b{font:400 22px/1 'Poiret One'}
.w-supper .sp-days button[aria-pressed=true]{border-color:#d4af6a;background:rgba(212,175,106,.16)}
.w-supper .sp-times{display:flex;flex-wrap:wrap;gap:6px}.w-supper .sp-times button{min-height:42px;padding:0 14px;border:1px solid rgba(212,175,106,.4);background:transparent;color:#e9dcc0;font:400 13px 'Josefin Sans';cursor:pointer}
.w-supper .sp-times button:disabled{opacity:.35;text-decoration:line-through;cursor:not-allowed}.w-supper .sp-times button[aria-pressed=true]{background:#d4af6a;color:#0b0a09;border-color:#d4af6a}
.w-supper .sp-ok{margin-top:10px;font:300 15px/1.4 'Josefin Sans'}.w-supper .sp-ok:empty{display:none}.w-supper .sp-ok b{font-weight:400;color:#f2e6cb}
.w-supper .sp-ok em,.w-supper .demo{display:block;margin-top:4px;font:400 10px 'Josefin Sans';letter-spacing:.22em;text-transform:uppercase;color:#d4af6a;font-style:normal}
.w-supper .gf{display:flex;flex-wrap:wrap;gap:8px}.w-supper .gf input{flex:1 1 200px}
.w-supper .btn{height:44px;padding:0 20px;border:1px solid #d4af6a;background:#d4af6a;color:#0b0a09;font:600 11px 'Josefin Sans';letter-spacing:.2em;text-transform:uppercase;cursor:pointer}
.w-supper .acts{display:flex;gap:22px;margin:14px 0 0 46px}
.w-supper .mail{max-width:700px;margin:0 auto;padding:0 clamp(16px,3vw,24px) 56px}
.w-supper .mail h5{display:flex;align-items:center;gap:14px;margin:0 0 14px;font:400 10.5px 'Josefin Sans';letter-spacing:.28em;text-transform:uppercase;color:#a8977a}.w-supper .mail h5::after{content:"";flex:1;height:1px;background:rgba(212,175,106,.25)}
.w-supper .ib{background:#f6f1e6;color:#231f19;font:400 14px/1.5 'Josefin Sans';box-shadow:0 30px 60px rgba(0,0,0,.5)}
.w-supper .ib-bar{display:flex;justify-content:space-between;padding:9px 16px;background:#e9dcc0;font:600 10px 'Josefin Sans';letter-spacing:.18em;text-transform:uppercase;color:#5e5340}
.w-supper .ib-h{display:flex;gap:12px;align-items:center;padding:14px 18px 8px}
.w-supper .ib-m{flex:none;width:38px;height:38px;border-radius:50%;background:#0b0a09;color:#d4af6a;display:flex;align-items:center;justify-content:center;font:400 16px 'Poiret One'}
.w-supper .ib-f{margin:0;font-size:13px;color:#6d6350}.w-supper .ib-f b{color:#231f19;font-weight:600}.w-supper .ib-s{margin:2px 0 0;font-weight:600;font-size:15px}
.w-supper .ib-b{padding:0 18px 16px 68px}
.w-supper .ib-tag{display:flex;gap:10px;align-items:center;margin:0 0 10px;font-size:12px;color:#6d6350}
.w-supper .ib-tag b{padding:3px 8px;font-size:10px;letter-spacing:.14em;text-transform:uppercase;background:#e3d6b9;color:#231f19}
.w-supper .ib[data-tier=hot] .ib-tag b{background:#0b0a09;color:#d4af6a}.w-supper .ib[data-tier=warm] .ib-tag b{background:#d4af6a;color:#0b0a09}
.w-supper .ib dl{display:grid;grid-template-columns:auto 1fr;gap:2px 18px;margin:0 0 10px}.w-supper .ib dt{color:#8a7f69}.w-supper .ib dd{margin:0}
.w-supper .ib-r{margin:0 0 8px;font-size:13px;color:#6d6350}.w-supper .ib-n{margin:0;padding-top:8px;border-top:1px solid #e3d6b9}
.w-supper .vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media(max-width:900px){.w-supper>.hd nav{display:none}}
@media(max-width:600px){.w-supper>.hd .lg svg{height:36px}.w-supper .course::before,.w-supper .course::after{display:none}.w-supper .course{justify-content:center;gap:0}.w-supper .dining{height:300px;margin:0}.w-supper .set{left:14px;bottom:12px}.w-supper .set b{font-size:24px}
 .w-supper .in{padding:18px 14px 26px}.w-supper .bot p{font-size:16.5px}.w-supper .replies,.w-supper .compose,.w-supper .tools,.w-supper .fit,.w-supper .acts{margin-left:0}
 .w-supper .replies button{flex:1 1 auto}.w-supper .keys{display:none}.w-supper .fit{padding:18px 14px 14px}.w-supper .ring{width:82px;height:82px}.w-supper .ring b{font-size:32px}.w-supper .tier{font-size:25px}
 .w-supper .sp-days{grid-template-columns:repeat(4,minmax(0,1fr))}.w-supper .mail{padding:0 14px 44px}.w-supper .ib-b{padding-left:18px}}`,
  mount(root, c) {
    const reduce = c.reduce || reduceQ();
    const dates = openDays({ days: [4, 5, 6, 0], times: ['7:00 PM'], count: 5, seed: 9 }), Q = questions(dates);
    root.insertAdjacentHTML('beforeend', `<header class="hd" data-hd><nav aria-hidden="true"><span>Menu</span><span>Wine</span></nav><span class="lg" data-logo>${LG_supper}</span><nav aria-hidden="true"><span>Private room</span><span>Gift</span></nav></header>
<div class="dining"><div class="cv" aria-hidden="true"></div><p class="set" aria-live="polite"><b></b><span></span></p></div>
<div class="in"><p class="course" aria-hidden="true"></p><div class="thread" role="log" aria-live="polite" aria-label="Conversation with the maître d'"></div></div><section class="mail" hidden></section><span class="vh" role="status"></span>`);
    const a = {}, thread = $(root, '.thread'), status = $(root, '.vh');
    let said = [], typing = false, done = null, view = null, dead = false, timer = 0, talked = false;

    function sync() {
      const n = Math.min(+(a.n || 4), 12), when = a.date && a.date !== 'later' ? `${DAY3[dates[+a.date.slice(1)].date.getDay()]}, ${MON3[dates[+a.date.slice(1)].date.getMonth()]} ${dates[+a.date.slice(1)].date.getDate()}` : '';
      $(root, '.set b').textContent = `Set for ${WORD[n]}`;
      $(root, '.set span').textContent = [a.n === '13' ? 'Our room seats twelve' : '', when, a.wine ? WINE[a.wine].split(',')[0] : '', a.occ === 'prop' && a.prop === 'ring' ? 'A ring with dessert' : ''].filter(Boolean).join(' · ') || 'One seating, seven courses';
      view && view.set({ n, wine: a.wine || 'classic', occ: a.occ, prop: a.prop, alg: a.diet === 'alg' });
    }
    const nextQ = () => live(Q, a).find(q => !said.includes(q.k));
    function render(withTyping) {
      const L = live(Q, a), q = done ? null : nextQ(), fold = done ? said.length : Math.max(0, said.length - 2);
      $(root, '.course').innerHTML = done ? 'Your evening' : `${L.map((x, i) => `<i class="${i < said.length ? 'd' : ''}"></i>`).join('')}<span>&nbsp;&nbsp;${said.length + 1} of ${L.length}</span>`;
      let h = fold ? `<div class="ledger"><span>Earlier</span>${said.slice(0, fold).map((k, i) => { const x = Q.find(y => y.k === k); return `<button type="button" data-i="${i}" aria-label="Change ${x.t}: ${esc(ansText(x, a))}"><em>${x.t}</em>${esc(x.type === 'fields' ? a[x.k].nm : ansText(x, a))}</button>`; }).join('')}</div>` : '';
      said.slice(fold).forEach(k => { const x = Q.find(y => y.k === k); h += `<div class="msg bot"><span class="av" aria-hidden="true">GS</span><p>${esc(x.bot(a))}</p></div><div class="msg me"><p>${esc(ansText(x, a))}</p></div>`; });
      if (q) {
        if (withTyping && !reduce) h += `<div class="msg bot"><span class="av" aria-hidden="true">GS</span><div class="typing" aria-label="The maître d' is typing"><i></i><i></i><i></i></div></div>`;
        else { h += `<div class="msg bot cur"><span class="av" aria-hidden="true">GS</span><p id="sq">${esc(q.bot(a))}</p></div>` + replies(q);
          h += `<div class="tools">${said.length ? '<button type="button" class="undo">Change my last answer</button>' : '<span></span>'}<span class="keys" aria-hidden="true">Tab or arrow keys to choose · Enter to reply</span></div>`; }
      }
      thread.innerHTML = h + (done ? done : '');
      if (q && withTyping && !reduce) { typing = true; clearTimeout(timer); timer = setTimeout(() => { typing = false; if (!dead) render(false); }, 750); return; }
      const first = thread.querySelector('.replies [aria-pressed=true], .replies button, .compose input');
      if (first && talked) { first.focus({ preventScroll: true }); const cur = thread.querySelector('.cur'); cur && cur.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' }); }
      if (q) status.textContent = q.bot(a);
    }
    function replies(q) {
      const v = a[q.k];
      if (q.type === 'fields') { const o = v || {}; return `<div class="compose">${q.f.map(([fk, t, ph, ty]) => `<label>${t}<input data-f="${fk}" type="${ty || 'text'}" autocomplete="off" value="${esc(o[fk] ?? ph)}"></label>`).join('')}<button type="button" class="send">Send</button></div>`; }
      const multi = q.type === 'multi';
      return `<div class="replies" role="group" aria-labelledby="sq">${q.o.map(([k, t]) => `<button type="button" data-v="${k}" aria-pressed="${multi ? (v || []).includes(k) : v === k}">${esc(t)}</button>`).join('')}${multi ? `<button type="button" class="send" ${v && v.length ? '' : 'disabled'}>That's all</button>` : ''}</div>`;
    }
    function answer(q) { talked = true; said.push(q.k); for (const k of Object.keys(a)) if (!live(Q, a).some(x => x.k === k)) delete a[k];
      sync(); if (!nextQ()) return finish(); render(true); }
    thread.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || typing) return;
      if (b.classList.contains('undo')) { talked = true; said.pop(); done = null; $(root, '.mail').hidden = true; render(false); return; }
      if (b.closest('.ledger')) { talked = true; said = said.slice(0, +b.dataset.i); done = null; $(root, '.mail').hidden = true; render(false); return; }
      const q = nextQ(); if (!q || done) return;
      if (b.classList.contains('send')) {
        if (q.type === 'fields') { const o = {}; thread.querySelectorAll('.compose input').forEach(x => o[x.dataset.f] = x.value.trim()); a[q.k] = o; if (!isDone(q, a)) return thread.querySelector('.compose input').focus(); }
        return answer(q);
      }
      const v = b.dataset.v; if (!v) return;
      if (q.type === 'multi') { const s = new Set(a[q.k] || []); s.has(v) ? s.delete(v) : s.add(v); a[q.k] = [...s]; b.setAttribute('aria-pressed', s.has(v)); thread.querySelector('.replies .send').disabled = !s.size; sync(); return; }
      a[q.k] = v; answer(q);
    });
    thread.addEventListener('keydown', e => {
      if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); const s = thread.querySelector('.compose .send'); s && s.click(); return; }
      if (!/^Arrow(Left|Right|Up|Down)$/.test(e.key) || !e.target.closest('.replies')) return;
      const bs = [...thread.querySelectorAll('.replies button:not(:disabled)')], i = bs.indexOf(e.target); if (i < 0) return; e.preventDefault();
      bs[(i + (/Right|Down/.test(e.key) ? 1 : bs.length - 1)) % bs.length].focus();
    });

    function finish() {
      const S = score(a, dates), t = tierOf(S.score), n = +a.n, ct = a.ct || {}, first = (ct.nm || '').split(' ')[0];
      const head = { hot: ["We'd be honored", 'Come and see the room'], warm: ['Let me send our menus', 'A little planning first'], cold: ['Perhaps not us, this time', 'A kind word instead'] }[t];
      const R = 2 * Math.PI * 44;
      let nx;
      if (t === 'hot') nx = `<h5>Visit before service</h5><p>A short walk-through of the room with our maître d' and a taste from this season's menu. Afternoons, about 30 minutes.</p><div class="pick"></div>`;
      else if (t === 'warm') nx = `<h5>Our private dining menus</h5><p>This season's menu, the three pairings and what a buyout includes, sent as a booklet.</p><form class="gf"><input type="email" aria-label="Email for the menus" value="${esc(ct.em || '')}"><button class="btn" type="submit">Send the menus</button></form><span class="demo" hidden>Demo: nothing was sent.</span>`;
      else nx = `<h5>${n > 12 ? 'Two rooms for a larger table' : 'A few places we adore'}</h5><p>${n > 12 ? 'Our room tops out at twelve. We will send two private rooms nearby that seat your whole party beautifully.' : 'Our menu may not suit this evening. We will send a few nearby favorites, and our seasonal letter if you would like it.'}</p><form class="gf"><input type="email" aria-label="Email for the suggestions and seasonal letter" value="${esc(ct.em || '')}"><button class="btn" type="submit">Send suggestions</button></form><span class="demo" hidden>Demo: nothing was sent.</span>`;
      done = `<div class="msg bot"><span class="av" aria-hidden="true">GS</span><p>Thank you, ${esc(first || 'friend')}. Here is where we stand.</p></div>
<div class="fit"><div class="sc"><div class="ring"><svg viewBox="0 0 96 96" aria-hidden="true"><circle cx="48" cy="48" r="44" fill="none" stroke="rgba(212,175,106,.2)" stroke-width="1"/><circle class="arc" cx="48" cy="48" r="44" fill="none" stroke="#d4af6a" stroke-width="2" stroke-dasharray="${R}" stroke-dashoffset="${R}" transform="rotate(-90 48 48)"/></svg><b>0<small>Fit score</small></b></div><div><p class="tier" id="stier" tabindex="-1">${head[0]}</p><p class="tl">${{ hot: 'Hot lead', warm: 'Warm lead', cold: 'Not a fit' }[t]} · ${head[1]}</p></div></div>
<ul class="why">${S.plus.map(x => `<li>${esc(x)}</li>`).join('')}${S.minus.map(x => `<li class="m">${esc(x)}</li>`).join('')}</ul><div class="nx">${nx}</div></div>
<div class="acts"><button type="button" class="undo">Change my last answer</button><button type="button" class="lnk again">Start over</button></div>`;
      render(false);
      const when = a.date === 'later' ? 'A later date' : longDay(dates[+a.date.slice(1)].date);
      const fields = [['Party', n > 12 ? 'More than twelve' : WORD[n][0].toUpperCase() + WORD[n].slice(1)], ['Occasion', ansText(Q[1], a) + (a.prop ? ` (${ansText(Q[2], a).toLowerCase()})` : '')], ['Evening', when], ['Dietary', a.diet === 'alg' ? 'Allergies: ' + ansText(Q.find(q => q.k === 'alg'), a).toLowerCase() : ansText(Q.find(q => q.k === 'diet'), a)], ['Wine', WINE[a.wine]], ['Budget', ansText(Q.find(q => q.k === 'bud'), a)], ['Approves', a.who && ansText(Q[3], a)], ['Guest', ct.nm], ['Email', ct.em]];
      const mailEl = $(root, '.mail'), tl = { hot: 'Hot lead', warm: 'Warm lead', cold: 'Not a fit' }[t];
      const mail = (subj, next) => `<h5>What reaches our reservations book</h5>` + inbox({ from: 'The Gilded Spoon concierge', to: 'Reservations', subject: subj, tier: t, score: S.score, fields, reasons: [...S.plus.slice(0, 2), ...S.minus.slice(0, 2)], next, mark: 'GS' });
      mailEl.innerHTML = mail(`${tl}: ${fields[1][1]}, party of ${n > 12 ? '13+' : n}, ${when}`, { hot: "Walk-through invitation sent. Hold the room and brief the chef.", warm: 'Private dining menus sent. Follow up in two days.', cold: 'Suggestions and seasonal letter sent. No follow-up needed.' }[t]);
      mailEl.hidden = false;
      const arc = thread.querySelector('.arc'), num = thread.querySelector('.ring b'), end = R * (1 - S.score / 100);
      if (reduce) { arc.style.strokeDashoffset = end; num.firstChild.textContent = S.score; }
      else { const t0 = performance.now(); const st = now => { if (dead || !arc.isConnected) return; const k = Math.min(1, (now - t0) / 1200), e = 1 - Math.pow(1 - k, 3); arc.style.strokeDashoffset = R - (R - end) * e; num.firstChild.textContent = Math.round(S.score * e); if (k < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); }
      if (t === 'hot') slotPicker(thread.querySelector('.pick'), { days: openDays({ days: [2, 3, 4, 5, 6], times: ['3:00 PM', '3:45 PM', '4:30 PM'], count: 8, seed: 11 }), title: 'Choose an afternoon', cta: "is yours. We'll have the room ready.",
        onPick: (d, tm) => { mailEl.innerHTML = mail(`Hot lead: walk-through ${longDay(d.date)}, ${tm}`, `Walk-through booked for ${longDay(d.date)} at ${tm}. Hold ${when === 'A later date' ? 'a date' : when} and brief the chef.`); } });
      thread.querySelectorAll('form').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); const b = f.querySelector('button'); b.textContent = 'Sent'; b.disabled = true; f.nextElementSibling.hidden = false; }));
      thread.querySelector('.again').addEventListener('click', () => { for (const k in a) delete a[k]; said = []; done = null; mailEl.hidden = true; sync(); render(false); });
      status.textContent = `Fit score ${S.score} of 100. ${head[0]}.`; thread.querySelector('#stier').focus({ preventScroll: true });
      c.tryIt('Lead qualifier');
    }

    sync(); render(false);
    const host = $(root, '.cv');
    const fallback = () => { if (dead || host.querySelector('.fallback')) return; view = flat(host); sync(); };
    if (!hasGL()) fallback(); else import('/vendor/three.module.min.js').then(THREE => {
      if (dead) return;
      try { view = build(THREE, host, reduce); sync(); }
      catch (e) { view && view.dispose && view.dispose(); view = null; fallback(); }
    }).catch(fallback);
    return { destroy() { dead = true; clearTimeout(timer); view && view.dispose(); view = null; } };
  }
};

/* ---------- candle flame: a camera-facing card shaped in the shader; no halo around it ---------- */
const FLAME_V = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const FLAME_F = `uniform float uT, uSeed; varying vec2 vUv;
float h1(float n){ return fract(sin(n) * 43758.5453); }
float n1(float x){ float i = floor(x), f = fract(x); return mix(h1(i), h1(i + 1.0), f * f * (3.0 - 2.0 * f)); }
void main(){
  float t = uT + uSeed * 9.0;
  vec2 p = vec2(vUv.x * 2.0 - 1.0, vUv.y);
  // the tip sways more than the base: a slow lean plus small shivers
  p.x -= ((n1(t * 1.4) - .5) * .4 + (n1(t * 6.5) - .5) * .14) * p.y * p.y;
  float y = p.y / (.92 + .08 * n1(t * 8.0));
  // teardrop: a round shoulder low down, a long taper to the tip
  float w = .5 * pow(clamp(y * 1.4, 0.0, 1.0), .45) * pow(clamp(1.0 - y, 0.0, 1.0), .85) * 1.45;
  float d = abs(p.x) / max(w, 1e-3);
  float a = smoothstep(1.0, .7, d) * step(0.0, y) * step(y, 1.0);
  vec3 c = mix(vec3(1.0, .96, .84), vec3(1.0, .7, .3), smoothstep(.15, .8, d));
  c = mix(c, vec3(.92, .4, .12), smoothstep(.55, 1.0, y) * .7 + smoothstep(.7, 1.0, d) * .4);
  c = mix(c, vec3(.3, .36, .75), smoothstep(.18, 0.0, y) * .75);   // the blue at the root of a real flame
  a *= mix(.5, 1.0, smoothstep(0.0, .2, y));
  gl_FragColor = vec4(c * 1.25, a);
}`;

function build(THREE, host, reduce) {
  const R = rnd(31), V3 = THREE.Vector3;
  let ready = false;
  const S = makeStudio(THREE, host, {
    reduce, bg: 0x0b0a09, exposure: 1.1, fov: 26,
    env: { room: [.02, .018, .015], floor: [.03, .025, .02], boxes: [{ p: [0, 20, 0], s: [10, 10], i: 1.4, c: [1, .8, .55] }, { p: [-14, 6, 10], s: [4, 10], i: 1.2, c: [1, .75, .5] }, { p: [14, 6, 10], s: [4, 10], i: .9, c: [1, .75, .5] }] },
    envI: .7, hemi: [0x6a5030, 0x050403, .12], key: { p: [.6, 6, .8], i: .18, c: 0xffc98a, box: 3, soft: 14 },
    contact: .6, view: { t: [0, .6, 0], d: 4.2, p: .5, y: .3 },
    onSize: () => ready && fit()
  });
  const { prod, scene, cam } = S;
  // a pendant overhead: a soft pool of light on the table, the room falling away into the dark
  const spot = new THREE.SpotLight(0xffc68a, 24, 7, .6, .85, 2); spot.position.set(.25, 3.1, .35); spot.target.position.set(0, .7, 0);
  spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.radius = 10; spot.shadow.blurSamples = 16; spot.shadow.bias = -.0004; spot.shadow.normalBias = .02; scene.add(spot, spot.target);
  S.track({ dispose: () => spot.shadow.dispose() });
  let span = 1.2, spanZ = 1.2;
  const fit = (dur) => { const [W, H] = S.size2, a = W / H, vf = cam.fov * Math.PI / 180, hf = 2 * Math.atan(Math.tan(vf / 2) * a);
    const d = Math.max(span * 1.1 / Math.tan(hf / 2), spanZ * .82 / Math.tan(vf / 2)) * (a < 1.4 ? 1.08 : 1); S.setView({ d, t: [0, .58, 0], dur: 1.2 }, !dur); };

  /* the room: a dark floor and a far wall with gilded fan panels, barely lit */
  const deco = S.tex(1024, 512, (g, w, h) => { g.fillStyle = '#141110'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(212,175,106,.22)'; g.lineWidth = 2;
    for (let i = 0; i < 4; i++) { const cx = (i + .5) * w / 4, cy = h * .78; for (let r = 30; r < 120; r += 18) { g.beginPath(); g.arc(cx, cy, r, Math.PI, 0); g.stroke(); }
      for (let k = 0; k <= 8; k++) { const an = Math.PI + k / 8 * Math.PI; g.beginPath(); g.moveTo(cx + Math.cos(an) * 30, cy + Math.sin(an) * 30); g.lineTo(cx + Math.cos(an) * 112, cy + Math.sin(an) * 112); g.stroke(); }
      g.strokeRect(cx - 112, cy - 200, 224, 200 + h * .2); }
    g.fillStyle = 'rgba(212,175,106,.25)'; g.fillRect(0, h * .9, w, 3); });
  deco.repeat.set(2, 1); deco.wrapS = THREE.RepeatWrapping;
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(16, 4), new THREE.MeshStandardMaterial({ map: deco, roughness: .6, metalness: .3 })); wall.position.set(0, 2, -3.6); wall.receiveShadow = true; scene.add(wall);
  const floorT = S.tex(512, 512, (g, w, h) => { g.fillStyle = '#0f0a07'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 32) for (let x = 0; x < w; x += 64) { g.fillStyle = `rgba(${R() > .5 ? '30,21,15' : '14,10,7'},.7)`; g.save(); g.translate(x + (y / 32 % 2) * 32, y); g.rotate(.785); g.fillRect(0, 0, 40, 12); g.restore(); } }, { rep: true });
  floorT.repeat.set(6, 6);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.MeshStandardMaterial({ map: floorT, roughness: .5 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  const M = {
    wood: new THREE.MeshStandardMaterial({ color: 0x1f130d, roughness: .3, envMapIntensity: 1.2 }),
    brass: new THREE.MeshStandardMaterial({ color: 0xc9a45c, metalness: 1, roughness: .3 }),
    china: new THREE.MeshStandardMaterial({ color: 0xf3eee4, roughness: .18 }),
    napkin: new THREE.MeshStandardMaterial({ color: 0xe9dcc0, roughness: .95 }),
    velvet: new THREE.MeshPhysicalMaterial({ color: 0x2a0a10, roughness: .9, sheen: .8, sheenColor: new THREE.Color(0x6e2c38), sheenRoughness: .45 }),
    glass: new THREE.MeshStandardMaterial({ color: 0xf4efe6, roughness: .04, transparent: true, opacity: .22, envMapIntensity: 2.2, depthWrite: false }),
    red: new THREE.MeshStandardMaterial({ color: 0x4a0f16, roughness: .2, transparent: true, opacity: .85 }),
    white: new THREE.MeshStandardMaterial({ color: 0xd9c58a, roughness: .2, transparent: true, opacity: .55 }),
    wax: new THREE.MeshStandardMaterial({ color: 0xf1e8d6, roughness: .55 }),
    wick: new THREE.MeshStandardMaterial({ color: 0x1a1410, roughness: 1 }),
    rose: new THREE.MeshStandardMaterial({ color: 0x7a1424, roughness: .7, flatShading: true }),
    leaf: new THREE.MeshStandardMaterial({ color: 0x2f3b22, roughness: .8, flatShading: true }),
    box: new THREE.MeshPhysicalMaterial({ color: 0x0f2a24, roughness: .9, sheen: 1, sheenColor: new THREE.Color(0x3f7a68) }),
    bottle: new THREE.MeshStandardMaterial({ color: 0x0e2016, roughness: .15, metalness: .2 })
  };
  const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
  const lathe = (pts, n = 32) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), n);
  const TOP = .75;

  /* pieces */
  const stemG = (bowlR, h) => lathe([[0, 0], [.034, 0], [.034, .003], [.005, .012], [.005, h * .45], [bowlR * .7, h * .55], [bowlR, h * .78], [bowlR * .9, h], [bowlR * .88, h], [bowlR * .96, h * .78], [bowlR * .66, h * .57], [0, h * .5]], 24);
  function glasses(kind) { const g = new THREE.Group();
    const add = (geo, x, z, fill) => { const gl = mesh(geo, M.glass, x, 0, z); gl.castShadow = false; g.add(gl); if (fill) { const f = mesh(new THREE.CylinderGeometry(fill[0], fill[0] * .7, fill[1], 20), fill[2], x, fill[3], z); f.castShadow = false; g.add(f); } };
    if (kind === 'classic' || kind === 'reserve') { add(stemG(.042, .2), .13, -.2, [.033, .03, M.red, .12]); add(stemG(.034, .19), .22, -.13, [.026, .025, M.white, .115]); if (kind === 'reserve') add(stemG(.036, .2), .04, -.24); }
    else if (kind === 'zero') { add(lathe([[0, 0], [.035, 0], [.038, .1], [.035, .1], [.032, .006], [0, .006]], 24), .15, -.18, [.031, .06, M.white, .036]); add(stemG(.04, .19), .23, -.1); }
    else add(stemG(.042, .2), .16, -.18);
    return g; }
  function setting(wine, i) { const g = new THREE.Group();
    g.add(mesh(lathe([[0, 0], [.13, 0], [.16, .008], [.155, .012], [.12, .006], [0, .006]], 40), M.brass));
    g.add(mesh(lathe([[0, .006], [.07, .006], [.075, .01], [.11, .016], [.115, .022], [.11, .024], [.07, .016], [0, .016]], 40), M.china));
    const nap = mesh(new THREE.BoxGeometry(.07, .014, .1), M.napkin, 0, .028, 0); nap.rotation.y = .5; g.add(nap);
    g.add(mesh(new THREE.BoxGeometry(.012, .004, .17), M.brass, -.2, .002, .01)); g.add(mesh(new THREE.BoxGeometry(.012, .004, .17), M.brass, .2, .002, .01)); g.add(mesh(new THREE.BoxGeometry(.012, .004, .14), M.brass, .23, .002, .02));
    g.add(glasses(wine)); g.userData.i = i; return g; }
  const chairG = () => { const g = new THREE.Group(), seat = mesh(new THREE.CylinderGeometry(.24, .22, .1, 28), M.velvet, 0, .44, 0); g.add(seat);
    const back = mesh(new THREE.CylinderGeometry(.25, .24, .42, 28, 1, true, -1.25, 2.5), M.velvet, 0, .7, 0); back.material.side = THREE.DoubleSide; g.add(back);
    for (const [x, z] of [[-.15, -.15], [.15, -.15], [-.15, .15], [.15, .15]]) g.add(mesh(new THREE.CylinderGeometry(.012, .009, .4, 8), M.brass, x, .2, z));
    return g; };
  function candle(h) { const g = new THREE.Group();
    g.add(mesh(lathe([[0, 0], [.05, 0], [.052, .01], [.018, .03], [.012, .14 * h], [.026, .16 * h], [.02, .175 * h], [0, .175 * h]], 24), M.brass));
    const base = .175 * h; g.add(mesh(new THREE.CylinderGeometry(.01, .012, .22, 16), M.wax, 0, base + .11, 0)); g.add(mesh(new THREE.CylinderGeometry(.0015, .0015, .012, 4), M.wick, 0, base + .226, 0));
    const fm = new THREE.ShaderMaterial({ vertexShader: FLAME_V, fragmentShader: FLAME_F, uniforms: { uT: { value: 0 }, uSeed: { value: R() } }, transparent: true, depthWrite: false });
    const f = new THREE.Mesh(new THREE.PlaneGeometry(.026, .065), fm); f.position.set(0, base + .222 + .0325, 0); f.renderOrder = 5; g.add(f); flames.push(f); g.userData.tipY = base + .25; return g; }
  const flames = [], lights = [];
  for (let i = 0; i < 3; i++) { const L = new THREE.PointLight(0xffa860, 0, 3.2, 2); L.castShadow = false; scene.add(L); lights.push(L); }

  /* the table for a party of n: round for up to six, long for eight to twelve */
  function tableFor(n, wine, extras) {
    const g = new THREE.Group(), long = n >= 8, places = [];
    if (!long) { const r = n <= 2 ? .42 : n <= 4 ? .62 : .78;
      g.add(mesh(new THREE.CylinderGeometry(r, r, .04, 64), M.wood, 0, TOP - .02, 0)); const rim = mesh(new THREE.TorusGeometry(r, .008, 8, 64), M.brass, 0, TOP - .02, 0); rim.rotation.x = Math.PI / 2; g.add(rim);
      g.add(mesh(new THREE.CylinderGeometry(.06, .08, TOP - .04, 16), M.wood, 0, (TOP - .04) / 2, 0)); g.add(mesh(new THREE.CylinderGeometry(.3, .32, .03, 32), M.brass, 0, .015, 0));
      for (let i = 0; i < n; i++) { const th = i / n * Math.PI * 2 + (n === 2 ? Math.PI / 2 : Math.PI / n); places.push([Math.sin(th) * (r - .17), Math.cos(th) * (r - .17), th, Math.sin(th) * (r + .26), Math.cos(th) * (r + .26)]); }
      span = spanZ = r + .6; }
    else { const per = n / 2, L = per * .62 + .3, D = 1.0;
      g.add(mesh(new THREE.BoxGeometry(L, .04, D), M.wood, 0, TOP - .02, 0)); g.add(mesh(new THREE.BoxGeometry(L + .016, .012, D + .016), M.brass, 0, TOP - .034, 0));
      for (const [x, z] of [[-L / 2 + .08, -D / 2 + .08], [L / 2 - .08, -D / 2 + .08], [-L / 2 + .08, D / 2 - .08], [L / 2 - .08, D / 2 - .08]]) g.add(mesh(new THREE.BoxGeometry(.06, TOP - .04, .06), M.wood, x, (TOP - .04) / 2, z));
      for (const s of [1, -1]) for (let i = 0; i < per; i++) { const x = (i - (per - 1) / 2) * .62; places.push([x, s * .3, s > 0 ? 0 : Math.PI, x, s * .78]); }
      span = L / 2 + .55; spanZ = 1.5; }
    places.forEach(([x, z, th, cx, cz], i) => { const s = setting(wine, i); s.position.set(x, TOP, z); s.rotation.y = th; g.add(s);
      const ch = chairG(); ch.position.set(cx, 0, cz); ch.rotation.y = th; g.add(ch); });
    // candles down the middle: two for a couple, three up to six, five for the long table
    const cs = n <= 2 ? [[-.08, 0, 1], [.08, 0, .8]] : !long ? [[-.14, .02, .9], [0, -.03, 1.15], [.14, .02, .8]] : [-2, -1, 0, 1, 2].map(k => [k * (span - .6) / 2.4, 0, k % 2 ? .85 : 1.1]);
    const cg = cs.map(([x, z, h]) => { const c = candle(h); c.position.set(x, TOP, z); g.add(c); return c; });
    if (extras.occ === 'anniv' || extras.occ === 'prop') { const v = new THREE.Group(); v.add(mesh(lathe([[0, 0], [.025, 0], [.03, .05], [.012, .1], [.014, .12], [0, .12]], 20), M.china)); v.add(mesh(new THREE.CylinderGeometry(.002, .002, .16, 4), M.leaf, 0, .18, 0));
      for (let i = 0; i < 9; i++) v.add(mesh(new THREE.IcosahedronGeometry(.012, 0), M.rose, (R() - .5) * .02, .26 + R() * .02, (R() - .5) * .02)); v.add(mesh(new THREE.IcosahedronGeometry(.016, 0), M.leaf, .015, .2, 0));
      v.position.set(long ? .3 : .02, TOP, long ? .12 : .16); g.add(v); }
    if (extras.prop === 'ring' && places[0]) { const b = new THREE.Group(); b.add(mesh(new THREE.BoxGeometry(.05, .03, .05), M.box, 0, .015, 0)); const lid = mesh(new THREE.BoxGeometry(.05, .02, .05), M.box, 0, .045, -.03); lid.rotation.x = -1.1; b.add(lid);
      b.add(mesh(new THREE.TorusGeometry(.011, .0025, 8, 20), M.brass, 0, .042, 0)); const [x, z, th] = places[0]; b.position.set(x * .55, TOP, z * .55); b.rotation.y = th; g.add(b); }
    if (extras.prop === 'champ') { const k = new THREE.Group(); k.add(mesh(lathe([[0, 0], [.07, 0], [.085, .2], [.09, .2], [.088, .21], [0, .21]], 28), M.brass)); k.add(mesh(lathe([[0, .05], [.038, .05], [.038, .26], [.014, .32], [.013, .38], [0, .38]], 20), M.bottle)); k.position.set(long ? -.45 : -.05, TOP, long ? -.1 : -.18); g.add(k); }
    g.userData.candles = cg; return g;
  }

  let tbl = null, sig = '', old = [];
  function set(o) {
    const s = `${o.n}|${o.wine}|${o.occ}|${o.prop}`; if (s === sig) return; sig = s;
    if (tbl) { tbl.userData.an = { t0: performance.now() / 1000, in: false }; old.push(tbl); }
    tbl = tableFor(o.n, o.wine, o); tbl.userData.an = { t0: performance.now() / 1000 + (old.length ? .35 : 0), in: true }; prod.add(tbl);
    if (reduce) { old.forEach(x => { prod.remove(x); kill(x); }); old = []; tbl.userData.an = null; }
    else tbl.scale.setScalar(1e-4);
    S.setContact(span * .9, spanZ * .75); spot.angle = o.n >= 8 ? .95 : .6; spot.intensity = o.n >= 8 ? 30 : 24;
    const cg = tbl.userData.candles, lp = cg.length <= 2 ? [cg] : cg.length === 3 ? [[cg[0]], [cg[1]], [cg[2]]] : [[cg[0], cg[1]], [cg[2]], [cg[3], cg[4]]];
    lights.forEach((L, i) => { const grp = lp[i]; if (!grp) { L.intensity = 0; return; } const p = new V3(); grp.forEach(cn => p.add(new V3(cn.position.x, TOP + cn.userData.tipY + .02, cn.position.z))); p.divideScalar(grp.length); L.position.copy(p); L.userData.base = 2.6 * grp.length * (cg.length <= 2 ? 1.4 : 1); });
    fit(true); S.kick();
  }
  const kill = o => o.traverse(x => { if (x.isMesh) { x.geometry.dispose(); if (x.material.isShaderMaterial) { x.material.dispose(); const k = flames.indexOf(x); if (k >= 0) flames.splice(k, 1); } else if (x.material === M.glass || Object.values(M).includes(x.material)) { /* shared */ } else x.material.dispose(); } });
  let t0 = performance.now() / 1000;
  S.onFrame(now => {
    let busy = !reduce;
    const t = now - t0;
    flames.forEach(f => { f.material.uniforms.uT.value = reduce ? 1.3 : t; f.quaternion.copy(cam.quaternion); if (f.parent) { f.parent.getWorldQuaternion(q0); f.quaternion.premultiply(q0.invert()); } });
    lights.forEach((L, i) => { const b = L.userData.base || 0; L.intensity = b * (reduce ? 1 : .9 + .07 * Math.sin(t * 9 + i * 2) + .05 * Math.sin(t * 23.7 + i)); });
    for (const o of [tbl, ...old]) { if (!o) continue; const A = o.userData.an; if (!A) continue; busy = true; const k = Math.max(0, Math.min(1, (now - A.t0) / (A.in ? .8 : .45))), e = ease3(k);
      if (A.in) { o.visible = now >= A.t0; o.scale.setScalar(.7 + .3 * e); o.position.y = (1 - e) * .1; }
      else { o.scale.setScalar(Math.max(1e-4, 1 - e)); }
      if (k >= 1) { o.userData.an = null; if (!A.in) { prod.remove(o); kill(o); old = old.filter(x => x !== o); } } }
    return busy;
  });
  const q0 = new THREE.Quaternion();
  ready = true;
  return { set, dispose() { S.dispose(); } };
}

/* ---------- no WebGL: the table seen from above, drawn ---------- */
function flat(host) {
  let st = null;
  const f = flat2d(host, (g, w, h) => { if (!st || w < 20 || h < 20) return; const n = st.n, cx = w / 2, cy = h / 2, s = Math.min(w, h) / 3.2;
    g.fillStyle = '#2a1a12'; g.strokeStyle = '#d4af6a'; g.lineWidth = 1.5; const pts = [];
    if (n < 8) { const r = (n <= 2 ? .42 : n <= 4 ? .62 : .78) * s; g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.stroke(); for (let i = 0; i < n; i++) { const th = i / n * Math.PI * 2; pts.push([cx + Math.sin(th) * (r - .17 * s), cy + Math.cos(th) * (r - .17 * s)]); } }
    else { const per = n / 2, L = (per * .62 + .3) * s; g.fillRect(cx - L / 2, cy - .5 * s, L, s); g.strokeRect(cx - L / 2, cy - .5 * s, L, s); for (const k of [1, -1]) for (let i = 0; i < per; i++) pts.push([cx + (i - (per - 1) / 2) * .62 * s, cy + k * .3 * s]); }
    for (const [x, y] of pts) { g.fillStyle = '#c9a45c'; g.beginPath(); g.arc(x, y, .15 * s, 0, 7); g.fill(); g.fillStyle = '#f3eee4'; g.beginPath(); g.arc(x, y, .11 * s, 0, 7); g.fill(); }
    g.fillStyle = '#ffd59a'; g.beginPath(); g.arc(cx, cy, 3, 0, 7); g.fill(); });
  return { set(o) { st = o; f.redraw(); }, dispose() { f.dispose(); } };
}
