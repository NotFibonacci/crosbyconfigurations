// The home page: top bar, the 3D laptop hero, the collection, pricing and the estimator, the contact form, chat and the spec pop-up.
// Only prices.js is imported up front. The collection and the laptop load with import() and fail softly, so a blocked
// or broken file can't take the menu, the estimator, the forms or the chat down with it.
import { TOOLS, FOUNDING, SITE, fmt, found, tool, quote } from '/assets/prices.js';

/* Booking link for the scope call. Paste a Calendly/Cal.com URL here and every "Book a call" button appears. Empty = hidden. */
const BOOK_URL = '';

const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp01 = v => Math.min(1, Math.max(0, v)), seg01 = (p, a, b) => clamp01((p - a) / (b - a));
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const store = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { if (localStorage.getItem('cc-consent') === 'declined' && (k === 'cc-chat-opened' || k === 'cc-spec-seen')) return; localStorage.setItem(k, v); } catch (e) {} } };
const post = form => fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(new FormData(form)).toString() }).then(r => { if (!r.ok) throw 0; });
const go = (sel, focus) => { const el = typeof sel === 'string' ? $(sel) : sel; if (!el) return; el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' }); if (focus) setTimeout(() => focus.focus({ preventScroll: true }), reduce ? 0 : 650); };
const pct = Math.round(FOUNDING.off * 100);
// a field and its error message: aria-invalid on the field (not on groups), aria-describedby pointing at the message
const flag = (el, bad, msgId) => { if (!el) return; if (bad) { if (el.tagName !== 'FIELDSET' && !el.matches('[role=group],.sp-opts')) el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', msgId); } else { el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); } };

/* ---------- founding spots, everywhere they're mentioned ---------- */
$$('[data-spots]').forEach(el => { el.textContent = `${FOUNDING.left} of ${FOUNDING.total} spots left.`; });
$$('.dots i').forEach((d, i) => d.classList.toggle('on', i < FOUNDING.total - FOUNDING.left));
$('#spots').innerHTML = `<span class="wide">Founding deal: ${FOUNDING.total - FOUNDING.left} of ${FOUNDING.total} claimed · ${FOUNDING.left} left</span><span class="narrow">Founding deal · ${FOUNDING.left} of ${FOUNDING.total} left</span>`;
if (!FOUNDING.left) $$('[data-founding]').forEach(el => { el.hidden = true; });

/* ---------- the top bar and its phone menu (a <details>, so it works without JavaScript too) ---------- */
const bar = $('#topbar'), menuD = bar.querySelector('.menu-d'), menuB = menuD.querySelector('.menu-b');
menuD.addEventListener('toggle', () => { menuB.textContent = menuD.open ? 'Close' : 'Menu'; if (menuD.open) { const a = menuD.querySelector('.menu a'); a && a.focus(); } });
menuD.addEventListener('click', e => { if (e.target.closest('.menu a')) menuD.open = false; });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menuD.open) { menuD.open = false; menuB.focus(); } });
document.addEventListener('click', e => { if (menuD.open && !menuD.contains(e.target)) menuD.open = false; });

/* ---------- contact form: what they're interested in, sites and tools ---------- */
const SITES = [['new', 'New website'], ['reskin', 'Redesign'], ['landing', 'Landing page'], ['care', 'Care plan']];
const FTOOLS = TOOLS.filter(t => t.id !== 'reskin' && t.id !== 'landing');  // the reskin and landing page tools are the Redesign and Landing page above
$('#f-sites').innerHTML = SITES.map(([id, n]) => `<button type="button" aria-pressed="false" data-t="${id}">${n}</button>`).join('');
$('#f-tools').innerHTML = FTOOLS.map(t => `<button type="button" aria-pressed="false" data-t="${t.id}">${t.name}</button>`).join('');
// replace: the estimator and spec hand over a whole project, so their picks replace earlier ones; trying a demo only adds its tool
const want = (ids, replace = false) => {
  if (replace) $$('#f-int button[data-t]').forEach(b => b.setAttribute('aria-pressed', 'false'));
  ids.forEach(id => { const b = id && $(`#f-int button[data-t="${id}"]`); if (b) b.setAttribute('aria-pressed', 'true'); });
};

/* ---------- collection (loaded on its own, so a failure here stays here) ---------- */
let coll = null;
const priceLcd = () => { const t = coll && tool(coll.tool); if (t) $('#room-price').innerHTML = `<span class="k">Founding price</span><s>${fmt(t.price)}</s><b>${fmt(found(t.price))}</b>`; };
const dive = () => { const c = $('#collection'); c.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); c.focus({ preventScroll: true }); };
import('/assets/collection.js').then(C => {
  coll = C.mountCollection({ index: $('#index'), room: $('#room'), lazy: true, onTry: id => want([id]) });
  $$('#index button').forEach(b => b.classList.add('key'));
  new MutationObserver(priceLcd).observe($('#room-name'), { childList: true });
  coll.open('quote'); priceLcd();
}).catch(() => {
  $('.stage').innerHTML = '<div class="stage-wait failed" role="status"><span>The demos didn\'t load. Check your connection.</span><button type="button">Reload the page</button></div>';
  $('.stage button').addEventListener('click', () => location.reload());
  $$('.bezel-f,.deck,.trades,#index').forEach(el => { el.hidden = true; });
});
// the tools list opens its tool in the collection
$$('[data-open]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); if (!coll) return go('#collection'); coll.open(a.dataset.open); go('#room', $(`#index button[data-t="${a.dataset.open}"]`)); }));

/* ---------- estimator: one pricing engine (quote() in prices.js) for everything ---------- */
const ET = TOOLS.filter(t => t.id !== 'reskin' && t.id !== 'landing');
const fillR = r => r.style.setProperty('--p', ((r.value - r.min) / (r.max - r.min) * 100) + '%');
const segm = (sel, cb) => { const box = $(sel); box.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || !box.contains(b)) return; box.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); cb && cb(b); }); };
const toggles = box => box.addEventListener('click', e => { const b = e.target.closest('button'); if (b) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); });
const sv = sel => $(sel + ' button[aria-pressed=true]').dataset.v;
$('#e-tools').innerHTML = ET.map(t => `<button type="button" aria-pressed="${t.id === 'quote'}" data-t="${t.id}">${t.name}<small>${fmt(t.price)}</small></button>`).join('');
let estState = {};
function est() {
  const base = sv('#e-base'), pr = $('#e-pages'), paged = base === 'new';
  $('#e-pw').classList.toggle('off', !paged); pr.disabled = !paged; fillR(pr);
  const pages = +pr.value;
  $('#e-pages-o').textContent = paged ? pages : base === 'reskin' ? 'Up to ' + SITE.redesignPages : base === 'landing' ? '1' : '–';
  $('#e-pn').textContent = paged ? `${SITE.pages} pages included, then ${fmt(SITE.perPage)} for each extra page.` : base === 'reskin' ? `Up to ${SITE.redesignPages} pages included. Bigger sites get priced on our call.` : base === 'landing' ? 'A landing page is a single page.' : 'Tools plug into the site you already have.';
  const tools = ET.filter(t => $(`#e-tools button[data-t=${t.id}]`).getAttribute('aria-pressed') === 'true').map(t => t.id);
  const cp = $('#e-copy'); cp.disabled = base === 'none'; if (base === 'none') cp.checked = false;
  const tbd = []; if (cp.checked) tbd.push('Copywriting'); if ($('#e-brand').checked) tbd.push('Logo and brand refresh');
  const care = $('#e-care').checked, Q = quote({ base, pages, tools, founding: $('#e-found').checked });
  $('#e-total').textContent = fmt(Q.total); $('#e-mini').textContent = fmt(Q.total);
  $('#e-range').textContent = Q.total ? `Likely between ${fmt(Q.low)} and ${fmt(Q.high)}${tbd.length ? ', plus anything priced on our call' : ''}.` : 'Pick something to get a number.';
  $('#e-lines').innerHTML = Q.lines.map(l => `<tr class="${l.founding ? 'found' : ''}"><td>${l.label}</td><td class="r">${l.amount < 0 ? '−' + fmt(-l.amount) : fmt(l.amount)}</td></tr>`).join('') +
    tbd.map(x => `<tr class="tbd"><td>${x}</td><td class="r">on our call</td></tr>`).join('') + (care ? `<tr><td>Care plan</td><td class="r">${fmt(SITE.care)}/mo</td></tr>` : '');
  $('#e-dep').textContent = Q.total ? `${fmt(Q.deposit)} to get started, ${fmt(Q.rest)} at launch.` : '';
  estState = { base, pages, tools, care, tbd, Q };
}
segm('#e-base', est); toggles($('#e-tools')); $('#e-tools').addEventListener('click', est);
['#e-pages', '#e-copy', '#e-brand', '#e-care', '#e-found'].forEach(s => $(s).addEventListener('input', est)); est();
$$('[data-base]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); const b = $(`#e-base button[data-v="${a.dataset.base}"]`); b.click(); go('#estimate', b); }));
$$('[data-care]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); $('#e-care').checked = true; est(); go('#estimate', $('#e-care')); }));

/* ---------- contact form ---------- */
toggles($('#f-int')); segm('#f-bud');
const PALS = [['Terracotta sun', ['#c4552d', '#e9a03b', '#f3e3c3', '#2d1e17']], ['Neon night', ['#0d0221', '#ff2a6d', '#05d9e8', '#d1f7ff']], ['Sage studio', ['#2f3a2c', '#8a9a78', '#d8dccf', '#f6f4ee']], ['Bubblegum', ['#6d2e46', '#ff8fab', '#ffc2d1', '#fff0f3']], ['Deep ocean', ['#03045e', '#0077b6', '#90e0ef', '#caf0f8']], ['Citrus pop', ['#0b3954', '#ff6b00', '#ffd23f', '#3bceac']], ['Noir and gold', ['#0e0e0e', '#3a3a3a', '#c9a227', '#f5f0e1']], ['Lavender haze', ['#2b2140', '#6a4c93', '#b8a1e3', '#ece4fb']], ['Desert road', ['#4a3728', '#a0522d', '#deb887', '#f5deb3']], ['Retro diner', ['#d62828', '#f77f00', '#fcbf49', '#eae2b7']], ['Nordic frost', ['#2e3440', '#88c0d0', '#e5e9f0', '#bf616a']], ['Matcha latte', ['#4a6b3a', '#a3b18a', '#e9edc9', '#fefae0']], ['Cherry cola', ['#3d0814', '#9d0208', '#f48c06', '#fff3e0']], ['Concrete and orange', ['#1c1c1c', '#6b6b6b', '#d4d4d4', '#ff4d00']], ['Mint chip', ['#264653', '#2a9d8f', '#b7efc5', '#f1faee']], ['Electric blue', ['#0a0e2a', '#2140e8', '#ff5b1f', '#f3f4f1']], ['My own colors', null]];
$('#f-pal').innerHTML = PALS.map((p, i) => `<button type="button" aria-pressed="false" data-i="${i}" class="${p[1] ? '' : 'cu'}"><i aria-hidden="true">${p[1] ? p[1].map(c => `<b style="background:${c}"></b>`).join('') : ''}</i>${p[0]}</button>`).join('');
segm('#f-pal', b => { $('#f-cust').hidden = !!PALS[+b.dataset.i][1]; });
const FPK = [['Gallery', "'Instrument Serif',serif", '400', "'Inter Tight',sans-serif", 'Instrument Serif with Inter Tight'], ['Studio', "'Bricolage Grotesque',sans-serif", '700', "'DM Sans',sans-serif", 'Bricolage Grotesque with DM Sans'], ['Future', "'Unbounded',sans-serif", '600', "'Manrope',sans-serif", 'Unbounded with Manrope'], ['Agency', "'Syne',sans-serif", '700', "'Work Sans',sans-serif", 'Syne with Work Sans'], ['Bakery', "'Young Serif',serif", '400', "'Figtree',sans-serif", 'Young Serif with Figtree'], ['Heritage', "'Gloock',serif", '400', "'Hanken Grotesk',sans-serif", 'Gloock with Hanken Grotesk'], ['Retro', "'Shrikhand',serif", '400', "'Karla',sans-serif", 'Shrikhand with Karla'], ['Playful', "'Caprasimo',serif", '400', "'Nunito Sans',sans-serif", 'Caprasimo with Nunito Sans'], ['Developer', "'Space Grotesk',sans-serif", '600', "'JetBrains Mono',monospace", 'Space Grotesk with JetBrains Mono'], ['Couture', "'Bodoni Moda',serif", '500', "'Jost',sans-serif", 'Bodoni Moda with Jost'], ['Grit', "'Big Shoulders Display',sans-serif", '800', "'Inter Tight',sans-serif", 'Big Shoulders with Inter Tight'], ['Organic', "'Fraunces',serif", '600', "'Commissioner',sans-serif", 'Fraunces with Commissioner'], ['Help me choose', 'var(--sans)', '700', 'var(--sans)', 'I can suggest a few']];
$('#f-font').innerHTML = FPK.map((f, i) => `<button type="button" aria-pressed="false" data-i="${i}"><b style="font-family:${f[1]};font-weight:${f[2]}">${i === 12 ? 'Help me choose' : 'Aa ' + f[0]}</b><span style="font-family:${f[3]}">${f[4]}</span></button>`).join('');
segm('#f-font');
// the font previews come from Google Fonts, subset to the letters they show, and only once the form is near
const FONT_CSS = ['family=Instrument+Serif&family=Inter+Tight&family=Bricolage+Grotesque:wght@700&family=DM+Sans&family=Unbounded:wght@600&family=Manrope&family=Syne:wght@700&family=Work+Sans',
  'family=Young+Serif&family=Figtree&family=Gloock&family=Hanken+Grotesk&family=Shrikhand&family=Karla&family=Caprasimo&family=Nunito+Sans',
  'family=Space+Grotesk:wght@600&family=JetBrains+Mono&family=Bodoni+Moda:wght@500&family=Jost&family=Big+Shoulders+Display:wght@800&family=Fraunces:wght@600&family=Commissioner'];
let fontsIn = false;
const loadPreviewFonts = () => { if (fontsIn) return; fontsIn = true; FONT_CSS.forEach(q => { const l = document.createElement('link'); l.rel = 'stylesheet'; l.href = `https://fonts.googleapis.com/css2?${q}&text=ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz%20%2C.%27-&display=swap`; document.head.append(l); }); };
$('#f-look').addEventListener('toggle', () => { if ($('#f-look').open) loadPreviewFonts(); });
new IntersectionObserver((es, io) => { if (es[0].isIntersecting) { loadPreviewFonts(); io.disconnect(); } }, { rootMargin: '600px 0px' }).observe($('#f-look'));
const FEEL = ['Bold', 'Minimal', 'Warm', 'Luxurious', 'Playful', 'Technical', 'Trustworthy', 'Outdoorsy', 'Local and friendly'];
$('#f-feel').innerHTML = FEEL.map(f => `<button type="button" aria-pressed="false">${f}</button>`).join('');
toggles($('#f-feel'));
function lookText() {
  const out = [], pb = $('#f-pal button[aria-pressed=true]');
  if (pb) { const P = PALS[+pb.dataset.i]; out.push('Colors: ' + (P[1] ? `${P[0]} (${P[1].join(', ')})` : `my own: main ${$('#f-c1').value}, accent ${$('#f-c2').value}, background ${$('#f-c3').value}`)); }
  const fb = $('#f-font button[aria-pressed=true]'); if (fb) { const F = FPK[+fb.dataset.i]; out.push('Fonts: ' + (+fb.dataset.i === 12 ? 'not sure yet, please suggest some' : `${F[0]} (${F[4]})`)); }
  const fe = $$('#f-feel button[aria-pressed=true]').map(b => b.textContent); if (fe.length) out.push('Feel: ' + fe.join(', '));
  const lk = $('#f-like').value.trim(); if (lk) out.push('Sites I like: ' + lk); const bd = $('#f-brandx').value.trim(); if (bd) out.push('Brand details: ' + bd);
  return out.length ? '\nLook and feel\n' + out.map(x => '• ' + x).join('\n') + '\n' : '';
}
$('#f').addEventListener('submit', e => {
  e.preventDefault();
  const sel = $$('#f-int button[aria-pressed=true]').map(b => b.textContent), bud = $('#f-bud button[aria-pressed=true]');
  const n = $('#f-n').value.trim(), em = $('#f-e').value.trim(), b = $('#f-b').value.trim(), m = $('#f-m').value.trim();
  const bad = { int: !sel.length, n: !n, e: !/^\S+@\S+\.\S+$/.test(em) };
  const err = []; if (bad.n) err.push('your name'); if (bad.e) err.push('a valid email'); if (bad.int) err.push('at least one thing you\'re interested in');
  flag($('#f-int'), bad.int, 'f-err'); flag($('#f-n'), bad.n, 'f-err'); flag($('#f-e'), bad.e, 'f-err');
  $('#f-err').textContent = err.length ? 'Add ' + err.join(', ') + ' to prepare your message.' : '';
  if (err.length) { (bad.int ? $('#f-int button') : bad.n ? $('#f-n') : $('#f-e')).focus(); return; }
  const body = `Hi,\n\nI'm ${n}${b ? ' from ' + b : ''}. I'm interested in:\n${sel.map(s => '• ' + s).join('\n')}\n${bud ? '\nBudget: ' + bud.textContent + '\n' : ''}\n${lookText()}\n${m ? m + '\n\n' : ''}You can reach me at ${em}.\n\nThanks,\n${n}`;
  $('#f-msg').textContent = body; $('#f-copied').textContent = '';
  $('#f-mail').href = 'mailto:baileycrosby99@gmail.com?subject=' + encodeURIComponent('Project inquiry from ' + n) + '&body=' + encodeURIComponent(body);
  $('#h-int').value = sel.join(', '); $('#h-bud').value = bud ? bud.textContent : ''; $('#h-look').value = lookText();
  const gob = $('#f-go'); gob.disabled = true; gob.textContent = 'Sending…'; $('#f-out').hidden = true;
  post($('#f')).then(() => { $('#f-ok').hidden = false; gob.hidden = true; store.set('cc-lead', '1'); })
    .catch(() => { $('#f-out').hidden = false; gob.disabled = false; gob.textContent = 'Send my request'; });
});
// fixing a flagged field clears its flag
$('#f-int').addEventListener('click', () => { if ($('#f-int button[aria-pressed=true]')) flag($('#f-int'), false); });
['#f-n', '#f-e'].forEach(s => $(s).addEventListener('input', () => flag($(s), false)));
$('#e-send').addEventListener('click', () => {
  const st = estState;
  want([st.base !== 'none' ? st.base : '', ...st.tools, st.care ? 'care' : ''], true);
  const bi = st.Q.total < 2000 ? 0 : st.Q.total <= 5000 ? 1 : 2; $$('#f-bud button').forEach((b, i) => b.setAttribute('aria-pressed', i === bi));
  const prev = $('#f-m').value.replace(/^From the estimator:[^\n]*\n*/, '');
  $('#f-m').value = `From the estimator: ${st.Q.lines.map(l => l.label).concat(st.tbd).join(', ')}${st.care ? ', plus a care plan' : ''}. Estimate ${fmt(st.Q.total)}.` + (prev ? '\n\n' + prev : '');
  go('#start', $('#f-n'));
});
$('#f-copy').addEventListener('click', async () => { try { await navigator.clipboard.writeText($('#f-msg').textContent); $('#f-copied').textContent = 'Copied. Paste it into an email to baileycrosby99@gmail.com.'; } catch (_) { $('#f-copied').textContent = 'Copy was blocked here. Select the message above and copy it by hand.'; } });
if (BOOK_URL) { $('#book-link').href = BOOK_URL; $('#book-slot').hidden = false; $('#sp-book').href = BOOK_URL; $('#sp-book-wrap').hidden = false; }

/* ---------- chat helper: opened from the button in the top bar ---------- */
const launch = $('#cc-launch'), panel = $('#cc-panel'), log = $('#cc-log'), chips = $('#cc-chips'), cform = $('#cc-form'), cin = $('#cc-in');
const transcript = []; let stage = 'talk', started = false;
function say(html, who = 'bot') { const d = document.createElement('div'); d.className = 'cc-msg ' + who; d.innerHTML = html; log.append(d); log.scrollTop = log.scrollHeight; transcript.push((who === 'me' ? 'Visitor: ' : 'Bailey (auto): ') + (d.innerText || d.textContent).replace(/\s*\n\s*/g, ' / ')); return d; }
function bot(html, after) {
  if (reduce) { say(html); after && after(); return; }
  const t = document.createElement('div'); t.className = 'cc-typing'; t.innerHTML = '<i></i><i></i><i></i>'; log.append(t); log.scrollTop = log.scrollHeight;
  setTimeout(() => { t.remove(); say(html); after && after(); }, Math.min(1100, 350 + html.length * 4));
}
// the price answer comes from the same quote() as the estimator, so the two always agree
const lo = ET.reduce((a, t) => t.price < a.price ? t : a), hi = ET.reduce((a, t) => t.price > a.price ? t : a);
const ANS = {
  cost: { q: 'What does a site cost?', a: `New sites start at ${fmt(quote({ base: 'new', founding: false }).total)} for five pages, redesigns at ${fmt(quote({ base: 'reskin', founding: false }).total)} and single landing pages at ${fmt(quote({ base: 'landing', founding: false }).total)}. Add-on tools run ${fmt(lo.price)} (${lo.name.toLowerCase()}) to ${fmt(hi.price)} (${hi.name.toLowerCase()}).${FOUNDING.left ? ` Founding clients get ${pct}% off while spots last (${FOUNDING.left} of ${FOUNDING.total} left), so a new site starts at ${fmt(quote({ base: 'new' }).total)}.` : ''} You get a fixed price in writing before any work starts.`, act: ['Work out my price', '#estimate'] },
  tools: { q: 'Can you add a tool to my current site?', a: 'Yes. Every tool drops into WordPress, Squarespace, Wix, Webflow, Shopify or a custom site with one snippet, so you keep the site you have.', act: ['Try the tools', '#collection'] },
  how: { q: 'How does a project work?', a: 'A free 30-minute scope call, then a written plan and fixed price. You approve the design before I build, watch it come together on a private link, get two rounds of changes, and 30 days of fixes after launch. Half up front, half at launch.' },
  where: { q: 'Do you work outside Maryland?', a: 'Yes. Everything I do is remote, so I work with businesses anywhere in the US. My first two live builds just happen to be Maryland contractors.' },
  plan: { q: 'Help me plan my project', a: 'Let\'s do it. Five quick taps and you\'ll have a spec sheet and a ballpark price.', fn: () => openSpec('chat') },
  talk: { q: 'I\'d like to talk to Bailey', a: 'Type your question below and I\'ll get it straight away. You can also call or text <a href="tel:+14104467884">410-446-7884</a>.' + (BOOK_URL ? ` Or <a href="${BOOK_URL}" target="_blank" rel="noopener">book a 30-minute call</a>.` : ''), fn: () => cin.focus() }
};
const asked = new Set();
// the quick questions wrap (nothing clipped); each one leaves the row once it's been asked
function showChips() { chips.innerHTML = ''; Object.entries(ANS).forEach(([k, v]) => { if (asked.has(k)) return; const b = document.createElement('button'); b.type = 'button'; b.textContent = v.q; b.dataset.k = k; chips.append(b); }); }
chips.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const k = b.dataset.k, v = ANS[k]; asked.add(k); showChips(); say(esc(v.q), 'me');
  bot(v.a + (v.act ? `<br><a class="cc-act" href="${v.act[1]}">${v.act[0]} →</a>` : ''), () => { v.fn && v.fn(); }); });
log.addEventListener('click', e => { const a = e.target.closest('a.cc-act'); if (a && a.hash) closeChat(false); });
function openChat() {
  panel.hidden = false; launch.setAttribute('aria-expanded', 'true'); store.set('cc-chat-opened', '1'); bar.classList.remove('tuck', 'away');
  if (!started) { started = true; bot('Hi, I\'m Bailey. What can I help you with?<br><small>Tap a question for a quick answer. Anything you type comes straight to me.</small>', showChips); }
  setTimeout(() => cin.focus({ preventScroll: true }), 50);
}
function closeChat(refocus = true) { panel.hidden = true; launch.setAttribute('aria-expanded', 'false'); if (refocus) launch.focus({ preventScroll: true }); }
launch.addEventListener('click', () => panel.hidden ? openChat() : closeChat());
$('#cc-x').addEventListener('click', () => closeChat());
panel.addEventListener('keydown', e => { if (e.key === 'Escape') closeChat(); });
cin.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); cform.requestSubmit(); } });
cin.addEventListener('input', () => { cin.style.height = 'auto'; cin.style.height = Math.min(cin.scrollHeight, 110) + 'px'; });
let pending = '';
cform.addEventListener('submit', e => {
  e.preventDefault(); const t = cin.value.trim(); if (!t) return; cin.value = ''; cin.style.height = ''; say(esc(t), 'me');
  if (stage === 'talk') { pending = t; stage = 'contact'; cin.placeholder = 'Your email or phone number'; bot('Got it. Where should I reply? Leave your email or phone number and it comes straight to me.'); return; }
  if (stage === 'contact') {
    if (!/\S+@\S+\.\S+/.test(t) && t.replace(/\D/g, '').length < 10) { bot('That doesn\'t look like an email or phone number. Mind trying again?'); return; }
    $('#cc-contact').value = t; $('#cc-transcript').value = transcript.join('\n'); cin.value = pending; $('#cc-send').disabled = true;
    post(cform).then(() => { store.set('cc-lead', '1'); stage = 'done'; cin.value = ''; cin.placeholder = 'Anything else? Type it here'; bot('Thanks, it\'s with me now. I\'ll reply within one working day.'); })
      .catch(() => { cin.value = ''; bot('That didn\'t send from here. Email me at <a href="mailto:baileycrosby99@gmail.com">baileycrosby99@gmail.com</a> or text <a href="sms:+14104467884">410-446-7884</a>.'); })
      .finally(() => { $('#cc-send').disabled = false; });
    return;
  }
  if (stage === 'done') { pending = t; cin.value = t; $('#cc-transcript').value = transcript.join('\n'); post(cform).then(() => { cin.value = ''; bot('Added to your message.'); }).catch(() => { cin.value = ''; }); }
});

/* ---------- spec pop-up: priced by the same quote() ---------- */
const sp = $('#sp'), spf = $('#sp-form'), steps = $$('.sp-step'), gob = $('#sp-go'), back = $('#sp-back'), err = $('#sp-err');
const PART = { quote: ['Quote builder', 'quote'], book: ['Booking widget', 'booking'], seo: ['SEO foundations', 'seo'], product: ['Product configurator', 'config'], qualify: ['Lead qualifier', 'intake'], savings: ['Savings calculator', 'savings'], look: ['Design and copy', null], unsure: ['Plan together', null] };
const START = { new: [`A new ${SITE.pages}-page website`, 'new'], reskin: ['A redesign of my site', 'reskin'], tools: ['Tools for my current site', 'none'] };
const ans = { goals: [], start: '', biz: '', time: '' }; let cur = 0, lastFocus = null;
const sel = k => $$(`.sp-opts[data-k="${k}"] .sp-opt[aria-pressed=true]`).map(b => b.dataset.v);
$$('.sp-opts').forEach(g => { g.setAttribute('role', 'group'); g.setAttribute('aria-label', g.closest('.sp-step').querySelector('h2').textContent); });
// the spec's answers as an estimator set-up: "look as good as my work" without a site means a redesign; with "keep my site", a landing page
function specSetup() {
  let base = ans.start ? START[ans.start][1] : 'none';
  if (ans.goals.includes('look')) { if (!ans.start) base = 'reskin'; else if (ans.start === 'tools') base = 'landing'; }
  return { base, pages: SITE.pages, tools: ans.goals.map(g => PART[g][1]).filter(Boolean) };
}
const specQuote = () => quote(specSetup());
function paint() {
  const set = (id, v) => { const d = $('#' + id); d.classList.toggle('empty', !v); d.innerHTML = v || '–'; };
  set('sp-d-biz', esc(ans.biz)); set('sp-d-start', ans.start ? START[ans.start][0] : ''); set('sp-d-time', esc(ans.time));
  const parts = ans.goals.map(g => PART[g][0]); set('sp-d-parts', parts.length ? '<span class="sp-parts">' + parts.map(p => `<span>${p}</span>`).join('') + '</span>' : '');
  $('#sp-pn').textContent = ans.biz ? ans.biz : 'Your project';
  const Q = specQuote(), unsure = ans.goals.length && ans.goals.every(g => g === 'unsure');
  $('#sp-total').textContent = Q.total ? 'From ' + fmt(Q.total) : (unsure ? 'Let\'s talk' : '–');
  $('#sp-total-n').textContent = Q.total ? `${Q.founding ? `Founding-client price, ${pct}% off the ${fmt(Q.list)} list. ` : ''}An estimate, not a quote. Fixed price after a free 30-minute call.` : (unsure ? 'We\'ll shape it together on a free 30-minute call.' : 'Pick a few parts to see a price.');
  $('#sp-mini-t').textContent = Q.total ? 'From ' + fmt(Q.total) : '–'; $('#sp-mini-l').textContent = parts.length ? parts.length + ' part' + (parts.length > 1 ? 's' : '') + ' so far' : 'Your spec sheet';
  // whatever they pick here is also picked in the contact form
  const S = specSetup(); want([S.base !== 'none' ? S.base : '', ...S.tools], true);
}
$$('.sp-opts').forEach(g => g.addEventListener('click', e => {
  const b = e.target.closest('.sp-opt'); if (!b) return; const k = g.dataset.k;
  if (b.hasAttribute('data-single')) g.querySelectorAll('.sp-opt').forEach(x => x.setAttribute('aria-pressed', x === b));
  else { const on = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', on);
    if (b.dataset.v === 'unsure' && on) g.querySelectorAll('.sp-opt').forEach(x => { if (x !== b) x.setAttribute('aria-pressed', 'false'); });
    else if (on) g.querySelector('[data-v="unsure"]').setAttribute('aria-pressed', 'false'); }
  const v = sel(k); ans[k] = b.hasAttribute('data-single') ? v[0] || '' : v; err.textContent = ''; flag(g, false); paint();
  if (b.hasAttribute('data-single') && cur < 4) setTimeout(() => show(cur + 1), reduce ? 0 : 260);
}));
function show(i) {
  cur = i; spf.classList.toggle('past', i > 0); steps.forEach(s => s.classList.toggle('on', +s.dataset.s === i)); back.hidden = i === 0 || i === 5;
  $$('.sp-ruler i').forEach((r, j) => r.classList.toggle('on', j <= Math.min(i, 4)));
  gob.innerHTML = i === 4 ? 'Send my spec <span aria-hidden="true">→</span>' : 'Continue <span aria-hidden="true">→</span>';
  $('#sp-foot').hidden = i === 5; $('#sp-note').hidden = i === 5; err.textContent = '';
  sp.scrollTop = 0;  // phones: the sheet is the page, so each part starts at its top
  const f = steps[i].querySelector('button.sp-opt,input,a'); if (f && i > 0) f.focus({ preventScroll: true });
}
const need = ['goals', 'start', 'biz', 'time'];
gob.addEventListener('click', () => {
  if (cur < 4) { const k = need[cur]; if (!ans[k] || !ans[k].length) { err.textContent = cur === 0 ? 'Pick at least one to continue.' : 'Pick one to continue.'; const g = steps[cur].querySelector('.sp-opts'); flag(g, true, 'sp-err'); return; } show(cur + 1); return; }
  const n = $('#sp-n').value.trim(), em = $('#sp-e').value.trim(), bad = { n: !n, e: !/^\S+@\S+\.\S+$/.test(em) }, miss = [];
  if (bad.n) miss.push('your name'); if (bad.e) miss.push('a valid email');
  flag($('#sp-n'), bad.n, 'sp-err'); flag($('#sp-e'), bad.e, 'sp-err');
  if (miss.length) { err.textContent = 'Add ' + miss.join(' and ') + ' so I can send your plan.'; (bad.n ? $('#sp-n') : $('#sp-e')).focus(); return; }
  $('#sp-goals').value = ans.goals.map(g => PART[g][0]).join(', '); $('#sp-start').value = ans.start ? START[ans.start][0] : ''; $('#sp-biz').value = ans.biz; $('#sp-time').value = ans.time;
  const Q = specQuote(); $('#sp-ball').value = Q.total ? `From ${fmt(Q.total)}${Q.founding ? ` (founding-client price; ${fmt(Q.list)} list)` : ''}` : 'Not priced';
  gob.disabled = true; gob.textContent = 'Sending…';
  post(spf).then(() => { store.set('cc-lead', '1'); store.set('cc-spec', 'done'); $('#sp-done-t').textContent = `Thanks, ${n.split(' ')[0]}. I'll reply within one working day with your written plan and a fixed price.`; show(5); })
    .catch(() => { err.innerHTML = 'That didn\'t send from here. Email me at <a href="mailto:baileycrosby99@gmail.com">baileycrosby99@gmail.com</a> and I\'ll take it from there.'; })
    .finally(() => { gob.disabled = false; if (cur === 4) gob.innerHTML = 'Send my spec <span aria-hidden="true">→</span>'; });
});
['#sp-n', '#sp-e'].forEach(s => $(s).addEventListener('input', () => flag($(s), false)));
back.addEventListener('click', () => show(Math.max(0, cur - 1)));
function openSpec(src) {
  if (!sp.hidden) return; lastFocus = src === 'chat' ? launch : document.activeElement; sp.hidden = false; document.documentElement.style.overflow = 'hidden';
  requestAnimationFrame(() => sp.classList.add('on')); store.set('cc-spec-seen', String(Date.now())); if (src === 'chat') closeChat(false);
  setTimeout(() => { (steps[cur].querySelector('.sp-opt,input') || gob).focus({ preventScroll: true }); }, 60);
}
function closeSpec() {
  sp.classList.remove('on'); document.documentElement.style.overflow = ''; setTimeout(() => { sp.hidden = true; }, reduce ? 0 : 300);
  lastFocus && lastFocus.focus && lastFocus.focus({ preventScroll: true });
}
$('#sp-x').addEventListener('click', closeSpec);
sp.addEventListener('click', e => { if (e.target === sp) closeSpec(); });
sp.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closeSpec(); return; }
  if (e.key === 'Tab') { const f = $$('#sp button:not([hidden]):not(:disabled),#sp input:not([type=hidden]):not([tabindex="-1"]),#sp textarea,#sp a[href]').filter(x => x.getClientRects().length); if (!f.length) return;
    const a = f[0], z = f[f.length - 1]; if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); } }
});
paint();
$$('[data-spec]').forEach(b => b.addEventListener('click', () => openSpec('button')));
window.ccOpenSpec = openSpec; window.ccOpenChat = openChat;
/* show the spec pop-up once, after a minute on the page, when the visitor isn't busy */
const inView = { room: false, start: false };
const watch = (el, k, opt) => new IntersectionObserver(es => { inView[k] = es[0].isIntersecting; }, opt).observe(el);
watch($('#room'), 'room', { threshold: .2 }); watch($('#start'), 'start', { threshold: .1 });
const WEEK = 7 * 864e5, seen = +store.get('cc-spec-seen') || 0;
const eligible = () => !store.get('cc-lead') && store.get('cc-spec') !== 'done' && Date.now() - seen > WEEK && !/[?&]nopop\b/.test(location.search);
const busy = () => document.hidden || !panel.hidden || inView.start || inView.room || !!document.querySelector('.stage.is-fs') || (document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName));
if (eligible()) { let tries = 0; const tryOpen = () => { if (!eligible()) return; if (busy()) { if (++tries < 36) setTimeout(tryOpen, 5000); return; } openSpec('timer'); }; setTimeout(tryOpen, /[?&]popnow\b/.test(location.search) ? 500 : 60000); }

/* ---------- phones and tablets: the running estimate rides in the top bar while the receipt is out of view ---------- */
const small = matchMedia('(max-width:1000px)'), estSeen = { inputs: false, total: false };
let estOn = false;
function estBar() {
  const on = small.matches && estSeen.inputs && !estSeen.total;
  if (on === estOn) return; estOn = on; $('#tb-est').hidden = !on; bar.classList.toggle('est-on', on); if (on) bar.classList.remove('tuck');
}
new IntersectionObserver(es => { estSeen.inputs = es[0].isIntersecting; estBar(); }, { rootMargin: '-80px 0px 0px 0px' }).observe($('.est-in'));
new IntersectionObserver(es => { estSeen.total = es[0].isIntersecting; estBar(); }).observe($('.rc-tot'));
small.addEventListener('change', estBar);

/* ---------- the hero: a 3D laptop showing the old site; scroll zooms into its screen and dives into the collection.
   Reduced motion gets a single still view; without WebGL the old site sits in a plain CSS frame. ---------- */
const hero = $('#top'), canvas = $('#dev');
const info = $('#info'), fade = $('#fade'), hint = $('#hint'), caps = $$('#caps .cap');
const CAPS = [[.24, .48], [.5, .7], [.72, .89]];  // caption beats, inside the camera beats in /assets/laptop.js
let capOn = -2, flat = true, lastY = scrollY;
const phone = matchMedia('(max-width:760px)');
function onScroll() {
  const r = hero.getBoundingClientRect(), p = flat ? 0 : clamp01(-r.top / Math.max(1, r.height - innerHeight));
  const o = 1 - seg01(p, .01, .09);  // the info block leaves as soon as the camera starts to move in
  info.style.opacity = o; info.style.transform = `translateY(${seg01(p, 0, .12) * 30}px)`; info.style.visibility = o < .02 ? 'hidden' : '';
  // the bar: transparent over the hero, gone while the camera dives, a paper strip once the hero is behind us
  const past = r.bottom <= (flat ? innerHeight * .35 : bar.offsetHeight + 24);  // anchors stop short by the scroll padding
  bar.classList.toggle('away', !past && p > .25 && panel.hidden); bar.classList.toggle('docked', past);
  // phones: the bar tucks away while scrolling down, unless it's carrying something (menu, chat, the running estimate)
  const y = scrollY, down = y > lastY + 4, up = y < lastY - 4;
  if (!past || !phone.matches || up || estOn || menuD.open || !panel.hidden) bar.classList.remove('tuck'); else if (down) bar.classList.add('tuck');
  if (down || up) lastY = y;
  hint.style.opacity = 1 - seg01(p, 0, .04);
  fade.style.opacity = seg01(p, .965, 1);
  const c = flat ? -1 : CAPS.findIndex(([a, b]) => p >= a && p < b);
  if (c !== capOn) { capOn = c; caps.forEach((el, i) => el.classList.toggle('on', i === c)); }
}
addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);
$$('[data-dive]').forEach(a => a.addEventListener('click', e => { e.preventDefault(); dive(); }));
const gl = (() => { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch (e) { return false; } })();
hero.classList.toggle('flat', reduce || !gl); onScroll();
let L = null;
if (gl) {
  try {
    const { mountLaptop } = await import('/assets/laptop.js');
    // the free part of the opening frame: between the top bar and the info block under the laptop
    const area = () => {
      const W = innerWidth, top = bar.offsetHeight + 6, bottom = info.offsetTop - 14;
      // centered; on wide screens capped near 74% of the width so the desk still frames it
      if (W >= 700) return { l: W * .13, r: W * .87, t: top, b: bottom };
      return { l: 8, r: W - 8, t: top, b: bottom };
    };
    L = mountLaptop({ canvas, hero, reduce, area, onDive: dive, onReady: () => canvas.classList.add('on') });
  } catch (e) { L = null; }
}
if (!L) { canvas.remove(); document.documentElement.classList.add('no3d'); }
flat = reduce || !L;
hero.classList.toggle('flat', flat);
onScroll();
