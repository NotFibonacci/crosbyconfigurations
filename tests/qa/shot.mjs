// ROOT=/home/claude/wtN PORT=81xx node /home/claude/tools/shot.mjs <phone|desktop> <world> <out.jpg> [js-to-run-before-shot] [waitMs] [fs]   (env FULL=1 for a full-page shot, AFTER=ms wait after js)
import { fileURLToPath as __f } from 'url'; import __p from 'path'; const HERE = __p.dirname(__f(import.meta.url));  // tools live next to this file
import { serve, launch, newPage } from './lib.mjs';
import { existsSync } from 'fs';
// the collection page: /counter/ on older branches, / once the redesign is the home page (override with PAGE=/path/)
const PAGE_PATH = process.env.PAGE || (existsSync((process.env.ROOT || '/home/claude/cc') + '/counter/index.html') ? '/counter/' : '/');
const [kind, w, out, js, wait, fs] = process.argv.slice(2);
const PORT = +(process.env.PORT || 8200) + 1; const srv = serve(PORT); const b = await launch(); const errs = [];
const pg = await newPage(b, kind, PORT, errs);
if (kind === 'phone') await pg.addInitScript(() => { Element.prototype.requestFullscreen = undefined; });
await pg.goto(`http://localhost:${PORT}${PAGE_PATH}?nopop`, { waitUntil: 'load' }); await pg.waitForTimeout(800);
await pg.addStyleTag({ content: 'html{scroll-behavior:auto!important}' });
const TOOL = { moving:'quote', millwork:'quote', tile:'quote', solar:'savings', heat:'savings', windows:'savings', plumber:'reskin', bakery:'reskin', landscape:'reskin', clean:'booking', barber:'booking', groom:'booking', bottle:'config', candle:'config', planter:'config', coffee:'seo', dental:'seo', auto:'seo', skin:'landing', brew:'landing', sauce:'landing', gym:'dash', resto:'dash', realty:'dash', cpa:'auto', law:'auto', property:'auto', venue:'intake', cater:'intake', supper:'intake' };
const tool = TOOL[w];
await pg.evaluate(() => document.getElementById('collection').scrollIntoView());
await pg.click(`#index button[data-t="${tool}"]`); await pg.waitForTimeout(200);
await pg.click(`.trades button[data-w="${w}"]`); await pg.waitForTimeout(900);
if (fs) { await pg.click('[data-fs]'); await pg.waitForTimeout(600); }
await (await pg.$('.bezel')).scrollIntoViewIfNeeded();
await pg.waitForTimeout(+(wait || 4000));
if (js) { const r = await pg.evaluate(js); if (r !== undefined) console.log('js:', JSON.stringify(r)); await pg.waitForTimeout(+(process.env.AFTER || 3000)); }
await pg.evaluate(() => document.fonts.ready);
if (fs || process.env.FULL) await pg.screenshot({ path: out, type: 'jpeg', quality: 84, fullPage: !!process.env.FULL });
else await (await pg.$('.bezel')).screenshot({ path: out, type: 'jpeg', quality: 84 });
console.log('errors:', errs.length ? errs : 'none');
await b.close(); srv.close();
