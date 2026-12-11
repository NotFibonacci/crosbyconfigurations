// Flagship: Admin automation × Barrow & Lane. Client intake as a case file that assembles itself on a partner's desk.
// A web inquiry lands in a manila folder, the conflict check stamps it, the engagement letter drafts itself and waits
// for the attorney's approval, the client signs, the tab gets its matter number, deadlines are ringed on the docket
// calendar, the portal invite goes out (after a second approval), and missing documents are chased until they arrive.
// Then the folder closes and is filed, and the next inquiry starts. The 3D desk is a pure function of (matter, beat, k).
const $ = (r, s) => r.querySelector(s);
const hasGL = () => { try { const t = document.createElement('canvas'); return !!(t.getContext('webgl2') || t.getContext('webgl')); } catch (e) { return false; } };
const reduceQ = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

/* ---------- sample day (Tuesday, June 9) ---------- */
const MATTERS = [
  { name: 'Dana Whitfield', first: 'Dana', area: 'Estate planning', fee: 2400, no: 'BL-26-0142', title: 'Whitfield estate plan', dates: [[18, 'Will signing'], [30, 'Trust funding review']], docs: ['Current deed', 'Prior will', 'Beneficiary list'], start: 9 * 60 + 4 },
  { name: 'Marcus Ojeda', first: 'Marcus', area: 'Business formation', fee: 1500, no: 'BL-26-0143', title: 'Ojeda Bakery LLC', dates: [[16, 'State filing'], [26, 'Operating agreement']], docs: ['Partner IDs', 'Lease draft', 'Name search'], start: 11 * 60 + 22 },
  { name: 'Priya Rao', first: 'Priya', area: 'Home purchase', fee: 1250, no: 'BL-26-0144', title: 'Rao residential closing', dates: [[24, 'Inspection deadline'], [29, 'Closing']], docs: ['Purchase agreement', 'Lender contact', 'Photo ID'], start: 13 * 60 + 51 }
];
const STEPS = ['Web inquiry', 'Conflict check', 'Engagement letter', 'E-signature', 'Matter opened', 'Deadlines docketed', 'Client portal invite', 'Document reminders'];
// beats per matter: s = the step it works on, dur in seconds, at = sim minutes after the inquiry, gate = waits for the attorney
const BEATS = [
  { s: 0, dur: 2.2, at: 0 }, { s: 1, dur: 2.4, at: 1 }, { s: 2, dur: 2.2, at: 2 }, { s: 2, gate: 'letter', at: 6 },
  { s: 3, dur: 2.6, at: 24 }, { s: 4, dur: 1.6, at: 25 }, { s: 5, dur: 2.2, at: 26 }, { s: 6, gate: 'portal', at: 30 },
  { s: 6, dur: 1.8, at: 31 }, { s: 7, dur: 1.8, at: 70 }, { s: 7, dur: 1.8, at: 120 }, { s: 7, dur: 1.8, at: 124 }, { s: 8, dur: 3.2, at: 125 }
];
const GATE_WAIT = 6.5;
const SEED_LOG = [[8 * 60 + 2, 'Reminder sent to J. Moreau: still need the 2025 tax return'], [8 * 60 + 30, 'Docketed: Kline response due Jun 22'], [8 * 60 + 47, 'Received: signed engagement letter, A. Kline']];
const SEED_RINGS = [22];
const clock = m => { const h = Math.floor(m / 60), mm = m % 60; return `${(h - 1) % 12 + 1}:${String(mm).padStart(2, '0')}`; };
const fee = n => '$' + n.toLocaleString('en-US');

function logFor(M, b) {
  switch (b) {
    case 0: return `Web inquiry from ${M.name}: ${M.area.toLowerCase()}`;
    case 1: return `Conflict check on ${M.name}: no matches in 1,284 contacts`;
    case 2: return `Engagement letter drafted for ${M.first}, flat fee ${fee(M.fee)}`;
    case 4: return `Signed by ${M.name}`;
    case 5: return `Matter opened: ${M.no}, ${M.title}`;
    case 6: return `Docketed: ${M.dates.map(d => `${d[1].toLowerCase()} Jun ${d[0]}`).join(', ')}`;
    case 8: return `Portal invite sent to ${M.first} with a 3-item checklist`;
    case 9: return `Received from ${M.first}: ${M.docs[0].toLowerCase()}`;
    case 10: return `Reminder sent to ${M.first}: still need ${M.docs[1].toLowerCase()} and ${M.docs[2].toLowerCase()}`;
    case 11: return `Received from ${M.first}: ${M.docs[1].toLowerCase()}, ${M.docs[2].toLowerCase()}`;
    case 12: return `${M.no} ready for attorney review`;
  }
  return '';
}

const LG_law = /*logo:law*/'<svg viewBox="-1 0 188.3 43" role="img" aria-label="Barrow and Lane Law"><path d="M0 2.6H186.3" stroke="#1c1915" stroke-width="1.8"/><path d="M0 6H186.3" stroke="#1c1915" stroke-width=".6"/><path d="M0 31.5H186.3" stroke="#1c1915" stroke-width=".6"/><path d="M6.6 25h-6v-.6q.9-.1 1.3-.2q.4-.1.6-.5q.1-.4.1-1.2v-7.7q0-.8-.1-1.2q-.1-.3-.5-.5q-.3-.1-1-.2v-.6h4.9q2.2 0 3.5.8q1.2.8 1.2 2.2q0 1.1-.7 1.8q-.7.7-2.2 1.1v.1q1.1.1 2 .5q1 .4 1.6 1.1q.5.7.5 1.7q0 .9-.4 1.7q-.5.8-1.3 1.2q-.6.3-1.4.4q-.8.1-2.1.1m0-.7q3 0 3-2.5q0-1-.4-1.7q-.4-.7-1.1-1q-.5-.2-1.2-.3q-.8-.1-1.8-.1h-.8v3.7q0 1 .6 1.5q.5.4 1.7.4m-2.3-10.9v4.5h1q1 0 1.5-.1q.5-.1.8-.3q.4-.2.7-.8q.2-.5.2-1.3q0-1.2-.6-1.8q-.7-.5-2-.5h-1.3q-.3 0-.3.3m14.4 11.6h-4v-.6q.7-.1 1.1-.4q.4-.3.7-1l4.2-10.7h.8l3.7 9.3q.4.9.7 1.5q.2.5.5.8q.3.3.6.4q.3.1.7.1v.6h-5.4v-.6q.9 0 1.2-.2q.4-.2.4-.6q0-.3-.1-.6q-.1-.3-.3-.8l-.7-1.8h-4.4q-.6 1.3-.8 2.1q-.2.7-.2 1.1q0 .4.3.6q.3.2 1 .2v.6m1.9-10.3l-1.9 4.9h3.8l-1.8-4.9h-.1m20.1.8q0 1.3-.8 2.2q-.8.8-2.6 1.1l3.7 4.4q.4.6 1 .8q.5.3 1.2.4v.6h-3.1l-4.1-5.2q-.3-.4-.5-.5q-.3-.2-.6-.3q-.3 0-.8 0v3.4q0 .8.1 1.2q.2.5.7.6q.5.2 1.5.2v.6h-5.9v-.6q.8-.1 1.2-.2q.4-.1.5-.5q.2-.4.2-1.2v-7.7q0-.8-.2-1.2q-.1-.3-.4-.5q-.4-.1-1.1-.2v-.6h5.2q2.2 0 3.5.8q1.3.9 1.3 2.4m-6.6-2.1v4.8h1.2q1.6 0 2.4-.7q.8-.6.8-1.9q0-1.4-.6-1.9q-.7-.6-2-.6h-1.5q-.3 0-.3.3m21.9 2.1q0 1.3-.8 2.2q-.8.8-2.5 1.1l3.6 4.4q.4.6 1 .8q.5.3 1.3.4v.6h-3.2l-4.1-5.2q-.2-.4-.5-.5q-.2-.2-.6-.3q-.3 0-.8 0v3.4q0 .8.2 1.2q.1.5.6.6q.5.2 1.5.2v.6h-5.8v-.6q.7-.1 1.1-.2q.4-.1.5-.5q.2-.4.2-1.2v-7.7q0-.8-.1-1.2q-.2-.3-.5-.5q-.4-.1-1.1-.2v-.6h5.2q2.3 0 3.5.8q1.3.9 1.3 2.4m-6.6-2.1v4.8h1.2q1.6 0 2.4-.7q.8-.6.8-1.9q0-1.4-.6-1.9q-.6-.6-2-.6h-1.5q-.3 0-.3.3m18.5-1.3q1.5 0 2.7.5q1.3.5 2.2 1.4q.9.9 1.5 2.1q.5 1.2.5 2.6q0 1.4-.5 2.6q-.6 1.1-1.5 2q-1 .9-2.2 1.4q-1.3.5-2.7.5q-1.4 0-2.7-.5q-1.2-.5-2.2-1.4q-.9-.9-1.4-2q-.5-1.2-.5-2.6q0-1.4.5-2.6q.5-1.2 1.4-2.1q1-.9 2.2-1.4q1.3-.5 2.7-.5m0 12.2q1.5 0 2.5-.7q1.1-.7 1.7-1.9q.5-1.2.5-2.9q0-1.8-.5-3.1q-.6-1.3-1.7-2q-1-.7-2.5-.7q-1.4 0-2.5.7q-1 .7-1.6 2q-.6 1.3-.6 3.1q0 1.7.6 2.9q.6 1.2 1.6 1.9q1.1.7 2.5.7m21.2-9.2l2.2 7.4l2.6-7.2q.2-.6.3-1q.1-.4.1-.6q0-.5-.3-.6q-.2-.2-.9-.2v-.6h4v.6q-.8 0-1.2.3q-.3.3-.6 1.1l-4.2 10.9h-.5l-3.2-9.4l-3.5 9.4h-.6l-3.4-9.5q-.4-1.1-.7-1.7q-.3-.6-.8-.8q-.4-.3-1-.3v-.6h5.3v.6q-.8 0-1.1.2q-.4.1-.4.6q0 .2.1.5q.1.2.2.6l2.5 7.7l2.8-7.9q-.3-.7-.5-1q-.3-.4-.5-.5q-.3-.2-.6-.2v-.6h5.1v.6q-1 0-1.3.2q-.2.1-.2.5q0 .2 0 .6q.1.4.3.9" fill="#1c1915"/><path d="M111.1 10.1q1.3 0 2.1.7q.8.6.8 1.7q0 .5-.2.8q-.2.4-.5.5q-.4-.8-1-1.3q-.7-.4-1.4-.4q-1 0-1.6.6q-.7.6-.7 1.6q0 1.1.8 1.3q1 .4 1.3.7q.4.2.4.7q0 .5-.3.7q-.3.3-.7.3q-.5 0-.8-.2q-.2-.2-.5-.4q-.2-.3-.4-.4q-.3-.2-.7-.2q-.7 0-1.2.7q-.5.7-.5 1.8q0 1.5.8 2.6q.9 1.2 2.2 1.9q1.4.7 3.1.7q1.2 0 2.3-.4q1-.4 1.8-1q.8-.7 1.3-1.5q.4-.9.4-1.8q0-.9-.3-1.6q-.4-.7-1.1-1.2q-.7-.4-1.5-.4q-1 0-1.7.5q-.6.6-.6 1.4q0 .7.4 1.1q.3.4.8.4q.4 0 .4-.5q0-.1 0-.3q0-.2 0-.3q0-.4.2-.6q.3-.3.6-.3q.5 0 .8.4q.3.4.3.9q0 .8-.6 1.3q-.7.5-1.6.5q-1 0-1.6-.7q-.7-.8-.7-2q0-1 .5-1.7q.5-.8 1.4-1.2q1-.5 2.2-.5h2.2q1.2 0 2-.5q.7-.5.7-1.4q0-.6-.3-1q-.3-.4-.8-.4q-.3 0-.4.2q-.1.3-.1.5q-.1.3-.2.5q-.2.3-.7.3q-.5 0-.8-.3q-.3-.3-.3-.8q0-.7.5-1.1q.5-.4 1.4-.4q.9 0 1.6.4q.7.4 1.1 1q.4.7.4 1.6q0 1-.6 1.7q-.5.8-1.4 1.3q-.9.4-2.1.4v.1q.5.4.9 1.2q.3.9.3 2q0 1.3-.6 2.5q-.6 1.2-1.6 2q-1.1.9-2.5 1.4q-1.3.5-3 .5q-1.5 0-2.9-.5q-1.3-.4-2.3-1.3q-1-.8-1.6-2q-.5-1.1-.5-2.5q0-1.8.9-3.1q1-1.3 2.6-1.7q-.1-.4-.2-.9q-.1-.6-.1-1.1q0-1 .5-1.8q.4-.8 1.3-1.2q.8-.5 1.9-.5" fill="#7a2121"/><path d="M139.2 25h-10.6v-.6q.7-.1 1.1-.2q.4-.1.5-.5q.2-.4.2-1.2v-7.7q0-.8-.1-1.2q-.2-.3-.5-.5q-.4-.1-1.1-.2v-.6h5v.6q-.7 0-1 .2q-.4.2-.5.6q-.1.4-.1 1.2v7.1q0 1 .3 1.4q.2.5.9.7q.6.2 1.7.2q1.3 0 2.1-.2q.7-.2 1.1-.8q.4-.5.6-1.6h.7l-.3 3.3m6.8 0h-4v-.6q.8-.1 1.2-.4q.3-.3.6-1l4.3-10.7h.7l3.8 9.3q.3.9.6 1.5q.3.5.6.8q.2.3.5.4q.3.1.8.1v.6h-5.4v-.6q.9 0 1.2-.2q.3-.2.3-.6q0-.3 0-.6q-.1-.3-.4-.8l-.6-1.8h-4.4q-.6 1.3-.8 2.1q-.3.7-.3 1.1q0 .4.3.6q.4.2 1 .2v.6m2-10.3l-1.9 4.9h3.8l-1.8-4.9h-.1m21.6 10.5h-1l-7.8-10.4h-.1v7.1q0 1.1.1 1.6q.1.5.5.7q.4.1 1 .2v.6h-4.4v-.6q.8-.1 1.2-.2q.4-.2.5-.7q.1-.5.1-1.5v-6.7q0-.9-.1-1.4q-.1-.5-.5-.7q-.3-.2-1-.3v-.6h3.2l7.3 9.6v-6.5q0-1.1-.1-1.6q-.1-.5-.5-.7q-.3-.2-1-.2v-.6h4.4v.6q-.8 0-1.1.2q-.4.2-.6.7q-.1.5-.1 1.5v9.9m9-11.9v4.7q.9 0 1.5-.1q.6-.1 1-.3q.4-.3.5-.6q.2-.4.2-.9h.5v4.5h-.5q0-.5-.2-.8q-.1-.4-.5-.6q-.3-.3-.9-.4q-.6-.1-1.6-.1v3.7q0 .7.3 1.1q.3.4.9.6q.5.2 1.6.2q1.2 0 1.9-.2q.7-.3 1.1-.8q.4-.6.6-1.6h.6l-.3 3.3h-10.2v-.6q.8-.1 1.2-.2q.4-.1.5-.5q.1-.4.1-1.2v-7.7q0-.8-.1-1.2q-.1-.3-.5-.5q-.3-.1-1-.2v-.6h9.5l.2 2.9h-.6q-.2-.9-.5-1.4q-.4-.4-1.1-.6q-.7-.2-1.8-.2h-2.1q-.1 0-.2.1q-.1.1-.1.2" fill="#1c1915"/><path d="M39.9 39.5h-1.6v-.2q.3-.1.5-.2q.1-.1.2-.3l1.5-3.8h.5l1.3 3.4q.2.3.2.4q.1.2.2.3q.1.1.2.1q.2 0 .4.1v.2h-2.2v-.2q.3 0 .4-.1q.1 0 .1-.2q0-.1 0-.2q-.1-.1-.2-.3l-.1-.4h-1.6q-.2.4-.2.6q-.1.2-.1.3q0 .2.1.2q.2.1.4.1v.2m.6-3.5l-.7 1.8h1.4l-.7-1.8m5-1h4.5l.1 1.3h-.3q0-.4-.1-.6q-.1-.2-.3-.3q-.3-.1-.6-.1q-.3 0-.4.1q-.2 0-.2 0q-.1 0-.1.1v3.1q0 .2.1.4q0 .1.2.2q.2.1.5.1v.2h-2.4v-.2q.3 0 .5-.1q.2-.1.2-.2q.1-.2.1-.4v-3.1q0-.1 0-.1q-.1 0-.2 0q-.1-.1-.4-.1q-.2 0-.4.1q-.2 0-.3.1q-.2.1-.3.3q-.1.2-.1.5h-.2l.1-1.3m7.4 0h4.6v1.3h-.2q-.1-.4-.2-.6q-.1-.2-.3-.3q-.2-.1-.5-.1q-.3 0-.4.1q-.2 0-.2 0q-.1 0-.1.1v3.1q0 .2.1.4q0 .1.2.2q.1.1.5.1v.2h-2.4v-.2q.3 0 .5-.1q.1-.1.2-.2q.1-.2.1-.4v-3.1q0-.1-.1-.1q0 0-.2 0q-.1-.1-.3-.1q-.3 0-.4.1q-.2 0-.4.1q-.1.1-.2.3q-.1.2-.1.5h-.2v-1.3m10.1 0q.5 0 .9.2q.5.1.8.4q.4.4.6.8q.1.4.1.9q0 .5-.1.9q-.2.4-.6.7q-.3.3-.8.5q-.4.2-.9.2q-.5 0-1-.2q-.4-.2-.8-.5q-.3-.3-.5-.7q-.2-.4-.2-.9q0-.5.2-.9q.2-.4.5-.8q.3-.3.8-.4q.4-.2 1-.2m0 4.2q.4 0 .7-.2q.4-.3.6-.7q.1-.4.1-1q0-.6-.1-1q-.2-.5-.5-.7q-.4-.2-.8-.2q-.5 0-.8.2q-.3.2-.5.7q-.2.4-.2 1q0 .6.2 1q.2.4.5.7q.3.2.8.2m9.3-3q0 .4-.2.8q-.3.3-.9.4l1.3 1.5q.1.2.3.3q.2.1.4.1v.2h-1.3l-1.5-1.8q-.1-.1-.2-.1q0-.1-.1-.1q-.1-.1-.1-.1v1.2q0 .3 0 .4q.1.2.3.2q.1.1.5.1v.2h-2.3v-.2q.3 0 .4-.1q.1 0 .2-.2q0-.1 0-.4v-2.7q0-.2 0-.4q-.1-.1-.2-.2q-.1 0-.3 0v-.3h2q.8 0 1.3.3q.4.3.4.9m-2.3-.7v1.6h.3q.6 0 .9-.2q.2-.2.2-.7q0-.4-.2-.6q-.2-.2-.6-.2h-.5q-.1 0-.1.1m10.4 4.1h-.8l-2.6-3.7v2.5q0 .4 0 .6q.1.1.2.2q.1.1.4.1v.2h-1.7v-.2q.3 0 .4-.1q.1-.1.2-.2q0-.2 0-.6v-2.3q0-.3 0-.5q-.1-.2-.2-.2q-.1-.1-.4-.1v-.3h1.6l2.4 3.4v-2.3q0-.3 0-.5q-.1-.2-.2-.3q-.1 0-.4 0v-.3h1.7v.3q-.3 0-.4 0q-.1.1-.2.3q0 .1 0 .5v3.5m5.1-4v1.4q.3 0 .6 0q.2 0 .3-.1q.2-.1.2-.2q.1-.1.1-.4h.2v1.7h-.2q-.1-.2-.1-.4q-.1-.1-.2-.2q-.1 0-.3-.1q-.3 0-.6 0v1.2q0 .3.1.4q.1.2.3.2q.2.1.6.1q.4 0 .7-.1q.2-.1.4-.3q.1-.2.2-.6h.2l-.1 1.3h-3.9v-.2q.3 0 .4-.1q.1 0 .2-.2q0-.1 0-.4v-2.7q0-.2 0-.4q-.1-.1-.2-.2q-.1 0-.3 0v-.3h3.6l.1 1.2h-.3q0-.4-.1-.5q-.2-.2-.4-.3q-.2-.1-.6-.1h-.7q-.1 0-.2.1q0 0 0 .2m8.7 3.9h-2.1v-.2q.2 0 .4-.1q.1 0 .1-.2q.1-.2.1-.6v-.5l-1.2-2.1q-.1-.2-.2-.3q-.1-.2-.2-.2q-.1 0-.3 0v-.3h2v.3q-.3 0-.4 0q-.1.1-.1.2q0 0 .1.1q0 .1.1.2l.8 1.6l.8-1.2q.2-.3.2-.5q.1-.2.1-.3q0-.1-.1-.1q-.1 0-.3 0v-.3h1.4v.3q-.1 0-.2 0q-.1.1-.2.2q-.1.1-.3.3q-.1.2-.3.6l-.8 1.4v.6q0 .4 0 .6q.1.2.2.2q.1.1.4.1v.2m4.3 0h-.2l-.1-1.5h.3q.1.6.4.9q.4.3.9.3q.4 0 .7-.2q.3-.2.3-.5q0-.2-.1-.3q-.1-.2-.3-.3q-.3-.1-.7-.3q-.5-.1-.8-.4q-.3-.2-.4-.4q-.1-.3-.1-.6q0-.4.1-.6q.2-.3.5-.5q.4-.1.8-.1q.6 0 1.1.3l.1-.2h.1l.1 1.2h-.3q-.1-.5-.4-.7q-.3-.3-.7-.3q-.3 0-.6.2q-.2.2-.2.5q0 .1.1.2q.1.2.3.3q.2.1.6.2q.5.2.9.5q.3.2.5.4q.1.3.1.6q0 .4-.2.7q-.2.3-.6.5q-.4.2-.9.2q-.3 0-.6-.1q-.3-.1-.6-.3l-.1.3m11.4 0h-1.5v-.2q.2-.1.4-.2q.1-.1.2-.3l1.5-3.8h.5l1.4 3.4q.1.3.2.4q.1.2.1.3q.1.1.3.1q.1 0 .3.1v.2h-2.2v-.2q.3 0 .4-.1q.1 0 .1-.2q0-.1 0-.2q-.1-.1-.1-.3l-.2-.4h-1.6q-.1.4-.2.6q-.1.2-.1.3q0 .2.2.2q.1.1.3.1v.2m.6-3.5l-.7 1.8h1.4l-.7-1.8m5-1h4.5l.1 1.3h-.3q0-.4-.1-.6q-.1-.2-.3-.3q-.2-.1-.5-.1q-.3 0-.5.1q-.1 0-.2 0q0 0 0 .1v3.1q0 .2 0 .4q.1.1.2.2q.2.1.5.1v.2h-2.4v-.2q.4 0 .5-.1q.2-.1.3-.2q0-.2 0-.4v-3.1q0-.1 0-.1q-.1 0-.2 0q-.1-.1-.4-.1q-.2 0-.4.1q-.2 0-.3.1q-.2.1-.3.3q0 .2-.1.5h-.2l.1-1.3m15.6 4.5h-4v-.2q.2 0 .4-.1q.1 0 .1-.2q.1-.1.1-.4v-2.7q0-.2-.1-.4q0-.1-.1-.2q-.1 0-.4 0v-.3h2v.3q-.2 0-.4 0q-.1.1-.1.2q-.1.2-.1.5v2.4q0 .3.1.5q.1.2.3.2q.3.1.7.1q.4 0 .7-.1q.2-.1.4-.3q.1-.2.2-.6h.3l-.1 1.3m4.3 0h-1.6v-.2q.3-.1.5-.2q.1-.1.2-.3l1.5-3.8h.5l1.3 3.4q.2.3.2.4q.1.2.2.3q.1.1.2.1q.2 0 .4.1v.2h-2.2v-.2q.3 0 .4-.1q.1 0 .1-.2q0-.1 0-.2q-.1-.1-.2-.3l-.1-.4h-1.6q-.2.4-.2.6q-.1.2-.1.3q0 .2.1.2q.2.1.4.1v.2m.6-3.5l-.7 1.8h1.4l-.7-1.8m9.2 0l.8 2.4l.7-2.3q.1-.2.1-.3q.1-.1.1-.2q0-.2-.1-.3q-.2 0-.4 0v-.3h1.6v.3q-.2 0-.4.1q-.2.1-.2.3l-1.4 3.9h-.6l-1-3.1l-1.1 3.1h-.5l-1.2-3.4q-.2-.4-.3-.6q-.1-.2-.3-.3q-.1 0-.3 0v-.3h2.1v.3q-.2 0-.4 0q-.1.1-.1.2q0 .1.1.2q0 .1.1.3l.8 2.4l.9-2.6q0-.2-.1-.3q-.1-.1-.2-.2q-.2 0-.3 0v-.3h2v.3q-.2 0-.4 0q-.1.1-.1.3q0 .1.1.2q0 .1 0 .2" fill="#1c1915"/></svg>'/*/logo*/;
const hd = (logo, nav) => `<header class="hd" data-hd><span class="lg" data-logo>${logo}</span><nav aria-hidden="true">${nav}</nav></header>`;

export const law = {
  id: 'law', biz: 'Barrow & Lane Law', fonts: 'Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;1,6..72,400|Schibsted Grotesk:wght@400;500;600',
  css: `.w-law{--ink:#1c1915;--mute:#6f675c;--paper:#f3eee5;--card:#fbf8f2;--ox:#7a2121;--line:rgba(28,25,21,.14);background:var(--paper);color:var(--ink);font-family:Newsreader,Georgia,serif;font-variant-numeric:tabular-nums}
.stage>.world.w-law{display:grid;grid-template-columns:minmax(0,1.18fr) minmax(370px,.82fr);grid-template-rows:auto minmax(0,1fr);column-gap:clamp(22px,2.6vw,40px);padding:0 clamp(20px,2.8vw,40px)}
.w-law>.hd{grid-column:1/-1;display:flex;align-items:center;gap:28px;padding:clamp(16px,1.8vw,22px) 0 clamp(14px,1.6vw,18px);border-bottom:1px solid var(--line);margin-bottom:clamp(14px,1.6vw,20px)}
.w-law>.hd .lg{margin-right:auto;line-height:0}.w-law>.hd .lg svg{display:block;height:44px;width:auto}
.w-law>.hd nav{display:flex;gap:26px;font:400 15px Newsreader;color:var(--ink)}
.w-law .sc{font:500 10.5px 'Schibsted Grotesk',sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--mute)}
.w-law .left{grid-column:1;grid-row:2;display:flex;flex-direction:column;gap:14px;min-width:0;padding-bottom:26px}
.w-law .desk{position:relative;flex:1 1 auto;min-height:380px;overflow:hidden;background:#3a2a1f;box-shadow:0 0 0 1px var(--line)}
.w-law .desk canvas{position:absolute;inset:0;display:block;width:100%;height:100%}
.w-law .desk::after{content:"";position:absolute;inset:0;pointer-events:none;background:radial-gradient(ellipse at 45% 40%,transparent 55%,rgba(20,12,8,.42) 100%)}
.w-law .desk .cap{position:absolute;left:14px;top:12px;z-index:1;padding:5px 8px;background:rgba(251,248,242,.92);color:var(--ink)}
.w-law .log h5{display:flex;justify-content:space-between;margin:0 0 6px;font-weight:500}
.w-law .log ol{list-style:none;margin:0;padding:0;border-top:1px solid var(--ink)}
.w-law .log li{display:grid;grid-template-columns:4.2em minmax(0,1fr);align-items:baseline;gap:10px;padding:6px 0;border-bottom:1px solid var(--line);font-size:14px;line-height:1.3}
.w-law .log li time{font:500 12px 'Schibsted Grotesk';color:var(--mute)}
.w-law .log li.new{animation:lwIn .6s cubic-bezier(.2,.7,.2,1) both}.w-law .log li.you span::after{content:"You approved";margin-left:8px;font:600 9.5px 'Schibsted Grotesk';letter-spacing:.12em;text-transform:uppercase;color:var(--ox)}
@keyframes lwIn{from{opacity:0;transform:translateY(-6px)}}
.w-law .right{grid-column:2;grid-row:2;min-width:0;padding-bottom:46px}
.w-law h4{font:400 clamp(30px,2.7vw,40px)/1.02 Newsreader;letter-spacing:-.015em;margin:6px 0 10px}.w-law h4 em{color:var(--ox)}
.w-law .right>p{margin:0 0 16px;font-size:15.5px;line-height:1.42;color:#3d372f;max-width:40ch}
.w-law .mat{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:10px 0 8px;border-top:1px solid var(--ink)}
.w-law .mat b{font:500 18px Newsreader}.w-law .mat span{white-space:nowrap}
.w-law .steps{list-style:none;margin:0;padding:0;counter-reset:st}
.w-law .steps>li{position:relative;display:grid;grid-template-columns:2em minmax(0,1fr) auto;gap:4px 10px;align-items:baseline;padding:6px 0 6px;border-top:1px solid var(--line);color:#a39a8d;transition:color .4s}
.w-law .steps>li::before{counter-increment:st;content:counter(st,decimal-leading-zero);font:500 11px 'Schibsted Grotesk';letter-spacing:.06em}
.w-law .steps>li strong{font:500 15.5px Newsreader}
.w-law .steps>li small{grid-column:2/-1;font:400 13px/1.3 Newsreader;color:var(--mute);display:none}
.w-law .steps>li time{font:500 11.5px 'Schibsted Grotesk';color:var(--mute)}
.w-law .steps>li.done,.w-law .steps>li.run,.w-law .steps>li.wait{color:var(--ink)}
.w-law .steps>li.done time::before{content:"✓ ";color:var(--ox)}
.w-law .steps>li.run small,.w-law .steps>li.wait small,.w-law .steps>li.cur small{display:block}
.w-law .steps>li.run::after{content:"";position:absolute;left:0;top:-1px;height:1px;width:var(--k,0%);background:var(--ox)}
.w-law .steps>li.run time{color:var(--ox)}
.w-law .chk{display:flex;flex-wrap:wrap;gap:4px 12px}.w-law .chk span.got{color:var(--ink)}.w-law .chk span.got::before{content:"✓ ";color:var(--ox)}
.w-law .gate{grid-column:1/-1;margin:8px 0 2px;padding:12px 14px 12px;background:var(--card);box-shadow:inset 0 0 0 1px var(--ink),inset 4px 0 0 var(--ox);color:var(--ink)}
.w-law .gate p{margin:0 0 10px;font-size:14.5px;line-height:1.35}.w-law .gate p .sc{display:block;color:var(--ox);margin-bottom:4px}
.w-law .gate .ap{display:inline-flex;align-items:center;gap:10px;min-height:40px;padding:0 18px;border:0;background:var(--ox);color:#fbf6ee;font:500 14px 'Schibsted Grotesk';letter-spacing:.02em;cursor:pointer}
.w-law .gate .ap:hover{background:#8f2a2a}
.w-law .gate i{display:block;height:1px;margin-top:10px;background:var(--line)}.w-law .gate i b{display:block;height:100%;width:100%;background:var(--ox);transform-origin:left;transform:scaleX(var(--k,1))}
.w-law .tot{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;padding-top:2px}
.w-law .tot>div{display:grid;grid-template-columns:auto 1fr;align-items:baseline;column-gap:8px}.w-law .tot .sc{grid-column:1/-1}.w-law .tot b{display:block;font:400 26px/1 Newsreader;margin:4px 0 0}.w-law .tot small{font-size:12.5px;color:var(--mute)}
.w-law button:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
@media(max-width:1100px) and (min-width:861px){.stage>.world.w-law{grid-template-columns:minmax(0,1fr) minmax(340px,.9fr)}}
@media(max-width:860px){
 .stage>.world.w-law{display:flex;flex-direction:column;padding:0}
 .w-law>.hd{order:-3;padding:14px 18px 12px;margin:0}.w-law>.hd .lg svg{height:36px}.w-law>.hd nav{display:none}
 .w-law .left{display:contents}
 .w-law .desk{order:-2;flex:none;height:clamp(300px,78vw,460px);min-height:0;box-shadow:none}
 .w-law .right{order:-1;padding:18px 18px 4px}
 .w-law .log{padding:12px 18px 10px}.w-law .tot{padding:6px 18px 26px}
 .w-law .log ol{border-top:0;display:flex;flex-direction:column;gap:8px}
 .w-law .log li{grid-template-columns:1fr;gap:3px;padding:10px 12px;border:1px solid var(--line);background:var(--card)}
 .w-law .gate .ap{width:100%;justify-content:center;min-height:46px}
}
@media(max-width:600px){.stage .world.w-law{padding-bottom:40px}.w-law .tot>div{display:block}.w-law .tot small{display:block}.w-law h4{font-size:30px}.w-law .tot b{font-size:22px}.w-law .mat{flex-direction:column;gap:2px}}`,
  mount(root, c) {
    const reduce = c.reduce || reduceQ();
    root.insertAdjacentHTML('beforeend', hd(LG_law, '<span>Practice areas</span><span>Attorneys</span><span>Contact</span>') +
      `<div class="left"><div class="desk" aria-hidden="true"><span class="cap sc">Case file · assembling</span></div>` +
      `<section class="log" aria-label="What ran today"><h5 class="sc"><span>What ran today</span><span>Tue, Jun 9</span></h5><ol aria-live="polite"></ol></section><div class="tot"><div><span class="sc">Opened today</span><b class="t0">1</b><small>matters</small></div><div><span class="sc">Reminders</span><b class="t1">1</b><small>sent for you</small></div><div><span class="sc">Time saved</span><b class="t2">0:40</b><small>hours, sample</small></div></div></div>` +
      `<div class="right"><span class="sc">Client intake · sample day</span><h4>Inquiry to open matter, <em>on its own.</em></h4>` +
      `<p>Conflict check, engagement letter, e-signature, docket and portal invite run in order. Nothing goes to a client until you approve it.</p>` +
      `<div class="mat"><b class="mn"></b><span class="sc ma"></span></div><ol class="steps">${STEPS.map(s => `<li><strong>${s}</strong><time></time><small></small></li>`).join('')}</ol></div>`);

    const desk = $(root, '.desk'), steps = [...root.querySelectorAll('.steps>li')], logEl = $(root, '.log ol');
    // state: matter, beat, time in beat; approvals given by hand this matter
    let mi = 0, b = 0, bt = 0, wait = 0, view = null, dead = false, raf = 0, last = 0, visible = true, opened = 1, reminders = 1, saved = 40, rings = [...SEED_RINGS], log = [];
    const byHand = new Set();
    const MAXLOG = 5;
    function addLog(min, text, you) { log.unshift({ min, text, you, fresh: true }); log = log.slice(0, MAXLOG); drawLog(); }
    function drawLog() { logEl.innerHTML = log.map(l => `<li class="${l.fresh && !reduce ? 'new' : ''}${l.you ? ' you' : ''}"><time>${clock(l.min)}</time><span>${esc(l.text)}</span></li>`).join(''); log.forEach(l => l.fresh = false); }
    function resetDay() { mi = 0; b = 0; bt = 0; opened = 1; reminders = 1; saved = 40; rings = [...SEED_RINGS]; log = SEED_LOG.map(([m, t]) => ({ min: m, text: t })).reverse(); drawLog(); }
    resetDay();

    function ui() {
      const M = MATTERS[mi], B = BEATS[b], k = B.gate ? 0 : Math.min(1, bt / B.dur);
      $(root, '.mn').textContent = M.name; $(root, '.ma').textContent = `${M.area} · ${clock(M.start)} inquiry`;
      steps.forEach((li, i) => {
        const st = i < B.s ? 'done' : i > B.s ? '' : B.gate ? 'wait' : 'run', cls = st + (i === 7 && b >= 9 ? ' cur' : '');
        if (li.className !== cls) li.className = cls;
        li.style.setProperty('--k', (st === 'run' ? k * 100 : 0) + '%');
        const first = BEATS.findIndex(x => x.s === i), tm = st === 'done' ? clock(M.start + BEATS[first].at) : st === 'run' ? 'running' : st === 'wait' ? 'your approval' : '';
        const tEl = li.querySelector('time'); if (tEl.textContent !== tm) tEl.textContent = tm;
        const dh = detail(i, M, st || (i === 7 && b >= 9 ? 'done' : '')), sm = li.querySelector('small'); if (sm.dataset.h !== dh) { sm.dataset.h = dh; sm.innerHTML = dh; }
        let g = li.querySelector('.gate');
        if (st === 'wait' && !g) { li.insertAdjacentHTML('beforeend', gateHtml(B.gate, M)); g = li.querySelector('.gate'); }
        if (st !== 'wait' && g) g.remove();
        if (g) g.style.setProperty('--k', reduce ? 1 : Math.max(0, wait / GATE_WAIT));
      });
      $(root, '.t0').textContent = opened; $(root, '.t1').textContent = reminders; $(root, '.t2').textContent = `${Math.floor(saved / 60)}:${String(saved % 60).padStart(2, '0')}`;
    }
    function detail(i, M, st) {
      if (!st) return '';
      switch (i) {
        case 0: return `${esc(M.area)} · from the website form`;
        case 1: return st === 'run' ? 'Searching clients, opposing parties and related names' : 'No conflicts in 1,284 contacts';
        case 2: return `Drafted from your ${esc(M.area.toLowerCase())} template · flat fee ${fee(M.fee)}`;
        case 3: return st === 'run' ? `Sent to ${esc(M.first)} · waiting for signature` : `Signed by ${esc(M.name)}`;
        case 4: return `${M.no} · ${esc(M.title)}`;
        case 5: return M.dates.map(d => `${esc(d[1])}, Jun ${d[0]}`).join(' · ');
        case 6: return 'Portal access with a checklist of 3 documents';
        case 7: { const got = b >= 12 ? 3 : b === 11 ? (bt / BEATS[11].dur > .5 ? 3 : 1) : b >= 10 ? 1 : b === 9 && bt / BEATS[9].dur > .5 ? 1 : 0;
          return `<span class="chk">${M.docs.map((d, j) => `<span class="${j < got ? 'got' : ''}">${esc(d)}</span>`).join('')}</span>${b === 10 ? '<span>Sending a reminder for the rest</span>' : b === 11 && got < 3 ? `<span>Reminder sent ${clock(M.start + BEATS[10].at)}, next in 3 days</span>` : got === 3 ? '<span>All documents in</span>' : ''}`; }
      }
      return '';
    }
    function gateHtml(kind, M) {
      const p = kind === 'letter' ? `Engagement letter for ${esc(M.name)}, flat fee ${fee(M.fee)}. It goes out for e-signature when you approve.` : `Portal invite and a checklist of ${M.docs.length} documents for ${esc(M.first)}, with reminders every 3 days until they arrive.`;
      return `<div class="gate"><p><span class="sc">Waiting on your approval</span>${p}</p><button type="button" class="ap">${kind === 'letter' ? 'Approve and send letter' : 'Approve and send invite'}</button><i><b></b></i></div>`;
    }
    function enter(nb) {
      // log what the beat that just finished did, then start the next one
      const M = MATTERS[mi], fin = BEATS[b];
      if (!fin.gate) { const t = logFor(M, b); if (t) addLog(M.start + fin.at, t); }
      if (b === 5) opened++; if (b === 10) reminders++; if (b === 12) saved += 95;
      if (b === 6) M.dates.forEach(d => rings.includes(d[0]) || rings.push(d[0]));
      b = nb; bt = 0; wait = GATE_WAIT;
      if (b > 12) { if (mi < MATTERS.length - 1) { mi++; b = 0; byHand.clear(); } else { resetDay(); byHand.clear(); } }
    }
    function approve() {
      const B = BEATS[b]; if (!B.gate) return; const M = MATTERS[mi];
      addLog(M.start + B.at, B.gate === 'letter' ? `Engagement letter sent to ${M.first} for e-signature` : `Portal invite approved for ${M.first}`, true);
      byHand.add(B.gate); b++; bt = 0; ui(); push(); kick();
    }
    root.addEventListener('click', e => { if (e.target.closest('.gate .ap')) approve(); });

    function push() { view && view.show({ mi, b, k: reduce ? 1 : BEATS[b].gate ? 1 : Math.min(1, bt / BEATS[b].dur), rings }); }
    function kick() { if (!raf && !dead) raf = requestAnimationFrame(frame); }
    function frame(now) {
      raf = 0; if (dead) return; const dt = last ? Math.min(.05, (now - last) / 1000) : .016; last = now;
      if (!visible) { last = 0; return; }
      const B = BEATS[b];
      if (B.gate) {
        // the attorney gets a few seconds to approve; the demo then carries on as if they had
        if (!reduce) { wait -= dt; if (wait <= 0) { const M = MATTERS[mi]; addLog(M.start + B.at, B.gate === 'letter' ? `Engagement letter sent to ${M.first} for e-signature` : `Portal invite sent to ${M.first}`); b++; bt = 0; } }
      } else { bt += dt; if (bt >= B.dur) enter(b + 1); }
      ui(); push();
      if (!(reduce && BEATS[b].gate)) kick();
    }
    const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) kick(); }, { rootMargin: '60px' }); io.observe(desk);

    if (reduce) { for (let i = 0; i < 3; i++) enter(i + 1); }   // open at the first approval, fully drawn
    ui();
    const fallback = () => { if (dead || desk.querySelector('canvas')) return; view = flat(desk); push(); };
    if (!hasGL()) fallback(); else import('/vendor/three.module.min.js').then(THREE => {
      if (dead) return;
      try { view = build(THREE, desk, reduce); push(); }
      catch (e) { view && view.dispose && view.dispose(); view = null; fallback(); }
    }).catch(fallback);
    kick();
    return { destroy() { dead = true; cancelAnimationFrame(raf); io.disconnect(); view && view.dispose(); view = null; } };
  }
};

/* ---------- paper, drawn on canvas ---------- */
const SERIF = 'Newsreader, Georgia, serif', SANS = '"Schibsted Grotesk", Helvetica, sans-serif';
const rnd = s => () => (s = (s * 16807) % 2147483647) / 2147483647;
function paperBase(g, w, h, seed, tint = '#fbf8f1') {
  g.fillStyle = tint; g.fillRect(0, 0, w, h); const r = rnd(seed);
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(120,100,70,${r() * .035})`; g.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 2); }
}
const lines = (g, x, y, w, n, gap, k = 1, seed = 1) => { const r = rnd(seed); g.fillStyle = 'rgba(40,34,28,.34)'; const show = Math.round(n * k); for (let i = 0; i < show; i++) g.fillRect(x, y + i * gap, i === n - 1 ? w * .5 : w * (.86 + r() * .14), 4); };
function drawInquiry(g, w, h, M) {
  paperBase(g, w, h, 3, '#fdfcf8');
  g.fillStyle = '#7a2121'; g.fillRect(0, 0, w, 10);
  g.fillStyle = '#1c1915'; g.font = `600 22px ${SANS}`; g.fillText('WEBSITE INQUIRY', 40, 62);
  g.font = `400 18px ${SANS}`; g.fillStyle = '#6f675c'; g.fillText('barrowlane.law/contact · Tue Jun 9', 40, 90);
  const rows = [['Name', M.name], ['Matter', M.area], ['Phone', '(555) 014-22' + (10 + M.fee % 89)], ['Best time', 'Weekday mornings']];
  rows.forEach(([k, v], i) => { const y = 150 + i * 62; g.fillStyle = '#6f675c'; g.font = `500 16px ${SANS}`; g.fillText(k.toUpperCase(), 40, y); g.fillStyle = '#1c1915'; g.font = `400 26px ${SERIF}`; g.fillText(v, 40, y + 30); g.fillStyle = 'rgba(28,25,21,.15)'; g.fillRect(40, y + 40, w - 80, 1.5); });
  g.fillStyle = '#6f675c'; g.font = `500 16px ${SANS}`; g.fillText('MESSAGE', 40, 420); lines(g, 40, 440, w - 80, 5, 24, 1, 9);
}
function drawLetter(g, w, h, M, k, sign) {
  paperBase(g, w, h, 5);
  g.textAlign = 'center'; g.fillStyle = '#1c1915'; g.font = `500 30px ${SERIF}`; g.fillText('BARROW  &  LANE', w / 2, 66);
  g.font = `500 12px ${SANS}`; g.fillStyle = '#6f675c'; g.fillText('A T T O R N E Y S   A T   L A W', w / 2, 88);
  g.fillStyle = '#1c1915'; g.fillRect(60, 104, w - 120, 2); g.fillRect(60, 110, w - 120, .8); g.textAlign = 'left';
  g.font = `italic 400 26px ${SERIF}`; g.fillText('Engagement letter', 60, 160);
  g.font = `400 18px ${SERIF}`; g.fillStyle = '#3d372f'; g.fillText(`June 9 · ${M.area} · ${fee(M.fee)} flat fee`, 60, 190);
  g.fillText(`Dear ${M.first},`, 60, 232);
  lines(g, 60, 256, w - 120, 6, 22, k, 4); lines(g, 60, 404, w - 120, 4, 22, Math.max(0, k * 1.4 - .4), 8);
  g.fillStyle = 'rgba(28,25,21,.55)'; g.fillRect(60, 590, 240, 1.5); g.fillRect(w - 300, 590, 240, 1.5);
  g.font = `500 13px ${SANS}`; g.fillStyle = '#6f675c'; g.fillText('BARROW & LANE', 60, 612); g.fillText('CLIENT', w - 300, 612);
  // the attorney's signature is already on the draft; the client's draws in when they sign
  sigPath(g, 70, 560, 210, 40, 17, 1, '#1c1915');
  if (sign > 0) sigPath(g, w - 290, 560, 220, 44, M.fee, sign, '#1d2f66');
}
function sigPath(g, x, y, w, h, seed, k, col) {
  const r = rnd(seed + 3), N = 160, pts = [], a = 2 + r() * 2, f1 = 18 + r() * 10, f2 = 5 + r() * 3;
  for (let i = 0; i <= N; i++) { const s = i / N; pts.push([x + w * (s + .025 * Math.sin(s * f1 * 2.1)), y - h * (.45 * Math.sin(s * f1) * (.55 + .45 * Math.sin(s * f2 + a)) * (s < .15 ? s / .15 : 1))]); }
  g.strokeStyle = col; g.lineWidth = 2.6; g.lineCap = g.lineJoin = 'round'; g.beginPath();
  const n = Math.max(1, Math.floor(N * k)); g.moveTo(...pts[0]); for (let i = 1; i <= n; i++) g.lineTo(...pts[i]); g.stroke();
  if (k >= 1) { g.beginPath(); g.moveTo(x - 6, y + 8); g.quadraticCurveTo(x + w * .5, y + 2, x + w + 8, y + 10); g.lineWidth = 1.8; g.stroke(); }
}
function drawChecklist(g, w, h, M, got) {
  paperBase(g, w, h, 7, '#fdfcf8');
  g.fillStyle = '#1c1915'; g.font = `italic 400 30px ${SERIF}`; g.fillText('Documents we need', 50, 90);
  g.font = `400 18px ${SERIF}`; g.fillStyle = '#6f675c'; g.fillText(`${M.no} · upload in your portal`, 50, 122);
  M.docs.forEach((d, i) => { const y = 200 + i * 78; g.strokeStyle = '#1c1915'; g.lineWidth = 2; g.strokeRect(50, y - 26, 30, 30);
    if (i < got) { g.strokeStyle = '#7a2121'; g.lineWidth = 4; g.beginPath(); g.moveTo(55, y - 12); g.lineTo(64, y - 2); g.lineTo(84, y - 34); g.stroke(); }
    g.fillStyle = i < got ? '#6f675c' : '#1c1915'; g.font = `400 26px ${SERIF}`; g.fillText(d, 100, y); g.fillStyle = 'rgba(28,25,21,.14)'; g.fillRect(50, y + 22, w - 100, 1.5); });
  lines(g, 50, 470, w - 100, 4, 24, 1, 11);
}
function drawStamp(g, w, h) {
  g.clearRect(0, 0, w, h); g.strokeStyle = g.fillStyle = 'rgba(122,33,33,.9)';
  g.lineWidth = 6; g.strokeRect(8, 8, w - 16, h - 16); g.lineWidth = 2; g.strokeRect(18, 18, w - 36, h - 36);
  g.textAlign = 'center'; g.font = `600 44px ${SANS}`; g.fillText('NO CONFLICT', w / 2, h / 2 + 4);
  g.font = `500 17px ${SANS}`; g.fillText('CHECKED  JUN 9  ·  B & L', w / 2, h / 2 + 38);
  // worn rubber: knock random flecks out of the ink
  const r = rnd(21); g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 520; i++) { g.fillStyle = `rgba(0,0,0,${.3 + r() * .7})`; g.fillRect(r() * w, r() * h, 1 + r() * 3, 1 + r() * 2); } g.globalCompositeOperation = 'source-over';
}
function drawCalendar(g, w, h, rings) {
  paperBase(g, w, h, 13, '#f7f2e8');
  g.fillStyle = '#7a2121'; g.fillRect(0, 0, w, 74); g.fillStyle = '#fbf6ee'; g.font = `500 34px ${SERIF}`; g.textAlign = 'center'; g.fillText('June', w / 2, 50);
  g.font = `600 14px ${SANS}`; g.fillStyle = '#6f675c'; ['M', 'T', 'W', 'T', 'F', 'S', 'S'].forEach((d, i) => g.fillText(d, 50 + i * ((w - 100) / 6), 108));
  for (let d = 1; d <= 30; d++) { const i = (d - 1) % 7, row = Math.floor((d - 1) / 7), x = 50 + i * ((w - 100) / 6), y = 152 + row * 64;
    g.fillStyle = d === 9 ? '#7a2121' : '#1c1915'; g.font = `${d === 9 ? 600 : 400} 26px ${SERIF}`; g.fillText(d, x, y);
    if (rings.includes(d)) { g.strokeStyle = 'rgba(122,33,33,.85)'; g.lineWidth = 3; g.beginPath(); g.ellipse(x + 1, y - 9, 26, 22, -.2, 0, 7); g.stroke(); } }
  g.textAlign = 'left';
}
function drawTab(g, w, h, M, on) {
  g.fillStyle = '#d8c08f'; g.fillRect(0, 0, w, h);
  if (!on) return; g.fillStyle = '#fdfbf6'; g.fillRect(10, 10, w - 20, h - 20); g.fillStyle = '#7a2121'; g.fillRect(10, 10, 8, h - 20);
  g.fillStyle = '#1c1915'; g.font = `600 22px ${SANS}`; g.fillText(M.no, 30, h / 2 - 2); g.font = `400 20px ${SERIF}`; g.fillText(M.title, 30, h / 2 + 24);
}
function drawCover(g, w, h, M) {
  g.fillStyle = '#d6bd8a'; g.fillRect(0, 0, w, h); const r = rnd(31);
  for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(${r() < .5 ? '120,90,40' : '255,240,210'},${r() * .07})`; g.fillRect(r() * w, r() * h, 1 + r() * 4, 1); }
  g.fillStyle = 'rgba(60,40,20,.55)'; g.font = `500 22px ${SERIF}`; g.fillText('BARROW & LANE', 40, h - 40);
  if (M) { g.fillStyle = '#fdfbf6'; g.fillRect(40, 40, 300, 70); g.fillStyle = '#1c1915'; g.font = `600 22px ${SANS}`; g.fillText(M.no, 56, 72); g.font = `400 20px ${SERIF}`; g.fillText(M.title, 56, 98); }
}
function drawInvite(g, w, h, M) {
  paperBase(g, w, h, 17, '#1c1915'); g.fillStyle = '#fbf6ee'; g.font = `500 30px ${SERIF}`; g.fillText('Your client portal', 34, 62);
  g.font = `400 19px ${SERIF}`; g.fillStyle = '#d8cfc2'; g.fillText(`${M.first}, your matter is open.`, 34, 100); g.fillText('Upload documents, sign, message us.', 34, 126);
  g.fillStyle = '#7a2121'; g.fillRect(34, 150, 150, 40); g.fillStyle = '#fbf6ee'; g.font = `600 16px ${SANS}`; g.fillText('OPEN PORTAL', 50, 176);
}

/* ---------- the desk ---------- */
const PW = 1.06, PD = 1.34, SW = .86, SH = 1.11, FX = -.25, FZ = .12;
const STACK = [1.92, 0, .72], PAD = [1.9, 0, -.6], CAL = [-1.72, 0, .08], LIFT = .012;
const ease = x => x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x);
const seg = (k, a, b) => ease((k - a) / (b - a));
function build(THREE, box, reduce) {
  const canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true'); box.prepend(canvas);
  const phone = matchMedia('(max-width: 860px)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.0;
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#2a1d15');
  const cam = new THREE.PerspectiveCamera(28, 1, .1, 60);
  const texs = [], geos = [], mats = [], aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const G_ = g => (geos.push(g), g), M_ = m => (mats.push(m), m);
  function tex(w, h, draw) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; const g = cv.getContext('2d'); draw && draw(g, w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; t.userData.g = g; texs.push(t); return t; }

  { // a warm room for the varnish to reflect
    const env = new THREE.Scene(), sky = tex(8, 128, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#fff1dc'); gr.addColorStop(.45, '#8a6a52'); gr.addColorStop(1, '#2a1d15'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
    const s = new THREE.Mesh(new THREE.SphereGeometry(30, 20, 12), new THREE.MeshBasicMaterial({ map: sky, side: THREE.BackSide })); env.add(s);
    const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(env, .04).texture; scene.environmentIntensity = .45; pm.dispose(); s.geometry.dispose(); s.material.dispose();
  }
  scene.add(new THREE.HemisphereLight('#fff3e0', '#3a2a20', .7));
  const key = new THREE.DirectionalLight('#ffe6c4', 2.3); key.position.set(-3.2, 7, -2.2); key.castShadow = true;
  const sm = phone ? 1024 : 2048; key.shadow.mapSize.set(sm, sm); Object.assign(key.shadow.camera, { left: -4, right: 4, top: 3.4, bottom: -3.4, near: 1, far: 20 }); key.shadow.bias = -.0003; key.shadow.normalBias = .01; key.shadow.radius = 4;
  scene.add(key);

  const walnut = tex(1024, 512, (g, w, h) => { const r = rnd(41); g.fillStyle = '#4a3122'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 260; i++) { const y = r() * h; g.strokeStyle = `rgba(${r() < .5 ? '30,18,10' : '120,80,50'},${.08 + r() * .12})`; g.lineWidth = 1 + r() * 3; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x * .006 + i) * 6 + Math.sin(x * .02 + i * 3) * 2); g.stroke(); } });
  walnut.wrapS = walnut.wrapT = THREE.ClampToEdgeWrapping;
  const leather = tex(1024, 680, (g, w, h) => { g.fillStyle = '#23372e'; g.fillRect(0, 0, w, h); const r = rnd(43); for (let i = 0; i < 5000; i++) { g.fillStyle = `rgba(${r() < .5 ? '10,20,15' : '80,110,95'},${r() * .06})`; g.fillRect(r() * w, r() * h, 2, 2); }
    g.strokeStyle = 'rgba(200,180,130,.45)'; g.setLineDash([10, 8]); g.lineWidth = 2; g.strokeRect(22, 22, w - 44, h - 44); g.setLineDash([]); });
  const mat = {
    desk: M_(new THREE.MeshStandardMaterial({ map: walnut, roughness: .42 })), leather: M_(new THREE.MeshStandardMaterial({ map: leather, roughness: .8 })),
    manila: M_(new THREE.MeshStandardMaterial({ color: '#d8c08f', roughness: .85 })), wood: M_(new THREE.MeshStandardMaterial({ color: '#6b4a30', roughness: .5 })),
    rubber: M_(new THREE.MeshStandardMaterial({ color: '#211c1a', roughness: .9 })), brass: M_(new THREE.MeshStandardMaterial({ color: '#b08a4a', roughness: .35, metalness: .9 })),
    pad: M_(new THREE.MeshStandardMaterial({ color: '#3a1414', roughness: .95 }))
  };
  const add = (geo, m, par = scene) => { const o = new THREE.Mesh(geo, m); o.castShadow = o.receiveShadow = true; par.add(o); return o; };
  const deskM = add(G_(new THREE.PlaneGeometry(16, 10)), mat.desk); deskM.rotation.x = -Math.PI / 2; deskM.castShadow = false;
  const blot = add(G_(new THREE.BoxGeometry(4.15, .012, 2.75)), [mat.leather, mat.leather, mat.leather, mat.leather, mat.leather, mat.leather].map((m, i) => i === 2 ? m : mat.rubber)); blot.position.set(0, .006, .1);

  // a sheet of paper: a thin box with the drawn face on top
  const sheetG = G_(new THREE.BoxGeometry(SW, .003, SH));
  function sheet(t, w = SW, h = SH) { const face = M_(new THREE.MeshStandardMaterial({ map: t, roughness: .9 })), edge = M_(new THREE.MeshStandardMaterial({ color: '#efe8da', roughness: .9 }));
    const m = add(w === SW ? sheetG : G_(new THREE.BoxGeometry(w, .003, h)), [edge, edge, face, edge, edge, edge]); return m; }

  // the folder: back panel with its tab, and a cover hinged at the spine
  const folder = new THREE.Group(); scene.add(folder);
  const coverT = tex(512, 640), tabT = tex(512, 128);
  const panel = add(G_(new THREE.BoxGeometry(PW, .006, PD)), mat.manila, folder); panel.position.set(PW / 2, .003, 0);
  const tabFace = M_(new THREE.MeshStandardMaterial({ map: tabT, roughness: .85 }));
  const tab = add(G_(new THREE.BoxGeometry(.5, .006, .125)), [mat.manila, mat.manila, tabFace, mat.manila, mat.manila, mat.manila], folder); tab.position.set(PW * .62, .003, -PD / 2 - .06);
  const hinge = new THREE.Group(); hinge.position.y = .012; folder.add(hinge);
  const coverFace = M_(new THREE.MeshStandardMaterial({ map: coverT, roughness: .85 }));
  const cover = add(G_(new THREE.BoxGeometry(PW, .006, PD)), [mat.manila, mat.manila, coverFace, mat.manila, mat.manila, mat.manila], hinge); cover.position.set(PW / 2, 0, 0);
  const inqT = tex(512, 660), letT = tex(512, 660), chkT = tex(512, 660), stampT = tex(300, 150, drawStamp);
  const inq = sheet(inqT), let_ = sheet(letT), chk = sheet(chkT); hinge.add(inq); folder.add(let_); folder.add(chk);
  // the stamp's mark, on the inquiry (local to the sheet: its face is +y)
  const IMP = new THREE.Vector3(0, .0025, .25);
  const imp = new THREE.Mesh(G_(new THREE.PlaneGeometry(.5, .25)), M_(new THREE.MeshStandardMaterial({ map: stampT, transparent: true, roughness: .9, depthWrite: false })));
  imp.rotation.set(-Math.PI / 2, 0, .12); imp.position.copy(IMP); inq.add(imp);

  // the docket calendar, the stamp on its ink pad, the filed stack
  const calT = tex(512, 560); const cal = sheet(calT, .98, 1.08); cal.position.set(CAL[0], .016, CAL[2]); cal.rotation.y = .05;
  const pad = add(G_(new THREE.BoxGeometry(.66, .05, .44)), [mat.rubber, mat.rubber, mat.pad, mat.rubber, mat.rubber, mat.rubber]); pad.position.set(PAD[0], .037, PAD[2]);
  const stamp = new THREE.Group(); scene.add(stamp);
  add(G_(new THREE.BoxGeometry(.52, .05, .27)), mat.rubber, stamp).position.y = .025;
  add(G_(new THREE.BoxGeometry(.56, .09, .3)), mat.wood, stamp).position.y = .095;
  add(G_(new THREE.CylinderGeometry(.05, .07, .3, 20)), mat.wood, stamp).position.y = .29;
  add(G_(new THREE.CylinderGeometry(.11, .1, .12, 24)), mat.wood, stamp).position.y = .49;
  add(G_(new THREE.CylinderGeometry(.075, .075, .012, 24)), mat.brass, stamp).position.set(0, .14, .151);
  stamp.children[stamp.children.length - 1].rotation.x = Math.PI / 2;
  const STAMP_REST = new THREE.Vector3(PAD[0], .065, PAD[2]);
  const stackT = tex(512, 640, (g, w, h) => drawCover(g, w, h, null)), stackFace = M_(new THREE.MeshStandardMaterial({ map: stackT, roughness: .85 }));
  const stackG = G_(new THREE.BoxGeometry(PW, .02, PD)), stack = [];
  for (let i = 0; i < 5; i++) { const s = add(stackG, [mat.manila, mat.manila, stackFace, mat.manila, mat.manila, mat.manila]); s.position.set(STACK[0] + Math.sin(i * 2.1) * .03, .022 + i * .021, STACK[2] + Math.cos(i * 1.7) * .03); s.rotation.y = Math.sin(i * 1.3) * .06 - .04; s.visible = false; stack.push(s); }
  const invT = tex(512, 230); const inv = sheet(invT, .78, .35); inv.visible = false; folder.add(inv);

  let W0 = 1, H0 = 1;
  const tgt = new THREE.Vector3(.02, 0, .1);
  function fit() {
    cam.aspect = W0 / H0; const el = 50 * Math.PI / 180, az = -10 * Math.PI / 180, dir = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
    const pts = (phone ? [[-1.55, 0, -.95], [1.75, 0, -.95], [-1.55, 0, 1.1], [1.75, 0, 1.1]] : [[-2.1, 0, -1.05], [2.15, 0, -1.05], [-2.1, 0, 1.3], [2.15, 0, 1.3]]).map(p => new THREE.Vector3(...p));
    let d = 8; for (let it = 0; it < 4; it++) { cam.position.copy(tgt).addScaledVector(dir, d); cam.lookAt(tgt); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
      let m = 0; for (const p of pts) { const v = p.clone().project(cam); m = Math.max(m, Math.abs(v.x), Math.abs(v.y)); } d *= m / (phone ? .98 : .94); }
    cam.position.copy(tgt).addScaledVector(dir, d); cam.lookAt(tgt); cam.updateMatrixWorld();
  }
  function size() { const r = box.getBoundingClientRect(); W0 = Math.max(1, r.width); H0 = Math.max(1, r.height); renderer.setSize(W0, H0, false); fit(); render(); }
  const render = () => { if (!dead) renderer.render(scene, cam); };

  // texture state; redraw only what changed
  const drawn = {};
  const redraw = (name, keyv, t, fn) => { if (drawn[name] === keyv) return; drawn[name] = keyv; const g = t.userData.g; g.save(); fn(g, t.image.width, t.image.height); g.restore(); t.needsUpdate = true; };
  let st = null, dead = false;
  const P = (o, x, y, z, ry = 0) => { o.position.set(x, y, z); o.rotation.set(0, ry, 0); };
  let lastKey = '';
  function apply(force) {
    if (!st) return; const { mi, b, k, rings } = st, M = MATTERS[mi], kk0 = `${mi}|${b}|${k.toFixed(3)}|${rings.length}`;
    if (kk0 === lastKey && !force) return; lastKey = kk0;   // nothing moved (an approval is pending): skip the frame
    const at = (bb, a = 0, z = 1) => b > bb ? 1 : b < bb ? 0 : seg(k, a, z);   // progress of beat bb, eased over [a, z] of it
    // the folder slides in open at the start, closes and is filed at the end
    const inK = at(0, 0, .45), closeK = at(12, .05, .45), fileK = at(12, .5, 1);
    hinge.rotation.z = Math.PI * (1 - closeK);
    const fx = FX - 6 * (1 - inK), sx = STACK[0] - PW / 2, sy = .012 + Math.min(5, stackN()) * .021;
    folder.position.set(fx + (sx - FX) * fileK, LIFT + Math.sin(Math.PI * fileK) * .5 + (sy - LIFT) * fileK, FZ + (STACK[2] - FZ) * fileK); folder.rotation.y = -.04 * fileK;
    // sheets: each drops in from beyond the far edge of the desk
    const drop = (s, kk, y, x, z, rz) => { s.visible = kk > 0; P(s, PW / 2 + x + (1 - kk) * .4, y + (1 - kk) * .5, z - (1 - kk) * 3, rz * kk + (1 - kk) * .3); };
    drop(let_, at(2, 0, .5), .009, -.01, .05, -.018);
    drop(chk, at(8, .35, 1), .014, .03, -.07, .035);
    // the inquiry rides on the inside of the cover (the hinge turns it face up when open), so the stamp stays in view
    { const kk = at(0, .35, 1); inq.visible = kk > 0; inq.position.set(PW / 2 + .02 - (1 - kk) * .4, -.0055 - (1 - kk) * .5, -(1 - kk) * 3); inq.rotation.set(0, 0, Math.PI); inq.rotateY(.025 + (1 - kk) * .3); }
    imp.visible = b > 1 || (b === 1 && k > .44);
    // the stamp: lift from the pad, press the inquiry, go back
    const sk = b === 1 ? k : 0, over = new THREE.Vector3(); inq.updateWorldMatrix(true, false); over.copy(IMP).applyMatrix4(inq.matrixWorld);
    const up = over.clone(); up.y += .55; let sp;
    if (sk < .3) { const a1 = seg(sk, 0, .3); sp = STAMP_REST.clone().lerp(up, a1); sp.y += Math.sin(Math.PI * a1) * .25; }
    else if (sk < .66) { const d = seg(sk, .3, .42) - seg(sk, .52, .66); sp = up.clone(); sp.y = up.y - (up.y - over.y - .002) * d; }
    else { const a2 = seg(sk, .66, .96); sp = up.clone().lerp(STAMP_REST, a2); sp.y += Math.sin(Math.PI * a2) * .25; }
    stamp.position.copy(sp); stamp.rotation.set(0, sk > 0 && sk < .96 ? .12 : 0, 0);
    // the portal invite leaves the folder toward the client (off the near edge)
    const ik = at(8, 0, .8); inv.visible = ik > 0 && ik < 1; P(inv, PW * .45, .03 + Math.sin(Math.PI * ik) * .3, .2 + ik * 3.2, -.2 + ik * .4);
    // stack of today's filed matters
    const n = stackN(); stack.forEach((s, i) => s.visible = i < n);
    // paper
    redraw('cover', mi, coverT, (g, w, h) => drawCover(g, w, h, M));
    redraw('inq', mi, inqT, (g, w, h) => drawInquiry(g, w, h, M));
    const lk = b < 2 ? 0 : b > 2 ? 1 : seg(k, .2, 1), sg = b < 4 ? 0 : b > 4 ? 1 : seg(k, .25, .85);
    redraw('let', `${mi}|${Math.round(lk * 10)}|${Math.round(sg * 60)}`, letT, (g, w, h) => drawLetter(g, w, h, M, lk, sg));
    const got = b < 9 || (b === 9 && k < .5) ? 0 : b === 9 || b === 10 || (b === 11 && k < .5) ? 1 : 3;
    redraw('chk', `${mi}|${got}`, chkT, (g, w, h) => drawChecklist(g, w, h, M, got));
    redraw('tab', `${mi}|${b > 5 || (b === 5 && k > .3)}`, tabT, (g, w, h) => drawTab(g, w, h, M, b > 5 || (b === 5 && k > .3)));
    const rr = rings.concat(b === 6 ? M.dates.filter((d, i) => k > (i ? .65 : .3)).map(d => d[0]) : []);
    redraw('cal', rr.join(), calT, (g, w, h) => drawCalendar(g, w, h, rr));
    redraw('inv', mi, invT, (g, w, h) => drawInvite(g, w, h, M));
    render();
  }
  const stackN = () => Math.min(5, 2 + (st ? st.mi : 0));
  const ro = new ResizeObserver(size); ro.observe(box);
  // canvas text needs the brand fonts; redraw once they're in
  const fontsIn = () => { for (const kk in drawn) delete drawn[kk]; redraw('stamp', 1, stampT, drawStamp); apply(true); };
  Promise.all([document.fonts.load(`500 30px Newsreader`), document.fonts.load(`600 22px "Schibsted Grotesk"`), document.fonts.load(`italic 400 26px Newsreader`)]).then(() => !dead && fontsIn()).catch(() => {});
  size();
  return {
    show(s) { st = s; apply(); },
    dispose() {
      dead = true; ro.disconnect();
      geos.forEach(g => g.dispose()); mats.forEach(m => m.dispose()); texs.forEach(t => t.dispose());
      scene.environment && scene.environment.dispose(); key.shadow.map && key.shadow.map.dispose();
      renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
    }
  };
}

/* ---------- no WebGL: the same desk, flat, from above ---------- */
function flat(box) {
  const cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); box.prepend(cv); const g = cv.getContext('2d'); let st = null;
  function draw() {
    if (!st) return; const r = box.getBoundingClientRect(), dpr = Math.min(devicePixelRatio, 2), w = r.width, h = r.height;
    cv.width = Math.max(1, w * dpr); cv.height = Math.max(1, h * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.fillStyle = '#4a3122'; g.fillRect(0, 0, w, h); const s = Math.min(w / 5.6, h / 3.3), cx = w / 2, cy = h / 2, X = x => cx + x * s, Y = z => cy + z * s;
    g.fillStyle = '#23372e'; g.fillRect(X(-2.3), Y(-1.35), 4.5 * s, 2.95 * s);
    g.fillStyle = '#d8c08f'; g.fillRect(X(FX - PW), Y(FZ - PD / 2), 2 * PW * s, PD * s);
    const M = MATTERS[st.mi], cvs = document.createElement('canvas'); cvs.width = 512; cvs.height = 660;
    const n = st.b >= 8 ? 3 : st.b >= 2 ? 2 : 1, list = [d => drawInquiry(d, 512, 660, M), d => drawLetter(d, 512, 660, M, 1, st.b > 4 ? 1 : 0), d => drawChecklist(d, 512, 660, M, st.b >= 11 ? 3 : st.b >= 9 ? 1 : 0)];
    list[n - 1](cvs.getContext('2d')); g.drawImage(cvs, X(FX + .1), Y(FZ - SH / 2), SW * s, SH * s);
    const cc = document.createElement('canvas'); cc.width = 512; cc.height = 560; drawCalendar(cc.getContext('2d'), 512, 560, st.rings); g.drawImage(cc, X(CAL[0] - .49), Y(CAL[2] - .54), .98 * s, 1.08 * s);
  }
  const ro = new ResizeObserver(draw); ro.observe(box);
  return { show(s) { const key = `${s.mi}|${s.b}`; const ch = !st || key !== `${st.mi}|${st.b}`; st = s; if (ch) draw(); }, dispose() { ro.disconnect(); cv.remove(); } };
}
