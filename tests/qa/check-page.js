// runs in the page: per-world layout checks
window.__check = ({ fs, vis, phone }) => {
  const stage = document.querySelector('.stage'), ws = stage.querySelectorAll('.world'), world = ws[ws.length - 1];
  const wr = world.getBoundingClientRect(), sr = stage.getBoundingClientRect();
  const d = el => { if (!el) return '?'; let s = el.tagName.toLowerCase(); if (el.id) s += '#' + el.id; if (el.className && typeof el.className === 'string') s += '.' + el.className.trim().split(/\s+/).slice(0, 2).join('.'); const t = (el.textContent || '').trim().slice(0, 24); return t ? `${s}("${t}")` : s; };
  const shown = el => { for (let e = el; e && e !== document.body; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity < .05) return false; } const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const inter = (a, b) => { const w = Math.min(a.right, b.right) - Math.max(a.left, b.left), h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); return w > 3 && h > 3 ? w * h : 0; };
  const R = {};
  // 1. inner scrollers (the full-screen stage itself is the page there, so it may scroll)
  R.scrollers = [stage, ...stage.querySelectorAll('*')].filter(el => !/^(INPUT|SELECT|TEXTAREA|OPTION)$/.test(el.tagName) && !(fs && el === stage) && /(auto|scroll)/.test(getComputedStyle(el).overflowY + ' ' + getComputedStyle(el).overflowX)).map(d);
  // 2. horizontal overflow
  R.docX = document.documentElement.scrollWidth > innerWidth + 1;
  // text nodes and their line boxes
  const texts = []; const tw = document.createTreeWalker(world, NodeFilter.SHOW_TEXT);
  for (let n; (n = tw.nextNode());) { if (!n.textContent.trim()) continue; const el = n.parentElement; if (!el || el.closest('svg') || !shown(el)) continue; if (el.closest('.sr,.vh') || getComputedStyle(el).position === 'absolute' && el.getBoundingClientRect().left < -999) continue;
    const rg = document.createRange(); rg.selectNodeContents(n); const rects = [...rg.getClientRects()].filter(r => r.width > 1 && r.height > 1); if (!rects.length) continue;
    let clip = { left: -1e9, right: 1e9, top: -1e9, bottom: 1e9 }; for (let e = el; e && e !== document.body; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible' || cs.clipPath !== 'none') { const r = e.getBoundingClientRect(); clip = { left: Math.max(clip.left, r.left), right: Math.min(clip.right, r.right), top: Math.max(clip.top, r.top), bottom: Math.min(clip.bottom, r.bottom) }; } }
    const ink = rects.map(r => { const h = r.height; return { left: Math.max(r.left, clip.left), right: Math.min(r.right, clip.right), top: Math.max(r.top + h * .24, clip.top), bottom: Math.min(r.bottom - h * .2, clip.bottom) }; }).filter(r => r.right - r.left > 1 && r.bottom - r.top > 1);
    texts.push({ n, el, rects, ink }); }
  R.textX = texts.filter(t => !t.el.closest('[data-clip-ok]') && t.rects.some(r => r.right > wr.right + 1 || r.left < wr.left - 1)).map(t => d(t.el));
  // 3. text over text (the before/after rig layers two pages on purpose)
  R.textOver = [];
  for (let i = 0; i < texts.length; i++) for (let j = i + 1; j < texts.length; j++) { const a = texts[i], b = texts[j]; if (a.el.closest('.ba') && b.el.closest('.ba')) continue; if (a.el.closest('[data-clip-ok]') && b.el.closest('[data-clip-ok]')) continue; if (a.el.contains(b.el) || b.el.contains(a.el)) { /* same element */ }
    if (a.ink.some(x => b.ink.some(y => inter(x, y) > 12))) R.textOver.push(d(a.el) + ' x ' + d(b.el)); }
  // 4. cut-off text: clipped by an ancestor that hides overflow, or by ellipsis
  R.cut = [];
  for (const t of texts) { if (t.el.closest('[data-clip-ok]')) continue; for (let e = t.el; e && e !== stage.parentElement; e = e.parentElement) { const cs = getComputedStyle(e); if (cs.overflowX === 'visible' && cs.overflowY === 'visible' && e !== t.el) continue; if (e === t.el && cs.overflowX === 'visible' && cs.overflowY === 'visible') continue;
      if (/(auto|scroll)/.test(cs.overflowY + cs.overflowX)) continue; const er = e.getBoundingClientRect(); if (t.rects.some(r => r.right > er.right + 1.5 || r.left < er.left - 1.5 || r.bottom > er.bottom + 2 || r.top < er.top - 2)) { R.cut.push(d(t.el) + ' in ' + d(e)); break; }
      if (cs.textOverflow === 'ellipsis' && e.scrollWidth > e.clientWidth + 1) { R.cut.push(d(t.el) + ' ellipsis'); break; } } }
  // 5. the visual: nothing sits on it
  const V = vis && world.querySelector(vis); R.visual = V ? 'ok' : 'missing';
  R.visOver = []; let vr = null;
  if (V) { const r0 = V.getBoundingClientRect(); vr = { left: Math.max(r0.left, wr.left), right: Math.min(r0.right, wr.right), top: Math.max(r0.top, wr.top), bottom: Math.min(r0.bottom, wr.bottom) };
    const ui = [...world.querySelectorAll('button,input,select,label,a,h4,h5,p,output,table,.ctl,.card,.panel,.glass,.clip,.label,[data-logo]'), ...world.querySelectorAll('.sample'), ...stage.querySelectorAll(':scope>.fs-bar')];
    const bleed = (vr.right - vr.left) * (vr.bottom - vr.top) > .8 * wr.width * wr.height;
    for (const el of (bleed && !phone ? [] : ui)) { if (V.contains(el) || el.contains(V) || !shown(el) || el.closest('[data-on-visual]')) continue; if (el.tagName === 'INPUT' && getComputedStyle(el).opacity === '0') continue; const a = inter(el.getBoundingClientRect(), vr); if (a > 40) R.visOver.push(d(el) + ' ' + Math.round(a) + 'px²'); }
    // visual comes before the controls (phone)
    const ctl = [...world.querySelectorAll('button,input,select')].filter(el => shown(el) && !V.contains(el) && !el.closest('[data-hd]') && getComputedStyle(el).opacity !== '0');
    const firstCtl = Math.min(...ctl.map(el => el.getBoundingClientRect().top)); R.visFirst = vr.top <= firstCtl; R.visTop = Math.round(vr.top - wr.top); R.visH = Math.round(vr.bottom - vr.top); }
  // 6. tap targets
  R.tap = [];
  for (const el of world.querySelectorAll('button,a[href],input,select,[role=button]')) { if (!shown(el)) continue; const cs = getComputedStyle(el); if (el.tagName === 'INPUT' && (cs.opacity === '0' || el.type === 'hidden')) { if (cs.pointerEvents === 'none') continue; }
    let t = el; if (el.tagName === 'INPUT' && /checkbox|radio/.test(el.type)) t = el.closest('label') || el; const r = t.getBoundingClientRect(); if (r.height < 39.5 || r.width < 39.5) R.tap.push(d(t) + ` ${Math.round(r.width)}x${Math.round(r.height)}`); }
  // 7. logo in the header
  const L = world.querySelector('[data-logo]'), Ls = L && L.querySelector('svg'); R.logo = !L ? 'none' : !Ls ? 'no svg' : !shown(Ls) ? 'hidden' : (Ls.getBoundingClientRect().top - wr.top) > 160 ? 'low ' + Math.round(Ls.getBoundingClientRect().top - wr.top) : 'ok';
  // 8. the mockup note, and the in-stage badge, are visible and cover nothing
  const NOTE = "3D mockups shown; we'd use your real product photos.";
  const notes = [...document.querySelectorAll(fs ? '.fs-bar .mock-note' : '.bezel-f .mock-note')].filter(n => shown(n) && n.textContent.trim() === NOTE);
  R.note = notes.length ? 'ok' : 'missing';
  R.chromeOver = []; const bleedV = vr && (vr.right - vr.left) * (vr.bottom - vr.top) > .8 * wr.width * wr.height;
  const ctls = [...world.querySelectorAll('button,input,select,label')].filter(el => shown(el) && getComputedStyle(el).opacity !== '0');
  for (const n of [...notes, ...world.querySelectorAll('.sample'), ...stage.querySelectorAll('.fs-exit')].filter(shown)) { const nr = n.getBoundingClientRect(); for (const c of ctls) if (inter(nr, c.getBoundingClientRect()) > 20) R.chromeOver.push(d(n) + ' on ' + d(c)); if (vr && inter(nr, vr) > 20 && !n.closest('.fs-bar') && !(bleedV && !phone)) R.chromeOver.push(d(n) + ' on visual'); }
  R.h = Math.round(wr.height);
  return R;
};
