// The collection: ten tools, each shown in three "worlds" that take over the stage.
// Each world's code loads only when it is first shown (dynamic import), so a visitor downloads one world, not thirty.
// The registry below holds just what the page needs before that: the business name for the switch, and how to load it.
const W_ = (biz, load) => ({ biz, load });
const REG = {
  moving: W_('Carryall Moving', () => import('./flag-moving.js').then(m => m.moving)),
  millwork: W_('Oak & Iron Millwork', () => import('./worlds-a.js').then(m => m.A.millwork)),
  tile: W_('Grout & Co. Tile', () => import('./flag-tile.js').then(m => m.tile)),
  solar: W_('Sunward Solar', () => import('./flag-solar.js').then(m => m.solar)),
  heat: W_('Ember & Frost Heat Pumps', () => import('./flag-heat.js').then(m => m.heat)),
  windows: W_('Clearview Windows', () => import('./flag-windows.js').then(m => m.windows)),
  plumber: W_('Flowline Plumbing', () => import('./flag-plumber.js').then(m => m.plumber)),
  bakery: W_('Rise & Crumb Bakery', () => import('./flag-bakery.js').then(m => m.bakery)),
  landscape: W_('Greenline Landscapes', () => import('./flag-landscape.js').then(m => m.landscape)),
  clean: W_('Spotless Co.', () => import('./worlds-b.js').then(m => m.B.clean)),
  barber: W_('The Fade Room', () => import('./worlds-b.js').then(m => m.B.barber)),
  groom: W_('Pawsh Grooming', () => import('./worlds-b.js').then(m => m.B.groom)),
  bottle: W_('Summit Bottle Co.', () => import('./flag-bottle.js').then(m => m.bottle)),
  candle: W_('Wick & Ember', () => import('./flag-candle.js').then(m => m.candle)),
  planter: W_('Terra Pots', () => import('./flag-planter.js').then(m => m.planter)),
  coffee: W_('Third Wave Roasters', () => import('./worlds-b.js').then(m => m.B.coffee)),
  dental: W_('Brightside Dental', () => import('./worlds-b.js').then(m => m.B.dental)),
  auto: W_('Torque Auto Repair', () => import('./worlds-b.js').then(m => m.B.auto)),
  skin: W_('Lumen Skin', () => import('./flag-skin.js').then(m => m.skin)),
  brew: W_('Dockside Brewing', () => import('./flag-brew.js').then(m => m.brew)),
  sauce: W_('Diablo Drip', () => import('./flag-sauce.js').then(m => m.sauce)),
  gym: W_('Ironclad Gym', () => import('./flag-gym.js').then(m => m.gym)),
  resto: W_('Ember Kitchen', () => import('./flag-resto.js').then(m => m.resto)),
  realty: W_('Harbor Realty', () => import('./flag-realty.js').then(m => m.realty)),
  cpa: W_('Ledgerline CPA', () => import('./worlds-c.js').then(m => m.C.cpa)),
  law: W_('Barrow & Lane Law', () => import('./flag-law.js').then(m => m.law)),
  property: W_('Keystone Property', () => import('./flag-property.js').then(m => m.property)),
  venue: W_('Willowmere Estate', () => import('./flag-venue.js').then(m => m.venue)),
  cater: W_('Saffron Table', () => import('./flag-cater.js').then(m => m.cater)),
  supper: W_('The Gilded Spoon', () => import('./flag-supper.js').then(m => m.supper))
};
const got = {};  // id -> loaded world module, once it has arrived
const load = id => got[id] ? Promise.resolve(got[id]) : REG[id].load().then(W => (got[id] = W));

export const FOUNDING = { left: 3, total: 6, off: 0.3 };  // 6 founding spots in all, 3 already taken
// Site packages. Tool prices are in TOOLS below. The same numbers appear as static text in /index.html (for search engines
// and no-JS visitors): change both together. `grep -rn '2,450\|1,750\|245' index.html` finds them.
export const SITE = { site: 2450, pages: 5, perPage: 245, redesignPages: 6, care: 245 };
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
export function mountCollection({ index, room, onTry, lazy = false }) {
  const stage = room.querySelector('.stage'), tradesEl = room.querySelector('.trades');
  let cur = { tool: null, w: null, inst: null, loops: [] }, want = null, visible = false, armed = !lazy, loaded = new Set();
  const css = new Set();
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }, { rootMargin: '100px' }).observe(stage);
  // lazy: nothing is downloaded until the visitor is on the way down to the collection (about a screen away)
  if (!armed) { const io = new IntersectionObserver(es => { if (!es[0].isIntersecting) return; io.disconnect(); armed = true; want && show(want, true); }, { rootMargin: '0px 0px 100% 0px' }); io.observe(room); }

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
    tradesEl.innerHTML = t.w.map(w => `<button type="button" role="tab" aria-selected="false" data-w="${w}">${REG[w].biz}</button>`).join('');
    cur.tool = t; show(wid || t.w[0]);
  }

  // the wait: a quiet strip while a world's code arrives. With a world already on the stage it sits on top of it; on an empty stage it holds the space.
  const wait = ui.el('div', 'stage-wait'); wait.setAttribute('role', 'status');
  function waiting(on, wid, failed) {
    if (!on) { wait.remove(); return; }
    wait.classList.toggle('over', !!stage.querySelector('.world')); wait.classList.toggle('failed', !!failed);
    wait.innerHTML = failed ? `<span>${esc(REG[wid].biz)} didn't load. Check your connection.</span><button type="button">Reload the page</button>` : `<span>Loading ${esc(REG[wid].biz)}</span><i aria-hidden="true"></i>`;
    if (failed) wait.querySelector('button').onclick = () => location.reload();
    if (!wait.isConnected) stage.append(wait);
  }

  function show(wid, force) {
    if (!REG[wid]) return;
    tradesEl.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.w === wid));
    if (!force && want === wid) return;  // already on the stage, or on its way
    want = wid;
    if (cur.w === wid) { waiting(false); return; }
    if (!armed) return;
    if (!got[wid]) waiting(true, wid);
    load(wid).then(W => { if (want === wid && cur.w !== wid) mount(W); }, () => { if (want === wid) waiting(true, wid, true); });
  }

  function mount(W) {
    waiting(false);
    tradesEl.querySelectorAll('button').forEach(b => b.setAttribute('aria-selected', b.dataset.w === W.id));
    fonts(W.fonts); style(W);
    const old = stage.querySelector('.world:not(.leaving)'); const oldInst = cur.inst; const oldLoops = cur.loops;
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
    if (old) { old.classList.add('leaving'); root.classList.add('enter'); setTimeout(() => { oldLoops.forEach(L => { L.on = false; cancelAnimationFrame(L.raf); }); oldInst && oldInst.destroy && oldInst.destroy(); old.remove(); }, reduce ? 0 : 720); }
    cur.w = W.id;
    // once one world is up, fetch the other two businesses for this tool in idle time so switching is instant
    const t = cur.tool, idle = window.requestIdleCallback || (f => setTimeout(f, 1200));
    idle(() => t.w.forEach(w => { if (w !== W.id) load(w).then(X => fonts(X.fonts), () => {}); }));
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
