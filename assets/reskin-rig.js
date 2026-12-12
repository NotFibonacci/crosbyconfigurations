// Shared rig for the three Website reskin flagships (plumber, bakery, landscape).
// One browser window holds the business's old site and its rebuild. A divider compares them,
// "New site" plays the rebuild (a scan that lays down the new layout as a wireframe, then the finished page),
// and once rebuilt the window opens to full height so every page of the new site can be browsed.
// Each flagship brings its own old site, brand, pages and one signature 3D moment; this file only runs the frame.
const $ = (r, s) => r.querySelector(s), $$ = (r, s) => [...r.querySelectorAll(s)];
export const hasGL = () => { try { const t = document.createElement('canvas'); return !!(t.getContext('webgl2') || t.getContext('webgl')); } catch (e) { return false; } };
export const rnd = seed => { let x = seed || 1; return () => (x = (x * 16807) % 2147483647) / 2147483647; };

const KNOB = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l-6 6 6 6M15 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const LOCK = '<svg viewBox="0 0 12 14" aria-hidden="true"><rect x="1" y="6" width="10" height="7.5" rx="1.6" fill="currentColor"/><path d="M3.4 6V4.3a2.6 2.6 0 0 1 5.2 0V6" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>';

function rigCss(id) {
  const P = `.w-${id}`;
  return `${P}{background:var(--rk-bg);color:var(--rk-fg);font-family:var(--rk-font)}
${P} .rk{position:relative;z-index:1;flex:1 0 auto;display:flex;flex-direction:column;gap:12px;padding:14px clamp(14px,2vw,26px) 10px;min-width:0}
${P} .rk-top{display:flex;align-items:center;gap:12px 20px;flex-wrap:wrap}
${P} .hd{display:flex;align-items:center;gap:16px;margin-right:auto;min-width:0}
${P} .hd .lg{display:block;line-height:0;flex:none}
${P} .hd .lg svg{display:block;height:var(--lg,36px);width:auto}
${P} .rk-k{margin:0;padding-left:16px;border-left:1px solid var(--rk-line);font:var(--rk-kf,500 11px/1.35 var(--rk-font));letter-spacing:.12em;text-transform:uppercase;color:var(--rk-mute)}
${P} .rk-k b{display:block;font-weight:inherit;color:var(--rk-fg)}
${P} .rk-ctl{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
${P} .rk-seg{display:inline-flex;padding:3px;gap:2px;border:1px solid var(--rk-line);border-radius:var(--rk-r,6px);background:var(--rk-seg,transparent)}
${P} .rk-seg button,${P} .rk-tg,${P} .rk-go,${P} .rk-cmp{min-height:38px;padding:0 14px;border:0;background:none;color:inherit;font:var(--rk-bf,600 13px var(--rk-font));letter-spacing:var(--rk-bls,0);border-radius:calc(var(--rk-r,6px) - 2px);cursor:pointer;white-space:nowrap;transition:background .2s,color .2s}
${P} .rk-seg button:hover{background:var(--rk-hov)}
${P} .rk-seg button[aria-pressed=true]{background:var(--rk-acc);color:var(--rk-acc-fg)}
${P} .rk-tg{display:inline-flex;align-items:center;gap:9px;border:1px solid var(--rk-line);border-radius:var(--rk-r,6px);min-height:46px}
${P} .rk-tg i{position:relative;width:30px;height:18px;border-radius:9px;background:var(--rk-line);transition:background .2s}
${P} .rk-tg i::after{content:"";position:absolute;left:2px;top:2px;width:14px;height:14px;border-radius:50%;background:var(--rk-fg);transition:transform .2s}
${P} .rk-tg[aria-pressed=true] i{background:var(--rk-acc)}${P} .rk-tg[aria-pressed=true] i::after{transform:translateX(12px);background:var(--rk-acc-fg)}
${P} .rk-body{display:grid;grid-template-columns:minmax(0,1fr);align-items:start;gap:18px}
${P} .rk-body.on{grid-template-columns:minmax(0,1fr) 276px}
${P} .ba{position:relative;min-width:0;border-radius:10px;background:var(--rk-chrome);color:var(--rk-chrome-fg);box-shadow:0 34px 60px -28px rgba(0,0,0,.55),0 0 0 1px var(--rk-edge,rgba(0,0,0,.2));overflow:clip;scroll-margin-top:86px}
.stage.is-fs ${P} .ba{scroll-margin-top:calc(var(--fsbar,60px) + 10px)}
${P} .rk-bar{display:flex;align-items:center;gap:7px;height:40px;padding:0 8px 0 14px}
${P} .rk-bar>i{flex:none;width:10px;height:10px;border-radius:50%;background:currentColor;opacity:.28}
${P} .rk-url{flex:0 1 460px;min-width:0;display:flex;align-items:center;gap:7px;height:26px;margin-left:10px;padding:0 12px;border-radius:6px;background:rgba(127,127,127,.16);font:500 12px/1 'IBM Plex Mono',ui-monospace,monospace;white-space:nowrap;overflow:hidden}
${P} .rk-url svg{flex:none;width:10px;height:11px;opacity:.7}${P} .rk-url b{font-weight:500;opacity:.6}
${P} .rk-cmp{margin-left:auto;min-height:30px;padding:0 12px;font-size:12px;background:rgba(127,127,127,.18)}
${P} .rk-cmp[hidden]{display:none}
${P} .rk-view{position:relative;background:var(--rk-site,#fff);color:initial}
${P} .rk-view.crop{height:clamp(420px,calc(78vh - 150px),640px);overflow:hidden;touch-action:pan-y;cursor:ew-resize}
.stage.is-fs ${P} .rk-view.crop{height:max(420px,calc(100vh - var(--fsbar,60px) - 186px));height:max(420px,calc(100dvh - var(--fsbar,60px) - 186px))}
${P} .rk-view.grow{overflow:hidden;transition:height .7s cubic-bezier(.22,.7,.2,1)}
${P} .rk-view.crop .rk-after{pointer-events:none}
${P} .rk-after{position:relative}
${P} .rk-before{position:absolute;inset:0;z-index:3;overflow:hidden;clip-path:inset(var(--y,0px) calc(100% - var(--x,50%)) 0 0)}
${P} .rk-before>.old{transform-origin:0 0}
${P} .rk-wire{position:absolute;left:0;top:0;z-index:4;pointer-events:none;display:none;clip-path:inset(calc(var(--y,0px) - var(--band,0px)) calc(100% - var(--x,50%)) calc(100% - var(--y,0px)) 0)}
${P} .rk-view.scan .rk-wire{display:block}
${P} .rk-view.scan::after{content:"";position:absolute;left:0;top:var(--y,0px);width:var(--x,50%);height:2px;margin-top:-1px;background:var(--rk-scan,#fff);z-index:6;pointer-events:none}
${P} .rk-div{position:absolute;top:0;bottom:0;left:var(--x,50%);z-index:5;width:0;pointer-events:none}
${P} .rk-div::before{content:"";position:absolute;top:0;bottom:0;left:-1px;width:2px;background:#fff;box-shadow:0 0 0 1px rgba(0,0,0,.18),0 0 14px rgba(0,0,0,.25)}
${P} .rk-knob{position:absolute;top:50%;left:0;width:46px;height:46px;margin:-23px 0 0 -23px;display:grid;place-items:center;border-radius:50%;background:#fff;color:#14161a;box-shadow:0 8px 22px rgba(0,0,0,.32),0 0 0 1px rgba(0,0,0,.08);pointer-events:auto;cursor:ew-resize;touch-action:pan-y}
${P} .rk-knob svg{width:22px;height:22px}
${P} .rk-knob:focus-visible{outline:3px solid var(--rk-acc);outline-offset:3px}
${P} .rk-yr{position:absolute;top:12px;padding:5px 8px;border-radius:3px;background:rgba(14,16,20,.78);color:#fff;font:600 10.5px/1 'IBM Plex Mono',ui-monospace,monospace;letter-spacing:.12em;white-space:nowrap}
${P} .rk-yr.l{right:12px}${P} .rk-yr.r{left:12px}
${P} .rk-view:not(.crop) :is(.rk-before,.rk-wire,.rk-div),${P} .rk-view.scan .rk-div,${P} .rk-view.full .rk-div{display:none}
${P} .rk-off{visibility:hidden}
${P} .rk-hl{outline:2px dashed var(--rk-hl,var(--rk-acc));outline-offset:5px;transition:outline-color .3s}
${P} .rk-notes{align-self:stretch}
${P} .rk-notes[hidden]{display:none}
${P} .rk-np{padding:16px 16px 14px;border:1px solid var(--rk-line);border-radius:10px;background:var(--rk-note-bg,transparent)}
.stage.is-fs ${P} .rk-np{position:sticky;top:calc(var(--fsbar,60px) + 12px)}
${P} .rk-np h5{margin:0 0 4px;font:var(--rk-hf,700 17px/1.2 var(--rk-font))}
${P} .rk-np>p{margin:0 0 12px;font-size:12.5px;line-height:1.45;color:var(--rk-mute)}
${P} .rk-met{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin:0 0 12px}
${P} .rk-met div{padding:8px 8px 7px;border-radius:6px;background:var(--rk-hov)}
${P} .rk-met small{display:block;font-size:10.5px;line-height:1.25;color:var(--rk-mute);min-height:2.5em}
${P} .rk-met s{display:block;font-size:11.5px;opacity:.6;margin-top:3px}
${P} .rk-met b{display:block;font:var(--rk-mf,700 17px/1.1 var(--rk-font));color:var(--rk-acc2,var(--rk-acc))}
${P} .rk-nl{list-style:none;margin:0;padding:0;display:grid;gap:6px;counter-reset:rk}
${P} .rk-nl button{display:grid;grid-template-columns:24px minmax(0,1fr);gap:2px 10px;width:100%;padding:9px 8px;border:0;border-top:1px solid var(--rk-line);background:none;color:inherit;font:inherit;text-align:left;cursor:pointer;border-radius:4px}
${P} .rk-nl button:hover,${P} .rk-nl button:focus-visible{background:var(--rk-hov)}
${P} .rk-nl em{grid-row:span 2;display:grid;place-items:center;width:22px;height:22px;border-radius:50%;background:var(--rk-acc);color:var(--rk-acc-fg);font:700 11px/1 var(--rk-font);font-style:normal}
${P} .rk-nl strong{font-size:13.5px;line-height:1.3}
${P} .rk-nl span{font-size:12px;line-height:1.4;color:var(--rk-mute)}
${P} .rk-fine{margin:10px 0 0;font-size:11px;color:var(--rk-mute)}
${P} .rk-foot{display:flex;align-items:center;gap:8px 16px;flex-wrap:wrap;min-height:44px;padding-right:230px}
${P} .rk-foot p{margin:0;font-size:13.5px;color:var(--rk-mute)}
${P} .rk-go{min-height:42px;padding:0 18px;background:var(--rk-acc);color:var(--rk-acc-fg)}
${P} .rk-vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
${P} .site{container:site/inline-size;position:relative}
${P} .site [data-pg][hidden]{display:none}
${P} .site button{font:inherit;color:inherit;cursor:pointer}
${P} .site .rk-sent{display:none}${P} .site form.sent .rk-sent{display:block}
.stage.is-fs ${P} .rk-view:not(.crop) .rk-sticky{position:sticky;top:var(--fsbar,0px);z-index:20}
@media(max-width:700px){
${P} .rk{padding:12px 10px 6px;gap:12px}
${P} .rk-top,${P} .rk-body{display:contents}
${P} .hd{order:0;flex-wrap:wrap;gap:6px 14px}${P} .ba{order:1}${P} .rk-ctl{order:2;display:grid;grid-template-columns:minmax(0,1fr);gap:8px}${P} .rk-notes{order:3}${P} .rk-foot{order:4;padding-right:0}
${P} .hd .lg svg{height:var(--lgm,32px)}
${P} .rk-k{font-size:10px}
${P} .rk-seg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}${P} .rk-seg button{min-height:44px;padding:0 6px}
${P} .rk-tg{justify-content:center}
${P} .rk-url{flex:1}${P} .rk-bar{height:46px}${P} .rk-cmp{min-height:40px}${P} .rk-cmp span{display:none}
${P} .rk-view.crop{height:520px}
.stage.is-fs ${P} .rk-view.crop{height:520px}
}`;
}

/* cfg: { id, biz, fonts, css, logo, kicker, years:[old,new], domain, site, before, beforeW, wire:{bg,grid,line,text,media},
          pages:{ key: path }, notes:[{t,was,now,pg,sel}], metrics:[[label,was,now]], foot, cta, signature(site,c,api), onPage(name,site) } */
export function reskin(cfg) {
  const id = cfg.id;
  return {
    id, biz: cfg.biz, fonts: cfg.fonts, css: rigCss(id) + cfg.css,
    mount(root, c) {
      const reduce = c.reduce, [Y0, Y1] = cfg.years;
      root.insertAdjacentHTML('beforeend', `<div class="rk">
<div class="rk-top"><header class="hd" data-hd><span class="lg" data-logo>${cfg.logo}</span><p class="rk-k">${cfg.kicker}</p></header>
<div class="rk-ctl"><div class="rk-seg" role="group" aria-label="Which site to show"><button type="button" data-m="before" aria-pressed="false">${Y0} site</button><button type="button" data-m="compare" aria-pressed="true">Compare</button><button type="button" data-m="after" aria-pressed="false">New site</button></div>
<button type="button" class="rk-tg" aria-pressed="false" aria-controls="rkn-${id}"><i aria-hidden="true"></i>What changed</button></div></div>
<div class="rk-body"><div class="ba"><div class="rk-bar"><i></i><i></i><i></i><span class="rk-url" data-clip-ok>${LOCK}<span>${cfg.domain}</span><b class="rk-path">/</b></span><button type="button" class="rk-cmp" hidden>Compare<span> with ${Y0}</span></button></div>
<div class="rk-view crop" data-clip-ok style="--x:50%"><div class="rk-after" inert><div class="site s-${id}">${cfg.site}</div></div><canvas class="rk-wire" aria-hidden="true"></canvas>
<div class="rk-before" aria-hidden="true" inert><div class="old o-${id}">${cfg.before}</div></div>
<div class="rk-div"><span class="rk-yr l">${Y0}</span><span class="rk-knob" role="slider" tabindex="0" aria-label="Drag to compare the ${Y0} site with the new one" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50" aria-valuetext="Half old site, half new">${KNOB}</span><span class="rk-yr r">${Y1}</span></div></div></div>
<aside class="rk-notes" id="rkn-${id}" hidden><div class="rk-np"><h5>What changed</h5><p>Same business, same content. Tap a note to see it on the new site.</p>
<div class="rk-met">${cfg.metrics.map(m => `<div><small>${m[0]}</small><s>${m[1]}</s><b>${m[2]}</b></div>`).join('')}</div>
<ol class="rk-nl">${cfg.notes.map((n, i) => `<li><button type="button" data-n="${i}"><em>${i + 1}</em><strong>${n.t}</strong><span>${n.now}</span></button></li>`).join('')}</ol><p class="rk-fine">Figures are sample estimates for a demo site.</p></div></aside></div>
<div class="rk-foot"><p>${cfg.foot}</p><button type="button" class="rk-go">${cfg.cta || 'Start my reskin'}</button></div><span class="rk-vh vh" role="status"></span></div>`);

      const view = $(root, '.rk-view'), after = $(root, '.rk-after'), site = $(root, '.site'), before = $(root, '.rk-before'), old = $(root, '.old'),
        wire = $(root, '.rk-wire'), knob = $(root, '.rk-knob'), seg = $(root, '.rk-seg'), cmp = $(root, '.rk-cmp'), tg = $(root, '.rk-tg'),
        notes = $(root, '.rk-notes'), body = $(root, '.rk-body'), win = $(root, '.ba'), live = $(root, '.rk-vh'), pathEl = $(root, '.rk-path');
      let mode = 'compare', x = 50, page = 'home', dead = false, anim = 0, drag = false, timers = [], sig = null, beforeKill = null;
      const later = (f, ms) => { const t = setTimeout(f, ms); timers.push(t); return t; };
      const say = t => { live.textContent = t; };
      const stageEl = () => root.closest('.stage');
      const fsOn = () => { const s = stageEl(); return !!s && s.classList.contains('is-fs'); };

      /* ---------- the old site: drawn at its own fixed width, zoomed out to fit like a phone would ---------- */
      function fit() {
        const W = view.clientWidth, H = view.clientHeight, bw = cfg.beforeW || 0, k = bw ? Math.min(1, W / bw) : 1;
        old.style.width = (W / k) + 'px'; old.style.minHeight = (H / k) + 'px'; old.style.transform = k < 1 ? `scale(${k})` : '';
      }
      // while cropped, controls far below the fold are hidden outright: they're clipped anyway, and this keeps them
      // out of the keyboard order and away from anything outside the window
      function offs() { const on = view.classList.contains('crop'), vb = view.getBoundingClientRect().bottom;
        $$(after, 'button,input,select,textarea,label').forEach(el => el.classList.toggle('rk-off', on && el.getBoundingClientRect().top > vb + 2)); }
      const ro = new ResizeObserver(() => { if (!dead) { fit(); offs(); } }); ro.observe(view); ro.observe(site);
      if (cfg.paintBefore) beforeKill = cfg.paintBefore(old, c);

      /* ---------- divider ---------- */
      function setX(v) { x = Math.max(0, Math.min(100, v)); view.style.setProperty('--x', x + '%'); knob.setAttribute('aria-valuenow', Math.round(x)); knob.setAttribute('aria-valuetext', `${Math.round(x)}% ${Y0} site`); }
      function tweenX(to, ms = 520, done) {
        cancelAnimationFrame(anim); if (reduce) { setX(to); done && done(); return; }
        const from = x, t0 = performance.now();
        const step = now => { const k = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - k, 3); setX(from + (to - from) * e); if (k < 1) anim = requestAnimationFrame(step); else done && done(); };
        anim = requestAnimationFrame(step);
      }
      const px = e => { const r = view.getBoundingClientRect(); return (e.clientX - r.left) / r.width * 100; };
      const grab = e => { drag = true; try { view.setPointerCapture(e.pointerId); } catch (_) {} cancelAnimationFrame(anim); if (mode !== 'compare') setSeg('compare'); mode = 'compare'; view.classList.remove('full'); setX(px(e)); };
      // touch: the view is pan-y, so a vertical swipe scrolls the page. Wait for a sideways move (or a tap) before taking the divider.
      let tp = null;
      const pd = e => { if (mode === 'after' || view.classList.contains('scan')) return; if (e.button > 0) return; if (e.pointerType === 'touch') { tp = { x: e.clientX, y: e.clientY, id: e.pointerId }; return; } grab(e); };
      const pm = e => {
        if (tp && e.pointerId === tp.id) { const dx = e.clientX - tp.x, dy = e.clientY - tp.y; if (Math.abs(dx) < 6) return; tp = null; if (Math.abs(dy) > Math.abs(dx)) return; grab(e); return; }
        if (drag) setX(px(e)); };
      const pu = e => { if (tp && e && e.type === 'pointerup' && e.pointerId === tp.id) grab(e); tp = null; drag = false; };
      view.addEventListener('pointerdown', pd); view.addEventListener('pointermove', pm); view.addEventListener('pointerup', pu); view.addEventListener('pointercancel', pu);
      knob.addEventListener('keydown', e => { const k = { ArrowLeft: -5, ArrowRight: 5, ArrowDown: -5, ArrowUp: 5, PageDown: -20, PageUp: 20 }[e.key]; if (k == null && e.key !== 'Home' && e.key !== 'End') return; e.preventDefault(); if (mode !== 'compare') { mode = 'compare'; setSeg('compare'); view.classList.remove('full'); } setX(e.key === 'Home' ? 0 : e.key === 'End' ? 100 : x + k); });

      /* ---------- the rebuild: a scan line lays the new layout down as a wireframe, the finished page follows ---------- */
      function drawWire() {
        const vr = view.getBoundingClientRect(), W = Math.max(1, vr.width), H = Math.max(1, vr.height), d = Math.min(devicePixelRatio || 1, 2), C = cfg.wire;
        wire.width = Math.round(W * d); wire.height = Math.round(H * d); wire.style.width = W + 'px'; wire.style.height = H + 'px';
        const g = wire.getContext('2d'); g.setTransform(d, 0, 0, d, 0, 0); g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
        g.strokeStyle = C.grid; g.lineWidth = 1; g.beginPath(); for (let i = 12; i < W; i += 24) { g.moveTo(i + .5, 0); g.lineTo(i + .5, H); } for (let j = 12; j < H; j += 24) { g.moveTo(0, j + .5); g.lineTo(W, j + .5); } g.stroke();
        const R = el => { const r = el.getBoundingClientRect(); return { x: r.left - vr.left, y: r.top - vr.top, w: r.width, h: r.height }; };
        const inView = r => r.w > 2 && r.h > 2 && r.y < H && r.y + r.h > 0;
        g.strokeStyle = C.line; g.lineWidth = 1.25;
        $$(site, '[data-blk]').forEach(el => { const r = R(el); if (inView(r)) g.strokeRect(r.x + .5, r.y + .5, r.w - 1, r.h - 1); });
        g.strokeStyle = C.media; g.lineWidth = 1;
        $$(site, '[data-media]').forEach(el => { const r = R(el); if (!inView(r)) return; g.strokeRect(r.x + .5, r.y + .5, r.w - 1, r.h - 1); g.beginPath(); g.moveTo(r.x, r.y); g.lineTo(r.x + r.w, r.y + r.h); g.moveTo(r.x + r.w, r.y); g.lineTo(r.x, r.y + r.h); g.stroke(); });
        // every line of text becomes a bar the length of the line, as a designer greys out copy in a wireframe
        g.fillStyle = C.text; const tw = document.createTreeWalker(site, NodeFilter.SHOW_TEXT); const rg = document.createRange();
        for (let n; (n = tw.nextNode());) { if (!n.textContent.trim()) continue; rg.selectNodeContents(n);
          for (const r of rg.getClientRects()) { const y = r.top - vr.top, h = r.height; if (r.width < 2 || y > H || y + h < 0) continue; const bh = Math.max(2, Math.min(h * .38, 14)); g.fillRect(r.left - vr.left, y + (h - bh) / 2, r.width, bh); } }
      }
      function rebuild(done) {
        cancelAnimationFrame(anim); view.classList.remove('full');
        if (reduce) { done(); return; }
        drawWire(); const H = view.clientHeight, band = Math.max(90, H * .2), D = 1500, t0 = performance.now();
        view.style.setProperty('--band', band + 'px'); view.style.setProperty('--y', '0px'); view.classList.add('scan');
        const step = now => { const k = Math.min(1, (now - t0) / D), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
          view.style.setProperty('--y', (e * (H + band)) + 'px');
          if (k < 1) anim = requestAnimationFrame(step); else { view.classList.remove('scan'); view.style.setProperty('--y', '0px'); done(); } };
        anim = requestAnimationFrame(step);
      }

      /* ---------- crop (compare) and open (browse) ---------- */
      function open() {
        const h0 = view.offsetHeight; view.classList.remove('crop'); after.inert = false; offs(); const h1 = after.offsetHeight;
        if (reduce || h1 <= h0 + 4) { view.classList.remove('grow'); view.style.height = ''; return; }
        view.style.height = h0 + 'px'; view.classList.add('grow'); void view.offsetHeight; view.style.height = h1 + 'px';
        later(() => { view.classList.remove('grow'); view.style.height = ''; }, 740);
      }
      function crop() {
        if (view.classList.contains('crop')) return;
        after.inert = true; const h0 = view.offsetHeight; view.classList.add('crop'); const h1 = view.offsetHeight; offs();
        if (!reduce && h0 > h1) { view.classList.remove('crop'); view.style.height = h0 + 'px'; view.classList.add('grow'); void view.offsetHeight; view.style.height = h1 + 'px';
          later(() => { view.classList.remove('grow'); view.style.height = ''; view.classList.add('crop'); }, 740); }
        bring(win, 'start');
      }
      // scroll whichever thing is the page (the full-screen stage, or the window) so el is in sight
      function bring(el, where = 'start') {
        const r = el.getBoundingClientRect(), fs = fsOn(), s = stageEl(), top = fs ? (parseFloat(getComputedStyle(s).getPropertyValue('--fsbar')) || 60) + 10 : 86;
        const vh = fs ? s.clientHeight : innerHeight; let dy = 0;
        if (where === 'start') { if (r.top < top) dy = r.top - top; }
        else if (r.top < top || r.bottom > vh - 20) dy = r.top - top - Math.max(0, (vh - top - r.height) / 3);
        if (!dy) return; const behavior = reduce ? 'auto' : 'smooth';
        if (fs) s.scrollBy({ top: dy, behavior }); else window.scrollBy({ top: dy, behavior });
      }
      function setSeg(m) { $$(seg, 'button').forEach(b => b.setAttribute('aria-pressed', b.dataset.m === m)); cmp.hidden = m !== 'after'; }
      function setMode(m) {
        if (m === mode && m !== 'compare') return;
        const from = mode; mode = m; setSeg(m);
        if (m === 'after') {
          if (from === 'after') return;
          rebuild(() => { if (dead) return; open(); sig && sig.wake && sig.wake(); say('Showing the new site. Use its menu to browse the pages.'); });
          return;
        }
        if (from === 'after') { go('home', true); crop(); }
        if (m === 'before') { view.classList.add('full'); tweenX(100); say(`Showing the ${Y0} site.`); }
        else { view.classList.remove('full'); tweenX(50); say(`Comparing the ${Y0} site with the new one. Drag the divider.`); }
      }
      seg.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setMode(b.dataset.m); });
      cmp.addEventListener('click', () => setMode('compare'));

      /* ---------- the new site's own pages ---------- */
      function go(name, quiet) {
        const pg = $(site, `[data-pg="${name}"]`); if (!pg) return;
        if (name !== page) {
          const cur = $(site, `[data-pg="${page}"]`); cur && (cur.hidden = true);
          pg.hidden = false; pg.classList.remove('in'); if (!reduce) { void pg.offsetWidth; pg.classList.add('in'); }
          if (page === 'home' && sig && sig.pause) sig.pause();
          page = name; if (name === 'home' && sig && sig.resume) sig.resume();
          cfg.onPage && cfg.onPage(name, site); offs();
        }
        $$(site, 'nav [data-go]').forEach(b => { if (b.dataset.go === name) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); });
        pathEl.textContent = cfg.pages[name] || '/';
        if (!quiet && mode === 'after') { bring(win, 'start'); say(`${pg.dataset.title || name} page`); }
      }
      site.addEventListener('click', e => {
        const g = e.target.closest('[data-go]'); if (g) { e.preventDefault(); go(g.dataset.go, !!g.dataset.at); if (g.dataset.at) { const t = $(site, g.dataset.at); t && requestAnimationFrame(() => bring(t, 'center')); } return; }
        const d = e.target.closest('[data-demo]'); if (d) { const t0 = d.dataset.t0 || (d.dataset.t0 = d.innerHTML); d.textContent = d.dataset.demo; clearTimeout(d._t); d._t = later(() => { d.innerHTML = t0; }, 2600); }
      });
      site.addEventListener('submit', e => { e.preventDefault(); const f = e.target; f.classList.add('sent'); const s = $(f, '.rk-sent'); s && s.setAttribute('tabindex', '-1'); s && s.focus({ preventScroll: true }); say('Demo form: nothing was sent.'); });

      /* ---------- what changed ---------- */
      let hl = null;
      const mark = (n, on) => { if (hl) { hl.classList.remove('rk-hl'); hl = null; } if (!on || mode !== 'after' || page !== n.pg) return; const t = $(site, `[data-pg="${n.pg}"] ${n.sel}`) || $(site, n.sel); if (t) { t.classList.add('rk-hl'); hl = t; } };
      tg.addEventListener('click', () => { const on = tg.getAttribute('aria-pressed') !== 'true'; tg.setAttribute('aria-pressed', on); notes.hidden = !on; body.classList.toggle('on', on); if (!on) mark(null, false); });
      const nl = $(root, '.rk-nl');
      nl.addEventListener('pointerover', e => { const b = e.target.closest('button'); if (b) mark(cfg.notes[+b.dataset.n], true); });
      nl.addEventListener('pointerleave', () => mark(null, false));
      nl.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const n = cfg.notes[+b.dataset.n];
        const show = () => { go(n.pg, true); requestAnimationFrame(() => { mark(n, true); const t = hl; if (t) bring(t, 'center'); }); };
        if (mode !== 'after') { setMode('after'); later(show, reduce ? 0 : 1650); } else show(); });

      $(root, '.rk-go').addEventListener('click', () => c.tryIt('Website reskin'));
      go('home', true);
      fit(); offs();
      sig = cfg.signature ? cfg.signature(site, c, { say, bring, later }) || null : null;
      // a small nudge so the divider reads as draggable
      if (!reduce) later(() => { if (mode === 'compare' && !drag && x === 50) tweenX(40, 600, () => later(() => { if (mode === 'compare' && !drag) tweenX(50, 700); }, 120)); }, 900);
      return { destroy() {
        dead = true; cancelAnimationFrame(anim); timers.forEach(clearTimeout); ro.disconnect();
        view.removeEventListener('pointerdown', pd); view.removeEventListener('pointermove', pm); view.removeEventListener('pointerup', pu); view.removeEventListener('pointercancel', pu);
        sig && sig.destroy && sig.destroy(); beforeKill && beforeKill(); sig = null;
      } };
    }
  };
}

/* ---------- a small three.js stage every signature shares: DPR cap, render on demand, pause, dispose ---------- */
export function stage3d(THREE, host, { fov = 30, alpha = false, shadows = true, exposure = 1 } = {}) {
  const canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha, powerPreference: 'high-performance' });
  host.prepend(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.75)); renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = exposure;
  if (shadows) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; }
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(fov, 1, .1, 300), texs = [];
  const S = { THREE, scene, cam, renderer, canvas, W: 1, H: 1, frame: null, onSize: null };
  let raf = 0, last = 0, dead = false, visible = true, paused = false;
  S.tex = (w, h, draw) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; texs.push(t); return t; };
  S.own = t => { texs.push(t); return t; };
  function size() { const r = canvas.getBoundingClientRect(); if (r.width < 2 || r.height < 2) return; S.W = r.width; S.H = r.height; renderer.setSize(S.W, S.H, false); cam.aspect = S.W / S.H; S.onSize && S.onSize(S.W, S.H); cam.updateProjectionMatrix(); S.kick(); }
  const ro = new ResizeObserver(size); ro.observe(canvas);
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) S.kick(); }); io.observe(canvas);
  S.kick = () => { if (!raf && !dead && !paused && visible) raf = requestAnimationFrame(frame); };
  function frame(ms) { raf = 0; if (dead || paused) return; const t = ms / 1000, dt = Math.min(.1, last ? t - last : .016); last = t; const busy = S.frame ? S.frame(t, dt) : false; renderer.render(scene, cam); if (busy) S.kick(); else last = 0; }
  S.pause = () => { paused = true; cancelAnimationFrame(raf); raf = 0; last = 0; };
  S.resume = () => { paused = false; size(); S.kick(); };
  S.visible = () => visible && !paused;
  S.size = size;
  S.dispose = () => {
    dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect();
    const seen = new Set(); scene.traverse(o => { if (o.geometry) o.geometry.dispose(); [].concat(o.material || []).forEach(m => { if (!seen.has(m)) { seen.add(m); m.dispose(); } }); });
    texs.forEach(t => t.dispose()); renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
  };
  size();
  return S;
}
