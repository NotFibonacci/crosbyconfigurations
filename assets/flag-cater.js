// Flagship: Lead qualifier × Saffron Table. A stack of recipe cards, one question each, over a buffet table seen
// from above. The service style sets the table (chafers, family platters, plated settings, stations or boxed lunches);
// dietary answers swap dishes and stand tent cards beside them. Branches: office drop-offs skip the service style and
// ask how often; allergies open a follow-up card. Ends in a scored fit, a tasting picker and the lead email.
import { hasGL, reduceQ, makeStudio, flat2d, rnd, ease3 } from './flag-studio.js';
import { esc, live, prune, isDone, total, tierOf, openDays, slotPicker, inbox, longDay } from './intake-kit.js';
const $ = (r, s) => r.querySelector(s);
const LG_cater = /*logo:cater*/'<svg viewBox="0 0 206.5 42" role="img" aria-label="Saffron Table"><path d="M18 31V41" stroke="#7aa35b" stroke-width="2" stroke-linecap="round"/><path d="M0 0Q7 -9 0 -20Q-7 -9 0 0Z" transform="translate(18 31) rotate(-38)" fill="#f2b84b" /><path d="M0 0Q7 -9 0 -20Q-7 -9 0 0Z" transform="translate(18 31) rotate(38)" fill="#f2b84b" /><path d="M18 30Q14.8 17.5 11.5 9.5" fill="none" stroke="#c4552d" stroke-width="1.4" stroke-linecap="round"/><circle cx="11.5" cy="9.5" r="1.6" fill="#c4552d"/><path d="M18 30Q21.3 17.5 24.5 9.5" fill="none" stroke="#c4552d" stroke-width="1.4" stroke-linecap="round"/><circle cx="24.5" cy="9.5" r="1.6" fill="#c4552d"/><path d="M18 30Q18 14 18 6" fill="none" stroke="#c4552d" stroke-width="1.4" stroke-linecap="round"/><circle cx="18" cy="6" r="1.6" fill="#c4552d"/><path d="M0 0Q7 -11.3 0 -25Q-7 -11.3 0 0Z" transform="translate(18 31) rotate(0)" fill="#f2b84b" fill-opacity="0.92"/><path d="M50.3 28.4q-1.1 0-1.8-.3q-.7-.2-1.2-.4q-.5-.3-.7-.3q-.2 0-.4.2q-.2.1-.3.3q-.2.2-.3.4q-.2.1-.4.1q-.3 0-.5-.1q-.1-.2-.2-.6l-.8-4q-.1-.3 0-.5q.1-.2.4-.3q.3-.1.5 0q.3.1.4.5q.7 1.4 1.5 2.2q.9.8 1.7 1.2q.9.3 1.8.3q1.3 0 2-.7q.8-.6.8-1.7q0-.8-.4-1.3q-.3-.6-1.2-1.2q-1-.5-2.8-1.1q-1.9-.6-3.1-1.4q-1.1-.8-1.6-1.9q-.5-1.1-.5-2.5q0-1.5.7-2.7q.7-1.1 2-1.8q1.3-.6 3.1-.6q1.1 0 1.8.2q.8.2 1.3.5q.4.2.7.2q.3 0 .5-.2q.1-.3.3-.5q.2-.3.5-.3q.3 0 .5.2q.2.2.3.7l1.2 4.1q.1.3-.1.5q-.1.3-.4.4q-.2.1-.5 0q-.2-.1-.4-.4q-.7-1.6-1.6-2.5q-.9-.9-1.8-1.3q-1-.3-1.9-.3q-1.3 0-2.1.7q-.7.7-.7 1.9q0 .7.3 1.3q.3.6 1.3 1.2q.9.6 2.6 1.2q2 .7 3.1 1.5q1.2.8 1.7 1.8q.5 1 .5 2.3q0 1.4-.7 2.5q-.7 1.2-2 1.8q-1.3.7-3.1.7m7.9-3q0-1.6 1.4-2.5q1.4-1 3.9-1q.8 0 1.4.1q.3.1.5.2v-3.6q0-.8-.4-1.3q-.5-.5-1.3-.5q-.7 0-1.1.3q-.4.3-.4.8v1.1q0 .7-.5 1.1q-.5.5-1.4.5q-.8 0-1.2-.4q-.4-.4-.4-1q0-.8.6-1.6q.7-.7 2-1.2q1.2-.5 3.1-.5q2.3 0 3.4.9q1.1 1 1.1 2.5v6.5q0 .4.1.6q.2.1.5.1q.2 0 .4-.1q.1-.1.2-.3q.1 0 .1-.1q.1-.1.2-.1q.2 0 .3.2q0 .1 0 .3q0 .4-.3.8q-.3.5-.8.8q-.6.3-1.5.3q-1.1 0-1.8-.5q-.5-.4-.6-1q-.6.6-1.4 1q-1.2.5-2.5.5q-1.6 0-2.6-.8q-1-.8-1-2.1m7.2.6v-2.9q-.2-.1-.5-.2q-.4-.1-.9-.1q-1.1 0-1.7.5q-.5.6-.5 1.5q0 .9.4 1.4q.5.5 1.3.5q.7 0 1.3-.3q.3-.1.6-.4m12-8.2v8.2q0 .4.2.6q.1.2.4.2l1.3.1q.3.1.4.2q.1.2.1.4q0 .5-.6.5h-6.4q-.3 0-.4-.1q-.2-.2-.2-.4q0-.2.1-.4q.1-.1.4-.2l.5-.1q.4-.1.5-.3q.2-.2.2-.5v-7.4q0-.3-.1-.4q-.2-.2-.5-.3l-.6-.2q-.4-.2-.6-.3q-.1-.2-.1-.4q0-.2.1-.3q.2-.2.5-.2h1.3q0-.3-.2-.6q-.2-.4-.4-.7q-.3-.4-.5-.9q-.2-.5-.2-1.1q0-1.5 1.1-2.5q1.1-.9 3.1-.9q1.3 0 2.1.4q.9.4 1.4 1.1q.4.6.4 1.4q0 .8-.4 1.2q-.4.4-1.1.4q-.7 0-1.1-.4q-.5-.5-.5-1.2v-.8q0-.6-.3-.9q-.3-.3-.9-.3q-.7 0-1.1.4q-.3.5-.3 1.2q0 .6.2 1.1q.2.4.5.8q.4.4.7.8q.3.3.5.7q.2.4.2.8h2.6q.3 0 .4.2q.2.1.2.3q0 .3-.3.5q-.4.3-1.1.3h-1.5m9.8 0v8.2q0 .4.1.6q.1.2.5.2l1.2.1q.3.1.5.2q.1.2.1.4q0 .5-.7.5h-6.3q-.3 0-.5-.1q-.2-.2-.2-.4q0-.2.2-.4q.1-.1.4-.2l.5-.1q.3-.1.5-.3q.1-.2.1-.5v-7.4q0-.3-.1-.4q-.1-.2-.4-.3l-.7-.2q-.4-.2-.5-.3q-.2-.2-.2-.4q0-.2.2-.3q.1-.2.5-.2h1.3q-.1-.3-.2-.6q-.2-.4-.5-.7q-.3-.4-.5-.9q-.2-.5-.2-1.1q0-1.5 1.2-2.5q1.1-.9 3.1-.9q1.2 0 2.1.4q.9.4 1.3 1.1q.5.6.5 1.4q0 .8-.4 1.2q-.5.4-1.1.4q-.8 0-1.2-.4q-.4-.5-.4-1.2v-.8q0-.6-.4-.9q-.3-.3-.9-.3q-.7 0-1 .4q-.4.5-.4 1.2q0 .6.2 1.1q.3.4.6.8q.3.4.6.8q.4.3.6.7q.2.4.2.8h2.5q.3 0 .5.2q.2.1.2.3q0 .3-.4.5q-.3.3-1 .3h-1.5m9-1.1l.1 2q.1-.2.1-.4q.5-1.2 1.4-1.8q.8-.6 1.8-.6q1.2 0 1.8.6q.7.7.7 2q0 1.1-.5 1.7q-.5.5-1.2.5q-.7 0-1.1-.4q-.4-.4-.4-1.1v-.4q0-.4-.2-.6q-.2-.2-.6-.2q-.4 0-.8.3q-.4.4-.7 1.1q-.2.8-.2 1.9v4.7q0 .4.1.5q.1.2.5.3l1.1.1q.3.1.4.2q.2.1.2.4q0 .2-.2.4q-.2.1-.5.1h-5.9q-.3 0-.5-.1q-.1-.2-.1-.4q0-.2.1-.3q.1-.2.3-.2l.5-.2q.2 0 .3-.2q.2-.2.2-.6v-7.1q0-.4-.1-.5q-.1-.1-.4-.2h-.6q-.2-.1-.3-.2q-.1-.1-.1-.3q0-.2.1-.3q.1-.1.4-.3l2.3-.8q.6-.2.9-.3q.3-.1.5-.1q.2 0 .4.2q.1.2.2.6m13.6-.8q2 0 3.4.8q1.5.8 2.3 2.2q.8 1.4.8 3.2q0 1.8-.8 3.2q-.9 1.4-2.4 2.2q-1.4.8-3.4.8q-1.9 0-3.4-.8q-1.4-.8-2.3-2.2q-.8-1.4-.8-3.2q0-1.8.8-3.2q.9-1.4 2.4-2.2q1.5-.8 3.4-.8m.9 11.1q.9-.1 1.4-.8q.5-.6.6-1.8q.2-1.1-.1-2.7q-.3-1.7-.9-2.7q-.5-1-1.3-1.5q-.7-.5-1.6-.3q-.8.1-1.4.8q-.5.6-.6 1.8q-.1 1.1.1 2.7q.3 1.6.9 2.7q.5 1 1.3 1.5q.7.5 1.6.3m12.3-10.3v1.4q1.3-1.1 2.2-1.6q1.1-.6 2.1-.6q1.6 0 2.4 1q.9 1 1.1 2.8l.7 6.3q0 .4.1.6q.1.2.3.2l.5.2q.2 0 .3.2q.1.1.1.3q0 .2-.1.4q-.2.1-.5.1h-4.9q-.7 0-.7-.5q0-.4.4-.5l.5-.2q.2-.1.3-.2q.2-.2.1-.6l-.6-5.8q-.2-1.1-.6-1.7q-.4-.5-1.3-.5q-.5 0-1.1.3q-.6.2-1.2.8l-.1.1v6.8q0 .4.1.6q.1.1.3.2l.5.2q.4.1.4.5q0 .5-.7.5h-4.9q-.3 0-.5-.1q-.1-.2-.1-.4q0-.2.1-.3q.1-.2.3-.2l.5-.2q.2-.1.3-.2q.2-.2.2-.6v-7.2q0-.3-.1-.4q-.1-.2-.3-.2h-.7q-.2-.1-.3-.2q-.1-.1-.1-.3q0-.2.1-.3q.1-.2.4-.3l2.4-.8q.4-.2.7-.3q.3-.1.6-.1q.4 0 .6.3q.2.2.2.5m19.6-6.2h8.8q.4 0 .7-.1q.3-.1.5-.3q.3-.1.6-.1q.4 0 .6.2q.2.2.3.7l.9 4.1q0 .3-.1.5q-.1.3-.4.3q-.3.1-.5 0q-.2-.1-.4-.5q-.6-1.4-1.1-2.2q-.5-.7-1-1q-.4-.3-1.1-.3h-1.5v14.1q0 .3.2.5q.1.1.4.2l.7.2q.6.2.6.6q0 .6-.8.6h-6.1q-.4 0-.6-.2q-.1-.1-.1-.4q0-.4.5-.6l.7-.2q.3-.1.5-.2q.1-.2.1-.5v-14.1h-1.5q-.7 0-1.1.3q-.5.3-1 1q-.4.8-1.1 2.2q-.1.4-.4.5q-.2.1-.5 0q-.3 0-.4-.3q-.1-.2 0-.5l.8-4.1q.1-.5.3-.7q.2-.2.7-.2q.2 0 .5.1q.2.2.5.3q.3.1.8.1m12.8 14.9q0-1.6 1.4-2.5q1.4-1 3.9-1q.8 0 1.4.1q.3.1.5.2v-3.6q0-.8-.4-1.3q-.5-.5-1.3-.5q-.7 0-1.1.3q-.4.3-.4.8v1.1q0 .7-.5 1.1q-.5.5-1.4.5q-.8 0-1.2-.4q-.4-.4-.4-1q0-.8.6-1.6q.7-.7 2-1.2q1.2-.5 3.1-.5q2.3 0 3.4.9q1.1 1 1.1 2.5v6.5q0 .4.1.6q.2.1.5.1q.2 0 .4-.1q.1-.1.2-.3q.1 0 .1-.1q.1-.1.2-.1q.2 0 .3.2q0 .1 0 .3q0 .4-.3.8q-.3.5-.8.8q-.6.3-1.5.3q-1.1 0-1.8-.5q-.5-.4-.6-1q-.6.6-1.4 1q-1.2.5-2.5.5q-1.6 0-2.6-.8q-1-.8-1-2.1m7.2.6v-2.9q-.2-.1-.5-.2q-.4-.1-.9-.1q-1.1 0-1.7.5q-.5.6-.5 1.5q0 .9.4 1.4q.5.5 1.3.5q.7 0 1.3-.3q.3-.1.6-.4m11-15.8v7.4q.4-.5 1-.9q1.3-.8 2.8-.8q1.5 0 2.7.7q1.1.8 1.8 2.1q.7 1.3.7 3.1q0 2-.8 3.4q-.8 1.5-2.2 2.3q-1.4.8-3 .8q-1.5 0-2.7-.7q-.4-.2-.8-.6l-1 .9q-.6.2-.9.3q-.3.1-.5.1q-.3 0-.5-.2q-.2-.1-.2-.5v-15.3q0-.3-.1-.4q-.1-.2-.3-.2l-.6-.1q-.3 0-.4-.1q-.1-.2-.1-.3q0-.2.2-.4q.1-.1.4-.2l2.3-.8q.5-.2.8-.3q.3-.1.5-.1q.4 0 .6.2q.3.2.3.6m0 8.7v6.9q.3.4.7.6q.7.5 1.6.5q.9 0 1.5-.5q.7-.5 1.1-1.6q.4-1 .4-2.6q0-1.6-.4-2.6q-.4-1-1-1.5q-.7-.5-1.5-.5q-.9 0-1.7.6q-.4.3-.7.7m15.6-8.7v15.8q0 .4.1.6q.1.2.3.2l.5.2q.3 0 .4.2q.1.1.1.3q0 .2-.2.4q-.1.1-.5.1h-4.9q-.4 0-.5-.1q-.2-.2-.2-.4q0-.2.1-.3q.1-.2.4-.2l.4-.2q.3-.1.4-.2q.1-.2.1-.6v-13.7q0-.3-.1-.4q-.1-.2-.3-.2l-.7-.1q-.2 0-.3-.1q-.1-.2-.1-.3q0-.2.1-.4q.1-.1.5-.2l2.3-.8q.5-.2.8-.3q.3-.1.5-.1q.4 0 .6.2q.2.2.2.6m14.4 10.4q0 .7-.4 1q-.3.4-1.1.4h-6.8q.1 1.7 1.1 2.7q1.1 1.2 3 1.2q1.1 0 1.9-.4q.8-.5 1.3-1.3q.2-.2.3-.3q.2-.1.3-.1q.2 0 .3.2q.1.2.1.4q-.1 1.1-.8 1.9q-.7.9-1.8 1.5q-1.2.5-2.8.5q-1.8 0-3.2-.7q-1.4-.8-2.2-2.1q-.8-1.4-.8-3.2q0-1.8.8-3.3q.7-1.5 2.2-2.3q1.4-.8 3.3-.8q1.7 0 2.9.6q1.2.6 1.8 1.7q.6 1 .6 2.4m-8.4.4h4.2q.7 0 .7-.5q0-1.7-.6-2.5q-.6-.9-1.6-.9q-.8 0-1.4.5q-.6.4-.9 1.3q-.4.9-.4 2.1" fill="#f4ecdf"/></svg>'/*/logo*/;

/* ---------- the kitchen's rules (sample) ---------- */
const STYLE = { plated: ['Plated dinner', 68], family: ['Family style', 58], buffet: ['Buffet', 42], stations: ['Food stations', 62], drop: ['Office drop-off', 18] };
const GUESTS = [['s', 'Under 25', 20], ['m', '25 to 75', 50], ['l', '75 to 150', 110], ['xl', '150 to 300', 220], ['xxl', 'Over 300', 350]];
const BANDS = { full: [['b1', 'Under $45', 0, 45], ['b2', '$45 to $70', 45, 70], ['b3', '$70 to $100', 70, 100], ['b4', '$100 or more', 100, 999]], drop: [['b1', 'Under $15', 0, 15], ['b2', '$15 to $22', 15, 22], ['b3', '$22 to $30', 22, 30], ['b4', '$30 or more', 30, 999]] };
const ALG = [['nut', 'Tree nuts'], ['pea', 'Peanuts'], ['shell', 'Shellfish'], ['dairy', 'Dairy'], ['ses', 'Sesame']];
const svc = a => a.occ === 'drop' ? 'drop' : a.style;

const Q = [
  { k: 'occ', n: "What's the occasion?", type: 'one', o: [['wed', 'A wedding'], ['corp', 'A company event'], ['party', 'A private party', 'Birthday, shower, reunion'], ['drop', 'Office lunch drop-off']] },
  { k: 'g', n: 'How many guests?', type: 'one', o: GUESTS.map(g => [g[0], g[1]]) },
  { k: 'style', n: 'How should we serve?', type: 'one', when: a => a.occ !== 'drop', hint: 'Watch the table change.', o: [['plated', 'Plated', 'Served course by course'], ['family', 'Family style', 'Shared platters at each table'], ['buffet', 'Buffet', 'Chafers, guests help themselves'], ['stations', 'Food stations', 'Two or three themed counters']] },
  { k: 'freq', n: 'How often do you need lunch?', type: 'one', when: a => a.occ === 'drop', o: [['once', 'Just once'], ['month', 'A few times a month'], ['week', 'Every week']] },
  { k: 'diet', n: 'Any dietary needs?', type: 'multi', hint: 'Pick all that apply.', none: 'none', o: [['veg', 'Vegetarian'], ['vegan', 'Vegan'], ['gf', 'Gluten-free'], ['halal', 'Halal'], ['alg', 'Allergies'], ['none', 'None of these']] },
  { k: 'alg', n: 'Which allergies should we plan for?', type: 'alg', when: a => (a.diet || []).includes('alg'), need: ['l', 'sev'], o: ALG },
  { k: 'bud', n: a => a.occ === 'drop' ? 'Budget per lunch?' : 'Budget per guest, food and service?', type: 'one',
    hint: a => svc(a) ? `${STYLE[svc(a)][0]} here usually starts around $${STYLE[svc(a)][1]} a ${a.occ === 'drop' ? 'lunch' : 'guest'}.` : '',
    o: a => BANDS[a.occ === 'drop' ? 'drop' : 'full'].map(b => [b[0], b[1]]) },
  { k: 'ww', n: 'When, and how far?', type: 'pair', need: ['t', 'd'], rows: [['t', 'Date', [['3w', 'Within 3 weeks'], ['3m', '1 to 3 months'], ['12m', '3 to 12 months'], ['x', 'Not set yet']]], ['d', 'Distance from our kitchen', [['near', 'Under 40 miles'], ['mid', '40 to 80 miles'], ['far', 'Farther']]]] },
  { k: 'who', n: a => a.occ === 'wed' ? 'Who is deciding?' : a.occ === 'party' ? 'Who is deciding?' : 'Who signs off?', type: 'one',
    o: a => a.occ === 'wed' ? [['us', 'We are'], ['plan', 'Our planner'], ['fam', 'Family is helping']] : a.occ === 'party' ? [['me', 'I am'], ['fam', 'With family']] : [['me', 'I do'], ['mgr', 'My manager'], ['proc', 'Procurement']] },
  { k: 'ct', n: 'Where should we send it?', type: 'fields', need: ['n1', 'em'],
    f: a => a.occ === 'corp' || a.occ === 'drop' ? [['n1', 'Your name', 'Marcus Lee'], ['co', 'Company', 'Brightline Health'], ['em', 'Work email', 'marcus@example.com', 'email']] : [['n1', 'Your name', 'Amara Okafor'], ['em', 'Email', 'amara@example.com', 'email']] }
];
const lab = (q, a) => typeof q.n === 'function' ? q.n(a) : q.n;
const opts = (q, a) => typeof q.o === 'function' ? q.o(a) : q.o;

function score(a) {
  const P = [], s = svc(a), g = GUESTS.find(x => x[0] === a.g), drop = s === 'drop';
  if (a.g === 'xxl') P.push([6, 20, 'Over 300 guests needs a second kitchen']);
  else if (a.g === 's' && !drop) P.push([7, 20, 'Under 25 guests is below our 25-guest minimum']);
  else if (a.g === 'xl') P.push([16, 20, '150 to 300 guests: big, within our reach']);
  else P.push([20, 20, `${g[1]} guests suits our kitchen`]);
  const band = BANDS[drop ? 'drop' : 'full'].find(b => b[0] === a.bud), min = STYLE[s][1];
  if (band[2] >= min) P.push([30, 30, `Budget clears our ${STYLE[s][0].toLowerCase()} pricing`]);
  else if (band[3] > min) P.push([22, 30, `Budget meets ${STYLE[s][0].toLowerCase()} from $${min}`]);
  else if (band[3] >= min * .78) P.push([9, 30, `${STYLE[s][0]} starts near $${min}, a stretch on this budget`]);
  else P.push([0, 30, `Budget is well under our $${min} starting point`]);
  P.push({ '3w': [5, 15, 'Under 3 weeks out: tight for a tasting'], '3m': [15, 15, '1 to 3 months out: time for a tasting'], '12m': [15, 15, 'Booked well ahead'], x: [6, 15, 'No date set yet'] }[a.ww.t]);
  P.push({ near: [10, 10, 'Inside our delivery area'], mid: [6, 10, '40 to 80 miles: a travel fee applies'], far: [0, 10, 'Outside our delivery area'] }[a.ww.d]);
  const d = a.diet || [], al = a.alg || {};
  if (d.includes('alg') && al.sev === 'y' && (al.l || []).includes('pea')) P.push([3, 10, 'Severe peanut allergy: our kitchen handles peanuts']);
  else if (d.includes('alg')) P.push([8, 10, 'Allergies we can plan around']);
  else if (d.some(x => ['veg', 'vegan', 'gf'].includes(x))) P.push([10, 10, 'Vegetarian, vegan and gluten-free are our strength']);
  else P.push([10, 10, 'No restrictions to plan around']);
  P.push({ us: [10, 10, 'The couple decides'], plan: [10, 10, 'A planner is involved'], fam: [7, 10, 'Family shares the decision'], me: [10, 10, 'Speaking with the decision maker'], mgr: [6, 10, 'A manager signs off'], proc: [3, 10, 'Procurement signs off: a longer cycle'] }[a.who]);
  if (drop) P.push({ once: [2, 5, 'A one-time drop-off'], month: [4, 5, 'Regular lunches'], week: [5, 5, 'A weekly standing order'] }[a.freq]);
  else P.push(a.occ === 'party' ? [4, 5, 'A private party'] : [5, 5, a.occ === 'wed' ? 'Weddings are our favorite work' : 'Company events are a core service']);
  return total(P, a.ww.d === 'far' ? 44 : a.g === 'xxl' ? 48 : null);
}

/* ---------- the menu: each dish resolves against the dietary answers ---------- */
function dish(key, a) {
  const d = a.diet || [], al = (d.includes('alg') && a.alg && a.alg.l) || [], veg = d.includes('veg'), vegan = d.includes('vegan'), gf = d.includes('gf'), halal = d.includes('halal');
  const show = t => d.length && !d.includes('none') ? t : [];
  const dairyOut = vegan || al.includes('dairy');
  const M = {
    rice: [al.includes('nut') ? 'Saffron pilaf, no cashews' : 'Saffron pilaf, cashews', ['VG', 'GF']],
    main: [vegan ? 'Chana masala' : (halal ? 'Halal butter chicken' : 'Butter chicken'), vegan ? ['VG', 'GF'] : ['GF']],
    main2: [vegan ? 'Aloo gobi' : veg ? 'Paneer makhani' : (halal ? 'Halal lamb rogan josh' : 'Lamb rogan josh'), vegan ? ['VG', 'GF'] : veg ? ['V', 'GF'] : ['GF']],
    dal: ['Yellow dal tadka', ['VG', 'GF']],
    veg: [al.includes('ses') ? 'Charred broccolini, no sesame' : 'Charred broccolini, chili crisp', ['VG', 'GF']],
    bread: [gf ? 'Rice papads' : 'Garlic naan', gf ? ['VG', 'GF'] : ['V']],
    raita: [dairyOut ? 'Mint and coconut chutney' : 'Cucumber raita', dairyOut ? ['VG', 'GF'] : ['V', 'GF']],
    salad: ['Kachumber salad', ['VG', 'GF']],
    sweet: [vegan || al.includes('dairy') ? 'Mango sago' : al.includes('nut') ? 'Cardamom kheer' : 'Cardamom kheer, pistachio', vegan || al.includes('dairy') ? ['VG', 'GF'] : ['V', 'GF']]
  }[key];
  const tags = show(M[1]).filter(t => (t === 'VG' && (vegan || veg)) || (t === 'V' && veg) || (t === 'GF' && gf));
  if (halal && /Halal/.test(M[0])) tags.push('H');
  return { name: M[0], tags, v: key === 'main' ? (vegan ? 'chana' : 'chicken') : key === 'main2' ? (vegan ? 'aloo' : veg ? 'paneer' : 'lamb') : key === 'bread' ? (gf ? 'papad' : 'naan') : key === 'raita' ? (dairyOut ? 'chutney' : 'raita') : key === 'sweet' ? (vegan || al.includes('dairy') ? 'mango' : 'kheer') : key };
}
const MENU = { plated: ['main', 'main2', 'rice', 'veg', 'bread', 'raita', 'sweet'], family: ['main', 'main2', 'rice', 'dal', 'veg', 'bread', 'salad', 'raita'], buffet: ['rice', 'main', 'main2', 'dal', 'veg', 'salad', 'raita', 'bread', 'sweet'], stations: ['main', 'main2', 'rice', 'bread', 'veg', 'salad', 'raita', 'sweet'], drop: ['rice', 'main', 'main2', 'salad', 'bread'] };

export const cater = {
  id: 'cater', biz: 'Saffron Table', fonts: 'Fraunces:ital,opsz,wght@0,9..144,500;0,9..144,600;1,9..144,500|Karla:wght@400;500;700',
  css: `.w-cater{background:#1e3a34;color:#f4ecdf;font-family:Karla,sans-serif}
.w-cater [hidden]{display:none!important}
.w-cater .hero{position:relative;display:flex;flex-direction:column;flex:1 0 auto}
.w-cater .table3d{position:absolute;inset:0;z-index:0}
.w-cater .cv{position:absolute;inset:0;touch-action:pan-y;cursor:grab}.w-cater .cv.dragging{cursor:grabbing}
.w-cater .cv canvas,.w-cater .cv .fallback{position:absolute;inset:0;width:100%;height:100%;display:block}
.w-cater>.hero>.hd{position:relative;z-index:3;display:flex;align-items:center;gap:28px;padding:clamp(14px,1.8vw,22px) clamp(18px,3vw,44px) 0;pointer-events:none}
.w-cater .hd .lg{line-height:0;margin-right:auto}.w-cater .hd .lg svg{display:block;height:40px;width:auto}
.w-cater .hd nav{display:flex;gap:26px;font:700 11.5px Karla;letter-spacing:.14em;text-transform:uppercase;color:#cfd8cf}
.w-cater .in{position:relative;z-index:2;flex:1 0 auto;display:grid;grid-template-columns:minmax(0,1fr) minmax(330px,400px);gap:24px;padding:14px clamp(18px,3vw,44px) 46px;pointer-events:none}
.w-cater .intro{pointer-events:auto;max-width:380px}
.w-cater .intro h4{margin:6px 0 8px;font:600 clamp(36px,3.6vw,52px)/1 Fraunces,serif;color:#f2b84b;letter-spacing:-.01em}
.w-cater .intro p{margin:0;font:400 15.5px/1.5 Karla;color:#dfe5dc;max-width:330px}
.w-cater .tix{position:absolute;left:clamp(18px,3vw,44px);bottom:44px;z-index:2;max-width:calc(100% - 520px);min-width:280px;padding:12px 16px 12px;background:rgba(17,36,31,.82);border-left:3px solid #f2b84b;backdrop-filter:blur(4px)}
.w-cater .tix-t{margin:0 0 6px;font:700 10.5px Karla;letter-spacing:.18em;text-transform:uppercase;color:#f2b84b}
.w-cater .tix ul{list-style:none;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:3px 14px}
.w-cater .tix li{font:500 14px/1.45 Karla;color:#f4ecdf;white-space:nowrap}
.w-cater .tix i{display:inline-block;margin-left:5px;padding:0 4px;border:1px solid #f2b84b;border-radius:3px;font:700 9.5px/14px Karla;font-style:normal;color:#f2b84b;vertical-align:1px}
.w-cater .tix .tg{white-space:nowrap}.w-cater .tix li.new{animation:cNew 1.2s ease-out}
@keyframes cNew{from{color:#f2b84b}}
.w-cater .deck{position:relative;pointer-events:auto;align-self:center;margin-top:8px}
.w-cater .ghost{position:absolute;left:0;right:0;top:0;bottom:0;border-radius:18px;background:#e9dfcd;box-shadow:0 10px 30px rgba(0,0,0,.25)}
.w-cater .ghost.g1{transform:translate(8px,9px) rotate(1.6deg);background:#ddd1bc}.w-cater .ghost.g2{transform:translate(15px,17px) rotate(3deg);background:#cfc2aa}
.w-cater .rc{position:relative;background:#f4ecdf;color:#1e3a34;border-radius:18px;padding:20px 22px 16px;box-shadow:0 24px 50px rgba(0,0,0,.32)}
.w-cater .rc.c-in{animation:cIn .45s cubic-bezier(.2,.8,.2,1) both}.w-cater .rc.c-inl{animation:cInL .45s cubic-bezier(.2,.8,.2,1) both}
.w-cater .rc.out{position:absolute;left:0;right:0;top:0;z-index:3;animation:cOut .45s cubic-bezier(.5,0,.75,0) both;pointer-events:none}
.w-cater .rc.outr{position:absolute;left:0;right:0;top:0;z-index:3;animation:cOutR .4s ease-in both;pointer-events:none}
@keyframes cIn{from{transform:translate(10px,14px) rotate(1.6deg) scale(.97)}}
@keyframes cInL{from{transform:translate(-70%,10px) rotate(-9deg);opacity:0}}
@keyframes cOut{to{transform:translate(-75%,30px) rotate(-12deg);opacity:0}}
@keyframes cOutR{to{transform:translate(10px,14px) rotate(1.6deg) scale(.97);opacity:0}}
.w-cater .rc-top{display:flex;align-items:center;gap:12px;margin-bottom:12px}
.w-cater .rc-top .k{font:700 10.5px Karla;letter-spacing:.16em;text-transform:uppercase;color:#a4602a}
.w-cater .pips{display:flex;gap:4px;margin-left:auto}.w-cater .pips i{width:16px;height:4px;border-radius:2px;background:#d8c9b2}.w-cater .pips i.d{background:#c4552d}.w-cater .pips i.c{background:#1e3a34}
.w-cater .rc-top b{font:italic 500 30px/1 Fraunces;color:#c4552d;min-width:38px;text-align:right}
.w-cater .rc h5{margin:0 0 4px;font:600 25px/1.12 Fraunces;color:#1e3a34}
.w-cater .rc .hint{margin:0 0 12px;font:400 14px/1.4 Karla;color:#6b6a5c}.w-cater .rc .hint:empty{display:none}
.w-cater .rc .opts{display:grid;gap:6px}
.w-cater .rc .opts.two{grid-template-columns:1fr 1fr}
.w-cater .rc .opts button{display:flex;align-items:center;gap:12px;min-height:46px;padding:6px 12px 6px 8px;border:2px solid #e1d4bf;border-radius:12px;background:#fffaf1;color:#1e3a34;font:700 15px/1.2 Karla;text-align:left;cursor:pointer;transition:border-color .15s,background .15s}
.w-cater .rc .opts button:hover{border-color:#c9b596}
.w-cater .rc .opts button kbd{flex:none;display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:7px;background:#efe5d4;font:700 11.5px Karla;color:#8a7e69}
.w-cater .rc .opts button span{display:flex;flex-direction:column}.w-cater .rc .opts button small{font:400 12.5px Karla;color:#7a7766;margin-top:1px}
.w-cater .rc .opts button[aria-pressed=true]{border-color:#1e3a34;background:#1e3a34;color:#f4ecdf}.w-cater .rc .opts button[aria-pressed=true] kbd{background:#f2b84b;color:#1e3a34}.w-cater .rc .opts button[aria-pressed=true] small{color:#c9d3c8}
.w-cater .rc .sub{margin:10px 0 6px;font:700 10.5px Karla;letter-spacing:.16em;text-transform:uppercase;color:#a4602a}.w-cater .rc .sub:first-of-type{margin-top:0}
.w-cater .fld{display:grid;gap:8px}.w-cater .fld label{display:flex;flex-direction:column;gap:4px;font:700 10.5px Karla;letter-spacing:.14em;text-transform:uppercase;color:#a4602a}
.w-cater .fld input,.w-cater .gf input{height:46px;padding:0 12px;border:2px solid #e1d4bf;border-radius:10px;background:#fffaf1;color:#1e3a34;font:500 16px Karla;min-width:0}
.w-cater input:focus{outline:none;border-color:#1e3a34}
.w-cater .rc-nav{display:flex;align-items:center;gap:10px;margin-top:14px;padding-top:12px;border-top:1px dashed #d8c9b2}
.w-cater .back,.w-cater .lnk{white-space:nowrap;min-height:44px;padding:0 6px;border:0;background:none;color:#6b6a5c;font:700 12px Karla;letter-spacing:.08em;text-transform:uppercase;cursor:pointer}
.w-cater .back:hover,.w-cater .lnk:hover{color:#1e3a34}
.w-cater .keys{font:400 12px Karla;color:#8a8775}
.w-cater .next,.w-cater .btn{margin-left:auto;min-height:46px;padding:0 20px;border:0;border-radius:12px;background:#c4552d;color:#fff8ee;font:700 13px Karla;letter-spacing:.06em;text-transform:uppercase;cursor:pointer}
.w-cater .next:hover,.w-cater .btn:hover{background:#a9441f}.w-cater .next:disabled{background:#d8c9b2;color:#8a7e69;cursor:not-allowed}
.w-cater button:focus-visible{outline:3px solid #f2b84b;outline-offset:2px}
.w-cater .rs .sc{display:flex;align-items:center;gap:16px;margin-bottom:12px}
.w-cater .plate{position:relative;flex:none;width:104px;height:104px;border-radius:50%;background:conic-gradient(#c4552d calc(var(--p,0)*1%),#e6dac6 0);box-shadow:0 8px 18px rgba(30,58,52,.18)}
.w-cater .plate::before{content:"";position:absolute;inset:9px;border-radius:50%;background:#fffaf1;box-shadow:inset 0 0 0 1px #eadfcb}
.w-cater .plate b{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font:600 36px/1 Fraunces;color:#1e3a34}.w-cater .plate b small{font:700 9px Karla;letter-spacing:.16em;text-transform:uppercase;color:#a4602a;margin-top:3px}
.w-cater .rs .tier{margin:0;font:600 25px/1.1 Fraunces;color:#1e3a34}.w-cater .rs .tl{margin:4px 0 0;font:700 10.5px Karla;letter-spacing:.14em;text-transform:uppercase;color:#a4602a}
.w-cater .why{list-style:none;margin:0 0 12px;padding:0;display:grid;gap:3px}
.w-cater .why li{display:grid;grid-template-columns:18px 1fr;font:400 14px/1.4 Karla;color:#2f4a43}.w-cater .why li::before{content:"\\2713";color:#4f7a3e;font-weight:700}.w-cater .why li.m::before{content:"\\2715";color:#c4552d}
.w-cater .nx{padding:14px;border-radius:12px;background:#fffaf1;border:2px solid #eadfcb}
.w-cater .nx h5{font-size:21px}.w-cater .nx p{margin:0 0 10px;font:400 14px/1.45 Karla;color:#4b5a52}
.w-cater .sp-t{margin:0 0 8px!important;font:700 10.5px Karla;letter-spacing:.16em;text-transform:uppercase;color:#a4602a}
.w-cater .sp-days{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px;margin-bottom:8px}
.w-cater .sp-days button{display:flex;align-items:baseline;justify-content:center;gap:4px;min-height:42px;border:2px solid #e1d4bf;border-radius:10px;background:#fff;color:#1e3a34;cursor:pointer;padding:0 4px}
.w-cater .sp-days small{font:700 10px Karla;text-transform:uppercase;color:#8a7e69}.w-cater .sp-days b{font:600 17px Fraunces}.w-cater .sp-days small:last-child{display:none}
.w-cater .sp-days button[aria-pressed=true]{background:#1e3a34;border-color:#1e3a34;color:#f4ecdf}.w-cater .sp-days button[aria-pressed=true] small{color:#f2b84b}
.w-cater .sp-times{display:flex;flex-wrap:wrap;gap:5px}.w-cater .sp-times button{min-height:42px;padding:0 12px;border:2px solid #e1d4bf;border-radius:10px;background:#fff;color:#1e3a34;font:700 13px Karla;cursor:pointer}
.w-cater .sp-times button:disabled{color:#bfb4a0;text-decoration:line-through;background:transparent;cursor:not-allowed}
.w-cater .sp-times button[aria-pressed=true]{background:#c4552d;border-color:#c4552d;color:#fff}
.w-cater .sp-ok{margin-top:8px;font:400 14px/1.4 Karla;color:#1e3a34}.w-cater .sp-ok:empty{display:none}
.w-cater .sp-ok em,.w-cater .demo{display:block;margin-top:3px;font:700 10.5px Karla;letter-spacing:.12em;text-transform:uppercase;color:#c4552d;font-style:normal}
.w-cater .gf{display:flex;flex-wrap:wrap;gap:6px}.w-cater .gf input{flex:1 1 180px}.w-cater .gf .btn{margin:0}
.w-cater .acts{display:flex;gap:6px;margin-top:6px}
.w-cater .mailband{position:relative;z-index:2;display:grid;grid-template-columns:minmax(0,.7fr) minmax(0,1.3fr);gap:clamp(20px,4vw,60px);align-items:center;padding:34px clamp(18px,3vw,44px) 50px;background:#f4ecdf;color:#1e3a34}
.w-cater .mailband h5{margin:0 0 8px;font:600 30px/1.05 Fraunces;color:#1e3a34}.w-cater .mailband p{margin:0;font:400 15px/1.5 Karla;color:#4b5a52}
.w-cater .ib{background:#fff;border-radius:14px;box-shadow:0 20px 50px rgba(30,58,52,.18);font:400 14px/1.5 Karla;color:#1f2b27;overflow:hidden}
.w-cater .ib-bar{display:flex;justify-content:space-between;padding:9px 16px;background:#1e3a34;color:#cfd8cf;font:700 10.5px Karla;letter-spacing:.14em;text-transform:uppercase}
.w-cater .ib-h{display:flex;gap:12px;align-items:center;padding:14px 18px 8px}
.w-cater .ib-m{flex:none;width:38px;height:38px;border-radius:50%;background:#f2b84b;color:#1e3a34;display:flex;align-items:center;justify-content:center;font:600 20px Fraunces}
.w-cater .ib-f{margin:0;font-size:13px;color:#5d6a64}.w-cater .ib-f b{color:#1f2b27}.w-cater .ib-s{margin:2px 0 0;font-weight:700;font-size:15px}
.w-cater .ib-b{padding:0 18px 16px 68px}
.w-cater .ib-tag{display:flex;gap:10px;align-items:center;margin:0 0 10px;font-size:12px;color:#5d6a64}
.w-cater .ib-tag b{padding:3px 9px;border-radius:20px;font-size:10.5px;letter-spacing:.08em;text-transform:uppercase;background:#e6dac6;color:#1e3a34}
.w-cater .ib[data-tier=hot] .ib-tag b{background:#c4552d;color:#fff}.w-cater .ib[data-tier=warm] .ib-tag b{background:#f2b84b}
.w-cater .ib dl{display:grid;grid-template-columns:auto 1fr;gap:2px 18px;margin:0 0 10px}.w-cater .ib dt{color:#7a857f}.w-cater .ib dd{margin:0}
.w-cater .ib-r{margin:0 0 8px;font-size:13px;color:#5d6a64}.w-cater .ib-n{margin:0;padding-top:8px;border-top:1px dashed #e1d4bf}
.w-cater .vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media(max-width:1000px){.w-cater .hd nav{display:none}.w-cater .tix{max-width:calc(100% - 470px)}}
@media(max-width:760px){.w-cater .hero>.hd{order:-3;padding-bottom:10px}.w-cater .hd .lg svg{height:34px}.w-cater .table3d{order:-2}
 .w-cater .in{align-content:start}.w-cater .deck{align-self:start}.w-cater .tix ul{display:grid;grid-template-columns:1fr 1fr;gap:3px 12px}.w-cater .tix li{font-size:13px;line-height:1.35;white-space:normal}
 .w-cater .table3d{position:relative;inset:auto;height:auto}.w-cater .cv{position:relative;inset:auto;height:300px}
 .w-cater .tix{position:relative;left:auto;bottom:auto;max-width:none;min-width:0;margin:0 14px;backdrop-filter:none;background:#17302a}
 .w-cater .in{grid-template-columns:minmax(0,1fr);padding:16px 14px 22px;gap:16px}
 .w-cater .intro h4{font-size:34px}.w-cater .deck{margin:0 8px 8px 0}.w-cater .keys{display:none}
 .w-cater .rc{padding:18px 16px 14px}.w-cater .rc .opts.two{grid-template-columns:1fr}
 .w-cater .mailband{grid-template-columns:1fr;padding:26px 14px 44px}.w-cater .ib-b{padding-left:18px}}`,
  mount(root, c) {
    const reduce = c.reduce || reduceQ();
    root.insertAdjacentHTML('beforeend', `<div class="hero"><div class="table3d"><div class="cv" aria-hidden="true"></div><div class="tix" aria-live="polite"><p class="tix-t">On the table</p><ul></ul></div></div>
<header class="hd" data-hd><span class="lg" data-logo>${LG_cater}</span><nav aria-hidden="true"><span>Menus</span><span>Weddings</span><span>Office lunch</span><span>Tastings</span></nav></header>
<div class="in"><div class="intro"><h4>Feeding a crowd?</h4><p>A few cards, about a minute. We'll set the table as you go and tell you honestly if we're your caterer.</p></div>
<div class="deck"></div></div></div><section class="mailband" hidden></section><span class="vh" role="status"></span>`);
    const a = {}, deck = $(root, '.deck'), status = $(root, '.vh'), tix = $(root, '.tix ul');
    let cur = 'occ', view = null, dead = false, shown = new Set(), result = null;

    function sync() {
      const s = svc(a) || 'buffet', menu = MENU[s].map(k => dish(k, a));
      tix.innerHTML = menu.map(d => `<li class="${shown.size && !shown.has(d.name) ? 'new' : ''}">${esc(d.name)}${d.tags.length ? `<span class="tg">${d.tags.map(t => `<i>${t}</i>`).join('')}</span>` : ''}</li>`).join('');
      shown = new Set(menu.map(d => d.name));
      $(root, '.tix-t').textContent = `On the table · ${STYLE[s][0].toLowerCase()}${a.style || a.occ === 'drop' ? '' : ' (preview)'}`;
      view && view.set(s, MENU[s].map((k, i) => ({ key: k, ...menu[i] })), a);
    }

    /* ---------- the deck ---------- */
    function cardHtml(q, cls) {
      const L = live(Q, a), i = L.indexOf(q), v = a[q.k];
      const pips = L.map((x, j) => `<i class="${j < i ? 'd' : j === i ? 'c' : ''}"></i>`).join('');
      const btn = (list, sel, multi) => list.map(([k, t, s], j) => `<button type="button" data-v="${k}" aria-pressed="${multi ? (sel || []).includes(k) : sel === k}"><kbd aria-hidden="true">${j + 1}</kbd><span>${esc(t)}${s ? `<small>${esc(s)}</small>` : ''}</span></button>`).join('');
      const hint = q.hint ? (typeof q.hint === 'function' ? q.hint(a) : q.hint) : '';
      let body = '', needNext = false;
      if (q.type === 'one') body = `<div class="opts" role="group" aria-labelledby="cq">${btn(opts(q, a), v)}</div>`;
      else if (q.type === 'multi') { body = `<div class="opts two" role="group" aria-labelledby="cq">${btn(q.o, v, true)}</div>`; needNext = true; }
      else if (q.type === 'alg') { const al = v || {}; body = `<p class="sub">Allergens</p><div class="opts two" data-sk="l" role="group" aria-label="Allergens">${btn(q.o, al.l || [], true)}</div><p class="sub">Is anyone severe, even to traces?</p><div class="opts two" data-sk="sev" role="group" aria-label="Severity">${btn([['y', 'Yes, severe'], ['n', 'No, mild']], al.sev).replace(/<kbd aria-hidden="true">(\d)<\/kbd>/g, (m, n) => `<kbd aria-hidden="true">${+n + 5}</kbd>`)}</div>`; needNext = true; }
      else if (q.type === 'pair') { const p = v || {}; let off = 0; body = q.rows.map(([sk, t, list]) => { const h = `<p class="sub">${t}</p><div class="opts two" data-sk="${sk}" role="group" aria-label="${t}">${btn(list, p[sk]).replace(/<kbd aria-hidden="true">(\d)<\/kbd>/g, (m, n) => `<kbd aria-hidden="true">${+n + off}</kbd>`)}</div>`; off += list.length; return h; }).join(''); needNext = true; }
      else { const f = q.f(a), o = v || {}; body = `<div class="fld">${f.map(([fk, t, ph, ty]) => `<label>${t}<input data-f="${fk}" type="${ty || 'text'}" autocomplete="off" value="${esc(o[fk] ?? ph)}"></label>`).join('')}</div>`; needNext = true; }
      const last = i === L.length - 1;
      return `<section class="rc ${cls}" data-k="${q.k}" aria-labelledby="cq"><div class="rc-top"><span class="k">Event inquiry</span><span class="pips" aria-hidden="true">${pips}</span><b aria-label="Card ${i + 1} of ${L.length}">${String(i + 1).padStart(2, '0')}</b></div>
<h5 id="cq" tabindex="-1">${esc(lab(q, a))}</h5><p class="hint">${esc(hint)}</p>${body}
<div class="rc-nav">${i ? '<button type="button" class="back">&larr; Back</button>' : ''}<span class="keys" aria-hidden="true">${q.type === 'fields' ? 'Enter to continue' : 'Press a number' + (needNext ? ', Enter for next' : '')}</span>${needNext ? `<button type="button" class="next" ${isDone(q, a) || q.type === 'fields' ? '' : 'disabled'}>${last ? 'See our fit' : 'Next'}</button>` : ''}</div></section>`;
    }
    function show(k, dir) {
      prune(Q, a); cur = k; const q = Q.find(x => x.k === k), old = deck.querySelector('.rc:not(.out):not(.outr)');
      if (old && !reduce) { old.classList.add(dir === 'back' ? 'outr' : 'out'); old.querySelectorAll('button,input').forEach(x => x.tabIndex = -1); setTimeout(() => old.remove(), 460); } else if (old) old.remove();
      deck.querySelectorAll('.ghost').forEach(g => g.remove());
      const L = live(Q, a), left = L.length - 1 - L.indexOf(q);
      deck.insertAdjacentHTML('afterbegin', (left > 1 ? '<div class="ghost g2"></div>' : '') + (left > 0 ? '<div class="ghost g1"></div>' : ''));
      deck.insertAdjacentHTML('beforeend', cardHtml(q, reduce ? '' : dir === 'back' ? 'c-inl' : 'c-in'));
      const card = deck.querySelector('.rc:last-child');
      card.querySelectorAll('.opts').forEach(o => o.addEventListener('keydown', e => { if (!/^Arrow(Up|Down|Left|Right)$/.test(e.key)) return; const bs = [...card.querySelectorAll('.opts button')], j = bs.indexOf(document.activeElement); if (j < 0) return; e.preventDefault(); bs[(j + (/Down|Right/.test(e.key) ? 1 : bs.length - 1)) % bs.length].focus(); }));
      (card.querySelector('[aria-pressed=true]') || card.querySelector('.opts button,input')).focus({ preventScroll: true });
      status.textContent = lab(q, a); sync();
    }
    function next() { const L = live(Q, a), i = L.findIndex(x => x.k === cur), nx = L.slice(i + 1).find(x => !isDone(x, a)) || L.slice(i + 1)[0];
      if (nx) show(nx.k, 'fwd'); else finish(); }
    function back() { const L = live(Q, a), i = L.findIndex(x => x.k === cur); if (i > 0) show(L[i - 1].k, 'back'); }
    deck.addEventListener('click', e => {
      const b = e.target.closest('button'), card = e.target.closest('.rc'); if (!b || !card || card.classList.contains('out') || card.classList.contains('outr') || result) return;
      const q = Q.find(x => x.k === card.dataset.k);
      if (b.classList.contains('back')) return back();
      if (b.classList.contains('next')) { if (q.type === 'fields') { const o = {}; card.querySelectorAll('input').forEach(x => o[x.dataset.f] = x.value.trim()); a[q.k] = o; if (!isDone(q, a)) return card.querySelector('input').focus(); } if (isDone(q, a)) next(); return; }
      const v = b.dataset.v; if (!v) return;
      const grp = b.closest('.opts'), mark = () => grp.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', q.type === 'one' || grp.dataset.sk === 'sev' || q.type === 'pair' ? x === b : (q.type === 'alg' ? a.alg.l : a[q.k]).includes(x.dataset.v)));
      if (q.type === 'one') { a[q.k] = v; mark(); sync(); const k0 = cur; setTimeout(() => cur === k0 && next(), reduce ? 0 : 240); return; }
      if (q.type === 'multi') { let s = new Set(a[q.k] || []); if (v === q.none) s = new Set(s.has(v) ? [] : [v]); else { s.delete(q.none); s.has(v) ? s.delete(v) : s.add(v); } a[q.k] = [...s]; mark(); }
      else if (q.type === 'alg') { const al = a.alg = { l: [], ...(a.alg || {}) }; if (grp.dataset.sk === 'sev') al.sev = v; else { const s = new Set(al.l); s.has(v) ? s.delete(v) : s.add(v); al.l = [...s]; } if (!al.l.length) al.l = []; mark(); }
      else if (q.type === 'pair') { a[q.k] = { ...(a[q.k] || {}), [grp.dataset.sk]: v }; mark(); }
      const nb = card.querySelector('.next'); if (nb) { nb.disabled = !isDone(q, a); nb.textContent = live(Q, a).slice(-1)[0] === q ? 'See our fit' : 'Next'; }
      // a branch may have appeared or gone: refresh the pips without redrawing the card
      const L = live(Q, a), i = L.indexOf(q); card.querySelector('.pips').innerHTML = L.map((x, j) => `<i class="${j < i ? 'd' : j === i ? 'c' : ''}"></i>`).join('');
      card.querySelector('.rc-top b').setAttribute('aria-label', `Card ${i + 1} of ${L.length}`);
      sync();
    });
    deck.addEventListener('keydown', e => {
      const card = deck.querySelector('.rc:last-child'); if (!card || result) return; const inInput = e.target.tagName === 'INPUT';
      if (!inInput && /^[1-9]$/.test(e.key)) { const b = card.querySelectorAll('.opts button')[+e.key - 1]; if (b) { e.preventDefault(); b.click(); b.focus(); } return; }
      if (e.key === 'Enter' && (inInput || e.target.classList.contains('rc') || e.target.id === 'cq' || (e.target.closest('.opts') && card.querySelector('.next')))) { const nb = card.querySelector('.next'); if (nb && !nb.disabled) { e.preventDefault(); nb.click(); } return; }
      if ((e.key === 'Backspace' && !inInput) || (e.key === 'ArrowLeft' && e.altKey)) { e.preventDefault(); back(); }
    });

    /* ---------- the result: a card of its own, and the email below ---------- */
    function finish() {
      const S = score(a), t = tierOf(S.score), s = svc(a), ct = a.ct || {}, g = GUESTS.find(x => x[0] === a.g);
      const head = { hot: ['Right up our alley.', 'Hot lead'], warm: ["Let's talk menus.", 'Warm lead'], cold: ['Not our kitchen, but we can help.', 'Not a fit'] }[t];
      const occN = { wed: 'Wedding', corp: 'Company event', party: 'Private party', drop: 'Office lunch' }[a.occ];
      let nx;
      if (t === 'hot') nx = `<h5>Book a tasting for two</h5><p>Six dishes from your menu at our kitchen table, about an hour. Free for booked events.</p><div class="pick"></div>`;
      else if (t === 'warm') nx = `<h5>Get our menus and pricing guide</h5><p>Every menu with per-guest pricing for ${STYLE[s][0].toLowerCase()}, plus what's included.</p><form class="gf"><input type="email" aria-label="Email for the guide" value="${esc(ct.em || '')}"><button class="btn" type="submit">Send it</button></form><span class="demo" hidden>Demo: nothing was sent.</span>`;
      else nx = `<h5>${a.ww.d === 'far' ? "We'll point you to a closer kitchen" : a.g === 'xxl' ? "We'll introduce a high-volume caterer" : 'A friendly referral'}</h5><p>${a.ww.d === 'far' ? "You're outside our delivery area. We'll send two caterers near you that we'd hire ourselves." : a.g === 'xxl' ? 'Over 300 guests is beyond one kitchen. We know a team that does it well.' : "This one may not fit our kitchen. We'll send a couple of names that suit it better."}</p><form class="gf"><input type="email" aria-label="Email for the referral and our seasonal menu letter" value="${esc(ct.em || '')}"><button class="btn" type="submit">Send names</button></form><span class="demo" hidden>Demo: nothing was sent. We'll also add you to the seasonal menu letter.</span>`;
      const d = a.diet || [], al = a.alg || {};
      const dietTxt = d.includes('none') ? 'None' : d.filter(x => x !== 'alg').map(x => ({ veg: 'Vegetarian', vegan: 'Vegan', gf: 'Gluten-free', halal: 'Halal' }[x])).concat(d.includes('alg') ? [`Allergies: ${(al.l || []).map(x => ALG.find(y => y[0] === x)[1].toLowerCase()).join(', ')}${al.sev === 'y' ? ' (severe)' : ''}`] : []).join('; ');
      const band = BANDS[s === 'drop' ? 'drop' : 'full'].find(b => b[0] === a.bud)[1];
      const fields = [['Event', occN + (s === 'drop' ? `, ${({ once: 'one time', month: 'a few times a month', week: 'weekly' })[a.freq]}` : '')], ['Contact', [ct.n1, ct.co].filter(Boolean).join(', ')], ['Guests', g[1]], ['Service', STYLE[s][0]], ['Dietary', dietTxt], ['Budget', band + (s === 'drop' ? ' a lunch' : ' a guest')], ['When', Q.find(x => x.k === 'ww').rows[0][2].find(o => o[0] === a.ww.t)[1]], ['Distance', Q.find(x => x.k === 'ww').rows[1][2].find(o => o[0] === a.ww.d)[1]], ['Email', ct.em]];
      const mail = (subj, next) => inbox({ from: 'Saffron Table inquiries', to: 'Catering desk', subject: subj, tier: t, score: S.score, fields, reasons: [...S.plus.slice(0, 2), ...S.minus.slice(0, 2)], next, mark: 'S' });
      result = true;
      deck.innerHTML = `<section class="rc rs ${reduce ? '' : 'c-in'}" aria-labelledby="ct"><div class="rc-top"><span class="k">Your fit</span><b aria-hidden="true">&#10003;</b></div>
<div class="sc"><div class="plate" style="--p:0"><b>0<small>of 100</small></b></div><div><p class="tier" id="ct" tabindex="-1">${head[0]}</p><p class="tl">${head[1]}</p></div></div>
<ul class="why">${S.plus.map(x => `<li>${esc(x)}</li>`).join('')}${S.minus.map(x => `<li class="m">${esc(x)}</li>`).join('')}</ul><div class="nx">${nx}</div>
<div class="acts"><button type="button" class="lnk edit">&larr; Change answers</button><button type="button" class="lnk again">Start over</button></div></section>`;
      const mb = $(root, '.mailband'); mb.hidden = false;
      const subj = `${head[1]}: ${occN}, ${g[1].toLowerCase()} guests, ${STYLE[s][0].toLowerCase()}`;
      mb.innerHTML = `<div><h5>What lands in our inbox</h5><p>Every inquiry arrives scored and summarized, so the catering desk calls the hot ones first and never retypes a menu.</p></div>${mail(subj, { hot: 'Tasting invite sent. Confirm the time and prep their six dishes.', warm: 'Menus and pricing sent. Follow up in two days.', cold: 'Referral and menu letter sent. No follow-up needed.' }[t])}`;
      const plate = deck.querySelector('.plate'), num = plate.querySelector('b');
      if (reduce) { plate.style.setProperty('--p', S.score); num.firstChild.textContent = S.score; }
      else { const t0 = performance.now(); const st = now => { if (dead) return; const k = Math.min(1, (now - t0) / 1000), e = 1 - Math.pow(1 - k, 3); plate.style.setProperty('--p', S.score * e); num.firstChild.textContent = Math.round(S.score * e); if (k < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); }
      if (t === 'hot') slotPicker(deck.querySelector('.pick'), { days: openDays({ days: [2, 3, 4, 6], times: ['11:00 AM', '1:30 PM', '5:30 PM', '6:30 PM'], count: 8, seed: 5 }), title: 'Pick a tasting', cta: 'is yours.',
        onPick: (dd, tm) => { mb.lastElementChild.outerHTML = mail(`Hot lead: tasting booked ${longDay(dd.date)}, ${tm}`, `Tasting booked for ${longDay(dd.date)} at ${tm}. Prep their six dishes.`); } });
      deck.querySelectorAll('form').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); const b = f.querySelector('button'); b.textContent = 'Sent'; b.disabled = true; f.nextElementSibling.hidden = false; }));
      deck.querySelector('.edit').addEventListener('click', () => { result = null; mb.hidden = true; deck.innerHTML = ''; show(live(Q, a).slice(-1)[0].k, 'back'); });
      deck.querySelector('.again').addEventListener('click', () => { result = null; mb.hidden = true; for (const k in a) delete a[k]; deck.innerHTML = ''; show('occ', 'back'); });
      status.textContent = `Fit score ${S.score} of 100. ${head[0]}`; deck.querySelector('#ct').focus({ preventScroll: true });
      c.tryIt('Lead qualifier');
    }

    show('occ', 'fwd');
    const host = $(root, '.cv');
    const fallback = () => { if (dead || host.querySelector('.fallback')) return; view = flat(host); sync(); };
    if (!hasGL()) fallback(); else import('/vendor/three.module.min.js').then(THREE => {
      if (dead) return;
      try { view = build(THREE, host, root, reduce); sync(); }
      catch (e) { view && view.dispose && view.dispose(); view = null; fallback(); }
    }).catch(fallback);
    return { destroy() { dead = true; view && view.dispose(); view = null; } };
  }
};

/* ---------- the table, from above ---------- */
const FOOD = {  // base colors for each dish's food, and how it sits in the vessel
  rice: ['#e3a53c', 'mound'], chicken: ['#c4602c', 'sauce', '#e8b98a'], chana: ['#a8592a', 'sauce', '#d9b77c'], lamb: ['#7a2e1c', 'sauce', '#5a2a1c'], paneer: ['#d0742f', 'sauce', '#f4ecd8'], aloo: ['#d49a3a', 'chunks', '#f1e3b0'],
  dal: ['#e0ac3e', 'sauce', '#b7452a'], veg: ['#4f6e2e', 'sticks', '#2e4a1c'], naan: ['#e1bd84', 'flats', '#8b5a2b'], papad: ['#efd9a6', 'flats', '#c89b52'], raita: ['#f1ead6', 'sauce', '#7d9a4a'], chutney: ['#6d8d34', 'sauce', '#f1ead6'],
  salad: ['#c23b2a', 'dice', '#6f9a3c'], kheer: ['#f0e3c4', 'sauce', '#7aa05a'], mango: ['#f0a23a', 'sauce', '#f4efe2']
};
function build(THREE, host, root, reduce) {
  const R = rnd(21), V3 = THREE.Vector3;
  const deck = () => root.querySelector('.deck');
  // the free band for the table on wide screens: below the intro, above the ticket
  const band = r => { const i = root.querySelector('.intro'), t = root.querySelector('.tix'); return [i ? i.lastElementChild.getBoundingClientRect().bottom - 30 : r.top, t ? t.getBoundingClientRect().top + 10 : r.bottom]; };
  let ready = false;
  const S = makeStudio(THREE, host, {
    reduce, bg: 0x1a332d, exposure: 1.02, fov: 30,
    env: { room: [.12, .14, .12], floor: [.1, .12, .1], boxes: [{ p: [-16, 26, 10], s: [18, 18], i: 2.4, c: [1, .95, .86] }, { p: [18, 16, 14], s: [6, 20], i: 2 }, { p: [0, 30, -16], s: [24, 6], i: .8 }] },
    envI: .9, hemi: [0xfff1dc, 0x23342c, .55], key: { p: [-5, 14, 4], i: 2.3, c: 0xfff0dc, box: 5, soft: 8 },
    contact: .55, view: { t: [0, 0, .1], d: 7, p: 1.1, y: 0 },
    layout(W, H) { const d = deck(), r = host.getBoundingClientRect(); if (!d || W < 700) return { x: 0, y: 0 }; const dr = d.getBoundingClientRect(), [t0, t1] = band(r);
      return { x: -(r.right - dr.left + 20) / 2, y: (t0 + t1) / 2 - r.top - H / 2 }; },
    onSize: () => ready && fit()
  });
  // keep the table in frame: the free width left of the cards decides the distance
  const fit = () => { const [W, H] = S.size2, d = deck(), r = host.getBoundingClientRect(); let free = W;
    if (d && W >= 700) free = d.getBoundingClientRect().left - r.left - 20;
    const bh = W >= 700 ? Math.max(200, band(r)[1] - band(r)[0]) : H, vf = S.cam.fov * Math.PI / 180, hf = 2 * Math.atan(Math.tan(vf / 2) * free / H), need = Math.max(2.75 / Math.tan(hf / 2), .95 / Math.tan(vf / 2 * bh / H));
    if (W < 700) S.setView({ d: 2.05 / Math.tan(Math.min(vf, hf) / 2), t: [.1, 0, 0], y: -.6, p: 1.0 }, true);
    else S.setView({ d: need, t: [0, 0, .16], y: 0, p: 1.1 }, true); };
  const { prod, scene } = S;

  /* textures: oak top, linen runner, deep green floor */
  const oak = S.tex(1024, 512, (g, w, h) => { g.fillStyle = '#8a5e3b'; g.fillRect(0, 0, w, h);
    for (let b = 0; b < 5; b++) { const t = R(); g.fillStyle = `rgba(${t > .5 ? '120,80,48' : '96,62,36'},.55)`; g.fillRect(0, b * h / 5, w, h / 5); }
    for (let i = 0; i < 900; i++) { const y = R() * h; g.strokeStyle = `rgba(${R() > .5 ? '60,36,20' : '160,112,70'},${.05 + R() * .12})`; g.lineWidth = .5 + R() * 1.8; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 48) g.lineTo(x, y + Math.sin(x * .006 + y) * 4); g.stroke(); }
    g.fillStyle = 'rgba(40,24,12,.6)'; for (let b = 1; b < 5; b++) g.fillRect(0, b * h / 5 - 1, w, 2); }, { rep: true });
  const linen = S.tex(512, 512, (g, w, h) => { g.fillStyle = '#efe6d4'; g.fillRect(0, 0, w, h); for (let i = 0; i < w; i += 2) { g.fillStyle = `rgba(150,130,100,${R() * .08})`; g.fillRect(i, 0, 1, h); g.fillRect(0, i, w, 1); }
    g.fillStyle = '#c4552d'; g.fillRect(0, 22, w, 5); g.fillRect(0, h - 27, w, 5); }, { rep: true });
  linen.repeat.set(6, 1);
  const floorT = S.tex(512, 512, (g, w, h) => { g.fillStyle = '#1d3832'; g.fillRect(0, 0, w, h); for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(${R() > .5 ? '40,70,60' : '12,26,22'},${R() * .35})`; g.fillRect(R() * w, R() * h, 2, 2); } }, { rep: true });
  floorT.repeat.set(8, 8);
  const M = {
    oak: new THREE.MeshStandardMaterial({ map: oak, roughness: .5, envMapIntensity: .6 }),
    linen: new THREE.MeshStandardMaterial({ map: linen, roughness: .92 }),
    floor: new THREE.MeshStandardMaterial({ map: floorT, roughness: 1 }),
    china: new THREE.MeshStandardMaterial({ color: 0xf7f3ea, roughness: .22, envMapIntensity: 1 }),
    steel: new THREE.MeshStandardMaterial({ color: 0xd9dcdc, metalness: 1, roughness: .26 }),
    copper: new THREE.MeshStandardMaterial({ color: 0xc27a4a, metalness: 1, roughness: .32 }),
    wood: new THREE.MeshStandardMaterial({ color: 0x9a6a3f, roughness: .7 }),
    kraft: new THREE.MeshStandardMaterial({ color: 0xc59d6e, roughness: .95 }),
    sticker: new THREE.MeshStandardMaterial({ color: 0xf2b84b, roughness: .6 }),
    glass: new THREE.MeshStandardMaterial({ color: 0xe8f0ee, roughness: .05, transparent: true, opacity: .28, envMapIntensity: 1.6, depthWrite: false }),
    slate: new THREE.MeshStandardMaterial({ color: 0x23272a, roughness: .9 }),
    napkin: new THREE.MeshStandardMaterial({ color: 0xc4552d, roughness: .95 }),
    food: new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .55 })
  };
  const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; return o; };
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), M.floor); floor.rotation.x = -Math.PI / 2; floor.position.y = -.76; floor.receiveShadow = true; scene.add(floor);
  const TL = 4.6, TD = 1.3;
  const top = mesh(new THREE.BoxGeometry(TL, .05, TD), M.oak, 0, -.025, 0); prod.add(top);
  const run = mesh(new THREE.BoxGeometry(TL + .02, .004, .56), M.linen, 0, .002, 0); prod.add(run);
  for (const [x, z] of [[-2.15, -.55], [2.15, -.55], [-2.15, .55], [2.15, .55]]) prod.add(mesh(new THREE.BoxGeometry(.07, .72, .07), M.oak, x, -.41, z));
  S.setContact(3.2, 1.3);

  /* geometry kits */
  const lathe = (pts, n = 40) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), n);
  const plateG = r => lathe([[0, 0], [r * .6, 0], [r * .64, .006], [r * .78, .01], [r, .022], [r * .98, .027], [r * .76, .017], [r * .6, .011], [0, .011]]);
  const bowlG = (r, h) => lathe([[0, 0], [r * .45, 0], [r * .5, .008], [r * .88, h * .6], [r, h], [r * .95, h], [r * .84, h * .6], [r * .42, .016], [0, .016]]);
  const potG = (r, h) => lathe([[0, 0], [r * .7, 0], [r * .95, h * .25], [r, h * .55], [r * .86, h * .9], [r * .9, h], [r * .84, h], [r * .8, h * .9], [r * .9, h * .55], [r * .66, .012], [0, .012]]);
  // food: many small parts merged into one vertex-colored mesh per dish
  const col = new THREE.Color(), tmpM = new THREE.Matrix4(), q = new THREE.Quaternion(), e3 = new THREE.Euler();
  function foodMesh(parts) { const pos = [], nor = [], cl = [];
    for (const [g0, mtx, hex, jit = .08] of parts) { const g = g0.index ? g0.toNonIndexed() : g0; if (g !== g0) g0.dispose(); g.applyMatrix4(mtx); const P = g.attributes.position.array, N = g.attributes.normal.array;
      for (let i = 0; i < P.length; i += 9) { col.set(hex); const k = 1 + (R() - .5) * jit * 2; const r = Math.min(1, col.r * k), gg = Math.min(1, col.g * k), b = Math.min(1, col.b * k); for (let j = 0; j < 9; j += 3) { pos.push(P[i + j], P[i + j + 1], P[i + j + 2]); nor.push(N[i + j], N[i + j + 1], N[i + j + 2]); cl.push(r, gg, b); } }
      g.dispose(); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(cl, 3));
    const m = new THREE.Mesh(g, M.food); m.castShadow = true; m.receiveShadow = true; return m; }
  const at = (x, y, z, sx = 1, sy = 1, sz = 1, ry = 0, rx = 0) => tmpM.clone().compose(new V3(x, y, z), q.clone().setFromEuler(e3.set(rx, ry, 0)), new V3(sx, sy, sz));
  const lumpy = (r, h, seg = 22) => { const g = new THREE.SphereGeometry(1, seg, Math.ceil(seg / 2), 0, Math.PI * 2, 0, Math.PI / 2), p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const k = 1 + (R() - .5) * .14; p.setXYZ(i, p.getX(i) * r * k, p.getY(i) * h * k, p.getZ(i) * r * k); } g.computeVertexNormals(); return g; };
  // the food for a dish inside a vessel of radius r (rx, rz for oval or rectangular pans) at surface height y
  function food(kind, rx, rz, y) {
    const [base, how, acc] = FOOD[kind], P = [];
    const scatter = (n, f) => { for (let i = 0; i < n; i++) { const a = R() * Math.PI * 2, d = Math.sqrt(R()) * .82; f(Math.cos(a) * d * rx, Math.sin(a) * d * rz); } };
    if (how === 'mound') { P.push([lumpy(1, 1), at(0, y, 0, rx * .9, Math.min(rx, rz) * .5, rz * .9), base, .1]); scatter(40, (x, z) => P.push([new THREE.IcosahedronGeometry(.008, 0), at(x * .8, y + .01 + R() * .03, z * .8), R() > .7 ? '#f4e2b0' : '#c9802a', .1])); if (kind === 'rice') scatter(10, (x, z) => P.push([new THREE.IcosahedronGeometry(.014, 0), at(x * .7, y + .04, z * .7, 1.4, .8, 1), '#e9cf9e', .05])); }
    else if (how === 'sauce') { P.push([new THREE.CylinderGeometry(1, 1, .01, 32), at(0, y, 0, rx * .96, 1, rz * .96), base, .05]); scatter(kind === 'raita' || kind === 'kheer' ? 26 : 16, (x, z) => P.push([kind === 'paneer' ? new THREE.BoxGeometry(.03, .025, .03) : new THREE.IcosahedronGeometry(kind === 'raita' || kind === 'kheer' || kind === 'dal' ? .007 : .022, 1), at(x, y + .008, z, 1, .7, 1, R() * 3), acc, .12])); }
    else if (how === 'chunks') { P.push([new THREE.CylinderGeometry(1, 1, .01, 32), at(0, y, 0, rx * .96, 1, rz * .96), base, .05]); scatter(22, (x, z) => P.push([new THREE.IcosahedronGeometry(.024, 0), at(x, y + .014, z, 1, .8, 1, R() * 3), R() > .5 ? acc : '#e7e2c8', .15])); }
    else if (how === 'sticks') scatter(18, (x, z) => P.push([new THREE.CylinderGeometry(.008, .008, .16, 5), at(x * .7, y + .012 + R() * .02, z * .7, 1, 1, 1, R() * 3, Math.PI / 2), R() > .6 ? acc : base, .18]));
    else if (how === 'flats') for (let i = 0; i < 6; i++) P.push([new THREE.CylinderGeometry(1, 1, .008, 18), at((R() - .5) * rx * .5, y + i * .012, (R() - .5) * rz * .5, rx * .7 * (kind === 'naan' ? 1.25 : 1), 1, rz * .7, R() * 3, (R() - .5) * .2), R() > .3 ? base : acc, .2]);
    else if (how === 'dice') { P.push([new THREE.CylinderGeometry(1, 1, .01, 28), at(0, y, 0, rx * .9, 1, rz * .9), '#e9e3cf', .05]); scatter(70, (x, z) => P.push([new THREE.BoxGeometry(.022, .022, .022), at(x, y + .014 + R() * .02, z, 1, 1, 1, R() * 3, R()), ['#c23b2a', '#6f9a3c', '#f0ead8', '#b8c94a'][R() * 4 | 0], .1])); }
    return foodMesh(P);
  }

  /* vessels, each with its food */
  const V = {
    chafer(k) { const g = new THREE.Group(); g.add(mesh(new THREE.BoxGeometry(.62, .02, .38), M.steel, 0, .2, 0));
      for (const [x, z] of [[-.28, -.16], [.28, -.16], [-.28, .16], [.28, .16]]) g.add(mesh(new THREE.CylinderGeometry(.01, .01, .2, 6), M.steel, x, .1, z));
      g.add(mesh(new THREE.BoxGeometry(.58, .08, .34), M.steel, 0, .17, 0)); g.add(food(k, .27, .155, .212));
      const lid = mesh(new THREE.CylinderGeometry(.18, .18, .6, 24, 1, true, 0, Math.PI), M.steel, 0, .2, -.17); lid.rotation.z = Math.PI / 2; lid.rotation.x = -.6; lid.material.side = THREE.DoubleSide; g.add(lid);
      return g; },
    bowl(k, r = .13) { const g = new THREE.Group(); g.add(mesh(bowlG(r, .08), M.china)); g.add(food(k, r * .82, r * .82, .062)); return g; },
    platter(k) { const g = new THREE.Group(), p = mesh(plateG(.24), M.china); p.scale.z = .62; g.add(p); g.add(food(k, .17, .1, .016)); return g; },
    handi(k) { const g = new THREE.Group(); g.add(mesh(potG(.17, .16), M.copper)); g.add(food(k, .13, .13, .125)); g.add(mesh(new THREE.TorusGeometry(.04, .008, 6, 16, Math.PI), M.copper, .17, .13, 0)); return g; },
    basket(k) { const g = new THREE.Group(); g.add(mesh(bowlG(.15, .06), M.wood)); g.add(food(k, .11, .11, .03)); return g; },
    board(k) { const g = new THREE.Group(); g.add(mesh(new THREE.BoxGeometry(.5, .03, .26), M.wood, 0, .015, 0)); g.add(food(k, .2, .09, .03)); return g; },
    tray(k) { const g = new THREE.Group(); g.add(mesh(new THREE.BoxGeometry(.5, .06, .32), M.steel, 0, .03, 0)); g.add(food(k, .22, .14, .05)); return g; },
    box() { const g = new THREE.Group(); g.add(mesh(new THREE.BoxGeometry(.22, .07, .17), M.kraft, 0, .035, 0)); g.add(mesh(new THREE.BoxGeometry(.222, .004, .02), M.kraft, 0, .071, .04)); g.add(mesh(new THREE.CylinderGeometry(.025, .025, .002, 20), M.sticker, -.05, .073, -.02)); return g; },
    setting(k, rot) { const g = new THREE.Group(); g.add(mesh(plateG(.14), M.china));
      if (k) { g.add(food('rice', .045, .045, .012).translateX(-.035)); const m = food(k, .045, .045, .012); m.position.set(.035, 0, -.01); g.add(m); const v = food('veg', .05, .03, .012); v.position.set(0, 0, .045); g.add(v); }
      else { const n = mesh(new THREE.BoxGeometry(.11, .012, .11), M.napkin, 0, .016, 0); n.rotation.y = .78; g.add(n); }
      g.add(mesh(new THREE.BoxGeometry(.016, .005, .19), M.steel, -.19, .003, 0)); g.add(mesh(new THREE.BoxGeometry(.016, .005, .19), M.steel, .19, .003, 0));
      const gl = mesh(lathe([[0, 0], [.03, 0], [.03, .004], [.006, .01], [.006, .07], [.035, .1], [.04, .16], [.038, .16], [.033, .1], [0, .086]], 20), M.glass, .17, 0, -.16); gl.castShadow = false; g.add(gl);
      g.rotation.y = rot; return g; },
    plates() { const g = new THREE.Group(); for (let i = 0; i < 9; i++) g.add(mesh(plateG(.13), M.china, 0, i * .012, 0)); return g; },
    sign(txt) { const g = new THREE.Group(), t = S.tex(256, 128, (c, w, h) => { c.fillStyle = '#23272a'; c.fillRect(0, 0, w, h); c.strokeStyle = 'rgba(244,236,223,.5)'; c.strokeRect(8, 8, w - 16, h - 16); c.fillStyle = '#f4ecdf'; c.font = '600 34px Fraunces, Georgia, serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(txt, w / 2, h / 2 + 2); });
      const p = mesh(new THREE.BoxGeometry(.34, .17, .012), [M.slate, M.slate, M.slate, M.slate, new THREE.MeshStandardMaterial({ map: t, roughness: .9 }), M.slate], 0, .14, 0); p.rotation.x = -.55; g.add(p); return g; }
  };
  // a tent card that names the dish and its tags: the canvas is redrawn when answers change
  function tent(name, tags) {
    const t = S.tex(320, 160, (c, w, h) => { c.fillStyle = '#f7f0e2'; c.fillRect(0, 0, w, h); c.fillStyle = '#c4552d'; c.fillRect(0, 0, w, 7);
      c.fillStyle = '#1e3a34'; c.textAlign = 'center'; let fs = 38; c.font = `600 ${fs}px Fraunces, Georgia, serif`; const nm = name.split(',')[0]; while (c.measureText(nm).width > w - 24 && fs > 18) c.font = `600 ${--fs}px Fraunces, Georgia, serif`; c.fillText(nm, w / 2, tags.length ? 72 : 96);
      if (tags.length) { c.font = '700 34px Karla, Arial, sans-serif'; const s = tags.join('  '), tw = c.measureText(s).width; c.fillStyle = '#c4552d'; c.fillText(s, w / 2, 128); c.fillRect(w / 2 - tw / 2, 138, tw, 3); } });
    const card = mesh(new THREE.PlaneGeometry(.2, .1), new THREE.MeshStandardMaterial({ map: t, roughness: .8 }), 0, .055, 0); card.rotation.x = -.42; card.castShadow = true;
    const g = new THREE.Group(); g.add(card); g.userData.tex = t; return g;
  }

  /* layouts: where each dish sits, by service style */
  const SLOT = {
    buffet: (i) => [[-1.55, -.2, 'chafer'], [-.86, -.2, 'chafer'], [-.17, -.2, 'chafer'], [.52, -.2, 'chafer'], [1.15, -.16, 'bowl'], [1.55, -.16, 'bowl'], [1.15, .28, 'bowl'], [1.95, -.14, 'basket'], [1.6, .3, 'bowl']][i],
    family: (i) => [[-1.2, 0, 'platter'], [.4, 0, 'platter'], [-.4, 0, 'bowl'], [1.2, 0, 'bowl'], [-1.85, 0, 'platter'], [0, .01, 'basket'], [1.85, 0, 'bowl'], [.8, .02, 'bowl']][i],
    plated: (i) => [[-.45, -.02, 'mini'], [.45, -.02, 'mini'], [-1.35, 0, 'mini'], [1.35, 0, 'mini'], [0, .02, 'basket'], [-.9, 0, 'mini'], [.9, 0, 'mini']][i],
    stations: (i) => [[-1.75, -.18, 'handi'], [-1.3, .14, 'handi'], [-1.85, .26, 'bowl'], [-.1, -.16, 'basket'], [.25, .14, 'board'], [1.45, -.16, 'bowl'], [1.15, .22, 'bowl'], [1.85, .2, 'bowl']][i],
    drop: (i) => [[-1.65, -.25, 'tray'], [-1.05, -.25, 'tray'], [-.45, -.25, 'tray'], [-1.35, .25, 'bowl'], [-.75, .25, 'basket']][i]
  };
  const RING = []; for (const z of [-.5, .5]) for (const x of [-1.65, -.55, .55, 1.65]) RING.push([x, z]);  // eight places
  let items = [], extras = [], curStyle = null;
  const dropIn = (o, delay) => { o.userData.an = { t0: performance.now() / 1000 + delay, in: true }; o.scale.setScalar(1e-4); prod.add(o); };
  const leave = o => { o.userData.an = { t0: performance.now() / 1000, in: false }; o.userData.dying = true; };
  function build1(style, d, i) {
    const s = SLOT[style](i); if (!s) return null; const [x, z, v] = s, fk = d.v;
    let o; if (v === 'mini') o = V.bowl(fk, .085); else o = V[v](fk);
    const g = new THREE.Group(); g.add(o); g.position.set(x, 0, z);
    const tc = tent(d.name, d.tags); tc.position.set(v === 'chafer' ? .2 : .1, 0, v === 'chafer' ? .27 : v === 'platter' ? .2 : v === 'board' ? .2 : .19); if (style === 'plated' || style === 'family') tc.visible = false; g.add(tc);
    g.userData.sig = style + d.name + d.tags.join(); g.userData.key = d.key; return g;
  }
  let curMain = null;
  function set(style, dishes) {
    let k = 0; const main = dishes[0].v;
    if (style !== curStyle || (style === 'plated' && main !== curMain)) {
      if (style !== curStyle) { items.forEach(o => o && leave(o)); items = []; }
      extras.forEach(leave); extras = [];
      const add = (o, x, z, ry = 0) => { o.position.set(x, 0, z); o.rotation.y = ry; dropIn(o, reduce ? 0 : .2 + k++ * .035); extras.push(o); };
      if (style === 'family' || style === 'plated') RING.forEach(([x, z]) => add(V.setting(style === 'plated' ? main : null, 0), x, z * 1.02, z < 0 ? Math.PI : 0));
      if (style === 'buffet') add(V.plates(), -2.05, -.18);
      if (style === 'stations') { add(V.sign('Curry'), -1.55, .48); add(V.sign('Tandoor'), .1, .48); add(V.sign('Garden'), 1.5, .48); }
      if (style === 'drop') for (let i = 0; i < 12; i++) add(V.box(), .2 + (i % 4) * .29, -.3 + (i / 4 | 0) * .24, (R() - .5) * .12);
      curStyle = style; curMain = main;
    }
    dishes.forEach((d, i) => { const sig = style + d.name + d.tags.join(), have = items[i];
      if (have && have.userData.sig === sig) return;
      if (have) leave(have); const o = build1(style, d, i); items[i] = o; if (o) dropIn(o, reduce ? 0 : .3 + k++ * .06); });
    S.kick();
  }
  const keep = new Set([oak, linen, floorT]);
  const kill = o => o.traverse(x => { if (!x.isMesh) return; x.geometry.dispose(); [].concat(x.material).forEach(m => { if (m.map && !keep.has(m.map)) { m.map.dispose(); m.dispose(); } }); });
  S.onFrame(now => {
    let busy = false;
    for (const o of [...prod.children]) { const A = o.userData.an; if (!A) continue; busy = true; const k = Math.max(0, Math.min(1, (now - A.t0) / (A.in ? .55 : .35))), e = ease3(k);
      if (A.in) { o.scale.setScalar(Math.max(1e-4, Math.min(1, e * 1.25))); o.position.y = (1 - e) * .35; }
      else { o.scale.setScalar(Math.max(1e-4, 1 - e)); o.position.y = e * .08; }
      if (k >= 1) { o.userData.an = null; if (!A.in) { prod.remove(o); kill(o); } } }
    return busy;
  });
  // the tent cards use the brand faces: redraw them once those have loaded
  let lastSet = null;
  document.fonts && document.fonts.ready.then(() => { if (!lastSet) return; items.forEach(o => o && (o.userData.sig = '')); set(...lastSet); });
  ready = true; fit();
  return { set(style, dishes) { lastSet = [style, dishes]; set(style, dishes); }, dispose() { S.dispose(); } };
}

/* ---------- no WebGL: the table drawn flat ---------- */
function flat(host) {
  let st = null;
  const f = flat2d(host, (g, w, h) => { if (!st || w < 20 || h < 20) return; const s = Math.min(w / 5.4, h / 2.2), ox = w / 2, oy = h / 2; g.fillStyle = '#8a5e3b'; g.fillRect(ox - 2.3 * s, oy - .65 * s, 4.6 * s, 1.3 * s); g.fillStyle = '#efe6d4'; g.fillRect(ox - 2.3 * s, oy - .28 * s, 4.6 * s, .56 * s);
    st.d.forEach((d, i) => { const p = { buffet: [-1.55, -.86, -.17, .52, 1.15, 1.55, 1.15, 1.95, 1.6], family: [-1.2, .4, -.4, 1.2, -1.85, 0, 1.85, .8], plated: [-.45, .45, -1.35, 1.35, 0, -.9, .9], stations: [-1.75, -1.3, -1.85, -.1, .25, 1.45, 1.15, 1.85], drop: [-1.65, -1.05, -.45, -1.35, -.75] }[st.s][i]; if (p == null) return;
      g.fillStyle = '#f7f3ea'; g.beginPath(); g.arc(ox + p * s, oy + (i % 2 ? .12 : -.18) * s, .14 * s, 0, 7); g.fill(); g.fillStyle = (FOOD[d.v] || ['#c4602c'])[0]; g.beginPath(); g.arc(ox + p * s, oy + (i % 2 ? .12 : -.18) * s, .1 * s, 0, 7); g.fill(); }); });
  return { set(s, d) { st = { s, d }; f.redraw(); }, dispose() { f.dispose(); } };
}
