// The site's address lives in one place: the canonical link in /index.html. This script moves every copy of it
// (canonical and share tags on each page, the LD-JSON, sitemap.xml and robots.txt) to a new address in one go.
//   node scripts/set-domain.mjs https://www.example.com
import fs from 'fs'; import path from 'path';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const next = (process.argv[2] || '').replace(/\/+$/, '');
if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(next)) { console.error('Usage: node scripts/set-domain.mjs https://www.example.com'); process.exit(1); }
const home = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const cur = (home.match(/<link rel="canonical" href="(https:\/\/[^"/]+)\/?"/) || [])[1];
if (!cur) { console.error('No canonical link found in index.html'); process.exit(1); }
if (cur === next) { console.log('Already ' + next); process.exit(0); }
const files = ['index.html', '404.html', 'hire/index.html', 'privacy/index.html', 'sitemap.xml', 'robots.txt', 'README.md'];
for (const f of files) {
  const p = path.join(root, f); if (!fs.existsSync(p)) continue;
  const s = fs.readFileSync(p, 'utf8'), t = s.split(cur).join(next);
  if (t !== s) { fs.writeFileSync(p, t); console.log(`${f}: ${s.split(cur).length - 1} replaced`); }
}
console.log(`${cur} -> ${next}. Also add the new domain in Netlify, and redirect the old address there if you like.`);
