// Flagship: Savings calculator × Sunward Solar. A sun study on a site model: the house sits on a round lawn under the
// day's sun path; panels go up on the roof as the system grows, and the sun can be scrubbed across the sky by time and season.
// The yearly numbers come from the same geometry: every roof slot is integrated over three days of sun, trees and all.
const $ = (r, s) => r.querySelector(s);
const hasGL = () => { try { const t = document.createElement('canvas'); return !!(t.getContext('webgl2') || t.getContext('webgl')); } catch (e) { return false; } };
const reduceQ = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const D2R = Math.PI / 180;

/* ---------- sample rates (all shown on the page as samples) ---------- */
const RATE = .16, PRICE_W = 2.6, ESC = .03, DEGRADE = .005, PANEL_KW = .4, LOSS = .86, TARGET_YIELD = 1350;
const LAT = 40 * D2R;  // a mid-latitude site; only the shape of the sun's path depends on it
const SEASONS = { summer: { n: 'Summer', d: 23.44, day: 'Jun 21' }, equinox: { n: 'Spring & fall', d: 0, day: 'Mar 20' }, winter: { n: 'Winter', d: -23.44, day: 'Dec 21' } };
const FACES = { S: ['South', 180], W: ['West', 270], E: ['East', 90], N: ['North', 0] };
const SHADES = { none: 'None', some: 'Some trees', heavy: 'Heavy shade' };
const ARROW = a => `<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.6" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".45"/><path d="M8 3.2L10.4 9.6L8 8.4L5.6 9.6Z" fill="currentColor" transform="rotate(${a} 8 8)"/></svg>`;

/* ---------- the site model, in meters: house 13 × 9, pitch 32°, the panel roof faces +z (toward the camera) ---------- */
const HW = 13, HD = 9, WALL = 3.1, PITCH = 32 * D2R, OVER = .45, BASE = .3;
const RIDGE = BASE + WALL + HD / 2 * Math.tan(PITCH);
const SLOPE = (HD / 2 + OVER) / Math.cos(PITCH);
const EAVE = [0, BASE + WALL - OVER * Math.tan(PITCH), HD / 2 + OVER];
const RN = [0, Math.cos(PITCH), Math.sin(PITCH)], RV = [0, Math.sin(PITCH), -Math.cos(PITCH)];  // roof normal, up-slope
const PLINTH = 18, DOME = 16.5;
// 36 slots, 3 rows × 12 portrait panels, filled from the middle of the roof outward
const PW = 1.02, PL = 1.72, COLS = 12, ROWS = 3;
const SLOTS = [];
for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
  const u = (c - (COLS - 1) / 2) * (PW + .03), v = .34 + PL / 2 + r * (PL + .03), n = .09 + .09;
  SLOTS.push({ r, c, u, v, p: [u, EAVE[1] + RV[1] * v + RN[1] * n, EAVE[2] + RV[2] * v + RN[2] * n], k: Math.abs(c - 5.5) + Math.abs(r - 1) * 1.7 });
}
SLOTS.sort((a, b) => a.k - b.k || a.r - b.r || a.c - b.c);
// tree crowns as spheres: the same list draws the trees and casts their shade in the yield math
const TREES = {
  maple: { at: [-10.6, 6.6], crowns: [[0, 6.9, 0, 3.1], [1.3, 5.7, 1.1, 2.3], [-1.2, 5.5, -.9, 2.2], [.4, 8.4, -.5, 2.0]], trunk: 4.6 },
  pineR: { at: [12.4, 2.2], cone: [[2.5, 2.6, 3.4], [5.2, 2.0, 3.0], [7.6, 1.45, 2.6], [9.6, .85, 2.1]], trunk: 2.2 },
  pineL: { at: [-6.8, 11.4], cone: [[2.5, 2.4, 3.2], [5.0, 1.9, 2.9], [7.3, 1.35, 2.5], [9.2, .8, 2.0]], trunk: 2.1 }
};
const SHADE_TREES = { none: [], some: ['maple'], heavy: ['maple', 'pineR', 'pineL'] };
function crownsOf(names) {
  const out = [];
  for (const k of names) { const T = TREES[k];
    if (T.crowns) T.crowns.forEach(([x, y, z, r]) => out.push([T.at[0] + x, y, T.at[1] + z, r]));
    else T.cone.forEach(([y, r, h]) => out.push([T.at[0], y + h * .18, T.at[1], r * .92])); }
  return out;
}

/* ---------- the sun ---------- */
// solar time on a given declination; t runs 0..1 from just after sunrise to just before sunset
function sunAt(season, t) {
  const d = SEASONS[season].d * D2R, H0 = Math.acos(-Math.tan(LAT) * Math.tan(d)), H = (-1 + 2 * (.035 + t * .93)) * H0;
  const sa = Math.sin(LAT) * Math.sin(d) + Math.cos(LAT) * Math.cos(d) * Math.cos(H), alt = Math.asin(sa);
  let ca = (Math.sin(d) - sa * Math.sin(LAT)) / (Math.cos(alt) * Math.cos(LAT)); ca = Math.max(-1, Math.min(1, ca));
  const az = H < 0 ? Math.acos(ca) : 2 * Math.PI - Math.acos(ca);
  return { alt, az, hours: 12 + H / D2R / 15 };
}
// compass (north −z, east +x) → model: the model is turned so the panel roof always faces the camera
function sunVec(s, faceDeg, out = [0, 0, 0]) {
  const x = Math.sin(s.az) * Math.cos(s.alt), y = Math.sin(s.alt), z = -Math.cos(s.az) * Math.cos(s.alt), th = (faceDeg - 180) * D2R;
  out[0] = x * Math.cos(th) + z * Math.sin(th); out[1] = y; out[2] = -x * Math.sin(th) + z * Math.cos(th); return out;
}
const clock = h => { const m = Math.round(h * 60 / 10) * 10, hh = Math.floor(m / 60) % 24, mm = m % 60; return `${(hh + 11) % 12 + 1}:${String(mm).padStart(2, '0')} ${hh < 12 ? 'am' : 'pm'}`; };
// clear-sky plane-of-array irradiance (W/m²) on the roof for one slot; shaded slots keep only the sky's diffuse light
function poa(s, v, p, crowns) {
  if (s.alt <= .01) return 0;
  const am = 1 / Math.max(.05, Math.sin(s.alt)), dni = 1000 * Math.pow(.7, Math.pow(am, .678)), cosi = v[0] * RN[0] + v[1] * RN[1] + v[2] * RN[2];
  let direct = cosi > 0 ? dni * cosi : 0;
  if (direct > 0) for (const [cx, cy, cz, r] of crowns) {  // ray from the panel toward the sun against each crown sphere
    const ox = p[0] - cx, oy = p[1] - cy, oz = p[2] - cz, b = ox * v[0] + oy * v[1] + oz * v[2], c = ox * ox + oy * oy + oz * oz - r * r;
    if (b * b - c > 0 && -b - Math.sqrt(b * b - c) > 0) { direct *= .15; break; }
  }
  return direct + dni * .1 * (1 + Math.cos(PITCH)) / 2;
}
// yearly kWh per kW for every slot, for one roof direction and shade level (three days stand in for the year)
const yieldCache = new Map(); let NORM = 0;
function slotYields(face, shade) {
  const key = face + shade; if (yieldCache.has(key)) return yieldCache.get(key);
  const crowns = crownsOf(SHADE_TREES[shade]), v = [0, 0, 0], N = 40, out = new Float64Array(SLOTS.length);
  const days = { summer: 91, equinox: 183, winter: 91 };
  for (const se in days) { const d = SEASONS[se].d * D2R, H0 = Math.acos(-Math.tan(LAT) * Math.tan(d)), dh = 2 * H0 / D2R / 15 / N;
    for (let i = 0; i < N; i++) { const s = sunAt(se, (i + .5) / N); sunVec(s, FACES[face][1], v);
      SLOTS.forEach((sl, j) => { out[j] += poa(s, v, sl.p, crowns) / 1000 * dh * days[se]; }); } }
  if (!NORM) { NORM = 1; const ref = slotYields('S', 'none'); NORM = TARGET_YIELD / ref[0]; yieldCache.clear(); }
  for (let j = 0; j < out.length; j++) out[j] *= NORM;
  yieldCache.set(key, out); return out;
}
function plan(st) {
  const Y = slotYields(st.face, st.shade), use = st.bill * 12 / RATE;
  let n = 0, prod = 0; while (n < SLOTS.length && (n < 6 || prod < use)) { prod += Y[n] * PANEL_KW; n++; }
  const kw = n * PANEL_KW, cost = kw * 1000 * PRICE_W, save1 = Math.round(Math.min(prod, use) * RATE / 10) * 10;
  const cum = []; let tot = 0, pay = null;
  for (let y = 0; y < 25; y++) { const s = save1 * Math.pow(1 + ESC, y) * Math.pow(1 - DEGRADE, y); if (pay === null && tot + s >= cost) pay = y + (cost - tot) / s; tot += s; cum.push(tot - cost); }
  return { n, kw, cost, save1, prod, use, cover: Math.min(1, prod / use), net: Math.round((tot - cost) / 100) * 100, pay, cum };
}
// output of the installed panels at one moment
function outputNow(st, n, s) {
  const crowns = crownsOf(SHADE_TREES[st.shade]), v = sunVec(s, FACES[st.face][1]);
  let w = 0; for (let j = 0; j < n; j++) w += poa(s, v, SLOTS[j].p, crowns); return w / 1000 * PANEL_KW * LOSS;
}

const LG_solar = /*logo:solar*/'<svg viewBox="-2 0 163.8 42" role="img" aria-label="Sunward Solar"><path d="M5 23.5A11 11 0 0 1 27 23.5Z" fill="#f6b324"/><path d="M1 23.5H31" stroke="#f6b324" stroke-width="1.6" stroke-linecap="round"/><path d="M3 27L11.2 27L8.3 40L-1 40ZM12.4 27L20.6 27L18.9 40L9.6 40ZM21.8 27L30 27L29.5 40L20.2 40Z" fill="currentColor"/><path d="M48.6 31.4q-3.1 0-5-1.3q-1.9-1.3-2.3-3.7l3.6-.9q.2 1.1.7 1.7q.5.6 1.3.9q.8.2 1.7.2q1.3 0 2-.4q.6-.5.6-1.2q0-.8-.6-1.1q-.6-.4-2-.7l-.8-.1q-1.7-.3-3-.9q-1.3-.5-2.1-1.5q-.8-.9-.8-2.5q0-2.3 1.6-3.5q1.7-1.2 4.4-1.2q2.6 0 4.3 1.1q1.7 1.2 2.2 3l-3.6 1.2q-.2-1.2-1-1.7q-.7-.5-1.9-.5q-1.1 0-1.7.4q-.6.4-.6 1q0 .8.7 1.1q.6.4 1.6.6l.9.1q1.7.4 3.2.9q1.4.5 2.2 1.4q.8 1 .8 2.6q0 2.4-1.7 3.7q-1.8 1.3-4.7 1.3m14.3-.2q-1.8 0-3.2-.8q-1.3-.8-2.1-2.3q-.7-1.4-.7-3.3v-9.2h3.9v8.9q0 1.7.9 2.6q.8.9 2.4.9q1.8 0 2.8-1.2q1-1.2 1-3.4v-7.8h3.9v15.4h-3.9v-2h-.5q-.4.8-1.4 1.5q-1 .7-3.1.7m15.7-.2h-3.9v-15.4h3.9v2h.5q.4-.8 1.4-1.5q1-.7 3.1-.7q1.8 0 3.2.8q1.3.8 2.1 2.3q.7 1.4.7 3.3v9.2h-3.9v-8.9q0-1.7-.9-2.6q-.8-.8-2.4-.8q-1.8 0-2.8 1.2q-1 1.1-1 3.3v7.8m21.5 0h-6.4l-2.2-15.4h3.9l1.3 12.8h.6l2-12.8h6.2l2 12.8h.6l1.3-12.8h3.9l-2.2 15.4h-6.4l-2-12.7h-.6l-2 12.7m20 .4q-1.6 0-2.9-.5q-1.3-.6-2.1-1.7q-.8-1.1-.8-2.7q0-1.6.8-2.6q.8-1.1 2.1-1.7q1.4-.5 3.1-.5h4.2v-.9q0-1.1-.7-1.8q-.7-.6-2.1-.6q-1.5 0-2.2.6q-.7.7-.9 1.7l-3.6-1.2q.3-1.1 1.2-2.1q.8-1 2.2-1.6q1.3-.6 3.3-.6q3.1 0 4.8 1.5q1.8 1.5 1.8 4.4v5.7q0 1 .9 1h1.2v3.2h-2.6q-1.2 0-1.9-.6q-.7-.5-.7-1.4v-.1h-.6q-.2.4-.6 1q-.4.6-1.4 1.1q-.9.4-2.5.4m.7-3.1q1.6 0 2.7-.9q1-1 1-2.5v-.3h-3.9q-1.1 0-1.7.5q-.7.4-.7 1.3q0 .8.7 1.3q.6.6 1.9.6m15 2.7h-3.9v-15.4h3.8v1.8h.6q.3-1 1.1-1.4q.8-.4 1.8-.4h1.9v3.4h-1.9q-1.5 0-2.5.8q-.9.8-.9 2.5v8.7m12.6.4q-1.9 0-3.4-.9q-1.6-.9-2.6-2.7q-1-1.7-1-4.2v-.5q0-2.5 1-4.3q1-1.8 2.5-2.7q1.6-.9 3.5-.9q1.4 0 2.3.3q1 .3 1.6.8q.5.5.8 1.1h.6v-8.1h3.9v21.7h-3.8v-1.9h-.6q-.5.9-1.6 1.6q-1.1.7-3.2.7m1.2-3.4q1.8 0 3-1.1q1.2-1.2 1.2-3.4v-.3q0-2.3-1.2-3.4q-1.2-1.2-3-1.2q-1.8 0-3.1 1.2q-1.2 1.1-1.2 3.4v.3q0 2.2 1.2 3.4q1.3 1.1 3.1 1.1" fill="currentColor"/></svg>'/*/logo*/;

export const solar = {
  id: 'solar', biz: 'Sunward Solar', fonts: 'Space Grotesk:wght@400;500;700',
  css: `.w-solar{--ink:#14224a;--sun:#f6b324;--paper:#f6f1e7;background:#cfe0ee;color:var(--ink);font-family:'Space Grotesk',sans-serif;font-variant-numeric:tabular-nums}
.stage>.world.w-solar{display:grid;grid-template-columns:minmax(0,1fr) clamp(350px,32vw,400px);grid-template-rows:auto auto minmax(0,1fr) auto}
.w-solar .scene{grid-column:1;grid-row:1/5;position:relative;min-height:0;overflow:hidden;touch-action:pan-y;cursor:ew-resize}
.w-solar .scene canvas{position:absolute;inset:0;display:block;width:100%;height:100%}
.w-solar>.hd{grid-column:1;grid-row:1;position:relative;z-index:2;padding:clamp(16px,1.8vw,24px) clamp(18px,2.6vw,36px) 0;pointer-events:none;color:var(--ink)}
.w-solar>.hd .lg{display:block;line-height:0}.w-solar>.hd .lg svg{display:block;height:40px;width:auto}
.w-solar .lede{grid-column:1;grid-row:2;position:relative;z-index:2;padding:clamp(18px,2.6vw,34px) clamp(18px,2.6vw,36px) 0;pointer-events:none;max-width:560px}
.w-solar h4{font:700 clamp(32px,3.3vw,46px)/1 'Space Grotesk';letter-spacing:-.035em;margin:0 0 12px}
.w-solar .lede p{margin:0;max-width:25em;font-size:15px;line-height:1.45;color:#2c3a62}
.w-solar .study{grid-column:1;grid-row:4;position:relative;z-index:2;margin:0 clamp(14px,2vw,28px) clamp(14px,2vw,26px);padding:14px 18px 12px;border-radius:14px;background:rgba(250,248,242,.8);-webkit-backdrop-filter:blur(12px);backdrop-filter:blur(12px);box-shadow:0 10px 30px rgba(20,34,74,.14);display:grid;grid-template-columns:minmax(0,1fr) auto;gap:6px 18px;align-items:center}
.w-solar .study .top{display:flex;align-items:baseline;gap:12px;min-width:0}
.w-solar .eyebrow{font:700 11px 'Space Grotesk';letter-spacing:.16em;text-transform:uppercase;color:#5a6890}
.w-solar .study .when{font:500 15px 'Space Grotesk'}
.w-solar .study .ctl{margin:0}.w-solar .vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
.w-solar .study .opts{display:flex;gap:0;border:1px solid rgba(20,34,74,.22);border-radius:8px;overflow:hidden}
.w-solar .study .opts button{padding:7px 12px;border:0;border-right:1px solid rgba(20,34,74,.16);background:transparent;color:var(--ink);font:500 13px 'Space Grotesk';cursor:pointer;white-space:nowrap}
.w-solar .study .opts button:last-child{border-right:0}
.w-solar .study .opts button[aria-pressed=true]{background:var(--ink);color:#fff}
.w-solar .day{position:relative;height:46px}
.w-solar .day svg{position:absolute;left:11px;right:11px;top:0;width:calc(100% - 22px);height:100%;overflow:visible}
.w-solar .day input{position:absolute;inset:0;width:100%;height:100%;margin:0;background:transparent;-webkit-appearance:none;appearance:none;cursor:pointer}
.w-solar .day input::-webkit-slider-runnable-track{height:46px;background:transparent}
.w-solar .day input::-moz-range-track{height:46px;background:transparent}
.w-solar .day input::-webkit-slider-thumb{-webkit-appearance:none;width:22px;height:22px;margin-top:24px;border-radius:50%;background:var(--sun);border:3px solid #fff;box-shadow:0 2px 8px rgba(20,34,74,.35)}
.w-solar .day input::-moz-range-thumb{width:16px;height:16px;border-radius:50%;background:var(--sun);border:3px solid #fff;box-shadow:0 2px 8px rgba(20,34,74,.35);transform:translateY(12px)}
.w-solar .day input:focus-visible{outline:2px solid var(--ink);outline-offset:3px;border-radius:6px}
.w-solar .now{text-align:right;line-height:1}
.w-solar .now b{display:block;font:700 26px 'Space Grotesk';letter-spacing:-.02em}.w-solar .now small{font-size:12px;color:#5a6890}
.w-solar .dock{grid-column:2;grid-row:1/5;position:relative;z-index:2;background:var(--ink);color:#fff;padding:18px clamp(20px,2.2vw,30px) 52px;display:flex;flex-direction:column}
.w-solar .dock nav{display:flex;justify-content:flex-end;gap:20px;font:500 13px 'Space Grotesk';color:#b9c3e0;margin-bottom:22px}
.w-solar .dock .eyebrow{color:#9aa8d0}
.w-solar .dock .ctl{margin:12px 0 0}
.w-solar .dock .ctl-l,.w-solar .dock .rng label{display:flex;justify-content:space-between;font:500 13px 'Space Grotesk';color:#c9d1ea;margin-bottom:8px}
.w-solar .dock .rng output{font:700 17px 'Space Grotesk';color:#fff}
.w-solar .dock input[type=range]{width:100%;accent-color:var(--sun);margin:0}
.w-solar .dock .opts{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;border:1px solid rgba(255,255,255,.22);border-radius:9px;overflow:hidden}
.w-solar .dock .opts button{display:flex;align-items:center;justify-content:center;gap:6px;padding:9px 4px;border:0;border-right:1px solid rgba(255,255,255,.14);background:transparent;color:#e6eaf6;font:500 13.5px 'Space Grotesk';cursor:pointer;white-space:nowrap}
.w-solar .dock .opts button:last-child{border-right:0}
.w-solar .dock .opts button svg{width:15px;height:15px;flex:none}
.w-solar .dock .opts button[aria-pressed=true]{background:#fff;color:var(--ink)}
.w-solar .res{margin-top:22px;padding-top:18px;border-top:1px solid rgba(255,255,255,.16)}
.w-solar .big{display:block;font:700 clamp(50px,4.6vw,64px)/.95 'Space Grotesk';letter-spacing:-.045em;color:var(--sun);margin:6px 0 4px}
.w-solar .big+small{font-size:13px;color:#b9c3e0}
.w-solar .facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1px;margin-top:16px;background:rgba(255,255,255,.14);border-radius:10px;overflow:hidden}
.w-solar .facts div{padding:10px 10px 9px;background:#1a2a58}
.w-solar .facts b{display:block;font:700 19px 'Space Grotesk';letter-spacing:-.02em;white-space:nowrap}.w-solar .facts small{display:block;font-size:11.5px;line-height:1.3;color:#aeb9da;margin-top:2px}
.w-solar .chart{margin-top:14px}
.w-solar .chart .ch{display:flex;justify-content:space-between;align-items:baseline;gap:10px;font-size:12px;color:#aeb9da;margin-bottom:6px}
.w-solar .chart .ch b{color:#fff;font-weight:500}
.w-solar .chart svg{display:block;width:100%;height:84px;overflow:visible}
.w-solar .fine{margin:10px 0 0;font-size:11.5px;line-height:1.45;color:#93a0c6}
.w-solar .go{margin-top:14px;padding:14px 18px;border:0;border-radius:8px;background:var(--sun);color:var(--ink);font:700 15px 'Space Grotesk';cursor:pointer;display:flex;justify-content:space-between;align-items:center}
.w-solar .go:hover{background:#ffc547}
.w-solar .go:focus-visible,.w-solar .dock button:focus-visible{outline:2px solid #fff;outline-offset:2px}
.w-solar .fallback{position:absolute;inset:0;width:100%;height:100%}
@media(max-width:860px){
 .stage>.world.w-solar{display:flex;flex-direction:column}
 .w-solar>.hd{order:-3;background:var(--ink);color:#fff;padding:14px 18px 12px}.w-solar>.hd .lg svg{height:34px}
 .w-solar .scene{order:-2;flex:none;height:clamp(300px,52vw,420px)}
 .w-solar .study{order:-1;margin:0;border-radius:0;background:var(--paper);box-shadow:none;-webkit-backdrop-filter:none;backdrop-filter:none;border-bottom:1px solid #e2dccf;grid-template-columns:minmax(0,1fr) auto;padding:14px 16px}
 .w-solar .lede{padding:22px 18px 24px;background:var(--paper);max-width:none}
 .w-solar .lede p{color:#3a4669}
 .w-solar .dock{padding:22px 18px 22px;background:var(--ink)}
 .w-solar .dock nav{display:none}
}
@media(max-width:600px){
 .w-solar .study{grid-template-columns:1fr;gap:10px}
 .w-solar .study .top{justify-content:space-between}
 .w-solar .study .opts{display:grid;grid-template-columns:repeat(3,1fr)}
 .w-solar .study .opts button{padding:0 6px}
 .w-solar .now{display:flex;align-items:baseline;gap:8px;text-align:left}.w-solar .now b{display:inline;font-size:22px}
 .w-solar h4{font-size:32px}
 .w-solar .facts b{font-size:17px}.w-solar .facts div{padding:10px 8px}
 .stage .world.w-solar{padding-bottom:38px;background:var(--ink)}
}`,
  mount(root, c) {
    const reduce = c.reduce || reduceQ();
    root.insertAdjacentHTML('beforeend', `<div class="scene" aria-hidden="true"></div>` +
      `<header class="hd" data-hd data-on-visual><span class="lg" data-logo>${LG_solar}</span></header>` +
      `<div class="lede" data-on-visual><h4>How much sun is on your roof?</h4><p>Set your bill and your roof. Panels go up as the system grows. Drag across the model to move the sun.</p></div>` +
      `<div class="study" data-on-visual><div class="top"><span class="eyebrow">Sun study</span><span class="when"></span></div><div class="seas"></div>` +
      `<div class="day"><svg viewBox="0 0 300 46" preserveAspectRatio="none" aria-hidden="true"><path class="ar" fill="rgba(246,179,36,.28)"/><path class="ln" fill="none" stroke="#e09a12" stroke-width="1.6" vector-effect="non-scaling-stroke"/><path d="M0 45.5H300" stroke="rgba(20,34,74,.25)" vector-effect="non-scaling-stroke"/></svg><input type="range" min="0" max="1000" value="380" aria-label="Time of day"></div>` +
      `<div class="now"><b class="kwn">0 kW</b><small>making right now</small></div></div>` +
      `<aside class="dock"><nav aria-hidden="true"><span>How it works</span><span>Financing</span><span>Reviews</span></nav><span class="eyebrow">Your home</span><div class="ctrls"></div>` +
      `<div class="res"><span class="eyebrow">Estimated savings, first year</span><b class="big p">$0</b><small class="cov"></small>` +
      `<div class="facts"><div><b class="f-kw">0 kW</b><small class="f-n">0 panels</small></div><div><b class="f-pay">0 yrs</b><small>to pay back</small></div><div><b class="f-net">$0</b><small>saved over 25 years</small></div></div>` +
      `<div class="chart"><div class="ch"><span>Your money over 25 years</span><b class="paid"></b></div><svg viewBox="0 0 300 84" preserveAspectRatio="none" aria-hidden="true"><g class="bars"></g><path class="zero" d="M0 0H300" stroke="rgba(255,255,255,.45)" stroke-dasharray="2 3" vector-effect="non-scaling-stroke"/></svg></div>` +
      `<p class="fine">Sample rates: 16¢ per kWh, $2.60 per watt installed, power prices rising 3% a year. Your real numbers come from your roof and your bills.</p>` +
      `<button class="go" type="button">Check my address <span aria-hidden="true">→</span></button></div></aside>`);
    const ctr = $(root, '.ctrls');
    const bill = c.range({ label: 'Average electric bill', min: 60, max: 400, step: 10, value: 180, out: v => '$' + v + '/mo' });
    const face = c.chips({ label: 'Roof faces', options: Object.entries(FACES).map(([k, [n, a]]) => [k, ARROW(a) + n]), value: 'S' });
    const shade = c.chips({ label: 'Shade on the roof', options: Object.entries(SHADES), value: 'none' });
    [bill, face, shade].forEach(x => ctr.append(x.el));
    const seas = c.chips({ label: 'Season', options: Object.entries(SEASONS).map(([k, s]) => [k, s.n]), value: 'summer' });
    $(root, '.seas').append(seas.el); seas.el.querySelector('.ctl-l').classList.add('vh');
    $(root, '.go').addEventListener('click', () => c.tryIt('Solar savings'));
    const day = $(root, '.day input');

    const st = { bill: 180, face: 'S', shade: 'none', season: 'summer', t: .38 };
    let P = plan(st), view = null, dead = false;
    // the 25-year bars roll from their old heights to the new ones
    const bars = $(root, '.bars'), zero = $(root, '.zero'); let shown = null, raf = 0;
    bars.innerHTML = Array.from({ length: 25 }, () => '<rect rx=".8"/>').join('');
    function drawBars(vals) {
      const lo = Math.min(0, ...vals), hi = Math.max(1, ...vals), H = 80, y0 = 2 + H * hi / (hi - lo);
      [...bars.children].forEach((r, i) => { const v = vals[i], h = Math.max(.6, Math.abs(v) / (hi - lo) * H); r.setAttribute('x', i * 12 + 1.5); r.setAttribute('width', 9); r.setAttribute('y', v >= 0 ? y0 - h : y0); r.setAttribute('height', h); r.setAttribute('fill', v >= 0 ? '#f6b324' : '#5d6c9c'); });
      zero.setAttribute('d', `M0 ${y0}H300`);
    }
    function chart(to) {
      cancelAnimationFrame(raf);
      if (!shown || reduce) { shown = to.slice(); drawBars(shown); return; }
      const from = shown.slice(), t0 = performance.now();
      const step = now => { const k = Math.min(1, (now - t0) / 700), e = 1 - Math.pow(1 - k, 3); shown = from.map((v, i) => v + (to[i] - v) * e); drawBars(shown); if (k < 1) raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step);
    }
    // the day's output curve sits under the time slider
    function curve() {
      const N = 48, pts = []; let mx = 0;
      for (let i = 0; i <= N; i++) { const w = outputNow(st, P.n, sunAt(st.season, i / N)); pts.push(w); mx = Math.max(mx, w); }
      const peak = P.kw * .95 || 1, sc = 40 / peak;
      const xy = pts.map((w, i) => [i / N * 300, 45 - Math.min(42, w * sc)]);
      const d = xy.map(([x, y], i) => (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1)).join('');
      $(root, '.day .ln').setAttribute('d', d); $(root, '.day .ar').setAttribute('d', d + 'L300 45L0 45Z');
    }
    function readout() {
      const s = sunAt(st.season, st.t);
      $(root, '.when').textContent = `${SEASONS[st.season].day}, ${clock(s.hours)}`;
      $(root, '.kwn').textContent = outputNow(st, P.n, s).toFixed(1) + ' kW';
    }
    function money() {
      P = plan(st);
      c.tween($(root, '.p'), P.save1);
      $(root, '.f-kw').textContent = P.kw.toFixed(1) + ' kW'; $(root, '.f-n').textContent = `${P.n} panels`;
      $(root, '.f-pay').textContent = P.pay === null ? '25+ yrs' : P.pay.toFixed(1) + ' yrs';
      c.tween($(root, '.f-net'), P.net);
      $(root, '.cov').textContent = P.cover > .995 ? 'Covers all of the power you use now' : `Covers about ${Math.round(P.cover * 100)}% of your use; the roof is full`;
      $(root, '.paid').textContent = P.pay === null ? 'Not paid off in 25 years' : `Paid off in year ${Math.ceil(P.pay)}`;
      chart(P.cum); curve(); readout();
    }
    const push = what => view && view.set(st, P, what);
    bill.on(() => { st.bill = bill.get(); money(); push('panels'); });
    face.on(() => { st.face = face.get(); money(); push('face'); });
    shade.on(() => { st.shade = shade.get(); money(); push('shade'); });
    seas.on(() => { st.season = seas.get(); curve(); readout(); push('sun'); });
    day.addEventListener('input', () => { st.t = +day.value / 1000; readout(); push('sun'); });
    money();

    // drag across the model to move the sun
    const sceneEl = $(root, '.scene');
    let drag = null;
    sceneEl.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button) return; drag = { x: e.clientX, y: e.clientY, t: st.t, on: e.pointerType === 'mouse' }; if (drag.on) sceneEl.setPointerCapture(e.pointerId); });
    sceneEl.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x;
      if (!drag.on) { if (Math.abs(e.clientY - drag.y) > 12) { drag = null; return; } if (Math.abs(dx) < 8) return; drag.on = true; try { sceneEl.setPointerCapture(e.pointerId); } catch (_) { } }
      st.t = Math.max(0, Math.min(1, drag.t + dx / sceneEl.clientWidth * 1.3)); day.value = Math.round(st.t * 1000); readout(); push('sun'); });
    const end = () => { drag = null; }; sceneEl.addEventListener('pointerup', end); sceneEl.addEventListener('pointercancel', end);

    const fallback = () => { if (dead || sceneEl.querySelector('.fallback')) return; view = flat(sceneEl); view.set(st, P, 'all'); };
    if (!hasGL()) fallback(); else import('/vendor/three.module.min.js').then(THREE => {
      if (dead) return;
      try { view = build(THREE, root, sceneEl, reduce); view.set(st, P, 'all'); if (!reduce) view.intro(st, P, day); }
      catch (e) { view && view.dispose && view.dispose(); view = null; fallback(); }
    }).catch(fallback);
    return { destroy() { dead = true; cancelAnimationFrame(raf); view && view.dispose(); view = null; } };
  }
};

/* ---------- sky colors by sun height: warm and low, clear and high ---------- */
const SKY = { lowAm: ['#8eaed3', '#f3cfb1', '#ffb877'], lowPm: ['#7f93c6', '#f2bc8f', '#ffaa66'], high: ['#5f97d0', '#d9e8f3', '#fff3e2'] };
function skyAt(THREE, s) {
  const k = Math.min(1, Math.max(0, s.alt / (38 * D2R))), e = k * k * (3 - 2 * k), low = s.hours < 12 ? SKY.lowAm : SKY.lowPm;
  return low.map((c, i) => new THREE.Color(c).lerp(new THREE.Color(SKY.high[i]), e));
}

function build(THREE, root, sceneEl, reduce) {
  const V3 = THREE.Vector3;
  const canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  sceneEl.append(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.04;
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, 1, 900);
  const texs = [], geos = [], R = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(11);
  const tex = (w, h, draw, rep) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; texs.push(t); return t; };
  const M = o => new THREE.MeshStandardMaterial(o);

  /* sky: a gradient dome that follows the sun's height; tone-mapped like everything else so the horizon sits right */
  const skyU = { zen: { value: new THREE.Color() }, hor: { value: new THREE.Color() }, sunDir: { value: new V3(0, 1, 0) }, glow: { value: new THREE.Color() }, vh: { value: 800 } };
  const skyMat = new THREE.ShaderMaterial({ uniforms: skyU, side: THREE.BackSide, depthWrite: false, fog: false,
    vertexShader: 'varying vec3 vD;void main(){vD=normalize(position);vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}',
    fragmentShader: `uniform vec3 zen,hor,glow,sunDir;uniform float vh;varying vec3 vD;void main(){vec3 d=normalize(vD);
      // the camera looks down on the model, so the backdrop runs top to bottom of the frame, horizon color at the foot
      float y=gl_FragCoord.y/vh;vec3 c=mix(hor,zen,smoothstep(.05,1.05,y)*.9);
      // a little forward scatter toward the sun: broad and faint, so it reads as air, not a halo
      c+=glow*pow(max(dot(d,sunDir),0.),6.)*.16;gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }` });
  const sky = new THREE.Mesh(new THREE.SphereGeometry(600, 32, 16), skyMat); sky.frustumCulled = false; sky.renderOrder = -1; scene.add(sky);

  // reflections for the glass: the same kind of sky, fixed at midday, prefiltered once
  { const env = new THREE.Scene(), u = { zen: { value: new THREE.Color('#6e9fd2') }, hor: { value: new THREE.Color('#e6eef3') }, sunDir: { value: new V3(0, .8, .6).normalize() }, glow: { value: new THREE.Color('#fff2dc') } };
    const em = new THREE.ShaderMaterial({ uniforms: u, side: THREE.BackSide, vertexShader: skyMat.vertexShader, fragmentShader: 'uniform vec3 zen,hor,glow,sunDir;varying vec3 vD;void main(){vec3 d=normalize(vD);vec3 c=mix(hor,zen,pow(max(d.y,0.),.6));c=mix(c,vec3(.16,.17,.14),smoothstep(0.,-.2,d.y));gl_FragColor=vec4(c,1.);}' });
    const s = new THREE.Mesh(new THREE.SphereGeometry(50, 32, 16), em); env.add(s);
    const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(env, .03).texture; scene.environmentIntensity = .55; pm.dispose(); s.geometry.dispose(); em.dispose(); }
  const hemi = new THREE.HemisphereLight(0xdfe9f3, 0x7d7560, .7); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffffff, 3); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 5, far: 90 }); sun.shadow.bias = -.0003; sun.shadow.normalBias = .03; sun.shadow.radius = 3;
  scene.add(sun, sun.target);

  /* textures drawn in code */
  const grass = tex(512, 512, (g, w, h) => { g.fillStyle = '#8a9b63'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 26000; i++) { const v = R(); g.fillStyle = v > .55 ? `rgba(196,206,142,${R() * .16})` : `rgba(58,74,38,${R() * .16})`; g.fillRect(R() * w, R() * h, 1 + R() * 2, 1 + R() * 3); } }, true);
  grass.repeat.set(9, 9);
  const soil = tex(512, 64, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#6c5a45'); gr.addColorStop(.25, '#5d4b39'); gr.addColorStop(1, '#4a3c2f'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${R() > .5 ? '150,128,100' : '40,30,22'},${R() * .25})`; g.fillRect(R() * w, R() * h, 1 + R() * 3, 1 + R() * 2); } }, true);
  soil.repeat.set(10, 1);
  // board-and-batten siding: one texture is 1.6 m wide, 8 boards
  const siding = tex(256, 256, (g, w, h) => { g.fillStyle = '#f0ede6'; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 32) { g.fillStyle = 'rgba(80,72,60,.16)'; g.fillRect(x + 6, 0, 2, h); g.fillStyle = '#f7f5f0'; g.fillRect(x, 0, 6, h); g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(x, 0, 1, h); }
    for (let i = 0; i < 2400; i++) { g.fillStyle = `rgba(120,110,95,${R() * .05})`; g.fillRect(R() * w, R() * h, 1, 2 + R() * 6); } }, true);
  // standing-seam metal roof, seams every 40 cm
  const seam = tex(256, 256, (g, w, h) => { g.fillStyle = '#383d45'; g.fillRect(0, 0, w, h);
    for (let x = 0; x < w; x += 64) { g.fillStyle = 'rgba(255,255,255,.16)'; g.fillRect(x, 0, 2, h); g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(x + 2, 0, 3, h); }
    for (let i = 0; i < 1200; i++) { g.fillStyle = `rgba(255,255,255,${R() * .025})`; g.fillRect(R() * w, R() * h, 1, 8 + R() * 30); } }, true);
  // a monocrystalline module: 6 × 10 cells on a black backsheet, fine busbars
  const cells = tex(256, 432, (g, w, h) => { g.fillStyle = '#05080f'; g.fillRect(0, 0, w, h);
    const cw = (w - 10) / 6, chh = (h - 12) / 10;
    for (let i = 0; i < 6; i++) for (let j = 0; j < 10; j++) { const x = 5 + i * cw, y = 6 + j * chh, gr = g.createLinearGradient(x, y, x + cw, y + chh); gr.addColorStop(0, '#1b2b4c'); gr.addColorStop(1, '#121d36'); g.fillStyle = gr; g.fillRect(x + 1, y + 1, cw - 2, chh - 2);
      g.fillStyle = 'rgba(190,200,220,.22)'; for (let b = 1; b < 4; b++) g.fillRect(x + b * cw / 4 - .5, y + 1, 1, chh - 2); } });
  const compassT = tex(1024, 1024, (g, w) => redrawCompass(g, w));

  const letterT = tex(512, 128, drawLetters);
  const mat = {
    grass: M({ map: grass, roughness: .98 }), soil: M({ map: soil, roughness: 1 }), siding: M({ map: siding, roughness: .86 }), sidingS: M({ map: siding.clone(), roughness: .86 }),
    trim: M({ color: 0xf6f4ef, roughness: .6 }), roof: M({ map: seam, roughness: .42, metalness: .55 }), roofEdge: M({ color: 0x2c3037, roughness: .5, metalness: .5 }),
    glass: M({ color: 0x223040, roughness: .06, metalness: .3, envMapIntensity: 1.2 }), door: M({ color: 0x9b6b43, roughness: .55 }), conc: M({ color: 0xbdb8ae, roughness: .9 }),
    path: M({ color: 0xd6cfc0, roughness: .95 }), bark: M({ color: 0x5e4a38, roughness: .95 }), leaf: M({ color: 0x6f8a49, roughness: .92 }), pine: M({ color: 0x3e5a3f, roughness: .95 }),
    frame: M({ color: 0x1b1f26, roughness: .35, metalness: .7 }),
    cell: new THREE.MeshPhysicalMaterial({ map: cells, roughness: .34, metalness: .1, clearcoat: .55, clearcoatRoughness: .2, envMapIntensity: 1 }),
    compass: new THREE.MeshBasicMaterial({ map: compassT, transparent: true, depthWrite: false, toneMapped: false }), letter: new THREE.MeshBasicMaterial({ map: letterT, transparent: true, depthWrite: false, toneMapped: false }),
    arc: new THREE.LineDashedMaterial({ color: 0xffffff, dashSize: .55, gapSize: .4, transparent: true, opacity: .8, fog: false }),
    tick: new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .9 }),
    sunM: new THREE.MeshBasicMaterial({ color: new THREE.Color(1.6, 1.25, .62), toneMapped: true }),
    ray: new THREE.LineDashedMaterial({ color: 0xffe7ad, dashSize: .25, gapSize: .3, transparent: true, opacity: .75 })
  };
  siding.repeat.set(HW / 1.6, 1); mat.sidingS.map.repeat.set(HD / 1.6, 1); mat.sidingS.map.wrapS = THREE.RepeatWrapping; mat.sidingS.map.needsUpdate = true; texs.push(mat.sidingS.map);
  document.fonts && document.fonts.load('700 84px "Space Grotesk"').then(() => { if (!dead) { drawLetters(letterT.image.getContext('2d'), 512, 128); letterT.needsUpdate = true; kick(); } }).catch(() => { });
  function redrawCompass(g, w) { g.translate(w / 2, w / 2); g.strokeStyle = 'rgba(246,241,231,.85)'; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, w * .47, 0, 7); g.stroke(); g.lineWidth = 2; g.beginPath(); g.arc(0, 0, w * .452, 0, 7); g.stroke();
    for (let a = 0; a < 360; a += 15) { const r0 = a % 90 ? w * .452 : w * .43, A = a * D2R; g.lineWidth = a % 90 ? 2 : 4; g.beginPath(); g.moveTo(Math.sin(A) * r0, -Math.cos(A) * r0); g.lineTo(Math.sin(A) * w * .47, -Math.cos(A) * w * .47); g.stroke(); }
  }
  function drawLetters(g, w, h) { g.clearRect(0, 0, w, h); g.fillStyle = 'rgba(246,241,231,.96)'; g.font = '700 84px "Space Grotesk", system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; ['N', 'E', 'S', 'W'].forEach((l, i) => g.fillText(l, i * 128 + 64, 68)); }

  const add = (geo, m, x, y, z, parent = scene, cast = true) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.castShadow = cast; o.receiveShadow = true; parent.add(o); return o; };
  const box = (w, h, d, m, x, y, z, parent, cast) => add(new THREE.BoxGeometry(w, h, d), m, x, y, z, parent, cast);

  /* the site: a round lawn on a plinth of earth */
  add(new THREE.CylinderGeometry(PLINTH, PLINTH, 1.4, 128, 1, true), mat.soil, 0, -.7, 0, scene, false);
  { const top = add(new THREE.CircleGeometry(PLINTH, 128), mat.grass, 0, 0, 0, scene, false); top.rotation.x = -Math.PI / 2; }
  { const b = add(new THREE.CircleGeometry(PLINTH, 64), mat.soil, 0, -1.4, 0, scene, false); b.rotation.x = Math.PI / 2; }
  // the compass ring turns with the model so the roof direction reads at a glance
  const rig = new THREE.Group(); scene.add(rig);
  { const cp = new THREE.Mesh(new THREE.PlaneGeometry(PLINTH * 2 - .6, PLINTH * 2 - .6), mat.compass); cp.rotation.x = -Math.PI / 2; cp.position.y = .02; cp.renderOrder = 1; rig.add(cp); }
  const letters = [0, 90, 180, 270].map((a, i) => { const g = new THREE.PlaneGeometry(2.1, 2.1); const uv = g.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setX(k, (i + uv.getX(k)) / 4); geos.push(g);
    const m = new THREE.Mesh(g, mat.letter); m.position.set(Math.sin(a * D2R) * 14.9, .03, -Math.cos(a * D2R) * 14.9); m.rotation.order = 'YXZ'; m.rotation.x = -Math.PI / 2; m.renderOrder = 2; rig.add(m); return m; });
  // a path from the door to the edge of the lawn
  { const p = add(new THREE.BoxGeometry(1.5, .04, 9.5), mat.path, 1.4, .02, HD / 2 + 4.9, scene, false); p.receiveShadow = true; }

  /* the house */
  const house = new THREE.Group(); scene.add(house);
  box(HW + .3, BASE, HD + .3, mat.conc, 0, BASE / 2, 0, house);
  { const g = new THREE.BoxGeometry(HW, WALL, HD); const w = new THREE.Mesh(g, [mat.sidingS, mat.sidingS, mat.trim, mat.trim, mat.siding, mat.siding]); w.position.set(0, BASE + WALL / 2, 0); w.castShadow = w.receiveShadow = true; house.add(w); }
  // gables
  { const s = new THREE.Shape(); s.moveTo(-HD / 2, 0); s.lineTo(HD / 2, 0); s.lineTo(0, RIDGE - BASE - WALL); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: .02, bevelEnabled: false }); const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 1.6, uv.getY(i) / WALL); geos.push(g);
    [-1, 1].forEach(k => { const m = new THREE.Mesh(g, mat.sidingS); m.rotation.y = Math.PI / 2; m.position.set(k * HW / 2 - (k > 0 ? 0 : .02) * -1, BASE + WALL, 0); m.castShadow = m.receiveShadow = true; house.add(m); }); }
  // roof slabs from basis (along ridge, normal, down-slope)
  const roofSlab = sgn => { const n = new V3(0, Math.cos(PITCH), sgn * Math.sin(PITCH)), u = new V3(1, 0, 0), w = new V3().crossVectors(u, n);
    const m = new THREE.Mesh(new THREE.BoxGeometry(HW + .7, .16, SLOPE + .02), [mat.roofEdge, mat.roofEdge, mat.roof, mat.roofEdge, mat.roofEdge, mat.roofEdge]);
    const c = new V3(0, EAVE[1], sgn * EAVE[2]).addScaledVector(new V3(0, Math.sin(PITCH), -sgn * Math.cos(PITCH)), SLOPE / 2).addScaledVector(n, -.02);
    m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(u, n, w)); m.position.copy(c); m.castShadow = m.receiveShadow = true; house.add(m);
    m.material[2] = mat.roof; mat.roof.map.repeat.set((HW + .7) / 1.6, 1); return m; };
  roofSlab(1); roofSlab(-1);
  box(HW + .74, .14, .22, mat.roofEdge, 0, RIDGE + .06, 0, house);
  // fascia along both eaves
  [-1, 1].forEach(k => box(HW + .7, .22, .06, mat.trim, 0, EAVE[1] - .1, k * (EAVE[2] - .02), house));
  // windows and a door on the front, one window on each end
  const win = (x, y, z, w, h, ry = 0) => { const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; house.add(g);
    box(w + .16, h + .16, .08, mat.trim, 0, 0, .02, g, false); box(w, h, .06, mat.glass, 0, 0, .05, g, false); box(.05, h, .07, mat.trim, 0, 0, .07, g, false); box(w + .3, .07, .16, mat.trim, 0, -h / 2 - .1, .07, g, false); };
  [-4.6, -2.3, 3.6].forEach(x => win(x, BASE + 1.75, HD / 2, 1.2, 1.7));
  win(5.6, BASE + 1.75, HD / 2, .7, 1.7);
  box(1.06, 2.2, .07, mat.door, 1.4, BASE + 1.1, HD / 2 + .03, house, false); box(1.26, .1, .1, mat.trim, 1.4, BASE + 2.25, HD / 2 + .04, house, false);
  [-1, 1].forEach(k => win(k * HW / 2, BASE + 1.75, 1.2, 1.4, 1.5, k * Math.PI / 2));
  // the back of the house, so the north view isn't blank
  [-3.8, 0, 3.8].forEach(x => win(x, BASE + 1.75, -HD / 2, 1.2, 1.5, Math.PI));

  /* panels: 36 slots, each a module (frame + cells) that drops onto its rails */
  const basis = new THREE.Matrix4().makeBasis(new V3(1, 0, 0), new V3(...RN), new V3().crossVectors(new V3(1, 0, 0), new V3(...RN)));
  const qRoof = new THREE.Quaternion().setFromRotationMatrix(basis), nrm = new V3(...RN);
  const fG = new THREE.BoxGeometry(PW, .045, PL), cG = new THREE.PlaneGeometry(PW - .04, PL - .04); cG.rotateX(-Math.PI / 2); geos.push(fG, cG);
  const panels = SLOTS.map(sl => { const g = new THREE.Group(); g.quaternion.copy(qRoof); g.position.set(...sl.p); g.visible = false;
    const f = new THREE.Mesh(fG, mat.frame); f.castShadow = true; f.receiveShadow = true; const cm = new THREE.Mesh(cG, mat.cell); cm.position.y = .024; cm.receiveShadow = true; g.add(f, cm); house.add(g);
    return { g, base: new V3(...sl.p), on: false, t0: -1, dir: 0 }; });

  /* trees, built from the same crowns the shade math uses */
  const trees = {};
  { const ico = new THREE.IcosahedronGeometry(1, 5); const pos = ico.attributes.position, v = new V3();
    for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i); const n = 1 + .07 * Math.sin(v.x * 5.1 + v.y * 3.3) + .06 * Math.sin(v.z * 6.7 - v.y * 4.1); pos.setXYZ(i, v.x * n, v.y * n * .92, v.z * n); }
    const nr = ico.attributes.normal; for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i).normalize(); nr.setXYZ(i, v.x, v.y, v.z); } geos.push(ico);
    for (const k in TREES) { const T = TREES[k], g = new THREE.Group(); g.position.set(T.at[0], 0, T.at[1]); g.visible = false; scene.add(g); trees[k] = g;
      add(new THREE.CylinderGeometry(.16, .26, T.trunk + 1.2, 10), mat.bark, 0, (T.trunk + 1.2) / 2, 0, g);
      if (T.crowns) T.crowns.forEach(([x, y, z, r]) => { const m = add(ico, mat.leaf, x, y, z, g); m.scale.setScalar(r); m.rotation.y = x * 3; });
      else T.cone.forEach(([y, r, h], i) => { const m = add(new THREE.ConeGeometry(r, h, 28, 1), mat.pine, 0, y + h * .2, 0, g); m.rotation.y = i * .7; }); } }

  /* the sun path: a dashed dome arc with an hour tick, and the sun on it */
  const arc = new THREE.Line(new THREE.BufferGeometry(), mat.arc); arc.frustumCulled = false; rig.add(arc);
  const tickG = new THREE.SphereGeometry(.13, 10, 8); geos.push(tickG); const ticks = [];
  const sunBall = new THREE.Mesh(new THREE.SphereGeometry(.7, 24, 16), mat.sunM); scene.add(sunBall);
  const ray = new THREE.Line(new THREE.BufferGeometry(), mat.ray); scene.add(ray);
  function buildArc(season) {
    const pts = []; for (let i = 0; i <= 96; i++) { const s = sunAt(season, i / 96), v = sunVec(s, 180); pts.push(new V3(v[0], v[1], v[2]).multiplyScalar(DOME)); }
    // extend to the horizon at both ends
    arc.geometry.dispose(); arc.geometry = new THREE.BufferGeometry().setFromPoints(pts); arc.computeLineDistances();
    ticks.forEach(t => rig.remove(t)); ticks.length = 0;
    const s0 = sunAt(season, 0), s1 = sunAt(season, 1);
    for (let h = Math.ceil(s0.hours); h <= Math.floor(s1.hours); h++) { const t = (h - s0.hours) / (s1.hours - s0.hours), v = sunVec(sunAt(season, t), 180); const m = new THREE.Mesh(tickG, mat.tick); m.position.set(v[0], v[1], v[2]).multiplyScalar(DOME); rig.add(m); ticks.push(m); }
  }

  /* camera: framed on the model; leans a touch with the pointer */
  let W0 = 1, H0 = 1, narrow = false;
  const lean = { x: 0, y: 0, tx: 0, ty: 0 };
  function size() {
    const r = sceneEl.getBoundingClientRect(); W0 = Math.max(1, r.width); H0 = Math.max(1, r.height); renderer.setSize(W0, H0, false); cam.aspect = W0 / H0; skyU.vh.value = H0 * renderer.getPixelRatio();
    narrow = W0 < 620; cam.updateProjectionMatrix(); dirty = true; kick();
  }
  const target = new V3(), tmp = new V3();
  function placeCam() {
    // wide frames sit the model low (the headline is above it); the phone band frames it whole
    const a = cam.aspect, fit = narrow ? 1 : Math.max(1, 1.05 / a);
    const dist = (narrow ? 57 : 68) * fit, el = (narrow ? 31 : 29) * D2R, yaw = (narrow ? 26 : 30) * D2R + lean.x * .05;
    target.set(narrow ? 0 : .4, narrow ? 4.2 : 6.6, narrow ? 1.5 : .5);
    cam.position.set(Math.sin(yaw) * Math.cos(el + lean.y * .03), Math.sin(el + lean.y * .03), Math.cos(yaw) * Math.cos(el + lean.y * .03)).multiplyScalar(dist).add(target);
    cam.fov = narrow ? 30 : 31; cam.updateProjectionMatrix(); cam.lookAt(target);
    letters.forEach(m => { m.rotation.y = yaw - rig.rotation.y; });
  }

  /* state and animation */
  let st = null, plan = null, cur = { t: .38, rot: 0, season: null }, goal = { t: .38, rot: 0 };
  const sv = [0, 0, 0];
  function applySun() {
    const s = sunAt(st.season, cur.t); sunVec(s, 180, sv);
    const v = new V3(...sv).applyAxisAngle(new V3(0, 1, 0), cur.rot);
    sunBall.position.copy(v).multiplyScalar(DOME);
    sun.position.copy(v).multiplyScalar(45); sun.target.position.set(0, 0, 0); sun.target.updateMatrixWorld();
    const [zen, hor, glow] = skyAt(THREE, s); skyU.zen.value.copy(zen); skyU.hor.value.copy(hor); skyU.glow.value.copy(glow); skyU.sunDir.value.copy(v);
    const k = Math.min(1, s.alt / (40 * D2R)); sun.color.copy(glow); sun.intensity = .6 + 3.1 * Math.pow(Math.max(0, Math.sin(s.alt)), .55);
    hemi.color.copy(zen).lerp(new THREE.Color(0xffffff), .45); hemi.intensity = .45 + .4 * k;
    ray.geometry.dispose(); ray.geometry = new THREE.BufferGeometry().setFromPoints([sunBall.position.clone(), new V3(0, (EAVE[1] + RIDGE) / 2, 2)]); ray.computeLineDistances();
    rig.rotation.y = cur.rot;
  }
  const ease = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  let rotA = null, tA = null;
  function stepPanels(now) {
    let busy = false;
    panels.forEach(p => { if (p.t0 < 0) return; const k = (now - p.t0) / .55; if (k < 0) { busy = true; return; }
      if (k >= 1) { p.t0 = -1; p.g.visible = p.on; p.g.position.copy(p.base); p.g.scale.setScalar(1); return; }
      busy = true; p.g.visible = true; const e = p.on ? 1 - Math.pow(1 - k, 3) : 1 - k * k;
      p.g.position.copy(p.base).addScaledVector(nrm, (1 - e) * (p.on ? 1.4 : .5)); p.g.scale.setScalar(.94 + .06 * e); });
    return busy;
  }
  function setPanels(n, anim, now) {
    let d = 0;
    panels.forEach((p, i) => { const on = i < n; if (on === p.on) return; p.on = on;
      if (!anim) { p.t0 = -1; p.g.visible = on; p.g.position.copy(p.base); p.g.scale.setScalar(1); return; }
      p.t0 = now + (on ? d : 0) * .035; d++; });
  }
  function frame() {
    raf = 0; if (dead || !st) return; const now = performance.now() / 1000; let busy = false;
    if (rotA) { const k = Math.min(1, (now - rotA.t0) / 1.4); cur.rot = rotA.from + (rotA.to - rotA.from) * ease(k); if (k >= 1) rotA = null; busy = true; }
    if (tA) { const k = Math.min(1, (now - tA.t0) / tA.d); cur.t = tA.from + (tA.to - tA.from) * ease(k); if (k >= 1) tA = null; busy = true; }
    else if (Math.abs(goal.t - cur.t) > .0005) { cur.t += (goal.t - cur.t) * (reduce ? 1 : .22); busy = true; } else cur.t = goal.t;
    busy = stepPanels(now) || busy;
    lean.x += (lean.tx - lean.x) * .08; lean.y += (lean.ty - lean.y) * .08; if (Math.abs(lean.tx - lean.x) + Math.abs(lean.ty - lean.y) > .002) busy = true;
    applySun(); placeCam();
    if (visible) renderer.render(scene, cam);
    if (busy && visible) kick();
  }
  let raf = 0, visible = true, dead = false, dirty = true;
  function kick() { if (!raf && !dead) raf = requestAnimationFrame(frame); }
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) kick(); }, { rootMargin: '80px' }); io.observe(sceneEl);
  const ro = new ResizeObserver(size); ro.observe(sceneEl);
  const fine = matchMedia('(pointer: fine)').matches && !reduce;
  const onMove = e => { if (!fine) return; const r = sceneEl.getBoundingClientRect(); lean.tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - .5) * 2)); lean.ty = Math.max(-1, Math.min(1, -((e.clientY - r.top) / r.height - .5) * 2)); kick(); };
  const onLeave = () => { lean.tx = lean.ty = 0; kick(); };
  sceneEl.addEventListener('pointermove', onMove); sceneEl.addEventListener('pointerleave', onLeave);
  const rotFor = f => (FACES[f][1] - 180) * D2R;

  return {
    set(s, P, what) {
      const first = !st; st = s; plan = P; const now = performance.now() / 1000, anim = !reduce && !first;
      if (cur.season !== s.season) { buildArc(s.season); cur.season = s.season; }
      for (const k in trees) trees[k].visible = SHADE_TREES[s.shade].includes(k);
      const rt = rotFor(s.face);
      if (first || !anim) { cur.rot = rt; rotA = null; }
      else if (Math.abs(rt - (rotA ? rotA.to : cur.rot)) > 1e-4) { let to = rt; while (to - cur.rot > Math.PI) to -= 2 * Math.PI; while (to - cur.rot < -Math.PI) to += 2 * Math.PI; rotA = { from: cur.rot, to, t0: now }; }
      goal.t = s.t; if (first || reduce) cur.t = s.t;
      setPanels(P.n, anim, now);
      if (first) size();
      kick();
    },
    // first view: the morning comes up and the panels go on, row by row
    intro(s, P, input) {
      const now = performance.now() / 1000; tA = { from: .06, to: s.t, t0: now + .25, d: 2.2 }; cur.t = .06;
      panels.forEach(p => { p.on = false; p.g.visible = false; p.t0 = -1; }); setPanels(P.n, true, now + .5); kick();
    },
    dispose() {
      dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); sceneEl.removeEventListener('pointermove', onMove); sceneEl.removeEventListener('pointerleave', onLeave);
      const seen = new Set(); scene.traverse(o => { if (o.geometry) o.geometry.dispose(); [].concat(o.material || []).forEach(m => { if (!seen.has(m)) { seen.add(m); m.dispose(); } }); });
      geos.forEach(g => g.dispose()); Object.values(mat).forEach(m => m.dispose()); texs.forEach(t => t.dispose()); skyMat.dispose(); scene.environment && scene.environment.dispose();
      renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
    }
  };
}

/* ---------- no WebGL: the same study, drawn flat (front elevation, sun on its arc) ---------- */
function flat(sceneEl) {
  const cv = document.createElement('canvas'); cv.className = 'fallback'; cv.setAttribute('aria-hidden', 'true'); sceneEl.append(cv);
  const g = cv.getContext('2d'); let st = null, P = null;
  function draw() {
    if (!st) return; const r = sceneEl.getBoundingClientRect(), dpr = Math.min(devicePixelRatio, 2), w = r.width, h = r.height;
    cv.width = Math.max(1, w * dpr); cv.height = Math.max(1, h * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const s = sunAt(st.season, st.t), k = Math.min(1, s.alt / (38 * D2R)), low = s.hours < 12 ? SKY.lowAm : SKY.lowPm;
    const mix = (a, b) => { const A = parseInt(a.slice(1), 16), B = parseInt(b.slice(1), 16); return `rgb(${[16, 8, 0].map(sh => Math.round(((A >> sh) & 255) * (1 - k) + ((B >> sh) & 255) * k)).join(',')})`; };
    const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, mix(low[0], SKY.high[0])); gr.addColorStop(.75, mix(low[1], SKY.high[1])); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    const gy = h * .8, cx = w * (w > 620 ? .5 : .5), sc = Math.min(w / 26, h / 20);
    // sun on its arc (east on the left, as seen from the south)
    const ax = cx + Math.cos(Math.PI - (s.az - Math.PI / 2)) * sc * 13 * -1, ay = gy - Math.sin(s.alt) * sc * 15;
    g.strokeStyle = 'rgba(255,255,255,.7)'; g.setLineDash([6, 5]); g.beginPath(); for (let i = 0; i <= 40; i++) { const q = sunAt(st.season, i / 40), x = cx - Math.cos(q.az - Math.PI / 2) * sc * 13 * -1, y = gy - Math.sin(q.alt) * sc * 15; i ? g.lineTo(x, y) : g.moveTo(x, y); } g.stroke(); g.setLineDash([]);
    g.fillStyle = '#fff4d6'; g.beginPath(); g.arc(cx - Math.cos(s.az - Math.PI / 2) * sc * 13 * -1, ay, sc * .8, 0, 7); g.fill();
    g.fillStyle = '#8a9b63'; g.fillRect(0, gy, w, h - gy);
    // the house, front on, with the roof drawn as the panel plane
    const hw = HW * sc, wy = gy - (BASE + WALL) * sc, ry = gy - RIDGE * sc;
    g.fillStyle = '#f0ede6'; g.fillRect(cx - hw / 2, wy, hw, (BASE + WALL) * sc);
    g.fillStyle = '#383d45'; g.beginPath(); g.moveTo(cx - hw / 2 - .4 * sc, wy + .2 * sc); g.lineTo(cx + hw / 2 + .4 * sc, wy + .2 * sc); g.lineTo(cx + hw / 2 + .3 * sc, ry); g.lineTo(cx - hw / 2 - .3 * sc, ry); g.fill();
    const rowH = (wy - ry) / ROWS;
    for (let i = 0; i < P.n; i++) { const sl = SLOTS[i], x = cx + sl.u * sc - PW * sc / 2, y = wy - (sl.r + 1) * rowH + 2; g.fillStyle = '#16243f'; g.fillRect(x + 1, y + 1, PW * sc - 2, rowH - 3); }
    g.fillStyle = '#223040'; [-4.6, -2.3, 3.6].forEach(x => g.fillRect(cx + (x - .6) * sc, wy + .55 * sc, 1.2 * sc, 1.7 * sc)); g.fillStyle = '#9b6b43'; g.fillRect(cx + .9 * sc, gy - 2.5 * sc, 1.06 * sc, 2.2 * sc);
    if (st.shade !== 'none') { g.fillStyle = '#6f8a49'; g.beginPath(); g.arc(cx - 10.6 * sc, gy - 7 * sc, 3 * sc, 0, 7); g.fill(); }
    if (st.shade === 'heavy') { g.fillStyle = '#3e5a3f'; [[9.6, 11], [-2.6 - 9, 10]].forEach(([x, hh]) => { g.beginPath(); g.moveTo(cx + x * sc, gy - hh * sc); g.lineTo(cx + (x - 2.4) * sc, gy); g.lineTo(cx + (x + 2.4) * sc, gy); g.fill(); }); }
  }
  const ro = new ResizeObserver(draw); ro.observe(sceneEl);
  return { set(s, p) { st = s; P = p; draw(); }, intro() { }, dispose() { ro.disconnect(); cv.remove(); } };
}
