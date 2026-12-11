// Shared plumbing for the three lead dashboards (Ironclad Gym, Ember Kitchen, Harbor Realty):
// seeded sample data, a live clock that pauses off screen and in hidden tabs, value tweening, small SVG charts
// and the three.js boilerplate. Each dashboard keeps its own brand, layout and chart forms; this file only draws what it is told.
export const $ = (r, s) => r.querySelector(s);
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const rng = seed => { let x = (seed >>> 0) % 2147483647 || 1; return () => (x = x * 16807 % 2147483647) / 2147483647; };
export const hasGL = () => { try { const t = document.createElement('canvas'); return !!(t.getContext('webgl2') || t.getContext('webgl')); } catch (e) { return false; } };
export const reduceQ = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const money = (v, d = 0) => '$' + (+v).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
export const kmoney = v => v >= 1e6 ? '$' + (v / 1e6).toFixed(v >= 1e7 ? 1 : 2) + 'M' : v >= 1e4 ? '$' + Math.round(v / 1e3) + 'K' : v >= 1e3 ? '$' + (v / 1e3).toFixed(1) + 'K' : '$' + Math.round(v);
export const int = v => Math.round(v).toLocaleString('en-US');
export const pct = (v, d = 0) => (v * 100).toFixed(d) + '%';
const sround = (v, R) => Math.floor(v + R());

/* ---------- sample data: one row per channel per day, oldest first; the last row is today ---------- */
// chans: { id, v visits/day, lr lead rate, br booked rate, wr won rate, cpl $ per lead, val $ per win, rt minutes to first reply }
// dow: seven day-of-week weights, Sunday first. Reply times start slower and improve toward today (rtFrom × rt → rt).
export function sample({ seed, chans, dow, days = 182, grow = .16, rtFrom = 1.5 }) {
  const R = rng(seed), now = new Date(); now.setHours(12, 0, 0, 0);
  const D = {}; chans.forEach(c => { D[c.id] = []; });
  for (let d = 0; d < days; d++) {
    const k = d / (days - 1), date = new Date(+now - (days - 1 - d) * 864e5);
    const m = dow[date.getDay()] * (1 - grow + grow * k) * (.88 + R() * .24), rk = rtFrom + (1 - rtFrom) * Math.pow(k, .8);
    for (const c of chans) {
      const n = () => .8 + R() * .4;
      const visits = sround(c.v * m * n(), R), leads = sround(visits * c.lr * n(), R), booked = sround(leads * c.br * n(), R), won = sround(booked * c.wr * n(), R);
      D[c.id].push({ visits, leads, booked, won, spend: leads * c.cpl * n(), rev: won * c.val * n(), resp: leads * c.rt * rk * n() });
    }
  }
  return { D, days, chans, last: days - 1, now };
}
export const KEYS = ['visits', 'leads', 'booked', 'won', 'spend', 'rev', 'resp'];
// sums over days [from, to) for the chosen channels
export function sum(S, ids, from, to) {
  const o = { visits: 0, leads: 0, booked: 0, won: 0, spend: 0, rev: 0, resp: 0 };
  for (const id of ids) { const A = S.D[id]; for (let d = Math.max(0, from); d < to; d++) for (const k of KEYS) o[k] += A[d][k]; }
  return o;
}
// the selected range and the one before it, for deltas
export function period(S, ids, n) { const e = S.last + 1; return { cur: sum(S, ids, e - n, e), prev: sum(S, ids, e - 2 * n, e - n) }; }
// twelve weekly sums ending today, as rows of sums
export function weeks(S, ids, n = 12) { const e = S.last + 1, out = []; for (let w = n - 1; w >= 0; w--) out.push(sum(S, ids, e - 7 * (w + 1), e - 7 * w)); return out; }
export function weekLabels(S, n = 12) { const out = []; for (let w = n - 1; w >= 0; w--) { const d = new Date(+S.now - (7 * w + 6) * 864e5); out.push(d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })); } return out; }
// a channel's per-row ratio, guarded
export const ratio = (a, b) => b > 0 ? a / b : 0;

/* ---------- the live clock: fires a seeded event every few seconds, only while on screen, in a visible tab and not paused ---------- */
export function liveClock(el, { step, delay }) {
  let inView = false, paused = false, active = false, timer = 0, left = delay(), t0 = 0, dead = false;
  const io = new IntersectionObserver(es => { inView = es[0].isIntersecting; sync(); }, { threshold: .12 }); io.observe(el);
  const vis = () => sync(); document.addEventListener('visibilitychange', vis);
  function sync() {
    const a = !dead && inView && !document.hidden && !paused; if (a === active) return; active = a;
    if (a) { t0 = performance.now(); timer = setTimeout(tick, left); }
    else { clearTimeout(timer); left = Math.max(600, left - (performance.now() - t0)); }
  }
  function tick() { if (!active) return; step(); left = delay(); t0 = performance.now(); timer = setTimeout(tick, left); }
  return {
    pause(v) { paused = v; sync(); }, get paused() { return paused; }, get active() { return active; },
    destroy() { dead = true; clearTimeout(timer); io.disconnect(); document.removeEventListener('visibilitychange', vis); }
  };
}
// the Live / Paused button in each header (WCAG 2.2.2: anything that updates on its own can be paused)
export function liveButton(btn, clock) {
  const set = () => { btn.setAttribute('aria-pressed', clock.paused); btn.querySelector('span').textContent = clock.paused ? 'Paused' : 'Live'; btn.setAttribute('aria-label', clock.paused ? 'Live updates paused. Resume' : 'Live updates on. Pause'); };
  btn.addEventListener('click', () => { clock.pause(!clock.paused); set(); }); set();
}

/* ---------- tweening: the whole view model glides from what is shown to the new numbers ---------- */
function lerp(a, b, k) {
  if (typeof b === 'number') return typeof a === 'number' && isFinite(a) ? a + (b - a) * k : b;
  if (Array.isArray(b)) return b.map((x, i) => lerp(a && a[i], x, k));
  if (b && typeof b === 'object') { const o = {}; for (const key in b) o[key] = lerp(a && a[key], b[key], k); return o; }
  return b;
}
export function tweener(render, reduce, ms = 720) {
  let cur = null, from = null, to = null, t0 = 0, raf = 0;
  const frame = now => { const k = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - k, 3); cur = lerp(from, to, e); render(cur, to); raf = k < 1 ? requestAnimationFrame(frame) : 0; };
  return {
    set(next, instant) { to = next; if (!cur || instant || reduce) { cancelAnimationFrame(raf); raf = 0; cur = next; render(cur, to); return; } from = cur; t0 = performance.now(); if (!raf) raf = requestAnimationFrame(frame); },
    redraw() { if (cur) render(cur, to); }, stop() { cancelAnimationFrame(raf); raf = 0; }
  };
}

/* ---------- tooltips: one per dashboard; marks carry data-tip="value|label|label" ---------- */
export function tips(host) {
  const tip = document.createElement('div'); tip.className = 'tip'; tip.setAttribute('role', 'presentation'); host.append(tip);
  let on = null;
  const show = (el, x, y) => {
    if (on !== el) { on = el; tip.textContent = ''; el.dataset.tip.split('|').forEach((t, i) => { const s = document.createElement(i ? 'span' : 'b'); s.textContent = t; tip.append(s); }); }
    const hr = host.getBoundingClientRect(), tw = tip.offsetWidth, th = tip.offsetHeight;
    tip.style.transform = `translate(${Math.max(4, Math.min(hr.width - tw - 4, x - hr.left - tw / 2))}px,${Math.max(4, y - hr.top - th - 14)}px)`; tip.classList.add('on');
  };
  const move = e => { const el = e.target.closest && e.target.closest('[data-tip]'); if (!el || !host.contains(el)) { hide(); return; } show(el, e.clientX, e.clientY); };
  const hide = () => { on = null; tip.classList.remove('on'); };
  host.addEventListener('pointermove', move); host.addEventListener('pointerleave', hide);
  return { destroy() { host.removeEventListener('pointermove', move); host.removeEventListener('pointerleave', hide); tip.remove(); } };
}

/* ---------- SVG charts. T = { ink, mute, grid, surf, font }: text never wears a series color ---------- */
export function niceMax(v, n = 4) {
  // always n even steps, each a round number, so every tick label is clean
  if (!(v > 0)) return n; const raw = v / n, p = Math.pow(10, Math.floor(Math.log10(raw)));
  const s = [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].filter(x => p >= 1 || x * p * 10 % 1 === 0).filter(x => x * p >= 1 || p < 1).find(x => x * p >= raw - 1e-9) * p; return n * s;
}
// an axis top for minutes: four even steps of 1, 2, 5, 10 or 20
export const minuteMax = (vals, ref = 0) => { const m = Math.max(...vals, ref * 1.3); return 4 * ([1, 2, 2.5, 5, 10, 20, 30].find(k => 4 * k >= m) || 30); };
const tickVals = (max, n = 4) => { const out = []; for (let i = 0; i <= n; i++) out.push(max * i / n); return out; };
const tx = (x, y, s, T, a = 'start', cls = '', size = 11) => `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" text-anchor="${a}" fill="${T.mute}" font-size="${size}" font-family="${T.font}" class="${cls}">${esc(s)}</text>`;
// a bar with a 4px rounded data end and a square baseline; dir 'up' or 'right'
export function bar(x, y, w, h, fill, dir = 'up', r = 4, extra = '') {
  if (w <= 0 || h <= 0) return '';
  if (dir === 'up') { r = Math.min(r, w / 2, h); return `<path d="M${x},${y + h}V${y + r}Q${x},${y} ${x + r},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h}Z" fill="${fill}" ${extra}/>`; }
  r = Math.min(r, h / 2, w); return `<path d="M${x},${y}H${x + w - r}Q${x + w},${y} ${x + w},${y + r}V${y + h - r}Q${x + w},${y + h} ${x + w - r},${y + h}H${x}Z" fill="${fill}" ${extra}/>`;
}

// line / area over weeks. series: [{ name, vals, color, area, ends }]; ref: { v, label }; band: [i0, i1] highlights the selected range
export function lineChart({ w, h, xs, series, max, ref, band, T, fmt = int, yfmt, endW = 0, title = '' }) {
  yfmt = yfmt || fmt;
  const left = 38, right = 12 + endW, top = 12, bottom = 24, pw = Math.max(10, w - left - right), ph = Math.max(10, h - top - bottom), n = xs.length;
  max = max || niceMax(Math.max(1, ...series.flatMap(s => s.vals), ref ? ref.v * 1.15 : 0));
  const X = i => left + (n === 1 ? pw / 2 : i * pw / (n - 1)), Y = v => top + ph - Math.max(0, Math.min(1, v / max)) * ph;
  let s = `<svg class="ch" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">`;
  if (band) s += `<rect x="${X(band[0]) - (band[0] ? pw / (n - 1) / 2 : 0)}" y="${top}" width="${X(band[1]) - X(band[0]) + (band[0] ? pw / (n - 1) / 2 : 0)}" height="${ph}" fill="${T.ink}" opacity=".055"/>`;
  for (const v of tickVals(max)) s += `<line x1="${left}" x2="${left + pw}" y1="${Y(v)}" y2="${Y(v)}" stroke="${T.grid}" stroke-width="1"/>` + tx(left - 8, Y(v) + 4, yfmt(v), T, 'end', 'tn');
  const every = Math.max(1, Math.ceil(n / Math.max(2, Math.floor(pw / 74))));
  xs.forEach((l, i) => { if (i % every === 0 || i === n - 1) { if (i !== n - 1 && n - 1 - i < every * .6) return; s += tx(X(i), h - 6, l, T, i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle'); } });
  for (const S of series) {
    const pts = S.vals.map((v, i) => [X(i), Y(v)]), d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + p[1].toFixed(1)).join('');
    if (S.area) s += `<path d="${d}L${X(n - 1)},${top + ph}L${X(0)},${top + ph}Z" fill="${S.color}" opacity=".13"/>`;
    s += `<path d="${d}" fill="none" stroke="${S.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
  }
  if (ref) { const y = Y(ref.v), tail = series[0].vals.slice(-Math.ceil(n / 3)), above = Math.max(...tail) > ref.v, below = Math.min(...tail) < ref.v;
    // the label goes in the clear band: under the line if the data runs above it at the right end, over it otherwise
    const ly = above && !below ? y + 15 : above && below ? y + 15 : y - 6;
    s += `<line x1="${left}" x2="${left + pw}" y1="${y}" y2="${y}" stroke="${T.mute}" stroke-width="1.5" stroke-dasharray="6 4"/>` + `<text x="${left + 6}" y="${ly}" fill="${T.ink}" font-size="11" font-weight="600" font-family="${T.font}" class="tn">${esc(ref.label)}</text>`; }
  // end labels: pushed apart so two series that finish close together never collide
  const gap = endW > 40 ? 32 : 16, ends = series.map(S => ({ S, y: Y(S.vals[n - 1]) })).sort((a, b) => a.y - b.y);
  for (let i = 1; i < ends.length; i++) ends[i].ly = Math.max(ends[i].y, (ends[i - 1].ly ?? ends[i - 1].y) + gap);
  if (ends.length) { ends[0].ly = ends[0].ly ?? ends[0].y; const over = ends[ends.length - 1].ly - (top + ph + 4); if (over > 0) ends.forEach(e => e.ly -= over); }
  for (const { S, y, ly } of ends) { const x = X(n - 1); s += `<circle cx="${x}" cy="${y}" r="4" fill="${S.color}" stroke="${T.surf}" stroke-width="2"/>`; if (S.ends) s += `<text x="${x + 9}" y="${ly + 4}" fill="${T.ink}" font-size="12" font-weight="600" font-family="${T.font}" class="tn">${esc(fmt(S.vals[n - 1]))}</text>` + (endW > 40 ? tx(x + 9, ly + 18, S.name, T) : ''); }
  // hover columns: one readout per week with every series
  xs.forEach((l, i) => { const cw = pw / Math.max(1, n - 1); s += `<rect x="${X(i) - cw / 2}" y="${top}" width="${cw}" height="${ph}" fill="transparent" data-tip="${esc(series.map(S => fmt(S.vals[i]) + ' ' + S.name).join(' · '))}|Week of ${esc(l)}"/>`; });
  return s + '</svg>';
}

// horizontal bars: rows [{ label, v, color, tip }]; value at the tip
export function hBars({ w, rows, max, fmt = int, T, rowH = 30, labelW = 96, thick = 12, ref, title = '' }) {
  const valW = 54, pw = Math.max(10, w - labelW - valW), h = rows.length * rowH + (ref ? 18 : 4);
  max = max || niceMax(Math.max(1, ...rows.map(r => r.v), ref ? ref.v * 1.2 : 0), 4);
  let s = `<svg class="ch" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">`;
  // the reference line goes under the bars and their values
  if (ref) { const x = labelW + ref.v / max * pw; s += `<line x1="${x}" x2="${x}" y1="12" y2="${h}" stroke="${T.mute}" stroke-width="1.5" stroke-dasharray="6 4"/>` + tx(x, 9, ref.label, T, x > w - 80 ? 'end' : 'middle', 'tn'); }
  rows.forEach((r, i) => {
    const y = i * rowH + (rowH - thick) / 2 + (ref ? 14 : 0), bw = Math.max(r.v > 0 ? 2 : 0, r.v / max * pw);
    s += `<text x="0" y="${y + thick / 2 + 4}" fill="${T.ink}" font-size="12.5" font-family="${T.font}">${esc(r.label)}</text>`;
    s += `<rect x="${labelW}" y="${y}" width="${pw}" height="${thick}" fill="${T.grid}" opacity=".5" rx="2"/>` + bar(labelW, y, bw, thick, r.color, 'right', 3);
    s += `<text x="${labelW + bw + 8}" y="${y + thick / 2 + 4}" fill="${T.ink}" font-size="12.5" font-weight="600" font-family="${T.font}" class="tn" stroke="${T.surf}" stroke-width="4" stroke-linejoin="round" paint-order="stroke">${esc(r.text != null ? r.text : fmt(r.v))}</text>`;
    s += `<rect x="0" y="${y - (rowH - thick) / 2}" width="${w}" height="${rowH}" fill="transparent" data-tip="${esc(r.tip || fmt(r.v) + '|' + r.label)}"/>`;
  });
  return s + '</svg>';
}

// columns, optionally stacked: stacks [{ name, color, vals, ghost }] (ghost = outlined, for what is still on the books)
export function cols({ w, h, cats, stacks, max, ref, T, fmt = int, hi = -1, title = '', thick = 22, every }) {
  const left = 34, right = 8, top = ref ? 18 : 10, bottom = 24, pw = Math.max(10, w - left - right), ph = Math.max(10, h - top - bottom), n = cats.length, slot = pw / n, bw = Math.min(thick, slot * .62);
  const tot = i => stacks.reduce((a, S) => a + S.vals[i], 0);
  max = max || niceMax(Math.max(1, ...cats.map((_, i) => tot(i)), ref ? ref.v * 1.15 : 0));
  const Y = v => top + ph - Math.min(1, v / max) * ph;
  let s = `<svg class="ch" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">`;
  for (const v of tickVals(max)) s += `<line x1="${left}" x2="${left + pw}" y1="${Y(v)}" y2="${Y(v)}" stroke="${T.grid}" stroke-width="1"/>` + tx(left - 7, Y(v) + 4, fmt(v), T, 'end', 'tn');
  every = every || Math.max(1, Math.ceil(n / Math.max(2, Math.floor(pw / 52))));
  cats.forEach((c, i) => {
    const x = left + slot * i + (slot - bw) / 2; let acc = 0;
    if (i === hi) s += `<rect x="${left + slot * i + 1}" y="${top}" width="${slot - 2}" height="${ph}" fill="${T.ink}" opacity=".06" rx="3"/>`;
    const live = stacks.map((S, k) => [S, k]).filter(([S, k]) => S.vals[i] > .01), topK = live.length ? live[live.length - 1][1] : -1;
    stacks.forEach((S, k) => {
      const v = S.vals[i]; if (!(v > .01)) return; const y0 = Y(acc), y1 = Y(acc + v), gap = acc > 0 ? 2 : 0, hh = y0 - y1 - gap; acc += v; if (hh <= .3) return;
      s += S.ghost ? `<rect x="${x + .75}" y="${y1 + .75}" width="${bw - 1.5}" height="${Math.max(0, hh - 1.5)}" fill="none" stroke="${S.color}" stroke-width="1.5" stroke-dasharray="3 2" rx="2"/>`
        : k === topK ? bar(x, y1, bw, hh, S.color) : `<rect x="${x}" y="${y1}" width="${bw}" height="${hh}" fill="${S.color}"/>`;
    });
    if (i % every === 0 || (i === n - 1 && (n - 1) % every >= every * .6)) s += tx(left + slot * i + slot / 2, h - 6, c, T, 'middle');
    s += `<rect x="${left + slot * i}" y="${top}" width="${slot}" height="${ph}" fill="transparent" data-tip="${esc(stacks.map(S => fmt(S.vals[i]) + ' ' + S.name).join(' · '))}|${esc(c)}"/>`;
  });
  if (ref) { const y = Y(ref.v); s += `<line x1="${left}" x2="${left + pw}" y1="${y}" y2="${y}" stroke="${T.mute}" stroke-width="1.5" stroke-dasharray="6 4"/>` + tx(left + pw, y - 6, ref.label, T, 'end', 'tn'); }
  return s + '</svg>';
}

// a 12-point sparkline in the de-emphasis ink with the current week in the accent
export function spark({ w, h, vals, T, color, accent }) {
  const n = vals.length, mx = Math.max(...vals), mn = Math.min(...vals), r = mx - mn || 1, X = i => 3 + i * (w - 9) / (n - 1), Y = v => 4 + (h - 8) * (1 - (v - mn) / r);
  const d = vals.map((v, i) => (i ? 'L' : 'M') + X(i).toFixed(1) + ',' + Y(v).toFixed(1)).join('');
  return `<svg class="spk" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true"><path d="${d}" fill="none" stroke="${color}" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${X(n - 1)}" cy="${Y(vals[n - 1])}" r="3.5" fill="${accent}" stroke="${T.surf}" stroke-width="2"/></svg>`;
}

// a screen-reader table for a chart (the visible chart is the picture; this is the data)
export const srTable = (cap, head, rows) => `<table class="sr"><caption>${esc(cap)}</caption><tr>${head.map(x => `<th scope="col">${esc(x)}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map((x, i) => i ? `<td>${esc(x)}</td>` : `<th scope="row">${esc(x)}</th>`).join('')}</tr>`).join('')}</table>`;

// measures a box and calls back on resize (charts are drawn at their real pixel width, so text never scales)
export function sizer(els, cb) { const ro = new ResizeObserver(() => cb()); els.forEach(e => ro.observe(e)); return ro; }

/* ---------- three.js: renderer, soft studio reflections, render on demand, full disposal ---------- */
export function stage3d(THREE, host, { bg, fog, exposure = 1.05, shadows = true, env = [.42, .41, .4], envI = .6 }) {
  const canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  host.prepend(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = exposure;
  if (shadows) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; }
  const scene = new THREE.Scene(); scene.background = new THREE.Color(bg); if (fog) scene.fog = new THREE.Fog(bg, fog[0], fog[1]);
  const cam = new THREE.PerspectiveCamera(30, 1, .1, 400);
  // reflections from a soft gray room with one bright window, prefiltered once (no stock HDRI)
  { const e = new THREE.Scene(), bm = c => new THREE.MeshBasicMaterial({ color: c, side: THREE.BackSide });
    const shell = new THREE.Mesh(new THREE.BoxGeometry(30, 14, 30), bm(new THREE.Color(...env))); e.add(shell);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(10, 6), new THREE.MeshBasicMaterial({ color: new THREE.Color(4, 3.9, 3.7) })); win.position.set(-14.8, 3, -3); win.rotation.y = Math.PI / 2; e.add(win);
    const top = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.3, 1.3, 1.3) })); top.position.y = 6.9; top.rotation.x = Math.PI / 2; e.add(top);
    const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(e, .03).texture; scene.environmentIntensity = envI; pm.dispose();
    e.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); }
  const texs = [];
  const tex = (w, h, draw, rep) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; texs.push(t); return t; };
  let raf = 0, visible = true, dead = false, W = 1, H = 1, onFrame = () => false, onSize = () => {};
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) kick(); }, { rootMargin: '60px' }); io.observe(host);
  function kick() { if (!raf && !dead) raf = requestAnimationFrame(frame); }
  function frame() { raf = 0; if (dead) return; const busy = onFrame(performance.now() / 1000); if (visible) renderer.render(scene, cam); if (busy && visible && !document.hidden) kick(); }
  const vis = () => { if (!document.hidden) kick(); }; document.addEventListener('visibilitychange', vis);
  function size() { const r = host.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height); renderer.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); onSize(W, H); kick(); }
  const ro = new ResizeObserver(size); ro.observe(host);
  // world point -> pixel in the host
  const v = new THREE.Vector3();
  const project = (x, y, z) => { v.set(x, y, z).project(cam); return [(v.x + 1) / 2 * W, (1 - v.y) / 2 * H, v.z]; };
  return {
    renderer, scene, cam, tex, kick, project, size, canvas,
    get W() { return W; }, get H() { return H; },
    set frame(f) { onFrame = f; }, set onSize(f) { onSize = f; size(); },
    dispose() {
      dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); document.removeEventListener('visibilitychange', vis);
      const seen = new Set();
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); [].concat(o.material || []).forEach(m => { if (!seen.has(m)) { seen.add(m); m.map && m.map.dispose(); m.dispose(); } }); if (o.isInstancedMesh) o.dispose(); });
      texs.forEach(t => t.dispose()); scene.environment && scene.environment.dispose();
      renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
    }
  };
}
export const ease = { out: k => 1 - Math.pow(1 - k, 3), inOut: k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2,
  // a dropped plate: falls, lands, a small rebound
  drop: k => { if (k < .62) { const q = k / .62; return q * q; } const q = (k - .62) / .38; return 1 - Math.sin(q * Math.PI) * .09 * (1 - q); } };

/* ---------- funnels: one stage per row (or column), with the step-to-step rate between them ---------- */
// steps [{ label, v }]; mode 'center' (a true funnel), 'left' (bars from a common baseline) or 'cols' (columns, left to right)
export function funnel({ w, h = 0, steps, color, T, fmt = int, mode = 'left', title = '', rowH = 46, labelW = 118 }) {
  // when visits dwarf the rest, the first stage is drawn off scale with a break, so the later stages stay readable
  const brk = steps.length > 2 && steps[0].v > steps[1].v * 3, n = steps.length, max = Math.max(1, brk ? steps[1].v : steps[0].v),
    cut = (x0, y0, len, vert) => vert ? [0, 6].map(o => `<path d="M${x0 - 3} ${y0 + o + 4}L${x0 + len + 3} ${y0 + o - 4}" stroke="${T.surf}" stroke-width="3"/>`).join('') : [0, 6].map(o => `<path d="M${x0 + o + 4} ${y0 - 3}L${x0 + o - 4} ${y0 + len + 3}" stroke="${T.surf}" stroke-width="3"/>`).join(''), rate = i => i ? pct(ratio(steps[i].v, steps[i - 1].v), steps[i].v / Math.max(1, steps[i - 1].v) < .1 ? 1 : 0) : '';
  let s;
  if (mode === 'cols') {
    h = h || 220; const top = 26, bottom = 40, ph = h - top - bottom, slot = w / n, bw = Math.min(64, slot * .5);
    s = `<svg class="ch" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">`;
    s += `<line x1="0" x2="${w}" y1="${top + ph}" y2="${top + ph}" stroke="${T.grid}"/>`;
    steps.forEach((st, i) => {
      const x = slot * i + (slot - bw) / 2, bh = Math.max(st.v > 0 ? 2 : 0, Math.min(1, st.v / max) * ph), y = top + ph - bh;
      s += bar(x, y, bw, bh, color, 'up', 4) + (brk && !i ? cut(x, top + ph * .38, bw, true) : '') + `<text x="${x + bw / 2}" y="${y - 8}" text-anchor="middle" fill="${T.ink}" font-size="13" font-weight="700" font-family="${T.font}" class="tn">${esc(fmt(st.v))}</text>`;
      s += `<text x="${slot * i + slot / 2}" y="${top + ph + 18}" text-anchor="middle" fill="${T.ink}" font-size="12" font-family="${T.font}">${esc(st.label)}</text>`;
      if (i) s += `<text x="${slot * i}" y="${top + ph + 34}" text-anchor="middle" fill="${T.mute}" font-size="11" font-family="${T.font}" class="tn">${esc(rate(i))} →</text>`;
      s += `<rect x="${slot * i}" y="0" width="${slot}" height="${h}" fill="transparent" data-tip="${esc(fmt(st.v) + '|' + st.label + (i ? '|' + rate(i) + ' of ' + steps[i - 1].label.toLowerCase() : ''))}"/>`;
    });
    return s + '</svg>';
  }
  h = n * rowH; const valW = 58, pw = Math.max(20, w - labelW - valW);
  s = `<svg class="ch" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(title)}">`;
  steps.forEach((st, i) => {
    const bw = Math.max(st.v > 0 ? 3 : 0, Math.min(1, st.v / max) * pw), y = i * rowH + 8, th = rowH - 22;
    const x = mode === 'center' ? labelW + (pw - bw) / 2 : labelW;
    s += `<text x="0" y="${y + th / 2 + 4}" fill="${T.ink}" font-size="12.5" font-family="${T.font}">${esc(st.label)}</text>`;
    if (i) s += `<text x="0" y="${y - 3}" fill="${T.mute}" font-size="10.5" font-family="${T.font}" class="tn">↓ ${esc(rate(i))}</text>`;
    s += (mode === 'center' ? `<rect x="${x}" y="${y}" width="${bw}" height="${th}" rx="3" fill="${color}"/>` : bar(x, y, bw, th, color, 'right', 4)) + (brk && !i ? cut(x + bw * (mode === 'center' ? .5 : .7), y, th) : '');
    s += `<text x="${w}" y="${y + th / 2 + 4}" text-anchor="end" fill="${T.ink}" font-size="13" font-weight="700" font-family="${T.font}" class="tn">${esc(fmt(st.v))}</text>`;
    s += `<rect x="0" y="${i * rowH}" width="${w}" height="${rowH}" fill="transparent" data-tip="${esc(fmt(st.v) + '|' + st.label + (i ? '|' + rate(i) + ' of ' + steps[i - 1].label.toLowerCase() : ''))}"/>`;
  });
  return s + '</svg>';
}

// one bar, split into parts (part-to-whole), 2px surface gaps between parts
export function splitBar({ w, h = 18, parts, T }) {
  const tot = parts.reduce((a, p) => a + p.v, 0) || 1; let x = 0, s = `<svg class="ch" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" aria-hidden="true">`;
  const live = parts.filter(p => p.v > 0), avail = w - 2 * Math.max(0, live.length - 1);
  live.forEach((p, i) => { const pw = p.v / tot * avail; s += `<rect x="${x.toFixed(1)}" y="0" width="${Math.max(.5, pw).toFixed(1)}" height="${h}" fill="${p.color}" rx="${i === 0 || i === live.length - 1 ? 3 : 0}" data-tip="${esc(p.tip || '')}"/>`; x += pw + 2; });
  return s + '</svg>';
}

/* ---------- controls: a range switch and channel toggles that can't all be switched off ---------- */
export function segmented({ label, options, value, cls = '' }) {
  const el = document.createElement('div'); el.className = 'seg ' + cls; el.setAttribute('role', 'group'); el.setAttribute('aria-label', label);
  el.innerHTML = options.map(([v, t]) => `<button type="button" data-v="${esc(v)}" aria-pressed="${v === value}">${t}</button>`).join('');
  const fns = []; let cur = value;
  el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.dataset.v === cur) return; cur = b.dataset.v; el.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === cur)); fns.forEach(f => f()); });
  return { el, get: () => cur, on: f => fns.push(f) };
}
export function chanToggles({ label, chans, cls = '', extra = () => '' }) {
  const el = document.createElement('div'); el.className = 'chs ' + cls; el.setAttribute('role', 'group'); el.setAttribute('aria-label', label);
  el.innerHTML = chans.map(c => `<button type="button" data-v="${c.id}" aria-pressed="true"><i style="background:${c.color}" aria-hidden="true"></i><span>${esc(c.name)}</span>${extra(c)}</button>`).join('');
  const on = new Set(chans.map(c => c.id)), fns = [];
  el.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const v = b.dataset.v;
    if (on.has(v)) { if (on.size === 1) { b.animate && !reduceQ() && b.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-3px)' }, { transform: 'translateX(3px)' }, { transform: 'translateX(0)' }], 240); return; } on.delete(v); } else on.add(v);
    b.setAttribute('aria-pressed', on.has(v)); fns.forEach(f => f()); });
  return { el, get: () => chans.filter(c => on.has(c.id)).map(c => c.id), on: f => fns.push(f) };
}

/* ---------- the live feed: newest on top, a fixed number of rows, times that age ---------- */
export const ago = ms => { const m = Math.floor(ms / 6e4); return m < 1 ? 'just now' : m < 60 ? m + ' min ago' : Math.floor(m / 60) + ' hr ago'; };
// keeps the last 40 events; shows the newest few that pass the channel filter
export function feed(list, { max = 5, row, reduce }) {
  const hist = []; let keep = () => true;
  const ages = () => list.querySelectorAll('[data-t]').forEach(el => { el.textContent = ago(Date.now() - +el.dataset.t); });
  function draw(fresh) {
    const show = hist.filter(keep).slice(0, max);
    list.innerHTML = show.map(it => `<li${it === fresh && !reduce ? ' class="new"' : ''}>${row(it)}</li>`).join(''); ages();
  }
  return {
    push(it, quiet) { hist.unshift(it); hist.length = Math.min(hist.length, 40); if (!quiet) draw(it); },
    filter(f) { keep = f; draw(); }, draw, ages, hist
  };
}
// a few names for sample leads (first name and initial only)
export const FIRST = ['Maya', 'Jordan', 'Priya', 'Luis', 'Hannah', 'Marcus', 'Elena', 'Sam', 'Aisha', 'Tom', 'Grace', 'Diego', 'Nora', 'Kenji', 'Leah', 'Omar', 'Chloe', 'Ben', 'Rosa', 'Theo', 'Ivy', 'Malik', 'June', 'Felix'];
export const INIT = 'ABCDGHKLMNPRSTVW';
export const pick = (R, a) => a[Math.floor(R() * a.length) % a.length];
// chooses a channel in proportion to its share of leads
export function pickChan(R, chans, ids) { const pool = chans.filter(c => ids.includes(c.id)), tot = pool.reduce((a, c) => a + c.v * c.lr, 0); let x = R() * tot; for (const c of pool) { x -= c.v * c.lr; if (x <= 0) return c; } return pool[pool.length - 1]; }
