// Flagship: Lead qualifier × Willowmere Estate. A single-page progressive inquiry form beside an architect's model
// of the Orangery hall. The guest count lays out real chairs and tables; ceremony and reception rearrange the same
// chairs (each chair walks from its row to its table). Answers branch (weddings ask about the ceremony and the couple,
// company events ask who signs off) and end in a scored fit with a tour picker and the lead email the estate receives.
import { hasGL, reduceQ, makeStudio, flat2d, rnd, ease3 } from './flag-studio.js';
import { esc, live, prune, isDone, total, tierOf, roving, openDays, slotPicker, inbox, longDay } from './intake-kit.js';
const $ = (r, s) => r.querySelector(s);
const LG_venue = /*logo:venue*/'<svg viewBox="0 0 176.1 47" role="img" aria-label="Willowmere Estate"><path d="M14 6Q8.2 9 5 12Q3.7 21 4.1 30" fill="none" stroke="#9c6b5a" stroke-width="1" stroke-linecap="round" stroke-dasharray="3.2 1.4"/><path d="M14 6Q10.8 6 9 9Q8.3 21.5 8.5 34" fill="none" stroke="#9c6b5a" stroke-width="1" stroke-linecap="round" stroke-dasharray="2.6 1.6"/><path d="M14 6Q14 5 14 8Q14 22 14 36" fill="none" stroke="#9c6b5a" stroke-width="1" stroke-linecap="round" stroke-dasharray="3.2 1.4"/><path d="M14 6Q17.3 6 19 9Q19.7 21.5 19.5 34" fill="none" stroke="#9c6b5a" stroke-width="1" stroke-linecap="round" stroke-dasharray="2.6 1.6"/><path d="M14 6Q19.9 9 23 12Q24.3 21 23.9 30" fill="none" stroke="#9c6b5a" stroke-width="1" stroke-linecap="round" stroke-dasharray="3.2 1.4"/><path d="M14 42Q15.5 30 14 6" fill="none" stroke="#4a3b34" stroke-width="2.2" stroke-linecap="round"/><path d="M6 42H22" stroke="#4a3b34" stroke-width="1.2" stroke-linecap="round"/><path d="M35.7 34.7q-.4 0-.4-.2q0-.2.1-.3q.2 0 .6-.2q.6 0 1.1-.4q.6-.3 1.4-1.3q.8-.9 2.1-2.9q.9-1.3 1.7-2.4q.8-1.2 1.8-2.4q.9-1.2 2-2.6q1.6-2 3.3-3.8q1.7-1.8 4-4.1q.5-.4 1.1-1q.7-.7 1.3-1.3q.7-.6 1-.9q.3-.3.7-.5q.3-.2.5-.2q.3 0 .3.1q0 .1-.1.2q-.2.1-.3.2q-.2.1-.5.3q-.3.2-.7.7q-.5.5-1 1q-.5.6-1.2 1.5q-.7.9-1.8 2.4q-1.2 1.6-2.9 4.1q-2.2 2.9-4.1 5.1q-1.9 2.2-3.7 4q-1.9 1.8-3.9 3.5q1-.6 2-1.2q1-.7 2.3-1.7q1.3-1 3.2-2.8q1.8-1.7 4.5-4.3q4.4-4.3 7.3-6.9q2.9-2.5 4.5-3.7q1.6-1.2 2.1-1.6q.9-.7 1.3-.9q.4-.2.5-.2q.2 0 .2.2q0 .1-.2.3q-.1.1-.7.4q-.7.3-1.5 1q-.8.8-1.3 1.7q-1.1 1.6-2.3 3.8q-1.3 2.2-2.7 4.5q-1.4 2.3-2.7 4.1q-.5.7-1.5 2q-1.1 1.4-2.2 2.8q1.4-1.4 2.5-2.6q1.1-1.1 2-2.1q1-1 2.2-2.1q1.1-1 2.6-2.5q1.4-1.4 3.5-3.4q3.9-3.6 6.9-5.5q3.1-2 5.6-2q1.7 0 2.7.6q1 .6 1 1.7q0 1.4-1.3 2.3q-1.3.9-2.9.9q-.7 0-1.3-.2q-.7-.2-1.2-.5q-.5-.4-.5-.7q0-.6.4-.6q.3 0 .3.1q.1.1.2.5q.1.4.4.6q.4.3.9.4q.4.1.7.1q.7 0 1.5-.3q.7-.3 1.3-1q.6-.6.6-1.6q0-1-.9-1.4q-1-.4-2.1-.4q-1 0-2.2.4q-1.3.4-2.8 1.4q-1.6 1-3.8 2.8q-2.1 1.7-4.9 4.4q-1.1 1.1-2.3 2.2q-1.1 1.1-2.4 2.4q-1.3 1.2-2.8 2.8q-1.6 1.6-3.6 3.7q-1.8 1.9-3.2 2.7q-1.4.8-1.9.8q-.3 0-.3-.3q0-.2.5-.3q.6-.2 1-.5q.5-.2.9-.7q.4-.5 1-1.5q.6-1 1.5-2.6q.7-1.3 1.6-2.7q.9-1.5 1.8-2.9q.9-1.4 1.7-2.4q.3-.5 1-1.4q.7-.9 1.6-1.9q.9-1.1 1.7-2.2q.9-1 1.6-1.8q-1 .7-2 1.5q-1.1.9-2.2 1.8q-1.2 1.2-2.8 2.8q-1.6 1.7-3.8 3.8q-2.3 2.1-5.3 4.9q-2.1 1.9-4.2 3.4q-2 1.5-3.5 2.2q-.6.2-1.3.5q-.6.3-.9.3m-5.5-15.3q-.2 0-.2-.3q0-.3.4-1.3q.4-1 1.5-2.2q1.8-1.9 3.9-2.8q2.2-.8 4.1-.8q1.2 0 2.6.2q1.3.3 2.5.8q1.6.5 2.5.8q.9.2 2 .2q.9 0 2.3-.5q1.4-.5 2.7-1.5q.5-.4.6-.4q.1 0 .1.1q0 .1-.2.3q-1.9 1.7-3.6 2.3q-1.7.7-3.4.7q-1.3 0-2.5-.3q-1.2-.3-2.9-.8q-1.1-.4-1.9-.5q-.7-.1-1.7-.1q-1.3 0-2.7.4q-1.4.4-2.6 1.2q-1.2.7-2.1 1.8q-.4.5-.7 1.1q-.3.6-.3 1.1q0 .3-.1.4q-.2.1-.3.1m38.1.1q-.4 0-.7-.3q-.3-.3-.3-.8q0-.6.5-1q.5-.5 1.2-.5q.5 0 .7.3q.3.3.3.7q0 .6-.5 1.1q-.5.5-1.2.5m-8.4 14.5q-1.1 0-1.7-.3q-.6-.4-.6-1q0-.5.2-1.2q.3-.7 1-1.7q.7-1.1 2.1-2.8q1.3-1.7 3.5-4.3q.2.1.7.1q.6 0 .9 0q.3 0 .4 0q.2 0 .3 0q-2.4 2.8-3.9 4.7q-1.6 1.8-2.4 2.9q-.8 1.1-1.2 1.7q-.3.6-.3.9q0 .4.5.5q.5.1.7.1q.9 0 2-.6q1.1-.6 2.1-1.5q1.1-1 2-1.9q.9-.9 1.5-1.6q.5-.7.6-.8l.4.3q-.2.2-.8 1q-.6.7-1.6 1.6q-.9.9-2 1.8q-1 .9-2.2 1.5q-1.1.6-2.2.6m7.6 0q-.7 0-1.2-.4q-.4-.3-.4-.9q0-.5.1-.9q.1-.4.4-1.1q.4-.7 1.2-1.8q.7-1.1 2.1-3l12.8-18.4q.2 0 .6.1q.3 0 1 0q.1 0 .3 0q.2-.1.4-.1l-13.6 19q-1.5 2.1-2.4 3.3q-.8 1.2-1.2 1.8q-.4.7-.5.9q-.1.3-.1.5q0 .6.8.6q.9 0 2-.6q1.1-.6 2.2-1.5q1-.8 1.9-1.7q.9-1 1.5-1.7q.7-.7.9-.8l.3.2q-.2.3-.9 1q-.6.7-1.6 1.6q-.9 1-2 1.9q-1.1.9-2.3 1.4q-1.2.6-2.3.6m7.9 0q-.7 0-1.2-.4q-.4-.3-.4-.9q0-.5.1-.9q.1-.4.5-1.1q.3-.7 1.1-1.8q.8-1.1 2.1-3l12.8-18.4q.2 0 .6.1q.4 0 1 0q.1 0 .3 0q.2-.1.4-.1l-13.6 19q-1.5 2.1-2.4 3.3q-.8 1.2-1.2 1.8q-.4.7-.5.9q-.1.3-.1.5q0 .6.8.6q.9 0 2-.6q1.1-.6 2.2-1.5q1-.8 1.9-1.7q.9-1 1.6-1.7q.6-.7.8-.8l.3.2q-.2.3-.9 1q-.6.7-1.5 1.6q-1 1-2.1 1.9q-1.1.9-2.3 1.4q-1.2.6-2.3.6m10 0q-1.3 0-2-.6q-.7-.6-.8-1.6q0-1.1.5-2.4q.5-1.3 1.2-2.2q.8-1.1 1.9-2.2q1.2-1 2.6-1.7q1.4-.7 2.8-.7q.9 0 1.5.5q.7.4.7 1.4q.1 1.4-.5 3q-.6 1.6-1.7 2.9q.1.5.7.5q.7 0 1.4-.5q.7-.5 1.4-1.2q.7-.6 1.2-1.2q.5-.6.7-.7l.3.2q-.3.3-.9 1q-.6.6-1.3 1.2q-.7.7-1.4 1.2q-.7.4-1.4.4q-.8 0-1.1-.5q-1.2 1.4-2.7 2.3q-1.6.9-3.1.9m.5-.5q.6 0 1.3-.3q.8-.3 1.6-.9q1.2-.9 2.3-2.1v-.1q0-1 .5-1.6q.5-.6 1.1-.8q.8-1.7.7-3q-.1-.8-.4-1.2q-.4-.3-.9-.3q-.9 0-2.3 1.2q-1.4 1.1-3.2 3.2q-1.2 1.6-1.7 2.6q-.5 1.1-.4 1.9q0 .4.3.9q.3.5 1.1.5m9.3.5q-.5 0-.8-.2q-.3-.3-.3-.8q0-1.6 1.9-4.3q2-2.8 5.4-6q.6.1 1.3.1q.3 0 .7 0q.4 0 .5 0q-1.3 1.4-2.8 2.9q-1.4 1.5-2.7 2.9q-1.2 1.3-1.9 2.2q-1.6 1.9-1.6 2.4q0 .2 0 .3q.1.1.4.1q.6 0 1.9-.6q1.2-.6 3.2-2.1q1.1-.8 2.1-1.7q1.1-1 1.8-1.9q.8-.9 1.5-1.6q.6-.7 1.3-1.4q.7-.7 1.6-1.6q.5.1.7.1q.2 0 .6 0q.8 0 1.2 0q-.7.8-1.7 1.8q-1.1 1.1-2.1 2.3q-1.1 1.1-2.1 2.2q-1 1.1-1.7 1.9q-.8 1-1.1 1.5q-.3.5-.3.7q0 .4.4.4q.8 0 2.2-.7q1.4-.6 3-1.7q1.6-1.1 2.9-2.5q1.1-1.2 1.7-1.9q.6-.8.8-1.5q.3-.7.3-1.7q0-.6.3-1.1q.3-.4.8-.4q1.1 0 1.1 1q0 .7-.6 1.9q-.6 1.2-2.7 3.2q-.3.3-.6.6q-.4.4-.7.7q-.3.5-.1.9q.1.4.7.4q.6 0 1.3-.4q.7-.4 1.3-1q.7-.6 1.3-1.2q.5-.6.9-.9l.3.2q-.5.6-1.4 1.5q-.9.9-1.9 1.5q-1 .7-1.9.7q-1.4 0-1.1-1.3q-1.3 1.1-2.8 2q-1.5.9-2.9 1.5q-1.4.6-2.3.6q-.6 0-.8-.3q-.3-.3-.3-.7q0-.6.3-1.4q.2-.8.8-1.8q-.5.5-1 .9q-.6.5-1.1.9q-1.7 1.3-3 1.8q-1.3.6-2.2.6m37.5.1q-.9 0-1.5-.4q-.7-.3-.7-.9q0-.5.2-1.1q.3-.6 1-1.7q.8-1 2.4-2.9q1.3-1.4 1.8-2.2q.6-.9.6-1.3q0-.2-.2-.4q-.2-.2-.7-.2q-.4 0-1 .3q-.6.3-1.7 1.1q-1.3 1-3 2.8q-1.8 1.8-3.9 4.5l-1.6 2q-.4-.1-.9-.1q-.6 0-1 .1q-.4 0-.6.1q1-1.2 1.5-1.9q.6-.7.9-1.1q.3-.4.6-.8q.3-.3.8-1q.5-.6 1.4-1.8q.9-1.2 1.4-2q.5-.7.6-1.1q.2-.3.2-.5q0-.6-.8-.6q-.4 0-1.1.3q-.7.3-1.7 1.1q-1.2 1-2.9 2.7q-1.8 1.8-4 4.6l-1.5 2q-.3-.1-.5-.1q-.2 0-.5 0q-.6 0-1 .1q-.4 0-.6.1q1.9-2.7 3.2-4.5q1.2-1.8 2-2.8q.7-1.1 1.1-1.6q.4-.6.5-.8q.1-.3.1-.4q.1-.5-.3-.5q-.3 0-.8.5q-.5.4-1.1 1.1q-.6.7-1.2 1.5q-.6.7-1 1.2q-.2.1-.3 0q-.1-.2-.1-.2q.5-.6 1.1-1.3q.6-.8 1.3-1.6q.6-.7 1.3-1.3q.7-.5 1.4-.5q.5 0 .9.2q.5.2.4 1q0 .3-.2.7q-.1.4-.5 1l-3.5 4.9v.2q2.4-2.7 4-4.4q1.6-1.6 2.6-2.3q1-.7 1.7-1q.7-.3 1.4-.3q1 0 1.5.6q.5.5.4 1.1q0 .6-.2 1.1q-.1.5-.7 1.3q1.5-1.5 2.6-2.4q1.3-1 2.1-1.3q.8-.4 1.4-.4q1.1 0 1.6.6q.4.5.4 1.1q0 .7-.5 1.6q-.4.9-1.4 2.3q-1 1.4-2.9 3.4q-.8.9-1 1.1q-.2.3-.2.5h-.1q0 .4 1.2.4q.8 0 1.8-.6q1-.6 1.9-1.4q1-.9 1.9-1.8q.8-1 1.4-1.7q.6-.7.7-.8l.4.2q-.2.3-.8 1q-.6.7-1.5 1.6q-.9 1-1.9 1.9q-1.1.9-2.1 1.5q-1 .6-2 .6m9.5 0q-1.6 0-2.3-.8q-.7-.9-.8-2.1q0-.9.4-2q.4-1.1.8-1.7q1.2-1.7 2.6-2.8q1.5-1.1 2.8-1.6q1.4-.5 2.5-.5q1 0 1.4.4q.4.3.4.7q.1.7-.7 1.5q-.7.9-2.6 1.9q-1.8 1-5.1 2.1q-.6.9-.8 1.6q-.2.6-.2 1.2q0 .8.5 1.2q.6.4 1.3.4q1.5 0 2.9-.6q1.4-.6 2.5-1.5q1.1-.9 2-1.8q.9-.9 1.4-1.6q.6-.7.7-.8l.4.2q-.3.3-.8 1q-.6.7-1.5 1.7q-.9.9-2.1 1.8q-1.2.9-2.6 1.5q-1.5.6-3.1.6m-.2-5.5q3.2-1.1 5-2.3q1.9-1.2 1.9-2.3q0-1-.9-1q-1.1 0-2.4 1.2q-1.3 1.2-3 3.5q-.4.5-.6.9m12.9 5.4q-.9 0-1.5-.4q-.6-.5-.6-1.3q0-1.3 2-3.2q1.9-1.9 5.3-4.1q-1.7-.3-3-.5q-1.2-.3-1.9-.7q-.3.7-1 1.7q-.6.9-1.6 2q-.6.8-1 1.1q-.3.4-.4.4q-.2.1-.2.1q0 0 0-.1q0-.1 0-.2q0 0 .2-.3q.3-.2 1.1-1.2q.8-1.1 1.4-2q.7-1 1-1.7q-.6-.4-.7-.8q-.1-.8.4-1.5q.4-.6 1.1-.6q.9 0 .9.7q0 .4-.1.7q-.2.2-.3.5q-.3.3-.3.9q0 .1.5.3q.6.2 1.4.4q.9.2 1.7.3q.8.1 1.3.2q.3 0 .4.1q0 .1 0 .1q0 .2-.4.6q-1 .6-1.9 1.6q-1 1-1.8 2.1q-.8 1-1.4 2q-.5.9-.5 1.5q0 .8.7.8q.8 0 1.7-.6q1-.5 2-1.4q1-.8 1.8-1.7q.9-.9 1.5-1.6q.7-.7.9-.9l.4.2q-.4.4-1.1 1.1q-.7.8-1.6 1.7q-.8.9-1.9 1.8q-1.1.8-2.2 1.4q-1.1.5-2.3.5m10.3.1q-1.7 0-2.4-.8q-.7-.9-.7-2.1q0-.9.4-2q.4-1.1.8-1.7q1.2-1.7 2.6-2.8q1.5-1.1 2.8-1.6q1.4-.5 2.4-.5q1 0 1.5.4q.4.3.4.7q0 .7-.7 1.5q-.7.9-2.6 1.9q-1.8 1-5.1 2.1q-.6.9-.8 1.6q-.2.6-.2 1.2q0 .8.5 1.2q.5.4 1.2.4q1.6 0 3-.6q1.3-.6 2.5-1.5q1.1-.9 2-1.8q.8-.9 1.4-1.6q.5-.7.7-.8l.4.2q-.3.3-.9 1q-.6.7-1.5 1.7q-.9.9-2 1.8q-1.2.9-2.7 1.5q-1.4.6-3 .6m-.3-5.5q3.3-1.1 5.1-2.3q1.9-1.2 1.9-2.3q0-1-.9-1q-1.1 0-2.4 1.2q-1.3 1.2-3 3.5q-.4.5-.7.9" fill="#4a3b34"/><path d="M124.3 44h-3.5q0 0 0 0q0-.1 0-.1q.2 0 .4 0q.1-.1.1-.2q.1-.1.1-.3v-3.8q0-.2-.1-.3q0-.1-.1-.2q-.2 0-.4 0q0 0 0-.1q0 0 0 0h3.3q.1 0 .1.1v1q0 0 0 0q-.1 0-.1 0q-.1-.4-.4-.7q-.2-.2-.7-.2h-.3q-.2 0-.3.1q-.2 0-.2.1q-.1.1-.1.3v1.6h.8q.5 0 .7-.2q.2-.1.2-.4q0 0 0 0q.1 0 .1 0q0 .3 0 .4q0 .1 0 .3q0 .2 0 .4q0 .2 0 .4q0 0 0 0q-.1 0-.1 0q0-.3-.2-.5q-.2-.2-.7-.2h-.8v1.8q0 .2.1.3q0 .1.1.1q.1.1.3.1h.4q.5 0 .9-.3q.3-.2.5-.7q0-.1 0-.1q.1.1.1.1q-.1.2-.1.5q0 .3 0 .6q0 .1-.1.1m6.6-4.1q0 .3.2.5q.2.2.4.4q.3.2.5.4q.3.2.6.4q.3.2.5.4q.2.3.2.7q0 .4-.3.7q-.2.3-.6.5q-.3.2-.9.2q-.2 0-.4 0q-.2-.1-.4-.2q-.2 0-.4-.1q0 0 0-.1q0 0-.1-.1v-1.2q0 0 0 0q0 0 0 0q.1 0 .1 0q.1.3.2.5q.1.3.3.5q.2.2.4.4q.3.1.5.1q.3 0 .4-.1q.2 0 .3-.2q.2-.2.2-.5q0-.4-.2-.6q-.2-.3-.4-.5q-.3-.2-.6-.4q-.3-.2-.5-.4q-.3-.2-.5-.4q-.1-.3-.1-.6q0-.5.2-.7q.3-.3.6-.5q.4-.1.8-.1q.3 0 .5.1q.3 0 .5.1q.1 0 .1.1q0 0 0 0v1.1q0 .1 0 .1q0 0-.1 0q0-.2-.1-.4q-.1-.2-.2-.4q-.1-.2-.4-.4q-.2-.1-.5-.1q-.2 0-.4.1q-.2.1-.3.2q-.1.2-.1.5m9.3-.7q-.5 0-.8.3q-.3.3-.5.9q0 0 0 0q0 0-.1 0q0 0 0 0q0-.1 0-.3q0-.2.1-.5q0-.2 0-.4q0-.2 0-.4q0 0 0 0q.1 0 .1 0q0 .1.1.1q.1.1.2.1q.1 0 .1 0q.7 0 1.6 0q.6 0 .9 0q.4 0 .7 0q.3 0 .4 0q.2-.1.2-.2q0 0 .1 0q0 0 0 0q0 .1 0 .3q0 .3 0 .5q-.1.3-.1.5q0 .2 0 .3q0 0 0 0q-.1 0-.1 0q-.1-.7-.4-.9q-.2-.3-.7-.3q-.3 0-.4 0q-.1 0-.1.2q-.1.1-.1.3v3.7q0 .2.1.3q0 .1.2.2q.1 0 .4 0q.1 0 .1.1q0 0-.1 0q-.2 0-.5 0q-.2 0-.6 0q-.3 0-.5 0q-.3 0-.5 0q-.1 0-.1 0q0-.1.1-.1q.3 0 .4 0q.2-.1.2-.2q.1-.1.1-.3v-3.8q0-.2-.1-.3q0-.1-.1-.1q-.1 0-.3 0m13.3 4.7q.1 0 .1.1q0 0-.1 0q-.2 0-.5 0q-.2 0-.5 0q-.2 0-.4 0q-.2 0-.4 0q-.1 0-.1 0q0-.1.1-.1q.3 0 .4-.1q.1-.2-.1-.5l-.6-1.3h-2l-.4.9q-.2.5 0 .7q.2.3.7.3q0 0 0 .1q0 0 0 0q-.2 0-.4 0q-.2 0-.6 0q-.3 0-.4 0q-.2 0-.5 0q0 0 0 0q0-.1 0-.1q.2 0 .4-.1q.1-.1.3-.3q.2-.2.3-.7l1.8-3.8q0-.1 0-.1q.1 0 .1.1l2 3.9q.1.4.3.6q.1.2.3.3q.1.1.2.1m-4-2.1h1.8l-1-1.8l-.8 1.8m9.9-2.6q-.4 0-.8.3q-.3.3-.4.9q0 0 0 0q0 0-.1 0q0 0 0 0q0-.1 0-.3q0-.2 0-.5q.1-.2.1-.4q0-.2 0-.4q0 0 0 0q.1 0 .1 0q0 .1.1.1q0 .1.1.1q.2 0 .2 0q.7 0 1.6 0q.6 0 .9 0q.4 0 .7 0q.3 0 .4 0q.2-.1.2-.2q0 0 0 0q.1 0 .1 0q0 .1 0 .3q-.1.3-.1.5q0 .3 0 .5q0 .2 0 .3q0 0 0 0q-.1 0-.1 0q-.1-.7-.4-.9q-.3-.3-.8-.3q-.2 0-.3 0q-.1 0-.1.2q-.1.1-.1.3v3.7q0 .2.1.3q0 .1.2.2q.1 0 .4 0q.1 0 .1.1q0 0-.1 0q-.2 0-.5 0q-.2 0-.6 0q-.3 0-.6 0q-.2 0-.5 0q0 0 0 0q0-.1 0-.1q.3 0 .5 0q.2-.1.2-.2q.1-.1.1-.3v-3.8q0-.2-.1-.3q0-.1-.1-.1q-.1 0-.4 0m12.1 4.8h-3.5q0 0 0 0q0-.1 0-.1q.3 0 .4 0q.1-.1.2-.2q0-.1 0-.3v-3.8q0-.2 0-.3q-.1-.1-.2-.2q-.1 0-.4 0q0 0 0-.1q0 0 0 0h3.3q.1 0 .1.1v1q0 0 0 0q0 0-.1 0q0-.4-.3-.7q-.3-.2-.8-.2h-.3q-.2 0-.3.1q-.1 0-.2.1q0 .1 0 .3v1.6h.8q.4 0 .6-.2q.2-.1.2-.4q0 0 .1 0q0 0 0 0q0 .3 0 .4q0 .1 0 .3q0 .2 0 .4q0 .2 0 .4q0 0 0 0q-.1 0-.1 0q0-.3-.2-.5q-.2-.2-.7-.2h-.7v1.8q0 .2 0 .3q.1.1.2.1q.1.1.2.1h.4q.6 0 .9-.3q.4-.2.5-.7q0-.1 0-.1q.1.1.1.1q0 .2-.1.5q0 .3 0 .6q0 .1-.1.1" fill="#9c6b5a"/></svg>'/*/logo*/;

/* ---------- the estate's rules (sample) ---------- */
const MIN = { sat: 14000, fs: 9500, wk: 6000 };                 // venue minimum by day of week
const DAYN = { sat: 'a Saturday', fs: 'a Friday or Sunday', wk: 'a weekday' };
const BUD = { u6: ['Under $6,000', 6000], b6: ['$6,000 to $10,000', 10000], b10: ['$10,000 to $16,000', 16000], b16: ['$16,000 or more', 1e9] };
const CAP_DIN = 202, CAP_CER = 240;                              // 24 rounds of eight plus a head table of ten; 15 rows of sixteen
const k$ = n => '$' + n.toLocaleString('en-US');

const Q = [
  { k: 'occ', n: 'What are we celebrating?', type: 'one', o: [['wed', 'A wedding'], ['corp', 'A company event'], ['party', 'A milestone party', 'Birthday, anniversary, reunion']] },
  { k: 'fmt', n: 'Ceremony here as well?', type: 'one', when: a => a.occ === 'wed', o: [['both', 'Ceremony and reception'], ['rec', 'Reception only'], ['cer', 'Ceremony only']] },
  { k: 'kind', n: 'What kind of company event?', type: 'one', when: a => a.occ === 'corp', o: [['holiday', 'Holiday party'], ['retreat', 'Retreat or offsite'], ['gala', 'Gala or awards dinner']] },
  { k: 'g', n: 'How many guests?', type: 'range', min: 20, max: 260, step: 10, v0: 120 },
  { k: 'when', n: 'When are you thinking?', type: 'pair', need: ['t', 'd'],
    rows: [['t', 'How far out', [['6', 'Within 6 months'], ['12', '6 to 12 months'], ['18', '12 to 18 months'], ['x', 'Just exploring']]],
      ['d', 'Which day', [['sat', 'Saturday', k$(MIN.sat) + ' minimum'], ['fs', 'Friday or Sunday', k$(MIN.fs) + ' minimum'], ['wk', 'Weekday', k$(MIN.wk) + ' minimum']]]] },
  { k: 'bud', n: 'Your budget for the venue?', type: 'one', hint: a => a.when && a.when.d ? `Venue only, before catering. ${DAYN[a.when.d][0].toUpperCase() + DAYN[a.when.d].slice(1)} starts at ${k$(MIN[a.when.d])}.` : 'Venue only, before catering.', o: Object.entries(BUD).map(([k, v]) => [k, v[0]]) },
  { k: 'bar', n: 'Bar service?', type: 'one', when: a => a.fmt !== 'cer', o: [['open', 'Full open bar'], ['bw', 'Beer and wine'], ['dry', 'A dry event']] },
  { k: 'who', n: a => a.occ === 'corp' ? 'Who signs off on the venue?' : a.occ === 'wed' ? 'Who is deciding with you?' : 'Who is deciding?', type: 'one',
    o: a => a.occ === 'corp' ? [['me', 'I do'], ['mgr', 'My manager'], ['cmte', 'A committee']] : a.occ === 'wed' ? [['us', 'Just the two of us'], ['fam', 'Family is helping'], ['plan', 'We have a planner']] : [['me', 'I am'], ['fam', 'With family']] },
  { k: 'ct', n: a => a.occ === 'wed' ? 'And your names?' : 'Where should we write?', type: 'fields',
    f: a => a.occ === 'wed' ? [['n1', 'Your name', 'Jordan Ellis'], ['n2', "Your partner's name", 'Sam Ortega'], ['em', 'Email', 'jordan@example.com', 'email']]
      : a.occ === 'corp' ? [['n1', 'Your name', 'Priya Raman'], ['co', 'Company', 'Northfield Partners'], ['em', 'Work email', 'priya@example.com', 'email']]
        : [['n1', 'Your name', 'Dana Whitfield'], ['em', 'Email', 'dana@example.com', 'email']], need: ['n1', 'em'] }
];
const lab = (q, a) => typeof q.n === 'function' ? q.n(a) : q.n;
const opts = (q, a) => typeof q.o === 'function' ? q.o(a) : q.o;
const ROMAN = ['i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii', 'ix'];

function shortAns(q, a) {
  const v = a[q.k]; if (v === undefined) return '';
  if (q.type === 'range') return v + ' guests';
  if (q.type === 'pair') return [q.rows[0][2].find(o => o[0] === v.t)?.[1], q.rows[1][2].find(o => o[0] === v.d)?.[1]].filter(Boolean).join(', ');
  if (q.type === 'fields') return [v.n1, v.n2, v.co].filter(Boolean).join(' & ');
  return (opts(q, a).find(o => o[0] === v) || [])[1] || '';
}

function score(a) {
  const P = [], g = a.g, wed = a.occ === 'wed';
  if (g > 200) P.push([0, 25, `${g} guests is more than our 200 seats for dinner`]);
  else if (g >= 60 && g <= 180) P.push([25, 25, `${g} guests sits in our 60 to 180 sweet spot`]);
  else if (g < 30) P.push([8, 25, `Under 30 guests will feel lost in the Orangery`]);
  else P.push([16, 25, `${g} guests fits, near the edge of our range`]);
  const min = MIN[a.when.d], have = BUD[a.bud][1];
  if (have >= min) P.push([30, 30, `Budget covers the ${k$(min)} minimum for ${DAYN[a.when.d]}`]);
  else if (have >= min * .65) P.push([13, 30, `${DAYN[a.when.d][0].toUpperCase() + DAYN[a.when.d].slice(1)} starts at ${k$(min)}, a little over budget`]);
  else P.push([0, 30, `Budget is well under the ${k$(min)} minimum for ${DAYN[a.when.d]}`]);
  P.push({ 6: [8, 15, 'Under 6 months out: only a few dates left'], 12: [15, 15, '6 to 12 months out: good dates still open'], 18: [15, 15, '12 to 18 months out: first pick of dates'], x: [4, 15, 'Still exploring, no timeline yet'] }[a.when.t]);
  P.push({ us: [10, 10, 'The couple decides'], plan: [10, 10, 'A planner is involved, so things move quickly'], fam: [7, 10, 'Family shares the decision'], me: [10, 10, 'Speaking with the decision maker'], mgr: [6, 10, 'A manager signs off'], cmte: [3, 10, 'A committee decides: a longer cycle'] }[a.who]);
  if (wed) P.push({ both: [10, 10, 'Ceremony and reception on the estate'], rec: [8, 10, 'Reception on the estate'], cer: [3, 10, 'Ceremony only: a short booking'] }[a.fmt]);
  else P.push(a.occ === 'corp' ? (a.kind === 'retreat' ? [5, 10, 'Retreats suit a lodge with rooms better'] : [9, 10, 'A seated evening event suits the hall']) : [7, 10, 'A milestone party']);
  if (a.bar) P.push({ open: [10, 10, 'Full bar package'], bw: [8, 10, 'Beer and wine service'], dry: [5, 10, 'A dry event'] }[a.bar]);
  return total(P, g > 200 ? 34 : null);
}

/* ---------- seating plans: where every chair and table goes ---------- */
const TABLES = (() => {  // the rounds, nearest the dance floor first, so the room fills from the front
  const t = []; for (const x of [-3.4, -.4, 2.6, 5.6, 8.6]) for (const z of [-5.2, -1.75, 1.75, 5.2]) t.push([x, z]);
  t.push([-8.4, -5.2], [-8.4, 5.2], [-5.4, -5.2], [-5.4, 5.2]);
  return t.sort((p, q) => Math.hypot(p[0] + 7.5, p[1] * .8) - Math.hypot(q[0] + 7.5, q[1] * .8));
})();
function plan(mode, n, wed) {
  const seats = []; let tables = 0, head = false;
  if (mode === 'cer') {
    for (let r = 0; seats.length < Math.min(n, CAP_CER); r++) for (let j = 0; j < 8 && seats.length < Math.min(n, CAP_CER); j++) for (const s of [-1, 1]) if (seats.length < Math.min(n, CAP_CER)) seats.push([-7.4 + r * 1.02, s * (.95 + j * .56), Math.PI / 2]);
    return { seats, tables, head, rows: Math.ceil(Math.min(n, CAP_CER) / 16) };
  }
  let left = Math.min(n, CAP_DIN);
  if (wed) { head = true; for (let j = 0; j < 10 && left > 0; j++, left--) seats.push([-10.95, -2.6 + j * .58, -Math.PI / 2]); }
  while (left > 0 && tables < TABLES.length) { const [cx, cz] = TABLES[tables++];
    for (let j = 0; j < 8 && left > 0; j++, left--) { const th = j / 8 * Math.PI * 2 + Math.PI / 8; seats.push([cx + Math.sin(th) * 1.18, cz + Math.cos(th) * 1.18, th]); } }
  return { seats, tables, head };
}

const LEFT = `<div class="hall"><div class="cv" aria-hidden="true"></div>
<div class="mode" role="group" aria-label="Show the room set for"><button type="button" data-m="cer" aria-pressed="false">Ceremony</button><button type="button" data-m="rec" aria-pressed="true">Reception</button></div>
<p class="cap" aria-live="polite"></p></div>`;

export const venue = {
  id: 'venue', biz: 'Willowmere Estate', fonts: 'Pinyon Script|Cormorant Garamond:ital,wght@0,500;0,600;1,500;1,600|Inter:wght@400;500;600',
  css: `.w-venue{background:#f3ece4;color:#4a3b34;font-family:'Cormorant Garamond',serif}
.w-venue>.hd{position:relative;z-index:3;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:20px;padding:clamp(14px,1.8vw,22px) clamp(18px,3vw,44px) 6px}
.w-venue>.hd .lg{grid-column:2;line-height:0}.w-venue>.hd .lg svg{display:block;height:50px;width:auto}
.w-venue>.hd nav{display:flex;gap:28px;font:500 10.5px Inter,sans-serif;letter-spacing:.24em;text-transform:uppercase;color:#8a6f62}.w-venue>.hd nav.r{justify-content:flex-end}
.w-venue .in{position:relative;z-index:1;display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr);grid-template-areas:"hall form" "mail form";grid-template-rows:auto 1fr;gap:22px clamp(22px,3vw,48px);padding:10px clamp(18px,3vw,44px) 48px;align-items:start}
.w-venue .form{grid-area:form}.w-venue .mail{grid-area:mail}
.w-venue [hidden]{display:none!important}
.w-venue .hall{grid-area:hall;position:relative;height:clamp(560px,calc(100vh - 220px),640px);border-radius:50% 50% 6px 6px/22% 22% 6px 6px;overflow:hidden;background:#ebe2d6;box-shadow:inset 0 0 0 1px #d9c5b4}
.w-venue .cv{position:absolute;inset:0;touch-action:pan-y;cursor:grab}.w-venue .cv.dragging{cursor:grabbing}.w-venue .cv canvas,.w-venue .cv .fallback{position:absolute;inset:0;width:100%;height:100%;display:block}
.w-venue .mode{position:absolute;left:50%;bottom:70px;transform:translateX(-50%);display:flex;border:1px solid #cdb6a3;background:rgba(255,250,244,.9);z-index:2}
.w-venue .mode button{padding:0 18px;height:40px;border:0;background:transparent;font:500 10.5px Inter,sans-serif;letter-spacing:.2em;text-transform:uppercase;color:#7b6155;cursor:pointer}
.w-venue .mode button[aria-pressed=true]{background:#4a3b34;color:#fffaf4}
.w-venue .mode button:disabled{opacity:.35;cursor:not-allowed}
.w-venue .cap{position:absolute;left:0;right:0;bottom:18px;margin:0;text-align:center;font:italic 500 21px/1.25 'Cormorant Garamond';color:#4a3b34;z-index:2;padding:0 20px}
.w-venue .cap b{font:600 30px/1 'Cormorant Garamond';font-style:normal;margin-right:4px}.w-venue .cap em{display:block;font:500 10.5px Inter;letter-spacing:.16em;text-transform:uppercase;color:#a0522d;font-style:normal;margin-top:6px}
.w-venue .form{min-width:0;padding-top:4px}
.w-venue .kick{margin:0 0 6px;font:500 10.5px Inter;letter-spacing:.24em;text-transform:uppercase;color:#9c6b5a}
.w-venue h4{margin:0 0 14px;font:500 clamp(38px,3.6vw,54px)/.95 'Cormorant Garamond';color:#4a3b34}.w-venue h4 span{display:block;font:400 1.08em/1.05 'Pinyon Script';color:#9c6b5a;margin-left:.6em}
.w-venue .prog{display:flex;align-items:center;gap:14px;margin:0 0 10px;font:500 10.5px Inter;letter-spacing:.16em;text-transform:uppercase;color:#8a6f62}
.w-venue .prog .bar{flex:1;height:1px;background:#d9c5b4;position:relative}.w-venue .prog .bar i{position:absolute;left:0;top:-1px;height:3px;background:#9c6b5a;transition:width .6s cubic-bezier(.2,.8,.2,1)}
.w-venue .qs{list-style:none;margin:0;padding:0;border-top:1px solid #dccbbb}
.w-venue .q{border-bottom:1px solid #dccbbb}
.w-venue .qh{display:grid;grid-template-columns:30px minmax(0,1fr) auto;align-items:baseline;gap:10px;width:100%;min-height:44px;padding:9px 2px;border:0;background:none;text-align:left;color:inherit;font:inherit}
.w-venue .qh .no{font:italic 500 17px 'Cormorant Garamond';color:#b0907f}
.w-venue .qh .t{font:500 19px/1.2 'Cormorant Garamond'}
.w-venue .qh .a{font:italic 500 18px/1.2 'Cormorant Garamond';color:#9c6b5a;text-align:right}
.w-venue .q[data-s=done] .qh{cursor:pointer}.w-venue .q[data-s=done] .qh .t{color:#8a6f62;font-size:16px}
.w-venue .q[data-s=done] .qh .a::after{content:"Change";margin-left:12px;font:500 9.5px Inter;letter-spacing:.18em;text-transform:uppercase;color:#b0907f;font-style:normal;vertical-align:2px}
.w-venue .q[data-s=done] .qh:hover .a::after,.w-venue .q[data-s=done] .qh:focus-visible .a::after{color:#4a3b34}
.w-venue .q[data-s=todo] .qh{color:#bba79a}.w-venue .q[data-s=todo] .qh .no{color:#d0bdb0}
.w-venue .q[data-s=open] .qh{padding-top:14px;cursor:default}.w-venue .q[data-s=open] .qh .t{font:italic 600 25px/1.15 'Cormorant Garamond';color:#4a3b34}
.w-venue .qb{padding:0 0 16px 40px;animation:vIn .45s cubic-bezier(.2,.8,.2,1) both}
@keyframes vIn{from{opacity:0;transform:translateY(6px)}}
.w-venue .hint{margin:-2px 0 10px;font:500 12px/1.45 Inter;color:#8a6f62}
.w-venue .opts{display:flex;flex-wrap:wrap;gap:6px}
.w-venue .opts button{display:flex;flex-direction:column;justify-content:center;min-height:44px;padding:6px 15px;border:1px solid #cdb6a3;background:#fffaf4;color:#4a3b34;font:500 18px/1.1 'Cormorant Garamond';cursor:pointer;text-align:left;transition:background .2s,border-color .2s}
.w-venue .opts button small{font:500 10.5px Inter;color:#9a8174;margin-top:3px;letter-spacing:.02em}
.w-venue .opts button:hover{border-color:#9c6b5a}
.w-venue .opts button[aria-pressed=true]{background:#4a3b34;border-color:#4a3b34;color:#fffaf4}.w-venue .opts button[aria-pressed=true] small{color:#d8c4b5}
.w-venue .sub{margin:4px 0 7px;font:500 9.5px Inter;letter-spacing:.2em;text-transform:uppercase;color:#9c6b5a}.w-venue .sub:first-child{margin-top:0}
.w-venue .rngw{display:flex;align-items:center;gap:16px;margin-bottom:12px}
.w-venue .rngw output{font:600 40px/1 'Cormorant Garamond';min-width:72px}
.w-venue .rngw input{flex:1;accent-color:#9c6b5a;height:40px}
.w-venue .fld{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;margin-bottom:12px}
.w-venue .fld label{display:flex;flex-direction:column;gap:4px;font:500 9.5px Inter;letter-spacing:.18em;text-transform:uppercase;color:#8a6f62}
.w-venue .fld label.full{grid-column:1/-1}
.w-venue .fld input{height:44px;padding:0 12px;border:1px solid #cdb6a3;background:#fffaf4;color:#4a3b34;font:500 19px 'Cormorant Garamond';min-width:0}
.w-venue .fld input:focus,.w-venue .ib input:focus{outline:2px solid #9c6b5a;outline-offset:1px}
.w-venue .nav{display:flex;align-items:center;gap:16px;margin-top:12px}
.w-venue .go,.w-venue .btn{height:44px;padding:0 20px;border:1px solid #4a3b34;background:#4a3b34;color:#fffaf4;font:500 10.5px Inter;letter-spacing:.2em;text-transform:uppercase;cursor:pointer}
.w-venue .go:hover,.w-venue .btn:hover{background:#2f2520}
.w-venue .back,.w-venue .lnk{height:44px;padding:0 4px;border:0;background:none;color:#8a6f62;font:500 10.5px Inter;letter-spacing:.2em;text-transform:uppercase;cursor:pointer;text-decoration:underline;text-underline-offset:4px;text-decoration-color:#cdb6a3}
.w-venue .back:hover,.w-venue .lnk:hover{color:#4a3b34}
.w-venue .w-k{margin-left:auto;font:500 10px Inter;color:#a89184;letter-spacing:.06em}
.w-venue button:focus-visible{outline:2px solid #9c6b5a;outline-offset:2px}
.w-venue .res{animation:vIn .6s cubic-bezier(.2,.8,.2,1) both}
.w-venue .sc{display:grid;grid-template-columns:118px minmax(0,1fr);gap:20px;align-items:center;margin:4px 0 14px}
.w-venue .dial{position:relative;width:118px;height:118px}.w-venue .dial svg{position:absolute;inset:0;width:100%;height:100%}
.w-venue .dial b{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;font:600 44px/1 'Cormorant Garamond'}
.w-venue .dial b small{font:500 9px Inter;letter-spacing:.2em;text-transform:uppercase;color:#8a6f62;margin-top:4px}
.w-venue .tier{margin:0;font:400 40px/1 'Pinyon Script';color:#9c6b5a}
.w-venue .tl{margin:6px 0 0;font:500 10px Inter;letter-spacing:.2em;text-transform:uppercase;color:#8a6f62}
.w-venue .why{list-style:none;margin:0 0 16px;padding:0;display:grid;gap:4px}
.w-venue .why li{display:grid;grid-template-columns:18px 1fr;font:500 17px/1.3 'Cormorant Garamond'}
.w-venue .why li::before{content:"+";font:500 15px Inter;color:#6f7d5c}.w-venue .why li.m::before{content:"\\2013";color:#a0522d}
.w-venue .nx{padding:18px 20px;background:#fffaf4;border:1px solid #d9c5b4;outline:1px solid #d9c5b4;outline-offset:-7px;margin-bottom:12px}
.w-venue .nx h5{margin:0 0 4px;font:italic 600 26px/1.1 'Cormorant Garamond'}
.w-venue .nx p{margin:0 0 10px;font:500 17px/1.35 'Cormorant Garamond'}
.w-venue .sp-t{font:500 10px Inter!important;letter-spacing:.2em;text-transform:uppercase;color:#9c6b5a;margin:8px 0 8px!important}
.w-venue .sp-days{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:4px;margin-bottom:8px}
.w-venue .sp-days button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;min-height:58px;padding:4px 0;border:1px solid #d9c5b4;background:transparent;color:#4a3b34;cursor:pointer}
.w-venue .sp-days small{font:500 8.5px Inter;letter-spacing:.12em;text-transform:uppercase;color:#9a8174}.w-venue .sp-days b{font:600 21px/1 'Cormorant Garamond'}
.w-venue .sp-days button[aria-pressed=true]{background:#4a3b34;border-color:#4a3b34;color:#fffaf4}.w-venue .sp-days button[aria-pressed=true] small{color:#d8c4b5}
.w-venue .sp-times{display:flex;flex-wrap:wrap;gap:6px}
.w-venue .sp-times button{height:42px;padding:0 14px;border:1px solid #cdb6a3;background:#fff;color:#4a3b34;font:500 12px Inter;cursor:pointer}
.w-venue .sp-times button:disabled{text-decoration:line-through;color:#c3b2a6;border-color:#eadfd4;cursor:not-allowed;background:transparent}
.w-venue .sp-times button[aria-pressed=true]{background:#9c6b5a;border-color:#9c6b5a;color:#fff}
.w-venue .sp-ok{margin-top:10px;font:500 16px/1.35 'Cormorant Garamond'}.w-venue .sp-ok:empty{display:none}
.w-venue .sp-ok em,.w-venue .demo{display:block;margin-top:4px;font:500 10px Inter;letter-spacing:.14em;text-transform:uppercase;color:#a0522d;font-style:normal}
.w-venue .gf{display:flex;gap:8px;flex-wrap:wrap}.w-venue .gf input{flex:1 1 200px;height:44px;padding:0 12px;border:1px solid #cdb6a3;background:#fff;font:500 18px 'Cormorant Garamond';color:#4a3b34;min-width:0}
.w-venue .acts{display:flex;gap:20px;margin:0 0 16px}
.w-venue .ib{background:#fff;border:1px solid #e2d6ca;box-shadow:0 22px 50px rgba(74,59,52,.12);font:400 13px/1.5 Inter,sans-serif;color:#2b2522}
.w-venue .ib-bar{display:flex;justify-content:space-between;padding:8px 14px;background:#f6f1ec;border-bottom:1px solid #eee4da;font:500 10px Inter;letter-spacing:.14em;text-transform:uppercase;color:#8a7a70}
.w-venue .ib-h{display:flex;gap:12px;align-items:center;padding:14px 16px 10px}
.w-venue .ib-m{flex:none;width:36px;height:36px;border-radius:50%;background:#4a3b34;color:#fffaf4;display:flex;align-items:center;justify-content:center;font:400 22px/1 'Pinyon Script'}
.w-venue .ib-f{margin:0;font-size:12.5px;color:#6b5f58}.w-venue .ib-f b{color:#2b2522;font-weight:600}
.w-venue .ib-s{margin:2px 0 0;font-weight:600;font-size:14px;color:#2b2522}
.w-venue .ib-b{padding:0 16px 16px 64px}
.w-venue .ib-tag{display:flex;gap:10px;align-items:center;margin:0 0 10px;font-size:11px}
.w-venue .ib-tag b{padding:3px 8px;border-radius:3px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;font-size:10px;background:#efe6dc;color:#4a3b34}
.w-venue .ib[data-tier=hot] .ib-tag b{background:#a0522d;color:#fff}.w-venue .ib[data-tier=warm] .ib-tag b{background:#d9b99b;color:#3b2a20}
.w-venue .ib-tag span{color:#6b5f58}
.w-venue .ib dl{display:grid;grid-template-columns:auto 1fr;gap:3px 16px;margin:0 0 10px}.w-venue .ib dt{color:#8a7a70}.w-venue .ib dd{margin:0;color:#2b2522}
.w-venue .ib-r{margin:0 0 8px;color:#6b5f58;font-size:12px}.w-venue .ib-n{margin:0;padding-top:8px;border-top:1px solid #f0e8e0}
.w-venue .vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@media(max-width:1000px){.w-venue>.hd nav{display:none}.w-venue .in{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}}
@media(max-width:1000px) and (min-width:761px){.w-venue .in{grid-template-areas:"hall form" "mail mail"}}
@media(max-width:760px){.w-venue>.hd{grid-template-columns:1fr;justify-items:center;padding-bottom:10px}.w-venue>.hd .lg{grid-column:1}.w-venue>.hd .lg svg{height:42px}
 .w-venue .in{grid-template-columns:minmax(0,1fr);grid-template-areas:"hall" "form" "mail";padding:0 14px 20px;gap:18px}
 .w-venue .hall{min-height:0;height:430px;border-radius:50% 50% 4px 4px/18% 18% 4px 4px}
 .w-venue .cap{font-size:16.5px;bottom:10px;padding:0 14px}.w-venue .cap b{font-size:23px}.w-venue .mode{bottom:72px}
 .w-venue h4{font-size:38px}.w-venue .qb{padding-left:0}.w-venue .qh{grid-template-columns:24px minmax(0,1fr) auto}
 .w-venue .q[data-s=done] .qh .a::after{display:block;margin:2px 0 0}
 .w-venue .opts button{flex:1 1 calc(50% - 6px)}.w-venue .fld{grid-template-columns:1fr}.w-venue .w-k{display:none}
 .w-venue .sp-days{grid-template-columns:repeat(4,minmax(0,1fr))}.w-venue .sc{grid-template-columns:96px minmax(0,1fr);gap:14px}.w-venue .dial{width:96px;height:96px}.w-venue .dial b{font-size:36px}.w-venue .tier{font-size:34px}
 .w-venue .ib-b{padding-left:16px}}`,
  mount(root, c) {
    const reduce = c.reduce || reduceQ();
    root.insertAdjacentHTML('beforeend', `<header class="hd" data-hd><nav aria-hidden="true"><span>The Estate</span><span>Weddings</span></nav><span class="lg" data-logo>${LG_venue}</span><nav class="r" aria-hidden="true"><span>Gatherings</span><span>Visit</span></nav></header>
<div class="in">${LEFT}<div class="form"><p class="kick">Inquiry · about two minutes</p><h4>Your day, <span>at Willowmere</span></h4>
<div class="prog" aria-hidden="true"><span class="bar"><i></i></span><span class="n"></span></div><ol class="qs" aria-label="Inquiry questions"></ol><div class="res" hidden></div><span class="vh" role="status"></span></div><div class="mail" hidden></div></div>`);
    const a = {}, qs = $(root, '.qs'), res = $(root, '.res'), status = $(root, '.vh'), cap = $(root, '.cap'), modeG = $(root, '.mode');
    let open = 'occ', mode = 'rec', userMode = false, view = null, dead = false, gDraft = Q.find(q => q.k === 'g').v0;
    roving(modeG);

    /* ---------- the hall: chairs and tables follow the answers ---------- */
    const guests = () => a.g ?? gDraft;
    function sync() {
      const wed = a.occ !== 'corp' && a.occ !== 'party', cerOK = !a.occ || (a.occ === 'wed' && a.fmt !== 'rec'), recOK = a.fmt !== 'cer';
      if (!userMode || !(mode === 'cer' ? cerOK : recOK)) mode = a.fmt === 'cer' || a.fmt === 'both' ? 'cer' : 'rec';
      if (mode === 'cer' && !cerOK) mode = 'rec'; if (mode === 'rec' && !recOK) mode = 'cer';
      modeG.querySelectorAll('button').forEach(b => { const m = b.dataset.m; b.disabled = m === 'cer' ? !cerOK : !recOK; b.setAttribute('aria-pressed', m === mode); });
      const n = guests(), p = plan(mode, n, wed && a.occ === 'wed' || !a.occ), capN = mode === 'cer' ? CAP_CER : CAP_DIN;
      const over = n > capN ? `<em>${n - capN} more than the hall seats ${mode === 'cer' ? 'for a ceremony' : 'for dinner'}</em>` : '';
      cap.innerHTML = mode === 'cer' ? `<b>${n}</b> guests in ${p.rows} rows, an aisle down the middle${over}`
        : `<b>${n}</b> guests at ${p.tables} round${p.tables === 1 ? '' : 's'} of eight${p.head ? ' and a head table' : ''}${over}`;
      view && view.set(mode, p);
    }
    modeG.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; mode = b.dataset.m; userMode = true; sync(); });

    /* ---------- the form: one page; answered questions fold to a line, the next opens below ---------- */
    function render(focus) {
      prune(Q, a);
      const L = live(Q, a), nDone = L.filter(q => isDone(q, a)).length;
      $(root, '.prog i').style.width = (nDone / L.length * 100) + '%';
      $(root, '.prog .n').textContent = `${nDone} of ${L.length} answered`;
      qs.innerHTML = L.map((q, i) => {
        const s = q.k === open ? 'open' : isDone(q, a) ? 'done' : 'todo', head = `<span class="no">${ROMAN[i]}.</span><span class="t">${esc(lab(q, a))}</span><span class="a">${s === 'done' ? esc(shortAns(q, a)) : ''}</span>`;
        return `<li class="q" data-k="${q.k}" data-s="${s}">${s === 'done' ? `<button type="button" class="qh" aria-label="${esc(lab(q, a))}: ${esc(shortAns(q, a))}. Change">${head}</button>` : `<div class="qh" ${s === 'open' ? `id="vq-${q.k}"` : ''}>${head}</div>`}${s === 'open' ? body(q, i) : ''}</li>`;
      }).join('');
      const ob = $(qs, '.qb');
      if (ob) { ob.querySelectorAll('.opts').forEach(o => roving(o)); wire(ob); if (focus) (ob.querySelector('[aria-pressed=true]') || ob.querySelector('button,input')).focus({ preventScroll: true }); }
      sync();
    }
    function body(q, i) {
      const L = live(Q, a), last = i === L.length - 1, back = i ? `<button type="button" class="back">Back</button>` : '';
      const btns = (list, v) => list.map(([k, t, s]) => `<button type="button" data-v="${k}" aria-pressed="${v === k}">${esc(t)}${s ? `<small>${esc(s)}</small>` : ''}</button>`).join('');
      const hint = q.hint ? `<p class="hint">${esc(q.hint(a))}</p>` : '';
      if (q.type === 'one') return `<div class="qb">${hint}<div class="opts" role="group" aria-labelledby="vq-${q.k}">${btns(opts(q, a), a[q.k])}</div>${back ? `<div class="nav">${back}<span class="w-k" aria-hidden="true">Arrow keys move · Enter chooses</span></div>` : ''}</div>`;
      if (q.type === 'pair') { const v = a[q.k] || {}; return `<div class="qb">${q.rows.map(([sk, t, list]) => `<p class="sub" id="vq-${q.k}-${sk}">${t}</p><div class="opts" data-sk="${sk}" role="group" aria-labelledby="vq-${q.k}-${sk}">${btns(list, v[sk])}</div>`).join('')}<div class="nav">${back}</div></div>`; }
      if (q.type === 'range') return `<div class="qb"><div class="rngw"><output>${guests()}</output><input type="range" min="${q.min}" max="${q.max}" step="${q.step}" value="${guests()}" aria-labelledby="vq-${q.k}"></div><div class="nav"><button type="button" class="go">Continue</button>${back}<span class="w-k" aria-hidden="true">Watch the hall fill</span></div></div>`;
      const f = q.f(a), v = a[q.k] || {};
      return `<div class="qb"><div class="fld">${f.map(([fk, t, ph, ty], j) => `<label class="${f.length === 3 && j === 2 || f.length === 2 ? 'full' : ''}">${t}<input data-f="${fk}" type="${ty || 'text'}" autocomplete="off" value="${esc(v[fk] ?? ph)}"></label>`).join('')}</div><div class="nav"><button type="button" class="go">${last ? 'See our fit' : 'Continue'}</button>${back}</div></div>`;
    }
    function advance() { const L = live(Q, a), i = L.findIndex(q => q.k === open), nx = L.slice(i + 1).find(q => !isDone(q, a)) || L.find(q => !isDone(q, a));
      if (nx) { open = nx.k; render(true); status.textContent = lab(nx, a); } else finish(); }
    function wire(ob) {
      const q = Q.find(x => x.k === open);
      ob.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return;
        if (b.classList.contains('back')) { const L = live(Q, a), i = L.findIndex(x => x.k === open); open = L[i - 1].k; render(true); return; }
        if (b.classList.contains('go')) { if (q.type === 'range') a.g = +ob.querySelector('input').value;
          if (q.type === 'fields') { const o = {}; ob.querySelectorAll('input').forEach(x => o[x.dataset.f] = x.value.trim()); a[q.k] = o; if (!isDone(q, a)) { ob.querySelector('input').focus(); return; } }
          advance(); return; }
        if (!b.dataset.v) return;
        if (q.type === 'pair') { const sk = b.closest('.opts').dataset.sk; a[q.k] = { ...(a[q.k] || {}), [sk]: b.dataset.v };
          b.closest('.opts').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
          if (isDone(q, a)) { const k0 = open; setTimeout(() => open === k0 && advance(), reduce ? 0 : 260); } else { const n = ob.querySelector('.opts:not([data-sk=' + sk + ']) button'); n && n.focus(); } return; }
        a[q.k] = b.dataset.v; b.closest('.opts').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); sync();
        const k0 = open; setTimeout(() => open === k0 && advance(), reduce ? 0 : 260); });
      const rg = ob.querySelector('input[type=range]');
      if (rg) { const o = ob.querySelector('output'); rg.addEventListener('input', () => { gDraft = +rg.value; o.textContent = gDraft; if (a.g !== undefined) a.g = gDraft; sync(); }); }
      ob.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.tagName === 'INPUT') { e.preventDefault(); ob.querySelector('.go').click(); } });
    }
    qs.addEventListener('click', e => { const h = e.target.closest('button.qh'); if (!h) return; open = h.closest('.q').dataset.k; res.hidden = true; $(root, '.mail').hidden = true; qs.hidden = false; $(root, '.prog').hidden = false; render(true); });

    /* ---------- the result ---------- */
    function finish() {
      const S = score(a), t = tierOf(S.score), wed = a.occ === 'wed', ct = a.ct || {};
      const who = wed ? `${ct.n1} & ${ct.n2}` : a.occ === 'corp' ? `${ct.n1}, ${ct.co}` : ct.n1;
      const ev = wed ? { both: 'Wedding: ceremony and reception', rec: 'Wedding reception', cer: 'Wedding ceremony' }[a.fmt] : a.occ === 'corp' ? ({ holiday: 'Holiday party', retreat: 'Company retreat', gala: 'Gala dinner' }[a.kind]) : 'Milestone party';
      const head = { hot: ['A lovely fit', 'Come and see the Orangery'], warm: ['Worth a conversation', 'Let us send the details'], cold: ['Not quite us', "We'd rather point you somewhere better"] }[t];
      const R = 2 * Math.PI * 52, arc = `<svg viewBox="0 0 118 118" aria-hidden="true"><circle cx="59" cy="59" r="52" fill="none" stroke="#e3d5c8" stroke-width="2"/><circle cx="59" cy="59" r="52" fill="none" stroke="#9c6b5a" stroke-width="3" stroke-linecap="round" stroke-dasharray="${R}" stroke-dashoffset="${R}" transform="rotate(-90 59 59)"/></svg>`;
      let nextHtml;
      if (t === 'hot') nextHtml = `<h5>Book a private tour</h5><p>Walk the Orangery and the lawn with our events lead. About 45 minutes.</p><div class="pick"></div>`;
      else if (t === 'warm') nextHtml = `<h5>Get our pricing guide</h5><p>Dates, minimums by season and three sample weekends, as a PDF.</p><form class="gf"><input type="email" aria-label="Email for the pricing guide" value="${esc(ct.em || '')}"><button class="btn" type="submit">Send the guide</button></form><span class="demo" hidden>Demo: nothing was sent.</span>`;
      else nextHtml = `<h5>A kind word, and two better rooms</h5><p>${a.g > 200 ? `For ${a.g} guests you need a larger hall. We'll send two estates nearby we trust with crowds that size.` : `Willowmere may not suit this one. We'll send two venues nearby that fit your plans and budget better.`}</p><form class="gf"><input type="email" aria-label="Email for our seasonal letter" value="${esc(ct.em || '')}"><button class="btn" type="submit">Send the list and our letter</button></form><span class="demo" hidden>Demo: nothing was sent.</span>`;
      const fields = [['Event', ev], [wed ? 'Couple' : 'Contact', who], ['Guests', a.g + (a.g > CAP_DIN ? ' (over dinner capacity)' : '')], ['When', shortAns(Q.find(q => q.k === 'when'), a)], ['Venue budget', BUD[a.bud][0]], ['Bar', a.bar && { open: 'Full open bar', bw: 'Beer and wine', dry: 'Dry' }[a.bar]], ['Deciding', shortAns(Q.find(q => q.k === 'who'), a)], ['Email', ct.em]];
      const nextLine = { hot: 'Tour invitation sent. Confirm a time and send the welcome packet.', warm: 'Pricing guide sent. Follow up in three days.', cold: 'Referral list and seasonal letter sent. No follow-up needed.' }[t];
      const mail = () => inbox({ from: 'Willowmere inquiry form', to: 'Events team', subject: `${S.score >= 75 ? 'Hot' : S.score >= 50 ? 'Warm' : 'Not a fit'}: ${ev}, ${a.g} guests, ${{ sat: 'Saturday', fs: 'Fri or Sun', wk: 'weekday' }[a.when.d]}`, tier: t, score: S.score, fields, reasons: [...S.plus.slice(0, 2), ...S.minus.slice(0, 2)], next: nextLine, mark: 'W' });
      res.innerHTML = `<div class="sc"><div class="dial">${arc}<b>0<small>Fit score</small></b></div><div><p class="tier">${head[0]}</p><p class="tl">${{ hot: 'Hot lead', warm: 'Warm lead', cold: 'Not a fit' }[t]} · ${head[1]}</p></div></div>
<ul class="why">${S.plus.map(x => `<li>${esc(x)}</li>`).join('')}${S.minus.map(x => `<li class="m">${esc(x)}</li>`).join('')}</ul>
<div class="nx">${nextHtml}</div><div class="acts"><button type="button" class="lnk edit">Change answers</button><button type="button" class="lnk again">Start over</button></div>`;
      const mailEl = $(root, '.mail'); mailEl.innerHTML = mail(); mailEl.hidden = false;
      qs.hidden = true; $(root, '.prog').hidden = true; res.hidden = false;
      const dial = res.querySelector('.dial circle:last-child'), num = res.querySelector('.dial b');
      const end = R * (1 - S.score / 100);
      if (reduce) { dial.style.strokeDashoffset = end; num.firstChild.textContent = S.score; }
      else { const t0 = performance.now(); const st = now => { if (dead) return; const k = Math.min(1, (now - t0) / 1100), e = 1 - Math.pow(1 - k, 3); dial.style.strokeDashoffset = R - (R - end) * e; num.firstChild.textContent = Math.round(S.score * e); if (k < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); }
      if (t === 'hot') slotPicker(res.querySelector('.pick'), { days: openDays({ days: [3, 4, 5, 6, 0], times: ['10:00 AM', '11:30 AM', '2:00 PM', '4:00 PM'], count: 8, seed: 3 }), title: 'Choose a tour time', cta: 'is held for you.',
        onPick: (d, tm) => { mailEl.innerHTML = inbox({ from: 'Willowmere inquiry form', to: 'Events team', subject: `Hot: tour booked for ${longDay(d.date)}, ${tm}`, tier: t, score: S.score, fields, reasons: [...S.plus.slice(0, 2), ...S.minus.slice(0, 2)], next: `Tour booked: ${longDay(d.date)} at ${tm}. Send the welcome packet.`, mark: 'W' }); } });
      res.querySelectorAll('form').forEach(f => f.addEventListener('submit', e => { e.preventDefault(); const b = f.querySelector('button'); b.textContent = 'Sent'; b.disabled = true; f.nextElementSibling.hidden = false; }));
      res.querySelector('.edit').addEventListener('click', () => { open = live(Q, a)[0].k; res.hidden = true; mailEl.hidden = true; qs.hidden = false; $(root, '.prog').hidden = false; render(true); });
      res.querySelector('.again').addEventListener('click', () => { for (const k in a) delete a[k]; gDraft = 120; userMode = false; open = 'occ'; res.hidden = true; mailEl.hidden = true; qs.hidden = false; $(root, '.prog').hidden = false; render(true); });
      status.textContent = `Fit score ${S.score} of 100. ${head[0]}.`;
      res.querySelector('.tier').setAttribute('tabindex', '-1'); res.querySelector('.tier').focus({ preventScroll: true });
      c.tryIt('Lead qualifier');
    }

    render(false);
    const host = $(root, '.cv'), hall = $(root, '.hall');
    const fallback = () => { if (dead || host.querySelector('.fallback')) return; view = flat(host); sync(); };
    if (!hasGL()) fallback(); else import('/vendor/three.module.min.js').then(THREE => {
      if (dead) return;
      try { view = build(THREE, host, hall, reduce); sync(); }
      catch (e) { view && view.dispose && view.dispose(); view = null; fallback(); }
    }).catch(fallback);
    return { destroy() { dead = true; view && view.dispose(); view = null; } };
  }
};

/* ---------- the model ---------- */
function build(THREE, host, hall, reduce) {
  const R = rnd(7), V3 = THREE.Vector3;
  let ready = false;
  const S = makeStudio(THREE, host, {
    reduce, bg: 0xebe2d6, exposure: 1.0, fov: 26,
    env: { room: [.85, .8, .74], floor: [.55, .48, .4], boxes: [{ p: [20, 30, 24], s: [30, 30], i: 2.2, c: [1, .97, .92] }, { p: [-30, 14, -10], s: [20, 16], i: 1.2 }] },
    envI: .55, hemi: [0xfff6ea, 0xb39c86, .95], key: { p: [16, 30, 20], i: 1.9, c: 0xfff1e0, box: 18, soft: 6 },
    contact: .32, view: { t: [0, -.2, .6], d: 52, p: .72, y: 1.0 }, yaw0: 0,
    onSize: () => ready && fit()
  });
  // keep the whole model in frame whatever the column's shape
  const fit = () => { const [W, H] = S.size2, a = W / H, vf = S.cam.fov * Math.PI / 180, hf = 2 * Math.atan(Math.tan(vf / 2) * a);
    const need = 14.6 / Math.sin(Math.min(vf, hf) / 2) * (W < 520 ? 1.04 : a < .8 ? .86 : a > 1.5 ? 1 : .92); S.setView({ d: need, t: [0, W < 520 ? -2.6 : -1.6, .6] }, true); };
  const { prod } = S;
  S.setContact(17, 12, 0, 0);

  /* textures */
  const oak = S.tex(1024, 1024, (g, w, h) => { g.fillStyle = '#c9a57c'; g.fillRect(0, 0, w, h);
    const rows = 32; for (let r = 0; r < rows; r++) { let x = -R() * 300; const y = r * h / rows; while (x < w) { const L = 180 + R() * 260, t = R();
      g.fillStyle = `rgb(${190 + t * 30 | 0},${150 + t * 26 | 0},${104 + t * 22 | 0})`; g.fillRect(x, y, L, h / rows);
      for (let i = 0; i < 6; i++) { g.strokeStyle = `rgba(120,84,50,${.06 + R() * .1})`; g.lineWidth = .6 + R(); g.beginPath(); const yy = y + R() * h / rows; g.moveTo(x, yy); g.bezierCurveTo(x + L * .3, yy + (R() - .5) * 4, x + L * .6, yy + (R() - .5) * 4, x + L, yy + (R() - .5) * 3); g.stroke(); }
      g.fillStyle = 'rgba(90,60,36,.45)'; g.fillRect(x, y, 1.4, h / rows); x += L; }
      g.fillStyle = 'rgba(90,60,36,.35)'; g.fillRect(0, y, w, 1.2); } }, { rep: true });
  oak.repeat.set(3, 1.8);
  const parq = S.tex(512, 512, (g, w, h) => { const n = 8, s = w / n; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const t = R(); g.fillStyle = `rgb(${118 + t * 18 | 0},${80 + t * 14 | 0},${52 + t * 10 | 0})`; g.fillRect(i * s, j * s, s, s);
    g.strokeStyle = 'rgba(40,24,14,.35)'; for (let k = 1; k < 4; k++) { g.beginPath(); if ((i + j) % 2) { g.moveTo(i * s + k * s / 4, j * s); g.lineTo(i * s + k * s / 4, j * s + s); } else { g.moveTo(i * s, j * s + k * s / 4); g.lineTo(i * s + s, j * s + k * s / 4); } g.stroke(); } g.strokeRect(i * s, j * s, s, s); } }, { rep: true });
  parq.repeat.set(2, 3);
  const plaster = S.tex(256, 256, (g, w, h) => { g.fillStyle = '#f4eee6'; g.fillRect(0, 0, w, h); for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(${R() > .5 ? '255,255,255' : '170,150,130'},${R() * .07})`; g.fillRect(R() * w, R() * h, 2, 2); } }, { rep: true });
  plaster.repeat.set(4, 1);

  const M = {
    wall: new THREE.MeshStandardMaterial({ map: plaster, roughness: .95 }),
    cut: new THREE.MeshStandardMaterial({ color: 0xe9dfd2, roughness: 1 }),
    floor: new THREE.MeshStandardMaterial({ map: oak, roughness: .55, envMapIntensity: .6 }),
    plinth: new THREE.MeshStandardMaterial({ color: 0xd8c9b8, roughness: .9 }),
    glass: new THREE.MeshStandardMaterial({ color: 0xdfe6dc, roughness: .15, metalness: 0, emissive: 0xe4eadf, emissiveIntensity: .35, envMapIntensity: 1.4 }),
    frame: new THREE.MeshStandardMaterial({ color: 0x5d6a5a, roughness: .55 }),
    beam: new THREE.MeshStandardMaterial({ color: 0x8a6446, roughness: .75 }),
    linen: new THREE.MeshStandardMaterial({ color: 0xfbf7f0, roughness: .88 }),
    chair: new THREE.MeshStandardMaterial({ color: 0xa47650, roughness: .55, envMapIntensity: .8 }),
    green: new THREE.MeshStandardMaterial({ color: 0x6c7b58, roughness: .9, flatShading: true }),
    bloom: new THREE.MeshStandardMaterial({ color: 0xf0d9cf, roughness: .8, flatShading: true }),
    runner: new THREE.MeshStandardMaterial({ color: 0xf2e9de, roughness: .95 }),
    parq: new THREE.MeshStandardMaterial({ map: parq, roughness: .45, envMapIntensity: .7 })
  };
  const mesh = (geo, mat, x = 0, y = 0, z = 0, cast = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; return m; };

  /* plinth and floor: an architect's model on the table */
  const HX = 12, HZ = 7, WH = 5.6, T = .32;
  prod.add(mesh(new THREE.BoxGeometry(HX * 2 + 1.6, .7, HZ * 2 + 1.6), M.plinth, 0, -.55, 0));
  prod.add(mesh(new THREE.BoxGeometry(HX * 2, .2, HZ * 2), M.floor, 0, -.1, 0, false));

  /* walls with tall arched windows, cut where the model is opened up */
  function wall(len, wins) {
    const sh = new THREE.Shape(); sh.moveTo(-len / 2, 0); sh.lineTo(len / 2, 0); sh.lineTo(len / 2, WH); sh.lineTo(-len / 2, WH); sh.closePath();
    const panes = [];
    for (const [cx, w, h] of wins) { const r = w / 2, hole = new THREE.Path(), y0 = .75, y1 = y0 + h - r;
      hole.moveTo(cx - r, y0); hole.lineTo(cx + r, y0); hole.lineTo(cx + r, y1); hole.absarc(cx, y1, r, 0, Math.PI, false); hole.lineTo(cx - r, y0); sh.holes.push(hole); panes.push([cx, w, h, y0, y1]); }
    const g = new THREE.ExtrudeGeometry(sh, { depth: T, bevelEnabled: false, curveSegments: 18 }); g.translate(0, 0, -T / 2);
    const grp = new THREE.Group(), m = mesh(g, [M.wall, M.cut], 0, 0, 0); grp.add(m);
    for (const [cx, w, h, y0, y1] of panes) {   // glass set back in the reveal, with a glazing bar grid
      const ps = new THREE.Shape(), r = w / 2; ps.moveTo(cx - r, y0); ps.lineTo(cx + r, y0); ps.lineTo(cx + r, y1); ps.absarc(cx, y1, r, 0, Math.PI, false); ps.closePath();
      const p = new THREE.Mesh(new THREE.ShapeGeometry(ps, 18), M.glass); p.position.z = -T * .2; grp.add(p);
      grp.add(mesh(new THREE.BoxGeometry(.05, h, .06), M.frame, cx, y0 + h / 2, -T * .15, false));
      for (let k = 1; k < 4; k++) { const yy = y0 + (y1 - y0) * k / 3.2; grp.add(mesh(new THREE.BoxGeometry(w, .05, .06), M.frame, cx, yy, -T * .15, false)); }
    }
    return grp;
  }
  const back = wall(HX * 2 + T, [-9.3, -5.6, -1.9, 1.9, 5.6, 9.3].map(x => [x, 1.7, 3.9])); back.position.set(0, 0, -HZ - T / 2); prod.add(back);
  const side = wall(HZ * 2, [[-3.9, 1.7, 3.9], [0, 2.4, 4.4], [3.9, 1.7, 3.9]]); side.rotation.y = Math.PI / 2; side.position.set(-HX - T / 2, 0, 0); prod.add(side);
  // timber: a wall plate on the two walls and slim trusses across the open room
  prod.add(mesh(new THREE.BoxGeometry(HX * 2 + T, .3, .5), M.beam, 0, WH + .15, -HZ - T / 2 + .05));
  prod.add(mesh(new THREE.BoxGeometry(.5, .3, HZ * 2), M.beam, -HX - T / 2 + .05, WH + .15, 0));

  /* chairs and rounds, as instances: up to 240 chairs and 24 tables */
  const merge = parts => { const pos = [], nor = []; for (const [g0, mtx] of parts) { const g = g0.toNonIndexed(); g0.dispose(); g.applyMatrix4(mtx); pos.push(...g.attributes.position.array); nor.push(...g.attributes.normal.array); g.dispose(); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); return g; };
  const at = (x, y, z, rx = 0) => new THREE.Matrix4().makeRotationX(rx).setPosition(x, y, z);
  // a cross-back chair, the sitter facing -z
  const chairG = merge([
    [new THREE.BoxGeometry(.44, .05, .42), at(0, .46, 0)],
    ...[[-.19, -.18], [.19, -.18], [-.19, .18], [.19, .18]].map(([x, z]) => [new THREE.BoxGeometry(.04, .46, .04), at(x, .23, z)]),
    [new THREE.BoxGeometry(.04, .5, .04), at(-.19, .72, .19, .06)], [new THREE.BoxGeometry(.04, .5, .04), at(.19, .72, .19, .06)],
    [new THREE.BoxGeometry(.42, .06, .035), at(0, .95, .205, .06)],
    [new THREE.BoxGeometry(.52, .035, .03), new THREE.Matrix4().makeRotationZ(.62).setPosition(0, .7, .2)], [new THREE.BoxGeometry(.52, .035, .03), new THREE.Matrix4().makeRotationZ(-.62).setPosition(0, .7, .2)]
  ]);
  const tableG = merge([[new THREE.CylinderGeometry(.84, .92, .76, 40, 1, true), at(0, .38, 0)], [new THREE.CylinderGeometry(.84, .84, .02, 40), at(0, .765, 0)]]);
  const pieceG = merge([[new THREE.IcosahedronGeometry(.2, 1), new THREE.Matrix4().makeScale(1.5, .6, 1.5).setPosition(0, .86, 0)], [new THREE.CylinderGeometry(.03, .04, .32, 8), at(.12, .93, -.06)], [new THREE.CylinderGeometry(.03, .04, .26, 8), at(-.14, .9, .05)]]);
  const NCH = CAP_CER, NT = TABLES.length;
  const chairs = new THREE.InstancedMesh(chairG, M.chair, NCH), tables = new THREE.InstancedMesh(tableG, M.linen, NT), pieces = new THREE.InstancedMesh(pieceG, M.green, NT);
  [chairs, tables, pieces].forEach(m => { m.castShadow = true; m.receiveShadow = true; m.frustumCulled = false; prod.add(m); });
  const zero = new THREE.Matrix4().makeScale(0, 0, 0);
  for (let i = 0; i < NCH; i++) chairs.setMatrixAt(i, zero); for (let i = 0; i < NT; i++) { tables.setMatrixAt(i, zero); pieces.setMatrixAt(i, zero); }

  /* the ceremony and reception props */
  const prop = (o, on = 0) => (o.userData = { v: on, to: on, s0: o.scale.clone() }, o.scale.multiplyScalar(Math.max(on, .0001)), prod.add(o), o);
  const dance = prop(mesh(new THREE.BoxGeometry(4.2, .03, 5.6), M.parq, -7.4, .015, 0, false));
  const headT = new THREE.Group(); headT.add(mesh(new THREE.BoxGeometry(.8, .76, 6.2), M.linen, 0, .38, 0)); headT.add(mesh(new THREE.BoxGeometry(.18, .14, 5.4), M.green, -.05, .83, 0));
  for (let i = 0; i < 9; i++) headT.add(mesh(new THREE.IcosahedronGeometry(.12, 0), i % 3 ? M.green : M.bloom, -.05 + (R() - .5) * .12, .9 + R() * .06, -2.7 + i * .67)); headT.position.set(-10.3, 0, 0); prop(headT);
  const runner = prop(mesh(new THREE.BoxGeometry(18.4, .01, 1.05), M.runner, -1.4, .01, 0, false));
  const arch = new THREE.Group(); { const tor = mesh(new THREE.TorusGeometry(1.5, .06, 8, 40, Math.PI), M.beam, 0, 1.9, 0); tor.rotation.y = Math.PI / 2; arch.add(tor);
    for (const s of [-1, 1]) arch.add(mesh(new THREE.CylinderGeometry(.06, .06, 1.9, 8), M.beam, 0, .95, s * 1.5));
    for (let i = 0; i < 26; i++) { const t = R() < .5 ? R() * .5 : 1 - R() * .3, a = Math.PI * t; arch.add(mesh(new THREE.IcosahedronGeometry(.14 + R() * .14, 0), R() < .3 ? M.bloom : M.green, (R() - .5) * .2, 1.9 + Math.sin(a) * 1.5 + (R() - .5) * .2, Math.cos(a) * 1.5 + (R() - .5) * .2)); }
    for (const s of [-1, 1]) for (let i = 0; i < 6; i++) arch.add(mesh(new THREE.IcosahedronGeometry(.16 + R() * .12, 0), R() < .35 ? M.bloom : M.green, (R() - .5) * .4, .15 + R() * .9, s * (1.5 + (R() - .3) * .3))); }
  arch.position.set(-10.4, 0, 0); prop(arch);
  // potted olives in the corners, always there
  for (const [x, z] of [[-11.1, -6.1], [11.1, -6.1]]) { const t = new THREE.Group(); t.add(mesh(new THREE.CylinderGeometry(.34, .26, .6, 16), M.cut, 0, .3, 0)); t.add(mesh(new THREE.CylinderGeometry(.04, .05, 1.2, 6), M.beam, 0, 1.1, 0));
    for (let i = 0; i < 7; i++) t.add(mesh(new THREE.IcosahedronGeometry(.36 + R() * .2, 0), M.green, (R() - .5) * .8, 1.8 + R() * .7, (R() - .5) * .8)); t.position.set(x, 0, z); prod.add(t); }

  /* motion: each chair eases from its old seat to its new one, lifting a little as it goes */
  const cur = Array.from({ length: NCH }, () => ({ x: 0, z: 0, r: 0, s: 0 })), anim = new Array(NCH).fill(null);
  const tb = Array.from({ length: NT }, () => ({ s: 0, a: null }));
  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), p3 = new V3(), s3 = new V3(), Y = new V3(0, 1, 0);
  const put = (i, x, y, z, r, s) => { q.setFromAxisAngle(Y, r); p3.set(x, y, z); s3.setScalar(Math.max(s, 1e-4)); m4.compose(p3, q, s3); chairs.setMatrixAt(i, m4); };
  const putT = (i, s, y) => { const [x, z] = TABLES[i]; q.identity(); p3.set(x, y, z); s3.setScalar(Math.max(s, 1e-4)); m4.compose(p3, q, s3); tables.setMatrixAt(i, m4); pieces.setMatrixAt(i, m4); };
  const wrap = d => Math.atan2(Math.sin(d), Math.cos(d));
  let lastMode = null;
  function set(mode, P) {
    const now = performance.now() / 1000, switching = lastMode && lastMode !== mode; lastMode = mode;
    let born = 0;
    for (let i = 0; i < NCH; i++) {
      const s = P.seats[i], c = cur[i];
      if (s) { const to = { x: s[0], z: s[1], r: s[2], s: 1 }, appear = c.s < .5;
        if (appear) { c.x = to.x; c.z = to.z; c.r = to.r; }
        if (reduce) { Object.assign(c, to); anim[i] = null; put(i, c.x, 0, c.z, c.r, 1); continue; }
        if (!appear && Math.abs(c.x - to.x) + Math.abs(c.z - to.z) + Math.abs(wrap(to.r - c.r)) < .01) continue;
        anim[i] = { f: { ...c }, to, t0: now + (appear ? Math.min(born++ * .018, .7) : switching ? (s[0] + 12) * .045 + R() * .12 : 0), d: appear ? .55 : switching ? 1.1 : .5, kind: appear ? 'in' : 'move' };
      } else if (c.s > 0) { if (reduce) { c.s = 0; chairs.setMatrixAt(i, zero); anim[i] = null; continue; } anim[i] = { f: { ...c }, to: { ...c, s: 0 }, t0: now, d: .35, kind: 'out' }; }
    }
    for (let i = 0; i < NT; i++) { const on = i < P.tables ? 1 : 0; if (tb[i].s === on && !tb[i].a) continue; if (reduce) { tb[i].s = on; tb[i].a = null; putT(i, on, 0); continue; } tb[i].a = { f: tb[i].s, to: on, t0: now + (on ? i * .03 : 0), d: on ? .6 : .35 }; }
    const vis = { dance: mode === 'rec', headT: mode === 'rec' && P.head, runner: mode === 'cer', arch: mode === 'cer' };
    for (const [o, on] of [[dance, vis.dance], [headT, vis.headT], [runner, vis.runner], [arch, vis.arch]]) { o.userData.to = on ? 1 : 0; if (reduce) o.userData.v = o.userData.to; }
    chairs.instanceMatrix.needsUpdate = true; tables.instanceMatrix.needsUpdate = true; pieces.instanceMatrix.needsUpdate = true;
    S.kick();
  }
  let pt = performance.now() / 1000;
  S.onFrame(now => {
    let busy = false; const dt = Math.min(.05, now - pt); pt = now;
    for (let i = 0; i < NCH; i++) { const A = anim[i]; if (!A) continue; busy = true; const k = Math.max(0, Math.min(1, (now - A.t0) / A.d)), e = ease3(k), c = cur[i];
      c.x = A.f.x + (A.to.x - A.f.x) * e; c.z = A.f.z + (A.to.z - A.f.z) * e; c.r = A.f.r + wrap(A.to.r - A.f.r) * e; c.s = A.f.s + (A.to.s - A.f.s) * e;
      const y = A.kind === 'move' ? Math.sin(Math.PI * e) * .45 : A.kind === 'in' ? (1 - e) * .9 : 0;
      put(i, c.x, y, c.z, c.r, A.kind === 'in' ? Math.min(1, e * 1.6) : c.s); if (k >= 1) { anim[i] = null; if (A.kind === 'out') chairs.setMatrixAt(i, zero); } }
    for (let i = 0; i < NT; i++) { const A = tb[i].a; if (!A) continue; busy = true; const k = Math.max(0, Math.min(1, (now - A.t0) / A.d)), e = ease3(k); tb[i].s = A.f + (A.to - A.f) * e;
      putT(i, tb[i].s, A.to ? (1 - e) * .8 : 0); if (k >= 1) { tb[i].a = null; if (!A.to) { tables.setMatrixAt(i, zero); pieces.setMatrixAt(i, zero); } } }
    for (const o of [dance, headT, runner, arch]) { const u = o.userData; if (Math.abs(u.to - u.v) > .002) { u.v += (u.to - u.v) * (1 - Math.exp(-dt * 7)); busy = true; } else u.v = u.to;
      o.scale.copy(u.s0).multiplyScalar(Math.max(u.v, 1e-4)); o.visible = u.v > .003; }
    if (busy) { chairs.instanceMatrix.needsUpdate = true; tables.instanceMatrix.needsUpdate = true; pieces.instanceMatrix.needsUpdate = true; }
    return busy;
  });
  ready = true; fit();
  return { set, dispose() { S.dispose(); } };
}

/* ---------- no WebGL: the floor plan, drawn ---------- */
function flat(host) {
  let st = null;
  const f = flat2d(host, (g, w, h) => {
    if (!st) return; const s = Math.min((w - 40) / 25, (h - 60) / 15); if (s <= 0) return; const ox = w / 2, oy = h / 2 + 10, X = x => ox + x * s, Z = z => oy + z * s;
    g.fillStyle = '#c9a57c'; g.fillRect(X(-12), Z(-7), 24 * s, 14 * s); g.strokeStyle = '#4a3b34'; g.lineWidth = 3; g.beginPath(); g.moveTo(X(12), Z(-7)); g.lineTo(X(-12), Z(-7)); g.lineTo(X(-12), Z(7)); g.stroke();
    if (st.mode === 'rec') { g.fillStyle = '#7a5236'; g.fillRect(X(-9.5), Z(-2.8), 4.2 * s, 5.6 * s); if (st.P.head) { g.fillStyle = '#fbf7f0'; g.fillRect(X(-10.7), Z(-3.1), .8 * s, 6.2 * s); }
      for (let i = 0; i < st.P.tables; i++) { const [x, z] = TABLES[i]; g.fillStyle = '#fbf7f0'; g.beginPath(); g.arc(X(x), Z(z), .88 * s, 0, 7); g.fill(); } }
    else { g.fillStyle = '#f2e9de'; g.fillRect(X(-10), Z(-.5), 18 * s, s); }
    g.fillStyle = '#8a5f3c'; for (const [x, z] of st.P.seats) g.fillRect(X(x) - .2 * s, Z(z) - .2 * s, .4 * s, .4 * s);
  });
  return { set(mode, P) { st = { mode, P }; f.redraw(); }, dispose() { f.dispose(); } };
}
