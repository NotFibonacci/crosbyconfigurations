// ROOT=/home/claude/wtN PORT=81xx node /home/claude/tools/run.mjs [--kinds=phone,desktop] [--only=a,b] [--shots] [--fs] [--out=dir] [--vis=extra.json] [--res=results.json]
import { fileURLToPath as __f } from 'url'; import __p from 'path'; const HERE = __p.dirname(__f(import.meta.url));  // tools live next to this file
import { serve, launch, newPage } from './lib.mjs';
import { existsSync } from 'fs';
// the collection page: /counter/ on older branches, / once the redesign is the home page (override with PAGE=/path/)
const PAGE_PATH = process.env.PAGE || (existsSync((process.env.ROOT || '/home/claude/cc') + '/counter/index.html') ? '/counter/' : '/');
import fs from 'fs';
const arg = k => { const a = process.argv.find(x => x.startsWith('--' + k)); return a ? (a.split('=')[1] ?? true) : null; };
const kinds = (arg('kinds') || 'phone,desktop').split(','), only = arg('only') ? arg('only').split(',') : null, shots = !!arg('shots'), doFs = !!arg('fs'), out = arg('out') || '/tmp/shots';
fs.mkdirSync(out, { recursive: true });
const VIS = JSON.parse(fs.readFileSync(HERE + '/vis.json', 'utf8'));
if (arg('vis')) Object.assign(VIS, JSON.parse(fs.readFileSync(arg('vis'), 'utf8')));  // your own overrides: { worldId: visualSelector-entry }
const PORT = +(process.env.PORT || 8130); const srv = serve(PORT);
const b = await launch(); const all = [];
for (const kind of kinds) {
  const errs = []; const pg = await newPage(b, kind, PORT, errs);
  if (kind === 'phone') await pg.addInitScript(() => { Element.prototype.requestFullscreen = undefined; });  // iPhone Safari: no Fullscreen API, the overlay path
  await pg.goto(`http://localhost:${PORT}${PAGE_PATH}?nopop`, { waitUntil: 'load' }); await pg.waitForTimeout(1500);
  await pg.addStyleTag({ content: 'html{scroll-behavior:auto!important}' }); await pg.addScriptTag({ path: HERE + '/check-page.js' });
  await pg.evaluate(() => document.getElementById('collection').scrollIntoView()); await pg.waitForTimeout(400);
  const tools = await pg.$$eval('#index button[data-t]', bs => bs.map(b => b.dataset.t));
  for (const t of tools) {
    await pg.click(`#index button[data-t="${t}"]`); await pg.waitForTimeout(250);
    const ws = await pg.$$eval('.trades button[data-w]', bs => bs.map(b => b.dataset.w));
    for (const w of ws) {
      if (only && !only.includes(w)) continue;
      const e0 = errs.length;
      await pg.click(`.trades button[data-w="${w}"]`); await pg.waitForTimeout((process.env.SLOW || 'moving,tile').split(',').includes(w) ? 3500 : 1300);
      await pg.evaluate(() => document.fonts.ready);
      const r = await pg.evaluate(o => window.__check(o), { fs: false, vis: VIS[w], phone: kind === 'phone' });
      r.errs = errs.slice(e0); r.kind = kind; r.w = w; r.t = t; r.mode = 'bezel'; all.push(r);
      if (shots) { const el = await pg.$('.stage .world:last-child'); await el.scrollIntoViewIfNeeded(); await pg.waitForTimeout(w === 'moving' ? 1200 : 300); await (await pg.$('.bezel')).screenshot({ path: `${out}/${kind}-${w}.jpg`, type: 'jpeg', quality: 82 }); }
      if (doFs) {
        await pg.click('[data-fs]'); await pg.waitForTimeout((process.env.SLOW || 'moving,tile').split(',').includes(w) ? 2500 : 900);
        const f = await pg.evaluate(o => { const R = window.__check(o); const st = document.querySelector('.stage'); R.fsOn = st.classList.contains('is-fs'); R.fsScroll = st.scrollHeight > st.clientHeight ? 'scrolls' : 'fits'; const ex = st.querySelector('.fs-exit'); const er = ex && ex.getBoundingClientRect(); R.exit = er && er.height > 0 && er.top >= 0 && er.bottom <= innerHeight ? 'visible' : 'offscreen'; return R; }, { fs: true, vis: VIS[w], phone: kind === 'phone' });
        f.errs = errs.slice(e0); f.kind = kind; f.w = w; f.t = t; f.mode = 'fs'; all.push(f);
        if (shots && (kind === 'phone')) await pg.screenshot({ path: `${out}/${kind}-fs-${w}.jpg`, type: 'jpeg', quality: 80 });
        await pg.evaluate(() => { const st = document.querySelector('.stage'); st.scrollTop = 0; }); await pg.click('.fs-exit'); await pg.waitForTimeout(500);
        await pg.evaluate(() => document.getElementById('room').scrollIntoView()); await pg.waitForTimeout(200);
      }
    }
  }
  if (errs.length) console.log(kind, 'ERRORS', errs);
  await pg.close();
}
await b.close(); srv.close();
fs.writeFileSync(arg('res') || '/tmp/results.json', JSON.stringify(all, null, 1));
// table
const bad = r => [r.scrollers.length && 'scroll:' + r.scrollers.join('|'), r.docX && 'docX', r.textX.length && 'textX:' + r.textX.join('|'), r.textOver.length && 'over:' + r.textOver.slice(0, 4).join('|'), r.cut.length && 'cut:' + r.cut.slice(0, 4).join('|'), r.visual !== 'ok' && 'visual:' + r.visual, r.visOver && r.visOver.length && 'visOver:' + r.visOver.slice(0, 5).join('|'), r.kind === 'phone' && r.visFirst === false && 'visNotFirst', r.kind === 'phone' && r.tap.length && 'tap:' + r.tap.slice(0, 6).join('|'), r.logo !== 'ok' && 'logo:' + r.logo, r.note !== 'ok' && 'note:' + r.note, r.chromeOver.length && 'chrome:' + r.chromeOver.join('|'), r.errs.length && 'errs:' + r.errs.join('|'), r.mode === 'fs' && r.exit !== 'visible' && 'exit:' + r.exit].filter(Boolean);
let pass = 0;
for (const r of all) { const B = bad(r); if (!B.length) pass++; console.log(`${r.kind.padEnd(7)} ${r.mode.padEnd(5)} ${r.w.padEnd(9)} ${B.length ? 'FAIL ' + B.join('  ') : 'pass'}  [h${r.h} vis@${r.visTop}+${r.visH}]`); }
console.log(`${pass}/${all.length} pass`);
