// Draws the share image, /og.png (1200x630), in the site's own style: the desk, label tape and the mark.
// Run from the repo root:  node scripts/og.mjs          (writes og.png; needs `npm install` and `npx playwright install chromium`)
// The screenshot is a full-color PNG; scripts/og.mjs keeps it as is. To shrink it, quantize to 256 colors (it was ~225 KB that way).
import { chromium } from '@playwright/test';
import http from 'http'; import fs from 'fs'; import path from 'path';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const PORT = +(process.env.PORT || 4199), out = process.argv[2] || path.join(root, 'og.png');
const srv = http.createServer((q, r) => fs.readFile(path.join(root, decodeURIComponent(q.url.split('?')[0])), (e, d) => { if (e) { r.writeHead(404); r.end(); } else r.end(d); })).listen(PORT);
const F = `http://localhost:${PORT}/fonts/`;
const noise = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/%3E%3CfeColorMatrix values='0 0 0 0 0.4 0 0 0 0 0.37 0 0 0 0 0.33 0 0 0 .12 0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")";
const mark = c => `<svg viewBox="0 0 64 64" width="54" height="54"><g fill="none" stroke="${c}" stroke-width="5.2" stroke-linecap="round"><path d="M51.32 14.60A26 26 0 1 0 51.32 49.40"/><path d="M42.78 22.30A14.5 14.5 0 1 0 42.78 41.70"/></g><path d="M32 32H55" stroke="#ff5b1f" stroke-width="5.2" stroke-linecap="round"/><circle cx="32" cy="32" r="4.6" fill="#ff5b1f"/></svg>`;
const html = `<!DOCTYPE html><html><head><style>
@font-face{font-family:K;src:url(${F}krona-one.woff2)}@font-face{font-family:S;src:url(${F}schibsted.woff2)}@font-face{font-family:M;src:url(${F}courier-prime.woff2)}@font-face{font-family:M;font-weight:700;src:url(${F}courier-prime-700.woff2)}
*{box-sizing:border-box}html,body{margin:0}
body{width:1200px;height:630px;overflow:hidden;position:relative;background:#cfcfcb ${noise};font-family:S;color:#12162b}
/* soft window light across the desk, like the hero */
body::before{content:"";position:absolute;inset:0;background:repeating-linear-gradient(118deg,rgba(255,255,255,0) 0 70px,rgba(255,255,255,.13) 70px 120px);-webkit-mask:linear-gradient(90deg,transparent 30%,#000 75%);mask:linear-gradient(90deg,transparent 30%,#000 75%)}
.brand{position:absolute;left:64px;top:56px;display:flex;align-items:center;gap:16px;font:400 22px/1 K;letter-spacing:.03em;text-transform:uppercase}
.brand span{color:#1e3a9e}
.tapes{position:absolute;left:56px;top:158px;display:grid;justify-items:start;gap:14px}
.tape{display:inline-block;padding:.16em .42em .22em;background:#111;color:#f2f2ee;font:400 78px/1 K;letter-spacing:.04em;text-transform:uppercase;text-shadow:0 .04em 0 rgba(0,0,0,.6),0 -.02em 0 rgba(255,255,255,.35);box-shadow:inset 0 2px 2px rgba(255,255,255,.12),0 8px 18px rgba(18,22,43,.28)}
.t1{transform:rotate(-1.4deg)}.t2{transform:rotate(.6deg) translateX(26px)}.t3{background:#ff5b1f;color:#12162b;text-shadow:0 .04em 0 rgba(255,255,255,.3);transform:rotate(-.8deg) translateX(8px)}
.strip{position:absolute;left:64px;bottom:50px;display:flex;align-items:center;gap:18px;font:400 21px/1.3 S;color:#2b3044}
.strip b{font:700 15px/1 M;letter-spacing:.14em;text-transform:uppercase;color:#12162b;padding:9px 11px;background:#fbfaf5;box-shadow:0 1px 0 rgba(18,22,43,.06),0 8px 16px -8px rgba(60,50,35,.4)}
.lcd{position:absolute;right:64px;top:64px;width:246px;padding:18px 20px;border-radius:3px;background:#0e1220;color:#f5f6f8;box-shadow:inset 0 2px 8px rgba(0,0,0,.6),0 0 0 6px #e3ddd3,0 0 0 7px #c8ccd6,0 22px 34px -16px rgba(60,50,35,.55);transform:rotate(1.5deg)}
.lcd small{display:block;font:700 12px/1 M;letter-spacing:.16em;text-transform:uppercase;color:#ff5b1f}
.lcd .row{display:flex;justify-content:space-between;align-items:baseline;margin-top:12px;padding-top:10px;border-top:1px dashed rgba(245,246,248,.2);font:400 17px/1 M;color:#c6cbe0}
.lcd .row b{font:700 30px/1 M;color:#f5f6f8}
</style></head><body>
<div class="brand">${mark('#12162b')}<div><b style="font-weight:400">Crosby</b> <span>Configurations</span></div></div>
<div class="lcd"><small>Working demos</small><div class="row"><span>Tools</span><b>10</b></div><div class="row"><span>Businesses</span><b>30</b></div></div>
<div class="tapes"><span class="tape t1">Websites,</span><span class="tape t2">configured</span><span class="tape t3">to sell.</span></div>
<div class="strip"><b>Quote builders · calculators · configurators</b><span>Fixed prices. Built by one person, start to finish.</span></div>
</body></html>`;
const b = await chromium.launch(); const pg = await b.newPage({ viewport: { width: 1200, height: 630 } });
await pg.goto(`http://localhost:${PORT}/robots.txt`); await pg.setContent(html, { waitUntil: 'load' }); await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(300);
await pg.screenshot({ path: out }); await b.close(); srv.close();
