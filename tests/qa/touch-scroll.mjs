// Real touch-scroll test on a phone (390x844, DPR 2, isMobile, hasTouch), driven by CDP Input.synthesizeScrollGesture
// with gestureSourceType 'touch' (respects touch-action and preventDefault like a real phone).
// ROOT=/home/claude/wtM PORT=8180 node /home/claude/tools/touch-scroll.mjs [--only=a,b] [--api] [--nohome] [--noworlds] [--film=dir]
import { fileURLToPath as __f } from 'url'; import __p from 'path'; const HERE = __p.dirname(__f(import.meta.url));  // tools live next to this file
import { serve, newPage } from './lib.mjs';
const {  chromium  } = await import(process.env.PW || '/home/claude/.npm-global/lib/node_modules/playwright/index.mjs');  // PW = path to a playwright install
import fs from 'fs';
const arg = k => { const a = process.argv.find(x => x.startsWith('--' + k)); return a ? (a.split('=')[1] ?? true) : null; };
const only = arg('only') ? arg('only').split(',') : null, api = !!arg('api'), film = arg('film');
const VIS = JSON.parse(fs.readFileSync(HERE + '/vis.json', 'utf8'));
// worlds with a drag on the visual that must keep working for horizontal drags
const DRAG = (process.env.DRAG || 'moving,solar,plumber,bakery,landscape,bottle,candle,planter,skin,cater,supper,venue').split(',');
const PORT = +(process.env.PORT || 8180); const srv = serve(PORT);
// the window must match the phone viewport: headless keeps an 800x600 window, and in real (API) full screen it drops
// touches below y=600
const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--window-size=390,844'] }); const errs = [];
const pg = await newPage(b, 'phone844', PORT, errs);
if (!api) await pg.addInitScript(() => { Element.prototype.requestFullscreen = undefined; });  // iPhone Safari: the overlay path
const cdp = await pg.context().newCDPSession(pg);
const sleep = ms => pg.waitForTimeout(ms);
// Input.synthesizeScrollGesture({gestureSourceType:'touch'}) is a no-op in this headless Chromium (it does not move even a
// plain page), so gestures are real CDP touch sequences: touchStart, ~16ms touchMoves, touchEnd. They go through the
// browser's input pipeline like a phone's touches: touch-action and preventDefault on touchmove both stop the scroll.
const touchDrag = async (x, y, dx, dy, steps = 14, ms = 16) => {
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  for (let i = 1; i <= steps; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x + dx * i / steps, y: y + dy * i / steps }] }); await new Promise(r => setTimeout(r, ms)); }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
};
const swipe = async (x, y, dy, dx = 0) => { await touchDrag(Math.round(x), Math.round(y), dx, dy); await sleep(450); };
// total scroll (page + the full-screen stage, which is the page there)
// (in full screen the page behind is locked, so only the stage counts)
const pos = () => pg.evaluate(() => { const st = document.querySelector('.stage.is-fs'); return st ? st.scrollTop : scrollY; });
// the world's control state (aria-pressed etc.), a second signal that a drag did something when the visual also idles
const state = () => pg.evaluate(() => { const ws = document.querySelectorAll('.stage .world'), w = ws[ws.length - 1]; return [...w.querySelectorAll('[aria-pressed],[aria-checked],[aria-valuenow],[aria-selected]')].map(e => ['aria-pressed', 'aria-checked', 'aria-valuenow', 'aria-selected'].map(a => e.getAttribute(a)).join()).join('|'); });
// put a page point at a comfortable y, then swipe up from it; returns the scroll delta and what was under the finger
async function swipeUpOn(getPoint, label) {
  let p = await pg.evaluate(getPoint);
  if (!p) return { label, res: 'none' };
  // bring the point to ~y=600 (page or full-screen stage)
  await pg.evaluate(({ y }) => { const st = document.querySelector('.stage.is-fs'); const dy = y - 600; if (st) st.scrollTop += dy; else scrollBy(0, dy); }, p);
  await sleep(150);
  p = await pg.evaluate(getPoint);
  const hit = await pg.evaluate(({ x, y }) => { const e = document.elementFromPoint(x, y); if (!e) return '-'; let s = e.tagName.toLowerCase(); if (e.className && typeof e.className === 'string') s += '.' + e.className.trim().split(/\s+/)[0]; if (e.type) s += '[' + e.type + ']'; return s; }, p);
  const vw = await pg.evaluate(() => [innerWidth, innerHeight]);
  if (!p || p.x < 1 || p.x > vw[0] - 1 || p.y < 1 || p.y > vw[1] - 1) return { label, res: 'none', hit: 'offscreen ' + (p && Math.round(p.x) + ',' + Math.round(p.y)) };
  const dist = Math.min(320, p.y - 10);
  const room = await pg.evaluate(() => { const st = document.querySelector('.stage.is-fs'); return st ? st.scrollHeight - st.clientHeight - st.scrollTop : document.documentElement.scrollHeight - innerHeight - scrollY; });
  if (room < 60) {
    // at the end of the page: swipe the other way (finger down) and expect the page to scroll back up
    const back = await pos(), dn = Math.min(300, (await pg.evaluate(() => innerHeight)) - 15 - p.y);
    if (back < 40) return { label, res: 'fits', d: 0, hit };
    if (dn < 80) return { label, res: 'none', hit: hit + ' (page end, no room)' };
    const a = await pos(); await swipe(p.x, p.y, dn); const z = await pos(); const d = Math.round(z - a);
    return { label, res: -d >= Math.min(100, dn * .4, back - 5) ? 'ok' : 'FAIL', d, hit: hit + ' (swiped down at page end)', y: Math.round(p.y) };
  }
  const a = await pos(); await swipe(p.x, p.y, -dist); const z = await pos();
  const d = Math.round(z - a);
  // content can shrink while it animates (a feed): reaching the end counts
  const endNow = await pg.evaluate(() => { const st = document.querySelector('.stage.is-fs'); return st ? st.scrollHeight - st.clientHeight - st.scrollTop : document.documentElement.scrollHeight - innerHeight - scrollY; });
  if (d > 20 && endNow < 3) return { label, res: 'ok', d, hit: hit + ' (to the end)', y: Math.round(p.y) };
  return { label, res: d >= Math.min(120, dist * .45, room - 5) ? 'ok' : 'FAIL', d, hit, y: Math.round(p.y) };
}
// pixel difference between two PNG shots, decoded in the page
async function diff(A, B) {
  return pg.evaluate(async ([a, b]) => {
    const load = s => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = 'data:image/png;base64,' + s; });
    const [ia, ib] = await Promise.all([load(a), load(b)]); const w = Math.min(ia.width, ib.width), h = Math.min(ia.height, ib.height);
    const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d', { willReadFrequently: true });
    x.drawImage(ia, 0, 0); const da = x.getImageData(0, 0, w, h).data; x.clearRect(0, 0, w, h); x.drawImage(ib, 0, 0); const db = x.getImageData(0, 0, w, h).data;
    let n = 0; for (let i = 0; i < da.length; i += 4) if (Math.abs(da[i] - db[i]) + Math.abs(da[i + 1] - db[i + 1]) + Math.abs(da[i + 2] - db[i + 2]) > 30) n++;
    return n / (w * h);
  }, [A.toString('base64'), B.toString('base64')]);
}
const visPoint = sel => () => { const st = document.querySelector('.stage'), ws = st.querySelectorAll('.world'), w = ws[ws.length - 1], V = w && w.querySelector(sel); if (!V) return null; const r = V.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, top: r.top, h: r.height }; };
const visPointFn = sel => pg.evaluate(s => { window.__vsel = s; }, sel);
// controls: a range input if there is one, else the first control below the visual
const ctlPoint = () => {
  const st = document.querySelector('.stage'), ws = st.querySelectorAll('.world'), w = ws[ws.length - 1], V = w.querySelector(window.__vsel);
  const shown = el => { const r = el.getBoundingClientRect(); if (r.width < 8 || r.height < 8) return false; for (let e = el; e && e !== document.body; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden') return false; } return true; };
  const vb = V ? V.getBoundingClientRect().bottom : -1e9;
  const out = el => !V || !V.contains(el);
  const rng = [...w.querySelectorAll('input[type=range],[role=slider]')].filter(e => shown(e) && out(e));
  const any = [...w.querySelectorAll('input:not([type=hidden]),select,button,textarea,label,[role=slider],[role=radio]')].filter(e => shown(e) && out(e) && !e.closest('header,[data-hd]'));
  const below = any.filter(e => e.getBoundingClientRect().top >= vb - 2);
  // worlds whose controls live inside the visual (booking cards): a control there; worlds with no controls: content under the visual
  const inV = V ? [...V.querySelectorAll('input:not([type=hidden]),select,button,textarea,[role=slider],[role=radio]')].filter(shown) : [];
  const txt = [...w.querySelectorAll('p,li,h3,h4,dl,table,figure')].filter(e => shown(e) && out(e) && e.getBoundingClientRect().top >= vb - 2);
  const el = rng[0] || below[0] || any[0] || inV[inV.length - 1] || txt[0]; if (!el) return null;
  const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2, tag: el.tagName.toLowerCase() + (el.type ? '[' + el.type + ']' : '') };
};
// touch-action on everything in the world that blocks vertical panning (diagnostic)
const blockers = () => { const st = document.querySelector('.stage'), ws = st.querySelectorAll('.world'), w = ws[ws.length - 1];
  return [...w.querySelectorAll('*')].filter(e => { const t = getComputedStyle(e).touchAction; return t !== 'auto' && !/pan-y|manipulation/.test(t); }).filter(e => e.getBoundingClientRect().height > 0).map(e => e.tagName.toLowerCase() + '.' + String(e.className.baseVal ?? e.className).split(' ')[0] + ':' + getComputedStyle(e).touchAction).slice(0, 4); };

const rows = [];
await pg.goto(`http://localhost:${PORT}/?nopop`, { waitUntil: 'load' }); await sleep(1800);
await pg.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });

// ---------- homepage ----------
if (!arg('nohome')) {
  await pg.waitForFunction(() => document.querySelector('#dev.on') || document.documentElement.classList.contains('no3d'), null, { timeout: 15000 }).catch(() => {});
  await pg.evaluate(() => scrollTo(0, 0)); await sleep(300);
  const prog = () => pg.evaluate(() => { const h = document.getElementById('top'), r = h.getBoundingClientRect(); return Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - innerHeight))); });
  const c = await pg.evaluate(() => { const e = document.getElementById('dev'); if (!e) return null; const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: Math.min(r.top + r.height / 2, innerHeight * .55) }; });
  if (c) {
    const hit = await pg.evaluate(({ x, y }) => document.elementFromPoint(x, y)?.id || document.elementFromPoint(x, y)?.tagName, c);
    const p0 = await prog(), y0 = await pos(); await swipe(c.x, c.y, -320); const p1 = await prog(), y1 = await pos();
    // keep swiping on the canvas: the dive must keep advancing
    for (let i = 0; i < 4; i++) await swipe(c.x, c.y, -320); const p2 = await prog();
    rows.push({ k: 'home', w: 'hero', v: 'laptop', res: y1 - y0 > 120 && p1 > p0 && p2 > p1 ? 'ok' : 'FAIL', d: Math.round(y1 - y0), hit, extra: `p ${p0.toFixed(2)}>${p1.toFixed(2)}>${p2.toFixed(2)}` });
  } else rows.push({ k: 'home', w: 'hero', v: 'laptop', res: 'FAIL', extra: 'no canvas' });
  // sections: a few elements each, plus the named targets
  const targets = await pg.evaluate(() => {
    const out = []; const pick = (sel, label) => { const e = document.querySelector(sel); if (e) { e.setAttribute('data-ts', label); out.push(label); } };
    pick('#e-pages', 'estimator range');
    document.querySelectorAll('#pricing details').forEach((d, i) => { if (i < 6) { const s = d.querySelector('summary') || d; s.setAttribute('data-ts', 'pricing row ' + i); out.push('pricing row ' + i); } });
    for (const id of ['collection', 'work', 'pricing', 'process', 'about', 'faq', 'start']) {
      const s = document.getElementById(id); if (!s) continue;
      const els = [...s.querySelectorAll('h2,p,img,canvas,svg,a,button,input,select,textarea,label,summary,li,figure,table,output')].filter(e => { const r = e.getBoundingClientRect(); return r.height > 20 && r.width > 20 && !e.closest('.stage') && !e.hasAttribute('data-ts'); });
      const step = Math.max(1, Math.floor(els.length / 6)); for (let i = 0; i < els.length && out.filter(o => o.startsWith(id)).length < 6; i += step) { const l = id + ' ' + els[i].tagName.toLowerCase() + i; els[i].setAttribute('data-ts', l); out.push(l); }
    }
    return out;
  });
  for (const t of targets) {
    const r = await swipeUpOn(new Function(`const e=document.querySelector('[data-ts="${t}"]'); if(!e) return null; const r=e.getBoundingClientRect(); if(!r.height) return null; return {x:r.left+Math.min(r.width/2,180),y:r.top+Math.min(r.height/2,60)};`), t);
    rows.push({ k: 'home', w: t.split(' ')[0], v: t, ...r });
  }
  // the chat: a swipe on the open panel's message log scrolls the log; the page behind is locked by design
  await pg.evaluate(() => scrollTo(0, document.getElementById('pricing').offsetTop)); await sleep(200);
  const launch = await pg.$('#cc-launch:visible, .cc-fab:visible, [aria-controls="cc-panel"]:visible');
  if (launch) {
    await launch.click(); await sleep(500);
    await pg.evaluate(() => { const l = document.getElementById('cc-log'); for (let i = 0; i < 14; i++) { const p = document.createElement('p'); p.textContent = 'Test line ' + i + ' with enough words to wrap across the panel width.'; p.style.margin = '12px 0'; l.appendChild(p); } });
    const lp = await pg.evaluate(() => { const l = document.getElementById('cc-log'), r = l.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height * .75, can: l.scrollHeight > l.clientHeight, st: l.scrollTop }; });
    await pg.evaluate(() => { const l = document.getElementById('cc-log'); l.scrollTop = 0; });
    await swipe(lp.x, lp.y, -Math.min(260, lp.y - 120));
    const st = await pg.evaluate(() => document.getElementById('cc-log').scrollTop);
    rows.push({ k: 'home', w: 'chat', v: 'chat log', res: !lp.can || st > 60 ? 'ok' : 'FAIL', d: st, extra: lp.can ? '' : 'log fits' });
    await pg.evaluate(() => document.querySelectorAll('#cc-log p').forEach(p => p.textContent.startsWith('Test line') && p.remove()));
    await pg.click('#cc-x').catch(() => {}); await sleep(300);
  }
}

// ---------- the 30 worlds ----------
if (!arg('noworlds')) {
  await pg.evaluate(() => document.getElementById('collection').scrollIntoView()); await sleep(300);
  const tools = await pg.$$eval('#index button[data-t]', bs => bs.map(b => b.dataset.t));
  for (const t of tools) {
    await pg.evaluate(() => document.getElementById('collection').scrollIntoView());
    await pg.click(`#index button[data-t="${t}"]`); await sleep(250);
    const ws = await pg.$$eval('.trades button[data-w]', bs => bs.map(b => b.dataset.w));
    for (const w of ws) {
      if (only && !only.includes(w)) continue;
      const e0 = errs.length;
      await pg.click(`.trades button[data-w="${w}"]`); await sleep(['moving', 'tile'].includes(w) ? 3500 : 1400);
      const okW = await pg.waitForFunction(s => { const ws = document.querySelectorAll('.stage .world'); const w = ws[ws.length - 1]; return w && w.querySelector(s); }, VIS[w], { timeout: 15000 }).then(() => true, () => false);
      if (!okW) { console.log('world did not mount', w, await pg.evaluate(() => document.querySelector('.stage')?.innerHTML.slice(0, 300))); rows.push({ k: 'world', w, t, a: { res: 'FAIL' }, b: {}, ca: {}, cb: {}, exit: 'none', block: [], errs: errs.slice(e0) }); continue; }
      await visPointFn(VIS[w]);
      const vp = () => { const st = document.querySelector('.stage'), ws = st.querySelectorAll('.world'), w = ws[ws.length - 1], V = w && w.querySelector(window.__vsel); if (!V) return null; const r = V.getBoundingClientRect(); return { x: r.left + r.width / 2, y: Math.max(r.top + r.height / 2, Math.min(r.bottom - 30, 500)) }; };  // the center, or lower on the visual when the center sits too high for a full swipe
      const R = { w, t, block: await pg.evaluate(blockers) };
      // a) + b) in the bezel
      const sa = await state(); R.a = await swipeUpOn(vp, 'visual'); R.vmove = sa !== await state();  // a scroll swipe must not work the visual's controls
      R.b = await swipeUpOn(ctlPoint, 'controls');
      // d) horizontal drag still works
      if (DRAG.includes(w)) {
        await pg.evaluate(() => { const st = document.querySelector('.stage'), ws = st.querySelectorAll('.world'), w = ws[ws.length - 1], V = w.querySelector(window.__vsel); const r = V.getBoundingClientRect(); scrollBy(0, r.top + r.height / 2 - 420); });
        await sleep(400);
        const p = await pg.evaluate(() => { const ws = document.querySelectorAll('.stage .world'), V = ws[ws.length - 1].querySelector(window.__vsel), r = V.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }), box = await pg.evaluate(() => { const st = document.querySelector('.stage'), ws = st.querySelectorAll('.world'), w = ws[ws.length - 1], V = w.querySelector(window.__vsel); const r = V.getBoundingClientRect(); return { x: Math.max(0, r.left), y: Math.max(0, r.top), width: Math.min(innerWidth, r.right) - Math.max(0, r.left), height: Math.min(innerHeight, r.bottom) - Math.max(0, r.top) }; });
        const A = await pg.screenshot({ clip: box }); await sleep(300); const B = await pg.screenshot({ clip: box }); const s0 = await state();
        const y0 = await pos();
        // a deliberate horizontal drag: finger moves 150px right, slowly
        await touchDrag(Math.round(p.x - 70), Math.round(p.y), 150, 0, 20, 25);
        await sleep(250);
        const C = await pg.screenshot({ clip: box }); const y1 = await pos(); const s1 = await state();
        const idle = await diff(A, B), drag = await diff(B, C);
        R.d = { res: (drag > Math.max(.003, idle * 2.5) || s0 !== s1) && Math.abs(y1 - y0) < 30 ? 'ok' : 'FAIL', idle: +idle.toFixed(3), drag: +drag.toFixed(3), st: s0 !== s1, dy: Math.round(y1 - y0) };
      }
      // c) full screen
      await pg.click('[data-fs]'); await sleep(['moving', 'tile'].includes(w) ? 2500 : 900);
      R.fsOn = await pg.evaluate(() => document.querySelector('.stage').classList.contains('is-fs'));
      R.fits = await pg.evaluate(() => { const st = document.querySelector('.stage'); return st.scrollHeight <= st.clientHeight + 2; });
      R.ca = await swipeUpOn(vp, 'fs visual');
      R.cb = await swipeUpOn(ctlPoint, 'fs controls');
      R.exit = await pg.evaluate(() => { const ex = document.querySelector('.stage .fs-exit'); if (!ex) return 'none'; const r = ex.getBoundingClientRect(); if (!(r.height > 0 && r.top >= 0 && r.bottom <= innerHeight)) return 'offscreen'; const h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return h && ex.contains(h) ? 'ok' : 'covered'; });
      if (film && /^(.*)$/.test(w)) fs.mkdirSync(film, { recursive: true });
      await pg.evaluate(() => { const st = document.querySelector('.stage'); st.scrollTop = 0; });
      await pg.click('.fs-exit').catch(() => {}); await sleep(500);
      R.errs = errs.slice(e0);
      rows.push({ k: 'world', ...R });
      await pg.evaluate(() => document.getElementById('room').scrollIntoView()); await sleep(150);
    }
  }
}
await pg.close(); await b.close(); srv.close();
fs.writeFileSync(arg('res') || '/tmp/touch-results.json', JSON.stringify(rows, null, 1));
// ---------- table ----------
let pass = 0, n = 0;
const cell = r => !r ? '-' : r.res === 'ok' ? `ok ${r.d}` : r.res === 'fits' ? 'fits' : r.res === 'none' ? 'none' : `FAIL ${r.d ?? ''} on ${r.hit || ''}`;
console.log('HOME');
for (const r of rows.filter(r => r.k === 'home')) { if (r.res === 'none') { console.log(`  skip  ${String(r.v).padEnd(22)} ${r.hit || ''}`); continue; } n++; if (r.res === 'ok') pass++; console.log(`  ${r.res === 'ok' ? 'pass' : 'FAIL'}  ${String(r.v).padEnd(22)} d=${r.d ?? ''} ${r.hit ? 'on ' + r.hit : ''} ${r.extra || ''}`); }
console.log('WORLDS                 a) visual      b) controls     c) fs visual   c) fs controls  exit   d) drag');
for (const r of rows.filter(r => r.k === 'world')) {
  const parts = [r.a, r.b, r.ca, r.cb]; const fitsOk = r.fits;
  const okc = x => x && (x.res === 'ok' || (x.res === 'fits' && fitsOk));
  const good = okc(r.a) && okc(r.b) && okc(r.ca) && okc(r.cb) && r.exit === 'ok' && !r.vmove && (!r.d || r.d.res === 'ok') && !r.errs.length;
  n++; if (good) pass++;
  console.log(`${good ? 'pass' : 'FAIL'} ${r.w.padEnd(10)} ${parts.map(x => cell(x).padEnd(15)).join(' ')} ${r.exit.padEnd(6)} ${r.d ? (r.d.res + ' ' + r.d.drag + '/' + r.d.idle + (r.d.st ? ' state' : '') + (r.d.dy ? ' dy' + r.d.dy : '')) : '-'}${r.fits ? ' (fs fits)' : ''}${r.vmove ? '  VERTICAL SWIPE CHANGED STATE' : ''}${r.block.length ? '  ta:' + r.block.join(',') : ''}${r.errs.length ? '  ERR ' + r.errs.join('|') : ''}`);
}
console.log(`${pass}/${n} pass`);
