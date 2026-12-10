import { mountCollection, TOOLS, FOUNDING, fmt, found } from './collection.js';
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const NS = 'http://www.w3.org/2000/svg';
const seg = (sel, cb) => { const g = $(sel); g.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); cb && cb(b); }); };
const sv = sel => { const b = $(sel + ' button[aria-pressed=true]'); return b ? b.dataset.v : null; };
const r50 = n => Math.round(n / 50) * 50;

/* ---------- header, menu, reveal ---------- */
const top = $('.top'); const onScroll = () => top.classList.toggle('solid', scrollY > 40); addEventListener('scroll', onScroll, { passive: true }); onScroll();
$('#menu-b').addEventListener('click', () => { const m = $('#m-menu'), o = m.hidden; m.hidden = !o; $('#menu-b').setAttribute('aria-expanded', o); });
$$('#m-menu a').forEach(a => a.addEventListener('click', () => { $('#m-menu').hidden = true; $('#menu-b').setAttribute('aria-expanded', 'false'); }));
if ('IntersectionObserver' in window && !reduce) { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' }); $$('.rv').forEach(el => io.observe(el)); } else $$('.rv').forEach(el => el.classList.add('in'));

/* ---------- founding spots ---------- */
$$('[data-spots]').forEach(el => { el.innerHTML = `<span class="spots" aria-hidden="true">${Array.from({ length: FOUNDING.total }, (_, i) => `<i class="${i < FOUNDING.left ? 'open' : ''}"></i>`).join('')}</span>${FOUNDING.left} of ${FOUNDING.total} spots open`; });
if (!FOUNDING.left) $$('[data-founding-only]').forEach(el => el.hidden = true);

/* ---------- the collection ---------- */
const tried = new Set();
const coll = mountCollection({ index: $('#index'), room: $('#room'), onTry: (id) => { tried.add(id); } });
coll.open('quote');
function openTool(id) { coll.open(id); $('#collection').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); }
$$('[data-open]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); openTool(a.dataset.open); }));

/* ---------- the workshop (3D), only where it will run well ---------- */
(function () {
  const cv = $('#ws'); if (!cv) return;
  const gl = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } })();
  const saveData = navigator.connection && navigator.connection.saveData;
  if (!gl || saveData) { cv.remove(); return; }
  const go = () => import('./workshop.js').then(m => m.mountWorkshop(cv, { tools: TOOLS, onPick: openTool, labelEl: $('#ws-label') })).then(() => cv.classList.add('ready')).catch(() => cv.remove());
  ('requestIdleCallback' in window) ? requestIdleCallback(go, { timeout: 1200 }) : setTimeout(go, 300);
})();

/* ---------- drawings ---------- */
const el=(p,tag,attrs,text)=>{const n=document.createElementNS(NS,tag);for(const k in attrs){const v=attrs[k];if(k==='style'){n.style.cssText+=';'+v;continue}if(typeof v==='string'&&v.includes('var(')&&/^(fill|stroke|stop-color)$/.test(k))n.style.setProperty(k,v);else n.setAttribute(k,v)}if(text)n.textContent=text;p.append(n);return n};
const INK='var(--bone)';
{ // CIG house
 const s=$('#svg-cig'),S=21,ox=150,oy=118;
 const P=(x,y,z)=>[(ox+(x-y)*.866*S).toFixed(1),(oy+(x+y)*.5*S-z*S).toFixed(1)].join(',');
 const poly=(pts,a)=>el(s,'polygon',Object.assign({points:pts.map(p=>P(...p)).join(' '),'stroke-linejoin':'round'},a));
 const defs=el(s,'defs',{});const pat=el(defs,'pattern',{id:'hatch',width:6,height:6,patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'});el(pat,'rect',{width:6,height:6,fill:'#ffe3d6'});el(pat,'line',{x1:0,y1:0,x2:0,y2:6,stroke:'#ff5b1f','stroke-width':2});
 for(let i=-2;i<=11;i++){el(s,'line',{x1:P(i,-3,0).split(',')[0],y1:P(i,-3,0).split(',')[1],x2:P(i,7,0).split(',')[0],y2:P(i,7,0).split(',')[1],stroke:INK,'stroke-opacity':.15})}
 for(let j=-3;j<=7;j++){const a=P(-2,j,0).split(','),b=P(11,j,0).split(',');el(s,'line',{x1:a[0],y1:a[1],x2:b[0],y2:b[1],stroke:INK,'stroke-opacity':.15})}
 const W={fill:'var(--bg3)',stroke:INK,'stroke-width':1.6};
 poly([[0,0,3],[6,0,3],[6,2,5],[0,2,5]],W);
 poly([[6,0,0],[6,4,0],[6,4,3],[6,2,5],[6,0,3]],W);
 poly([[0,4,0],[6,4,0],[6,4,3],[0,4,3]],W);
 poly([[0,4,3],[6,4,3],[6,2,5],[0,2,5]],Object.assign({},W,{fill:'light-dark(#dfe5ff,#232a66)'}));
 [[0.8,1.8],[2.6,3.4],[4.4,5.2]].forEach(([a,b],i)=>poly(i===1?[[a,4,0],[b,4,0],[b,4,1.9],[a,4,1.9]]:[[a,4,1.1],[b,4,1.1],[b,4,2.2],[a,4,2.2]],{fill:'none',stroke:INK,'stroke-width':1.3}));
 poly([[6,0.6,1.2],[6,1.6,1.2],[6,1.6,2.2],[6,0.6,2.2]],{fill:'none',stroke:INK,'stroke-width':1.3});
 const A={fill:'url(#hatch)',stroke:'#ff5b1f','stroke-width':2};
 poly([[6,1,2.4],[9.2,1,2.4],[9.2,4,2.4],[6,4,2.4]],A);poly([[9.2,1,0],[9.2,4,0],[9.2,4,2.4],[9.2,1,2.4]],A);poly([[6,4,0],[9.2,4,0],[9.2,4,2.4],[6,4,2.4]],A);
 const c=P(9.2,2.5,2.4).split(',');el(s,'circle',{cx:c[0],cy:c[1],r:4,fill:'#ff5b1f'});
 el(s,'polyline',{points:`${c[0]},${c[1]} ${+c[0]+30},${+c[1]-40} ${+c[0]+70},${+c[1]-40}`,fill:'none',stroke:'#ff5b1f','stroke-width':1.5});
 el(s,'text',{x:+c[0]+30,y:+c[1]-48,'font-size':12,'font-weight':600,fill:'#ff5b1f','font-family':'Geist,sans-serif'},'Addition, framed');
 const r=P(3,2,5).split(',');el(s,'polyline',{points:`${r[0]},${r[1]} ${+r[0]-40},${+r[1]-34} ${+r[0]-130},${+r[1]-34}`,fill:'none',stroke:INK,'stroke-width':1.2});
 el(s,'text',{x:+r[0]-130,y:+r[1]-40,'font-size':12,'font-weight':600,fill:INK,'font-family':'Geist,sans-serif'},'Tap to add rooms');
}
{ // Egress section
 const s=$('#svg-egr');const F='Geist,sans-serif';
 const defs=el(s,'defs',{});const p=el(defs,'pattern',{id:'earth',width:10,height:10,patternUnits:'userSpaceOnUse',patternTransform:'rotate(45)'});el(p,'line',{x1:0,y1:0,x2:0,y2:10,stroke:'var(--bone)','stroke-opacity':.35,'stroke-width':1.2});
 const g=el(defs,'pattern',{id:'gravel',width:8,height:8,patternUnits:'userSpaceOnUse'});el(g,'circle',{cx:2,cy:2,r:1.4,fill:'var(--bone)','fill-opacity':.5});el(g,'circle',{cx:6,cy:6,r:1.1,fill:'var(--bone)','fill-opacity':.5});
 el(s,'path',{d:'M0 120 H140 V228 H222 V270 H0 Z',fill:'url(#earth)'});
 el(s,'rect',{x:140,y:212,width:82,height:16,fill:'url(#gravel)'});
 el(s,'path',{d:'M0 120 H140 M252 120 H400',stroke:'var(--bone)','stroke-width':2});
 el(s,'path',{d:'M134 108 V230',stroke:'var(--bone)','stroke-width':3,fill:'none'});
 el(s,'path',{d:'M134 108 c4 6 -4 12 0 18 c4 6 -4 12 0 18 c4 6 -4 12 0 18 c4 6 -4 12 0 18 c4 6 -4 12 0 18 c4 6 -4 12 0 18',stroke:'var(--bone)','stroke-width':1,fill:'none','stroke-opacity':.6});
 el(s,'path',{d:'M222 70 H252 V140 M252 210 V270 H222 V210 M222 140 V70',fill:'var(--bg3)',stroke:'var(--bone)','stroke-width':2});
 el(s,'rect',{x:222,y:70,width:30,height:70,fill:'var(--bg3)',stroke:'var(--bone)','stroke-width':2});
 el(s,'rect',{x:222,y:210,width:30,height:60,fill:'var(--bg3)',stroke:'var(--bone)','stroke-width':2});
 el(s,'rect',{x:226,y:140,width:22,height:70,fill:'light-dark(#dfe5ff,#232a66)',stroke:'var(--bone)','stroke-width':1.6});
 el(s,'line',{x1:237,y1:140,x2:237,y2:210,stroke:'var(--bone)','stroke-width':1});
 el(s,'path',{d:'M252 270 H400',stroke:'var(--bone)','stroke-width':2});
 el(s,'path',{d:'M300 258 V214 M300 214 l-5 7 M300 214 l5 7 M300 258 l-5 -7 M300 258 l5 -7',stroke:'#ff5b1f','stroke-width':1.5,fill:'none'});
 el(s,'line',{x1:252,y1:210,x2:312,y2:210,stroke:'#ff5b1f','stroke-width':1,'stroke-dasharray':'3 3'});
 el(s,'text',{x:308,y:236,'font-size':12,'font-weight':600,fill:'#ff5b1f','font-family':F},'44 in max sill');
 el(s,'path',{d:'M385 262 C330 262 280 205 236 178 C200 160 165 150 160 110',stroke:'#ff5b1f','stroke-width':2.2,fill:'none','stroke-dasharray':'6 5'});
 el(s,'path',{d:'M153 120 L160 106 L168 119',stroke:'#ff5b1f','stroke-width':2.2,fill:'none'});
 el(s,'text',{x:40,y:96,'font-size':12,'font-weight':600,fill:'#ff5b1f','font-family':F},'The way out');
 el(s,'line',{x1:248,y1:175,x2:300,y2:150,stroke:'var(--bone)','stroke-width':1.2});
 el(s,'text',{x:302,y:148,'font-size':12,'font-weight':600,fill:'var(--bone)','font-family':F},'5.7 sq ft opening');
 el(s,'text',{x:302,y:112,'font-size':12,fill:'var(--bone)','font-family':F},'Grade');
 el(s,'text',{x:300,y:288,'font-size':12,fill:'var(--bone)','font-family':F},'Basement floor');
 el(s,'text',{x:144,y:204,'font-size':11,fill:'var(--bone)','font-family':F},'Window well');
}



/* ---------- estimator, with the founding-client discount ---------- */
const EB = { new: { n: 'New website', p: 3500, inc: 5, per: 350 }, reskin: { n: 'Website redesign', p: 2500, inc: 6, per: 300 }, landing: { n: 'Landing page', p: 1500, inc: 1, per: 0 }, starter: { n: 'Starter tool on your current site', p: 500, inc: 0, per: 0 }, none: { n: '', p: 0, inc: 0, per: 0 } };
const ET = TOOLS.filter(t => !['reskin', 'landing'].includes(t.id)).map(t => [t.id, t.name, t.price]);
$('#e-tools').innerHTML = ET.map(t => `<button type="button" aria-pressed="${t[0] === 'quote'}" data-t="${t[0]}">${t[1]}<small>${fmt(t[2])}</small></button>`).join('');
$('#e-tools').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); est(); });
let estState = {};
function est() {
  const bk = sv('#e-base'), B = EB[bk], pr = $('#e-pages'), pw = $('#e-pw'), paged = bk === 'new' || bk === 'reskin', starter = bk === 'starter';
  pw.hidden = !paged; if (paged && +pr.value < 1) pr.value = B.inc; const pages = paged ? +pr.value : bk === 'landing' ? 1 : 0; $('#e-pages-o').textContent = pages;
  $('#e-tools-w').hidden = starter;
  $('#e-pn').textContent = paged ? `${B.inc} pages included, then ${fmt(B.per)} for each extra page.` : bk === 'landing' ? 'A landing page is a single page.' : starter ? 'A simpler version of one tool, in your brand, added to the site you already have.' : 'Tools plug into the site you already have.';
  const L = []; if (B.p) L.push([B.n + (paged ? `, ${pages} pages` : ''), B.p + Math.max(0, pages - B.inc) * B.per]);
  const tools = starter ? [] : ET.filter(t => $(`#e-tools button[data-t=${t[0]}]`).getAttribute('aria-pressed') === 'true'); let ts = 0; tools.forEach(t => { L.push([t[1], t[2]]); ts += t[2]; });
  if (B.p && !starter && tools.length >= 2) L.push(['Bundle saving, 10% off tools', -ts * .1]);
  const cp = $('#e-copy'); cp.disabled = !paged && bk !== 'landing'; if (cp.disabled) cp.checked = false; if (cp.checked) L.push(['Copywriting', Math.max(300, pages * 90)]);
  if ($('#e-brand').checked) L.push(['Logo and brand refresh', 750]);
  const list = L.reduce((a, l) => a + l[1], 0), useF = FOUNDING.left > 0 && $('#e-found').checked && !starter && list > 0;
  if (useF) L.push(['Founding-client discount, 30%', -list * FOUNDING.off]);
  const t = L.reduce((a, l) => a + l[1], 0), care = $('#e-care').checked;
  $('#e-total').innerHTML = (t ? fmt(t) : '$0') + (useF ? `<s>${fmt(list)}</s>` : ''); $('#e-mini').textContent = t ? fmt(t) : '$0';
  $('#e-range').textContent = t ? `Likely between ${fmt(r50(t * .92))} and ${fmt(r50(t * 1.08))}` : 'Pick something to get a number.';
  $('#e-lines').innerHTML = L.map(l => `<tr class="${/Founding/.test(l[0]) ? 'found' : ''}"><td>${l[0]}</td><td class="r">${l[1] < 0 ? '−' + fmt(-l[1]) : fmt(l[1])}</td></tr>`).join('') + (care ? `<tr><td>Care plan</td><td class="r">$350/mo</td></tr>` : '');
  $('#e-dep').textContent = t ? `${fmt(t / 2)} to get started, the rest at launch.` : '';
  estState = { bk, pages, tools, t, care, L, useF };
}
seg('#e-base', est); ['#e-pages', '#e-copy', '#e-brand', '#e-care', '#e-found'].forEach(s => $(s).addEventListener('input', est)); est();
{ const bar = $('#est-mini'), sec = $('#pricing'), card = $('#e-card'); const upd = () => { if (innerWidth > 900) { bar.classList.remove('show'); return; } const r = sec.getBoundingClientRect(), c = card.getBoundingClientRect(), vh = innerHeight; bar.classList.toggle('show', r.top < vh * .25 && r.bottom > vh * .75 && !(c.top < vh && c.bottom > vh * .3)); }; addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd(); }
$$('[data-claim]').forEach(b => b.addEventListener('click', () => { const kind = b.dataset.claim; prefill(kind === 'starter' ? ['Starter tool ($500)'] : [], kind === 'founding' ? 'I\'d like one of the founding-client spots.' : 'I\'d like to start with a starter tool on my current site.'); }));

/* ---------- look and feel ---------- */
const PALS = [['Terracotta sun', ['#c4552d', '#e9a03b', '#f3e3c3', '#2d1e17']], ['Neon night', ['#0d0221', '#ff2a6d', '#05d9e8', '#d1f7ff']], ['Sage studio', ['#2f3a2c', '#8a9a78', '#d8dccf', '#f6f4ee']], ['Bubblegum', ['#6d2e46', '#ff8fab', '#ffc2d1', '#fff0f3']], ['Deep ocean', ['#03045e', '#0077b6', '#90e0ef', '#caf0f8']], ['Citrus pop', ['#0b3954', '#ff6b00', '#ffd23f', '#3bceac']], ['Noir and gold', ['#0e0e0e', '#3a3a3a', '#c9a227', '#f5f0e1']], ['Lavender haze', ['#2b2140', '#6a4c93', '#b8a1e3', '#ece4fb']], ['Desert road', ['#4a3728', '#a0522d', '#deb887', '#f5deb3']], ['Retro diner', ['#d62828', '#f77f00', '#fcbf49', '#eae2b7']], ['Nordic frost', ['#2e3440', '#88c0d0', '#e5e9f0', '#bf616a']], ['Matcha latte', ['#4a6b3a', '#a3b18a', '#e9edc9', '#fefae0']], ['Cherry cola', ['#3d0814', '#9d0208', '#f48c06', '#fff3e0']], ['Concrete and orange', ['#1c1c1c', '#6b6b6b', '#d4d4d4', '#ff4d00']], ['Mint chip', ['#264653', '#2a9d8f', '#b7efc5', '#f1faee']], ['Studio black', ['#0c0c0e', '#eeebe4', '#ff5b1f', '#9a978f']], ['My own colors', null]];
$('#f-pal').innerHTML = PALS.map((p, i) => `<button type="button" aria-pressed="false" data-i="${i}" class="${p[1] ? '' : 'cu'}"><i>${p[1] ? p[1].map(c => `<b style="background:${c}"></b>`).join('') : ''}</i>${p[0]}</button>`).join('');
seg('#f-pal', b => { $('#f-cust').hidden = !!PALS[+b.dataset.i][1]; });
const FPK = [['Gallery', 'Instrument Serif with Inter Tight'], ['Studio', 'Bricolage Grotesque with DM Sans'], ['Future', 'Unbounded with Manrope'], ['Agency', 'Syne with Work Sans'], ['Bakery', 'Young Serif with Figtree'], ['Heritage', 'Gloock with Hanken Grotesk'], ['Retro', 'Shrikhand with Karla'], ['Playful', 'Caprasimo with Nunito Sans'], ['Developer', 'Space Grotesk with JetBrains Mono'], ['Couture', 'Bodoni Moda with Jost'], ['Grit', 'Big Shoulders with Inter Tight'], ['Organic', 'Fraunces with Commissioner'], ['Help me choose', 'I can suggest a few']];
$('#f-font').innerHTML = FPK.map((f, i) => `<button type="button" aria-pressed="false" data-i="${i}"><b>${i === 12 ? 'Help me choose' : 'Aa ' + f[0]}</b><span>${f[1]}</span></button>`).join('');
seg('#f-font');
const FEEL = ['Bold', 'Minimal', 'Warm', 'Luxurious', 'Playful', 'Technical', 'Trustworthy', 'Outdoorsy', 'Local and friendly'];
$('#f-feel').innerHTML = FEEL.map(f => `<button type="button" aria-pressed="false">${f}</button>`).join('');
$('#f-feel').addEventListener('click', e => { const b = e.target.closest('button'); if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });
function lookText() { const out = []; const pb = $('#f-pal button[aria-pressed=true]');
  if (pb) { const P_ = PALS[+pb.dataset.i]; out.push('Colors: ' + (P_[1] ? `${P_[0]} (${P_[1].join(', ')})` : `my own: main ${$('#f-c1').value}, accent ${$('#f-c2').value}, background ${$('#f-c3').value}`)); }
  const fb = $('#f-font button[aria-pressed=true]'); if (fb) { const F = FPK[+fb.dataset.i]; out.push('Fonts: ' + (+fb.dataset.i === 12 ? 'not sure yet, please suggest some' : `${F[0]} (${F[1]})`)); }
  const fe = $$('#f-feel button[aria-pressed=true]').map(b => b.textContent); if (fe.length) out.push('Feel: ' + fe.join(', '));
  const lk = $('#f-like').value.trim(); if (lk) out.push('Sites I like: ' + lk); const bd = $('#f-brandx').value.trim(); if (bd) out.push('Brand details: ' + bd);
  return out.length ? '\nLook and feel\n' + out.map(x => '• ' + x).join('\n') + '\n' : ''; }

/* ---------- contact ---------- */
const INTERESTS = ['New website', 'Website redesign', 'Landing page', 'Starter tool ($500)', ...TOOLS.filter(t => !['reskin', 'landing'].includes(t.id)).map(t => t.name)];
$('#f-tools').innerHTML = INTERESTS.map(t => `<button type="button" aria-pressed="false">${t}</button>`).join('');
$('#f-tools').addEventListener('click', e => { const b = e.target.closest('button'); if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });
seg('#f-bud');
function prefill(names, note) { $$('#f-tools button').forEach(b => { if (names.includes(b.textContent)) b.setAttribute('aria-pressed', 'true'); });
  if (note) { const m = $('#f-m'); if (!m.value.includes(note)) m.value = note + (m.value ? '\n\n' + m.value : ''); }
  $('#start').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); setTimeout(() => $('#f-n').focus({ preventScroll: true }), 700); }
$('#f').addEventListener('submit', e => { e.preventDefault();
  const sel = $$('#f-tools button[aria-pressed=true]').map(b => b.textContent), bud = $('#f-bud button[aria-pressed=true]');
  const n = $('#f-n').value.trim(), em = $('#f-e').value.trim(), b = $('#f-b').value.trim(), m = $('#f-m').value.trim();
  const err = []; if (!n) err.push('your name'); if (!/^\S+@\S+\.\S+$/.test(em)) err.push('a valid email'); if (!sel.length) err.push('at least one thing you\'re interested in');
  $('#f-err').textContent = err.length ? 'Add ' + err.join(', ') + ' to send your request.' : ''; if (err.length) return;
  const body = `Hi,\n\nI'm ${n}${b ? ' from ' + b : ''}. I'm interested in:\n${sel.map(s => '• ' + s).join('\n')}\n${bud ? '\nBudget: ' + bud.textContent + '\n' : ''}\n${lookText()}\n${m ? m + '\n\n' : ''}You can reach me at ${em}.\n\nThanks,\n${n}`;
  $('#f-msg').textContent = body; $('#f-copied').textContent = '';
  $('#f-mail').href = 'mailto:baileycrosby99@gmail.com?subject=' + encodeURIComponent('Project inquiry from ' + n) + '&body=' + encodeURIComponent(body);
  $('#h-int').value = sel.join(', '); $('#h-bud').value = bud ? bud.textContent : ''; $('#h-look').value = lookText();
  const go = $('#f-go'); go.disabled = true; go.textContent = 'Sending…'; $('#f-out').hidden = true;
  fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData($('#f'))).toString() })
    .then(r => { if (!r.ok) throw 0; $('#f-ok').hidden = false; go.hidden = true; try { localStorage.setItem('cc-lead', '1'); } catch (_) {} })
    .catch(() => { $('#f-out').hidden = false; go.disabled = false; go.textContent = 'Send my request'; }); });
$('#e-send').addEventListener('click', () => { const st = estState;
  const names = st.tools.map(t => t[1]); if (st.bk === 'new') names.push('New website'); if (st.bk === 'reskin') names.push('Website redesign'); if (st.bk === 'landing') names.push('Landing page'); if (st.bk === 'starter') names.push('Starter tool ($500)');
  const bi = st.t < 2000 ? 0 : st.t <= 5000 ? 1 : 2; $$('#f-bud button').forEach((b, i) => b.setAttribute('aria-pressed', i === bi));
  const prev = $('#f-m').value.replace(/^From the estimator:[^\n]*\n*/, '');
  $('#f-m').value = `From the estimator: ${st.L.map(l => l[0]).join(', ')}${st.care ? ', plus a care plan' : ''}. Estimate ${fmt(st.t)}.` + (prev ? '\n\n' + prev : '');
  prefill(names); });
$('#f-copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText($('#f-msg').textContent); $('#f-copied').textContent = 'Copied. Paste it into an email to baileycrosby99@gmail.com.'; } catch (_) { $('#f-copied').textContent = 'Copy was blocked here. Select the message above and copy it by hand.'; } });
