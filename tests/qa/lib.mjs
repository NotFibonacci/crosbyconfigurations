const {  chromium, devices  } = await import(process.env.PW || '/home/claude/.npm-global/lib/node_modules/playwright/index.mjs');  // PW = path to a playwright install
import http from 'http'; import fs from 'fs'; import path from 'path';
export { devices };
const root = process.env.ROOT || '/home/claude/cc', FONTS = process.env.FONTS || '/home/claude/fontwork/node_modules/@fontsource';
const types = { '.woff2': 'font/woff2', '.woff': 'font/woff', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.png': 'image/png', '.html': 'text/html', '.webp': 'image/webp' };
export function serve(port) {
  return http.createServer((q, r) => {
    let u = decodeURIComponent(q.url.split('?')[0]), p;
    if (u.startsWith('/__fonts/')) p = path.join(FONTS, u.slice(9)); else { p = path.join(root, u); if (p.endsWith('/')) p += 'index.html'; }
    fs.readFile(p, (e, d) => { if (e) { r.writeHead(404); r.end(); } else { const t = types[path.extname(p)]; if (t) r.setHeader('content-type', t); r.setHeader('access-control-allow-origin', '*'); r.end(d); } });
  }).listen(port);
}
// Google Fonts stand-in: the same families, served from local @fontsource files (the real site gets them from Google)
export function fontCss(url, port) {
  const fams = new URL(url).searchParams.getAll('family'); let css = '';
  for (const f of fams) {
    const name = f.split(':')[0], id = name.toLowerCase().replace(/ /g, '-'), dir = path.join(FONTS, id, 'files');
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir)) { const m = file.match(new RegExp(`^${id}-latin-(\\d+)-(normal|italic)\\.woff2$`)); if (!m) continue;
      css += `@font-face{font-family:'${name}';font-style:${m[2]};font-weight:${m[1]};font-display:swap;src:url(http://localhost:${port}/__fonts/${id}/files/${file}) format('woff2')}\n`; }
  }
  return css;
}
export async function launch() { return chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader'] }); }
export async function newPage(b, kind, port, errs) {
  const ctx = kind === 'phone844' ? { ...devices['iPhone 13'], viewport: { width: 390, height: 844 }, deviceScaleFactor: 2 } : kind === 'phone' ? { ...devices['iPhone 13'], deviceScaleFactor: 2 } : { viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 };
  const pg = await b.newPage(ctx);
  pg.on('pageerror', e => errs.push('pageerror ' + e.message));
  pg.on('console', m => { if (m.type() === 'error' && !/fonts\.g|Failed to load resource: net::ERR_FAILED/.test(m.text())) errs.push('console ' + m.text()); });
  await pg.route(/fonts\.googleapis\.com\/css2/, r => r.fulfill({ status: 200, contentType: 'text/css', body: fontCss(r.request().url(), port) }));
  await pg.route(/fonts\.gstatic/, r => r.abort());
  return pg;
}
