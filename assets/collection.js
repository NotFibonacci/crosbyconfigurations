// The collection: ten tools, each shown in three "worlds" that take over the stage.
import { A } from './worlds-a.js';
import { B } from './worlds-b.js';
import { C } from './worlds-c.js';
import { moving } from './flag-moving.js';
import { tile } from './flag-tile.js';
import { solar } from './flag-solar.js';
import { heat } from './flag-heat.js';
import { windows } from './flag-windows.js';
import { plumber } from './flag-plumber.js';
import { bakery } from './flag-bakery.js';
import { landscape } from './flag-landscape.js';
import { bottle } from './flag-bottle.js';
import { candle } from './flag-candle.js';
import { planter } from './flag-planter.js';
import { skin } from './flag-skin.js';
import { brew } from './flag-brew.js';
import { sauce } from './flag-sauce.js';
import { gym } from './flag-gym.js';
import { resto } from './flag-resto.js';
import { realty } from './flag-realty.js';
import { property } from './flag-property.js';
import { law } from './flag-law.js';
import { venue } from './flag-venue.js';
import { cater } from './flag-cater.js';
import { supper } from './flag-supper.js';

export const FOUNDING = { left: 3, total: 6, off: 0.3 };  // 6 founding spots in all, 3 already taken
export const TOOLS = [
  { id: 'quote', no: '01', name: 'Quote builder', price: 1260, blurb: 'Customers price the job themselves in under a minute. You get the lead with every detail filled in.', w: ['moving', 'millwork', 'tile'] },
  { id: 'savings', no: '02', name: 'Savings calculator', price: 840, blurb: 'Show customers what they save before they ask. "Too expensive" becomes "pays for itself".', w: ['solar', 'heat', 'windows'] },
  { id: 'reskin', no: '03', name: 'Website reskin', price: 1750, blurb: 'Your content, rebuilt with a modern look, faster pages and clear ways to book.', w: ['plumber', 'bakery', 'landscape'] },
  { id: 'booking', no: '04', name: 'Booking widget', price: 630, blurb: 'People grab a time without a phone call. Syncs with the calendar you already use.', w: ['clean', 'barber', 'groom'] },
  { id: 'config', no: '05', name: 'Product configurator', price: 1540, blurb: 'Buyers pick colors, finishes and personalization and watch the product change as the price updates.', w: ['bottle', 'candle', 'planter'] },
  { id: 'seo', no: '06', name: 'SEO foundations', price: 700, blurb: 'Titles, structure, speed and schema done properly, so the right customers find you on Google and in AI answers.', w: ['coffee', 'dental', 'auto'] },
  { id: 'landing', no: '07', name: 'Landing page', price: 1050, blurb: 'One page for a launch, an ad campaign or your best seller, built to make one thing happen.', w: ['skin', 'brew', 'sauce'] },
  { id: 'dash', no: '08', name: 'Lead dashboard', price: 1400, blurb: 'One screen that shows where customers come from and which ones turn into money.', w: ['gym', 'resto', 'realty'] },
  { id: 'auto', no: '09', name: 'Admin automation', price: 840, blurb: 'Follow-ups, reminders and data entry that run on their own. You approve, it sends.', w: ['cpa', 'law', 'property'] },
  { id: 'intake', no: '10', name: 'Lead qualifier', price: 700, blurb: 'A few friendly questions that sort serious buyers from browsers and send each to the right place.', w: ['venue', 'cater', 'supper'] }
];
const WORLDS = { ...A, ...B, ...C, moving, tile, solar, heat, windows, plumber, bakery, landscape, bottle, candle, planter, skin, brew, sauce, gym, resto, realty, property, law, venue, cater, supper };
export const fmt = n => '$' + Math.round(n).toLocaleString('en-US');
export const found = p => Math.round(p * (1 - FOUNDING.off) / 10) * 10;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
// shown under every demo, in the bezel and in full screen
export const MOCK_NOTE = "3D mockups shown; we'd use your real product photos.";

/* ---------- helpers every world can use ---------- */
let uid = 0;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const ui = {
  esc, fmt, reduce,
  el(tag, cls, html) { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; },
  range({ label, min, max, step = 1, value, out = v => v, cls = '' }) {
    const id = 'r' + (++uid), wrap = ui.el('div', 'ctl rng ' + cls);
    wrap.innerHTML = `<label for="${id}"><span>${label}</span><output>${out(value)}</output></label><input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${value}">`;
    const inp = wrap.querySelector('input'), o = wrap.querySelector('output');
    const set = () => { o.textContent = out(+inp.value); wrap.style.setProperty('--p', ((inp.value - min) / (max - min) * 100) + '%'); };
    inp.addEventListener('input', set); set();
    return { el: wrap, input: inp, get: () => +inp.value, on: f => inp.addEventListener('input', f) };
  },
  chips({ label, options, value, multi = false, cls = '' }) {
    const wrap = ui.el('div', 'ctl chp ' + cls), lid = 'l' + (++uid);
    const vals = new Set([].concat(value ?? []));
    wrap.innerHTML = `<span class="ctl-l" id="${lid}">${label}</span><div class="opts" role="group" aria-labelledby="${lid}">` +
      options.map(([v, t, sub]) => `<button type="button" data-v="${esc(v)}" aria-pressed="${vals.has(v)}">${t}${sub ? `<small>${sub}</small>` : ''}</button>`).join('') + '</div>';
    const fns = [];
    wrap.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const v = b.dataset.v;
      if (multi) { vals.has(v) ? vals.delete(v) : vals.add(v); } else { vals.clear(); vals.add(v); }
      wrap.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', vals.has(x.dataset.v))); fns.forEach(f => f()); });
    return { el: wrap, get: () => multi ? [...vals] : [...vals][0], on: f => fns.push(f) };
  },
  toggle({ label, checked = false, cls = '' }) {
    const wrap = ui.el('label', 'ctl tgl ' + cls); wrap.innerHTML = `<input type="checkbox" ${checked ? 'checked' : ''}><i aria-hidden="true"></i><span>${label}</span>`;
    const inp = wrap.querySelector('input'); return { el: wrap, get: () => inp.checked, on: f => inp.addEventListener('change', f) };
  },
  // rolls a number to its new value
  tween(node, to, f = fmt, ms = 650) {
    const from = +(node.dataset.v || 0); node.dataset.v = to;
    if (reduce || from === to) { node.textContent = f(to); return; }
    const t0 = performance.now(); const step = now => { const k = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - k, 3); node.textContent = f(from + (to - from) * e); if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step);
  },
  canvas(root, cls = 'bgc') {
    const c = ui.el('canvas', cls); c.setAttribute('aria-hidden', 'true'); root.prepend(c); const g = c.getContext('2d');
    const s = { c, g, w: 1, h: 1, dpr: Math.min(devicePixelRatio, 2) };
    s.resize = () => { const r = c.getBoundingClientRect(); s.w = r.width; s.h = r.height; c.width = s.w * s.dpr; c.height = s.h * s.dpr; g.setTransform(s.dpr, 0, 0, s.dpr, 0, 0); };
    s.resize(); new ResizeObserver(s.resize).observe(c); return s;
  },
  rand(seed) { let x = seed || 1; return () => (x = (x * 16807) % 2147483647) / 2147483647; }
};

/* ---------- the stage ---------- */
export function mountCollection({ index, room, onTry }) {
  const stage = room.querySelector('.stage'), tradesEl = room.querySelector('.trades');
  let cur = { tool: null, w: null, inst: null, loops: [] }, visible = false, loaded = new Set();
  const css = new Set();
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { rootMargin: '100px' }).observe(stage);

  index.innerHTML = TOOLS.map(t => `<button type="button" role="tab" id="tab-${t.id}" aria-selected="false" aria-controls="room" data-t="${t.id}"><span class="no">No. ${t.no}</span><span class="nm">${t.name}</span><span class="pr">${FOUNDING.left ? `<s>${fmt(t.price)}</s>from ${fmt(found(t.price))}` : 'from ' + fmt(t.price)}</span></button>`).join('');
  index.addEventListener('click', e => { const b = e.target.closest('button'); if (b) open(b.dataset.t); });
  index.addEventListener('keydown', e => { if (!/Arrow(Left|Right)/.test(e.key)) return; const bs = [...index.querySelectorAll('button')]; const i = bs.indexOf(document.activeElement); if (i < 0) return; const n = bs[(i + (e.key === 'ArrowRight' ? 1 : bs.length - 1)) % bs.length]; n.focus(); open(n.dataset.t); });
  tradesEl.addEventListener('click', e => { const b = e.target.closest('button'); if (b) show(b.dataset.w); });

  function fonts(q) { if (!q || loaded.has(q)) return; loaded.add(q); const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = `https://fonts.googleapis.com/css2?${q.split('|').map(f => 'family=' + f.replace(/ /g, '+')).join('&')}&display=swap`; document.head.append(l); }
  function style(W) { if (css.has(W.id)) return; css.add(W.id); const s = document.createElement('style'); s.textContent = W.css; document.head.append(s); }

  function open(id, wid) {
    const t = TOOLS.find(x => x.id === id); if (!t) return;
    index.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.t === id));
    room.querySelector('#room-no').textContent = 'No. ' + t.no;
    room.querySelector('#room-name').textContent = t.name;
    room.querySelector('#room-blurb').textContent = t.blurb;
    room.querySelector('#room-price').innerHTML = FOUNDING.left ? `<s>${fmt(t.price)}</s><b>${fmt(found(t.price))}</b><span class="k">Founding-client price</span>` : `<b>from ${fmt(t.price)}</b>`;
    tradesEl.innerHTML = t.w.map(w => `<button type="button" role="tab" aria-selected="false" data-w="${w}">${WORLDS[w].biz}</button>`).join('');
    cur.tool = t; show(wid || t.w[0]);
    // warm the fonts for the other two worlds
    t.w.forEach(w => fonts(WORLDS[w].fonts));
  }

  function show(wid) {
    const W = WORLDS[wid]; if (!W || cur.w === wid) return;
    tradesEl.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.w === wid));
    fonts(W.fonts); style(W);
    const old = stage.querySelector('.world'); const oldInst = cur.inst; const oldLoops = cur.loops;
    const root = ui.el('div', 'world w-' + W.id); root.setAttribute('aria-label', `${W.biz}, a sample ${cur.tool.name.toLowerCase()}`);
    cur.loops = [];
    const ctx = {
      ...ui, tool: cur.tool, biz: W.biz,
      loop(fn) { const L = { fn, on: true, raf: 0 }; let last = performance.now();
        const step = now => { if (!L.on) return; const dt = Math.min(.05, (now - last) / 1000); last = now; if (visible) fn(now / 1000, dt); L.raf = requestAnimationFrame(step); };
        if (reduce) fn(3, 0); else L.raf = requestAnimationFrame(step); cur.loops.push(L); return () => { L.on = false; cancelAnimationFrame(L.raf); }; },
      tryIt(label) { onTry && onTry(cur.tool.id, label); }
    };
    cur.inst = W.mount(root, ctx) || {};
    const tag = ui.el('span', 'sample', 'Sample business · sample rates'); root.append(tag);
    stage.append(root);
    if (old) { root.classList.add('enter'); setTimeout(() => { oldLoops.forEach(L => { L.on = false; cancelAnimationFrame(L.raf); }); oldInst && oldInst.destroy && oldInst.destroy(); old.remove(); }, reduce ? 0 : 720); }
    cur.w = wid;
  }
  // the mockup note: once in the bezel footer, and again in the full-screen bar (the footer isn't on screen there)
  const foot = room.querySelector('.bezel-f');
  if (foot) { const n = ui.el('span', 'label mock-note', esc(MOCK_NOTE)); const lab = foot.querySelector('.label'); lab ? lab.after(n) : foot.prepend(n); }
  // full screen: real Fullscreen API where it exists, a fixed overlay elsewhere (iPhone Safari).
  // A bar pinned to the top holds the exit button and the note; the stage is padded by its height so it covers nothing.
  const fsBtn = room.querySelector('[data-fs]');
  const bar = ui.el('div', 'fs-bar'); const exit = ui.el('button', 'fs-exit', 'Exit full screen <span aria-hidden="true">✕</span>'); exit.type = 'button';
  bar.append(exit, ui.el('span', 'mock-note', esc(MOCK_NOTE))); stage.prepend(bar);
  const isFs = () => document.fullscreenElement === stage || stage.classList.contains('fs');
  function enter() { if (stage.requestFullscreen && document.fullscreenEnabled) stage.requestFullscreen().catch(() => fake(true)); else fake(true); }
  function leave() { if (document.fullscreenElement) document.exitFullscreen(); fake(false); }
  function fake(on) { stage.classList.toggle('fs', on); document.documentElement.style.overflow = on ? 'hidden' : ''; sync(); }
  const barH = () => stage.style.setProperty('--fsbar', bar.offsetHeight + 'px');
  new ResizeObserver(barH).observe(bar);
  function sync() { const on = isFs(); fsBtn && fsBtn.setAttribute('aria-pressed', on); stage.classList.toggle('is-fs', on); if (on) { barH(); stage.scrollTop = 0; exit.focus({ preventScroll: true }); } }
  fsBtn && fsBtn.addEventListener('click', () => isFs() ? leave() : enter());
  exit.addEventListener('click', leave);
  document.addEventListener('fullscreenchange', sync);
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && stage.classList.contains('fs')) fake(false); });
  return { open, get tool() { return cur.tool && cur.tool.id; } };
}
