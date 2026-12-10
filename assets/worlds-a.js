// Worlds for: quote builder, savings calculator, website reskin.
const $ = (r, s) => r.querySelector(s);

/* ================= QUOTE BUILDER ================= */
const moving = {
  id: 'moving', biz: 'Carryall Moving', fonts: 'Saira Stencil One|Archivo:wght@400;600;800',
  css: `.w-moving{background:#c49a6c;color:#2a1d12;font-family:Archivo,sans-serif}
.w-moving .tape{position:absolute;left:-60px;top:46px;width:420px;height:58px;background:rgba(232,214,160,.78);transform:rotate(-24deg);box-shadow:0 2px 6px rgba(0,0,0,.12);z-index:1}
.w-moving .in{position:relative;z-index:2;display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:4vw;width:100%;padding:clamp(28px,4vw,64px);align-items:center}
.w-moving h4{font:400 clamp(44px,6vw,92px)/.9 'Saira Stencil One',sans-serif;margin:0 0 14px;color:#2a1d12;letter-spacing:.01em}
.w-moving .sub{font-weight:600;margin:0 0 26px;max-width:26em}
.w-moving .ctl{margin:0 0 20px}
.w-moving .ctl-l,.w-moving .rng label{display:flex;justify-content:space-between;font:800 12px/1 Archivo;letter-spacing:.14em;text-transform:uppercase;margin-bottom:10px}
.w-moving .opts{display:flex;flex-wrap:wrap;gap:6px}
.w-moving .opts button{padding:9px 14px;border:2px solid #2a1d12;background:transparent;color:#2a1d12;font:800 14px Archivo;cursor:pointer;transform:rotate(-.6deg)}
.w-moving .opts button:nth-child(even){transform:rotate(.8deg)}
.w-moving .opts button[aria-pressed=true]{background:#2a1d12;color:#e9d7b8}
.w-moving input[type=range]{width:100%;accent-color:#b5341c}
.w-moving .tgl{display:flex;gap:10px;align-items:center;font-weight:700;cursor:pointer}.w-moving .tgl input{width:20px;height:20px;accent-color:#b5341c}.w-moving .tgl i{display:none}
.w-moving .truck{width:100%;height:auto;filter:drop-shadow(0 18px 18px rgba(60,30,10,.25))}
.w-moving .label{position:relative;margin:-30px 0 0 auto;width:min(330px,90%);background:#fbf7ef;padding:18px 20px 16px;transform:rotate(2deg);box-shadow:0 10px 24px rgba(60,30,10,.25);font-family:Archivo}
.w-moving .label small{display:block;font:800 10px Archivo;letter-spacing:.2em;text-transform:uppercase;color:#7b6450}
.w-moving .label b{display:block;font:400 54px/1 'Saira Stencil One';color:#2a1d12;margin:6px 0}
.w-moving .label .bars{height:30px;margin-top:10px;background:repeating-linear-gradient(90deg,#2a1d12 0 2px,transparent 2px 4px,#2a1d12 4px 7px,transparent 7px 9px,#2a1d12 9px 10px,transparent 10px 13px)}
.w-moving .stamp{position:absolute;right:14px;top:16px;border:3px solid #b5341c;color:#b5341c;font:400 18px 'Saira Stencil One';padding:2px 8px;transform:rotate(-12deg);opacity:.85}
.w-moving .go{margin-top:14px;width:100%;padding:13px;border:0;background:#b5341c;color:#fff;font:800 15px Archivo;letter-spacing:.06em;text-transform:uppercase;cursor:pointer}
@media(max-width:800px){.w-moving .in{grid-template-columns:1fr}}`,
  mount(root, c) {
    const cv = c.canvas(root); const R = c.rand(7);
    const paint = () => { const { g, w, h } = cv; g.clearRect(0, 0, w, h); for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(${R() > .5 ? '80,50,25' : '240,220,190'},${R() * .12})`; g.fillRect(R() * w, R() * h, R() * 18 + 2, 1); } };
    new ResizeObserver(paint).observe(cv.c); paint();
    root.insertAdjacentHTML('beforeend', `<div class="tape"></div><div class="in"><div class="ctrls"><h4>What's your move?</h4><p class="sub">Tell us the size and the distance. Your price shows up on the box label as you go.</p></div><div class="viz"><svg class="truck" viewBox="0 0 560 260" aria-hidden="true"><rect x="10" y="40" width="360" height="170" rx="6" fill="#efe3cf" stroke="#2a1d12" stroke-width="4"/><g class="cargo"></g><path d="M370 90h90l60 60v60H370z" fill="#b5341c" stroke="#2a1d12" stroke-width="4"/><path d="M385 102h68l42 44h-110z" fill="#cfe3ea" stroke="#2a1d12" stroke-width="3"/><rect x="0" y="206" width="540" height="10" fill="#2a1d12"/><g fill="#2a1d12"><circle cx="90" cy="222" r="26"/><circle cx="300" cy="222" r="26"/><circle cx="455" cy="222" r="26"/></g><g fill="#c49a6c"><circle cx="90" cy="222" r="10"/><circle cx="300" cy="222" r="10"/><circle cx="455" cy="222" r="10"/></g><text x="30" y="72" font-family="Saira Stencil One" font-size="26" fill="#2a1d12">CARRYALL</text></svg><div class="label"><span class="stamp">FRAGILE</span><small>Your moving price</small><b class="p">$0</b><small class="det"></small><div class="bars"></div><button type="button" class="go">Lock in this price</button></div></div></div>`);
    const ctr = $(root, '.ctrls');
    const size = c.chips({ label: 'Home size', options: [['0', 'Studio'], ['1', '1 bed'], ['2', '2 bed'], ['3', '3 bed'], ['4', '4 bed+']], value: '2' });
    const miles = c.range({ label: 'Distance', min: 5, max: 500, step: 5, value: 30, out: v => v + ' mi' });
    const stairs = c.chips({ label: 'Stairs at either end', options: [['0', 'Elevator or none'], ['1', 'One flight'], ['2', 'Two or more']], value: '0' });
    const pack = c.toggle({ label: 'We pack everything for you' });
    [size, miles, stairs, pack].forEach(x => { ctr.append(x.el); x.on(calc); });
    const cargo = $(root, '.cargo'); let shown = 0;
    function calc() {
      const s = +size.get(), m = miles.get(), st = +stairs.get();
      const base = [450, 650, 950, 1350, 1850][s], dist = m <= 50 ? m * 4 : 200 + (m - 50) * 2.2, p = base + dist + [0, 120, 260][st] + (pack.get() ? [220, 380, 560, 780, 1050][s] : 0);
      c.tween($(root, '.p'), p); $(root, '.det').textContent = `${['Studio', '1 bed', '2 bed', '3 bed', '4 bed+'][s]} · ${m} miles${pack.get() ? ' · packed' : ''}`;
      const n = [8, 14, 22, 32, 42][s]; if (n !== shown) { cargo.innerHTML = ''; for (let i = 0; i < n; i++) { const col = i % 9, row = Math.floor(i / 9), bw = 34 + (i * 7 % 3) * 4;
        cargo.insertAdjacentHTML('beforeend', `<g style="animation:mvBox .45s ${c.reduce ? 0 : i * 0.02}s both"><rect x="${22 + col * 38}" y="${168 - row * 30 - (i * 13 % 3) * 2}" width="${bw}" height="28" fill="#d8b384" stroke="#2a1d12" stroke-width="2"/><path d="M${22 + col * 38 + bw / 2} ${168 - row * 30 - (i * 13 % 3) * 2}v28" stroke="#e9d7a0" stroke-width="5"/></g>`); } shown = n; }
    }
    if (!document.getElementById('mvk')) document.head.insertAdjacentHTML('beforeend', '<style id="mvk">@keyframes mvBox{from{opacity:0;transform:translateY(-30px)}}</style>');
    $(root, '.go').addEventListener('click', () => c.tryIt('Moving quote'));
    calc();
  }
};

const millwork = {
  id: 'millwork', biz: 'Oak & Iron Millwork', fonts: 'Cormorant Garamond:ital,wght@0,500;1,400;1,600|Jost:wght@400;500',
  css: `.w-millwork{background:#1f150e;color:#efe3cf;font-family:Jost,sans-serif}
.w-millwork .in{position:relative;z-index:1;width:100%;display:grid;grid-template-rows:auto 1fr auto;padding:clamp(24px,3.6vw,56px);gap:18px}
.w-millwork header{display:flex;justify-content:space-between;align-items:baseline;gap:20px;flex-wrap:wrap}
.w-millwork h4{font:italic 400 clamp(40px,5vw,78px)/.95 'Cormorant Garamond',serif;margin:0;color:#f3e6cf}
.w-millwork h4 em{color:#c8a46a}
.w-millwork .plaque{padding:14px 22px;border:1px solid #c8a46a;background:linear-gradient(135deg,#d9b77d,#a37d43 55%,#d9b77d);color:#2a1a0c;text-align:center;box-shadow:inset 0 0 0 4px rgba(255,255,255,.18),0 10px 30px rgba(0,0,0,.4)}
.w-millwork .plaque small{display:block;font:500 10px Jost;letter-spacing:.3em;text-transform:uppercase}
.w-millwork .plaque b{display:block;font:600 44px/1 'Cormorant Garamond'}
.w-millwork svg.elev{width:100%;height:100%;max-height:min(300px,34vh);align-self:center}
.w-millwork .row{display:grid;grid-template-columns:1.3fr 1fr 1fr 1fr;gap:22px;align-items:end;border-top:1px solid rgba(200,164,106,.35);padding-top:18px}
.w-millwork .ctl-l,.w-millwork .rng label{display:flex;justify-content:space-between;font:500 10.5px Jost;letter-spacing:.24em;text-transform:uppercase;color:#c8a46a;margin-bottom:10px}
.w-millwork .rng output{font:italic 600 20px 'Cormorant Garamond';letter-spacing:0;text-transform:none;color:#f3e6cf}
.w-millwork input[type=range]{width:100%;accent-color:#c8a46a}
.w-millwork .opts{display:flex;flex-wrap:wrap;gap:6px}
.w-millwork .opts button{padding:7px 12px;border:1px solid rgba(200,164,106,.5);border-radius:2px;background:transparent;color:#efe3cf;font:400 13.5px Jost;cursor:pointer}
.w-millwork .opts button[aria-pressed=true]{background:#c8a46a;color:#1f150e;border-color:#c8a46a}
.w-millwork .wd .opts button{width:42px;height:42px;padding:0;border-radius:50%;font-size:0;border:2px solid transparent}
.w-millwork .wd .opts button[aria-pressed=true]{border-color:#f3e6cf;box-shadow:0 0 0 3px #1f150e inset}
.w-millwork .wd .opts button[data-v=oak]{background:linear-gradient(120deg,#c9a675,#b48c58,#d1b080)}
.w-millwork .wd .opts button[data-v=walnut]{background:linear-gradient(120deg,#5b3b25,#3f2716,#6a4730)}
.w-millwork .wd .opts button[data-v=maple]{background:linear-gradient(120deg,#ead2a8,#d9bb89,#efdcb9)}
.w-millwork .wd .opts button[data-v=paint]{background:linear-gradient(120deg,#41515a,#33424a)}
.w-millwork .tgl{display:flex;gap:10px;align-items:center;cursor:pointer;font-size:14px}.w-millwork .tgl input{accent-color:#c8a46a;width:18px;height:18px}.w-millwork .tgl i{display:none}
.w-millwork .go{padding:12px 18px;border:1px solid #c8a46a;background:transparent;color:#c8a46a;font:500 12px Jost;letter-spacing:.24em;text-transform:uppercase;cursor:pointer}
.w-millwork .go:hover{background:#c8a46a;color:#1f150e}
@media(max-width:900px){.w-millwork .row{grid-template-columns:1fr 1fr}}`,
  mount(root, c) {
    const cv = c.canvas(root);
    const grain = () => { const { g, w, h } = cv; const R = c.rand(3); g.clearRect(0, 0, w, h); for (let y = 0; y < h; y += 3) { g.strokeStyle = `rgba(${R() > .5 ? '60,38,22' : '18,11,6'},${.25 + R() * .3})`; g.lineWidth = 1 + R() * 2; g.beginPath(); for (let x = 0; x <= w; x += 20) g.lineTo(x, y + Math.sin(x * .004 + y * .02) * 6 + Math.sin(x * .013) * 2); g.stroke(); } };
    new ResizeObserver(grain).observe(cv.c); grain();
    root.insertAdjacentHTML('beforeend', `<div class="in"><header><h4>Built-ins, <em>drawn</em><br>to your wall.</h4><div class="plaque"><small>Estimated</small><b class="p">$0</b><small class="det"></small></div></header><svg class="elev" viewBox="0 0 1000 340" aria-hidden="true"></svg><div class="row"></div></div>`);
    const row = $(root, '.row');
    const ft = c.range({ label: 'Linear feet', min: 4, max: 30, value: 12, out: v => v + ' ft' });
    const sp = c.chips({ label: 'Wood', options: [['oak', 'White oak'], ['walnut', 'Walnut'], ['maple', 'Maple'], ['paint', 'Painted']], value: 'oak', cls: 'wd' });
    const door = c.chips({ label: 'Doors', options: [['shaker', 'Shaker'], ['slab', 'Slab'], ['glass', 'Glass']], value: 'shaker' });
    const inst = c.toggle({ label: 'Delivered and installed', checked: true });
    const box = c.el('div', ''); box.append(inst.el); const go = c.el('button', 'go', 'Request a site visit'); go.type = 'button'; go.style.marginTop = '12px'; box.append(go);
    [ft, sp, door].forEach(x => { row.append(x.el); x.on(calc); }); row.append(box); inst.on(calc);
    go.addEventListener('click', () => c.tryIt('Millwork estimate'));
    const svg = $(root, '.elev');
    function draw() {
      const f = ft.get(), units = Math.max(2, Math.round(f / 2.5)), W = 900, u = W / units, x0 = 50, d = door.get(), wood = { oak: '#c9a675', walnut: '#5b3b25', maple: '#ead2a8', paint: '#41515a' }[sp.get()];
      let s = `<rect x="${x0 - 10}" y="40" width="${W + 20}" height="14" fill="${wood}" stroke="#c8a46a"/>`;
      for (let i = 0; i < units; i++) { const x = x0 + i * u; s += `<g style="animation:mwIn .5s ${c.reduce ? 0 : i * .04}s both">`;
        s += `<rect x="${x + 3}" y="58" width="${u - 6}" height="270" fill="${wood}" fill-opacity=".22" stroke="#c8a46a" stroke-width="1.6"/>`;
        if (d === 'glass') s += `<rect x="${x + 14}" y="70" width="${u - 28}" height="150" fill="rgba(200,220,230,.12)" stroke="#c8a46a"/><path d="M${x + 14} 145h${u - 28}" stroke="#c8a46a"/>`;
        else if (d === 'shaker') s += `<rect x="${x + 14}" y="70" width="${u - 28}" height="150" fill="none" stroke="#c8a46a"/>`;
        s += `<rect x="${x + 14}" y="232" width="${u - 28}" height="${d === 'slab' ? 86 : 40}" fill="none" stroke="#c8a46a"/>`;
        if (d !== 'slab') s += `<rect x="${x + 14}" y="280" width="${u - 28}" height="38" fill="none" stroke="#c8a46a"/>`;
        s += `<circle cx="${x + u / 2}" cy="${d === 'slab' ? 245 : 252}" r="3.2" fill="#e2c38c"/></g>`; }
      s += `<path d="M${x0} 334h${W}" stroke="#c8a46a" stroke-dasharray="4 4"/><text x="${x0 + W / 2}" y="20" text-anchor="middle" fill="#c8a46a" font-family="Jost" font-size="14" letter-spacing="3">${f} FT · ${units} UNITS</text>`;
      svg.innerHTML = s;
    }
    if (!document.getElementById('mwk')) document.head.insertAdjacentHTML('beforeend', '<style id="mwk">@keyframes mwIn{from{opacity:0;transform:translateY(10px)}}</style>');
    function calc() { const f = ft.get(), per = { oak: 420, walnut: 560, maple: 380, paint: 340 }[sp.get()], m = { shaker: 1, slab: .95, glass: 1.2 }[door.get()];
      let p = f * per * m; if (inst.get()) p *= 1.18; c.tween($(root, '.p'), p); $(root, '.det').textContent = `${f} ft · ${sp.el.querySelector('[aria-pressed=true]').textContent}`; draw(); }
    calc();
  }
};

const tile = {
  id: 'tile', biz: 'Grout & Co. Tile', fonts: 'Syne:wght@600;800|Manrope:wght@400;600;700',
  css: `.w-tile{background:#ddd;color:#14161a;font-family:Manrope,sans-serif;perspective:1200px}
.w-tile .floor{position:absolute;inset:-30% -20% -10%;transform:rotateX(52deg) translateY(-6%);transform-origin:50% 100%;transition:filter .4s}
.w-tile .floor svg{width:100%;height:100%}
.w-tile::after{content:"";position:absolute;inset:0;background:radial-gradient(80% 70% at 50% 30%,transparent,rgba(0,0,0,.35));pointer-events:none}
.w-tile .card{position:relative;z-index:2;margin:auto 0 auto clamp(18px,4vw,64px);width:min(430px,calc(100% - 36px));background:#fff;padding:26px;box-shadow:0 30px 60px rgba(0,0,0,.28);border:10px solid #f2f0ec;outline:1px solid #d9d5ce}
.w-tile h4{font:800 clamp(30px,3vw,42px)/1 Syne,sans-serif;margin:0 0 6px;letter-spacing:-.02em}
.w-tile .sub{margin:0 0 18px;color:#555;font-size:14.5px}
.w-tile .ctl{margin-bottom:16px}
.w-tile .ctl-l,.w-tile .rng label{display:flex;justify-content:space-between;font:700 11px Manrope;letter-spacing:.14em;text-transform:uppercase;color:#777;margin-bottom:8px}
.w-tile .rng output{color:#14161a}
.w-tile input[type=range]{width:100%;accent-color:#14161a}
.w-tile .opts{display:flex;flex-wrap:wrap;gap:6px}
.w-tile .opts button{padding:8px 11px;border:1px solid #d6d3cd;background:#faf9f7;font:600 13px Manrope;cursor:pointer;color:#14161a}
.w-tile .opts button[aria-pressed=true]{background:#14161a;color:#fff;border-color:#14161a}
.w-tile .col .opts button{width:34px;height:34px;padding:0;font-size:0;border:2px solid #fff;box-shadow:0 0 0 1px #d6d3cd}
.w-tile .col .opts button[aria-pressed=true]{box-shadow:0 0 0 2px #14161a}
.w-tile .tot{display:flex;justify-content:space-between;align-items:end;border-top:2px solid #14161a;padding-top:14px;margin-top:6px}
.w-tile .tot b{font:800 40px/1 Syne}
.w-tile .tot small{color:#777;font-size:12px}
.w-tile .go{margin-top:14px;width:100%;padding:13px;background:#14161a;color:#fff;border:0;font:700 14px Manrope;cursor:pointer}
.w-tile .tgl{display:flex;gap:10px;align-items:center;font-size:14px;cursor:pointer}.w-tile .tgl input{accent-color:#14161a;width:18px;height:18px}.w-tile .tgl i{display:none}`,
  mount(root, c) {
    const COL = { chalk: ['#f2efe9', '#d8d3ca'], sage: ['#a9b8a0', '#8e9d86'], clay: ['#c97b5a', '#b06a4b'], ink: ['#1f2933', '#151c23'], sky: ['#9cc3d5', '#86adbf'], sand: ['#dcc7a4', '#c8b18c'], rose: ['#e2b3ad', '#cc9b95'], moss: ['#4f6b4a', '#3f593b'] };
    root.insertAdjacentHTML('beforeend', `<div class="floor"><svg aria-hidden="true"><defs><pattern id="tp" patternUnits="userSpaceOnUse"></pattern></defs><rect width="100%" height="100%" fill="url(#tp)"/></svg></div><div class="card"><h4>See it on the floor.</h4><p class="sub">Pick a pattern and color. The whole room changes, and so does your price.</p><div class="ctrls"></div><div class="tot"><div><small class="det"></small><br><b class="p">$0</b></div><small>installed,<br>materials included</small></div><button class="go" type="button">Get my exact quote</button></div>`);
    const ctr = $(root, '.ctrls');
    const pat = c.chips({ label: 'Pattern', options: [['herring', 'Herringbone'], ['subway', 'Subway'], ['stack', 'Stacked'], ['basket', 'Basketweave'], ['hex', 'Hexagon']], value: 'herring' });
    const col = c.chips({ label: 'Color', options: Object.keys(COL).map(k => [k, k]), value: 'chalk', cls: 'col' });
    col.el.querySelectorAll('button').forEach(b => { b.style.background = COL[b.dataset.v][0]; b.setAttribute('aria-label', b.dataset.v); });
    const area = c.range({ label: 'Area', min: 20, max: 600, step: 10, value: 120, out: v => v + ' sq ft' });
    const demo = c.toggle({ label: 'Remove the old tile first' });
    [pat, col, area, demo].forEach(x => { ctr.append(x.el); x.on(calc); });
    $(root, '.go').addEventListener('click', () => c.tryIt('Tile quote'));
    const P = $(root, '#tp');
    function pattern() {
      const [a, b] = COL[col.get()], gr = col.get() === 'ink' ? '#3b4650' : '#ffffff'; let s = '', w = 0, h = 0;
      const R = (x, y, ww, hh, f) => `<rect x="${x}" y="${y}" width="${ww}" height="${hh}" fill="${f}" stroke="${gr}" stroke-width="2"/>`;
      switch (pat.get()) {
        case 'subway': w = 120; h = 60; s = R(0, 0, 120, 30, a) + R(-60, 30, 120, 30, b) + R(60, 30, 120, 30, a); break;
        case 'stack': w = 60; h = 60; s = R(0, 0, 60, 30, a) + R(0, 30, 60, 30, b); break;
        case 'basket': w = 80; h = 80; s = R(0, 0, 40, 20, a) + R(0, 20, 40, 20, b) + R(40, 0, 20, 40, b) + R(60, 0, 20, 40, a) + R(0, 40, 20, 40, b) + R(20, 40, 20, 40, a) + R(40, 40, 40, 20, a) + R(40, 60, 40, 20, b); break;
        case 'hex': { w = 52; h = 90; const hx = (x, y, f) => `<path d="M${x} ${y - 30}l26 15v30l-26 15l-26-15v-30z" fill="${f}" stroke="${gr}" stroke-width="2"/>`; s = hx(26, 30, a) + hx(0, 75, b) + hx(52, 75, a) + hx(26, 120, b); break; }
        default: { w = 80; h = 80; const t = (x, y, r, f) => `<rect x="${x}" y="${y}" width="80" height="20" fill="${f}" stroke="${gr}" stroke-width="2" transform="rotate(${r} ${x} ${y})"/>`; s = t(0, 0, 45, a) + t(40, 0, 45, b) + t(0, 40, 45, b) + t(40, 40, 45, a) + t(-40, 40, 45, a) + t(80, -40, 45, b) + t(0, 80, -45, a) + t(40, 40, -45, b) + t(80, 80, -45, a) + t(40, 120, -45, b); }
      }
      P.setAttribute('width', w); P.setAttribute('height', h); P.innerHTML = s;
    }
    function calc() { const ar = area.get(), m = { herring: 1.35, subway: 1, stack: .95, basket: 1.25, hex: 1.2 }[pat.get()];
      const p = Math.max(450, ar * 12 * m + (demo.get() ? ar * 3 : 0)); c.tween($(root, '.p'), p); $(root, '.det').textContent = `${ar} sq ft · ${pat.el.querySelector('[aria-pressed=true]').textContent}`; pattern(); }
    calc();
  }
};

/* ================= SAVINGS CALCULATOR ================= */
const solar = {
  id: 'solar', biz: 'Sunward Solar', fonts: 'Space Grotesk:wght@400;500;700',
  css: `.w-solar{color:#fff;font-family:'Space Grotesk',sans-serif}
.w-solar .in{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4vw;padding:clamp(24px,4vw,60px);align-items:end}
.w-solar h4{font:700 clamp(38px,4.6vw,70px)/.95 'Space Grotesk';margin:0 0 20px;letter-spacing:-.03em;text-shadow:0 2px 30px rgba(0,0,0,.25)}
.w-solar .glass{padding:22px;border-radius:22px;background:rgba(255,255,255,.14);backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);border:1px solid rgba(255,255,255,.3)}
.w-solar .ctl{margin-bottom:16px}
.w-solar .ctl-l,.w-solar .rng label{display:flex;justify-content:space-between;font:500 13px 'Space Grotesk';margin-bottom:8px;opacity:.9}
.w-solar .rng output{font-weight:700;font-size:20px}
.w-solar input[type=range]{width:100%;accent-color:#ffd166}
.w-solar .opts{display:flex;gap:6px;flex-wrap:wrap}
.w-solar .opts button{padding:9px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.5);background:transparent;color:#fff;font:500 14px 'Space Grotesk';cursor:pointer}
.w-solar .opts button[aria-pressed=true]{background:#fff;color:#1d2b53}
.w-solar .tgl{display:flex;gap:10px;align-items:center;cursor:pointer}.w-solar .tgl input{accent-color:#ffd166;width:18px;height:18px}.w-solar .tgl i{display:none}
.w-solar .big small{display:block;font:500 14px 'Space Grotesk';opacity:.85}
.w-solar .big b{display:block;font:700 clamp(64px,9vw,140px)/.9 'Space Grotesk';letter-spacing:-.05em}
.w-solar .facts{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:18px}
.w-solar .facts div{padding:12px;border-radius:14px;background:rgba(0,0,0,.18)}
.w-solar .facts b{display:block;font:700 24px 'Space Grotesk'}.w-solar .facts small{font-size:12px;opacity:.85}
.w-solar .go{margin-top:14px;padding:14px 22px;border-radius:999px;border:0;background:#ffd166;color:#1d2b53;font:700 15px 'Space Grotesk';cursor:pointer}
@media(max-width:800px){.w-solar .in{grid-template-columns:1fr}}`,
  mount(root, c) {
    const cv = c.canvas(root);
    root.insertAdjacentHTML('beforeend', `<div class="in"><div><h4>How much sun is on your roof?</h4><div class="glass ctrls"></div></div><div class="big"><small>You'd keep about</small><b class="p">$0</b><small>a year, instead of paying the utility</small><div class="facts"><div><b class="f1">0</b><small>panels</small></div><div><b class="f2">$0</b><small>over 25 years</small></div><div><b class="f3">0 yrs</b><small>to pay back</small></div></div><button class="go" type="button">Check my address</button></div></div>`);
    const ctr = $(root, '.ctrls');
    const bill = c.range({ label: 'Average electric bill', min: 60, max: 500, step: 10, value: 180, out: v => '$' + v + '/mo' });
    const face = c.chips({ label: 'Roof faces', options: [['1', 'South'], ['.85', 'East or west'], ['.65', 'Mostly north']], value: '1' });
    const bat = c.toggle({ label: 'Add a backup battery' });
    [bill, face, bat].forEach(x => { ctr.append(x.el); x.on(calc); });
    $(root, '.go').addEventListener('click', () => c.tryIt('Solar savings'));
    let sunK = .5;
    function calc() { const b = bill.get(), f = +face.get(), yr = b * 12 * .9 * f, kw = (b * 12 / .16) / (1300 * f), cost = kw * 2900 * .7 + (bat.get() ? 9000 * .7 : 0);
      let tot = 0; for (let y = 0; y < 25; y++) tot += yr * Math.pow(1.03, y);
      c.tween($(root, '.p'), yr); c.tween($(root, '.f1'), Math.ceil(kw / .4), v => Math.round(v)); c.tween($(root, '.f2'), tot); $(root, '.f3').textContent = (cost / yr).toFixed(1) + ' yrs';
      sunK = (b - 60) / 440; }
    let k = sunK;
    c.loop(t => { const { g, w, h } = cv; k += (sunK - k) * .05;
      const top = `hsl(${215 - k * 10},${55 + k * 20}%,${28 + k * 30}%)`, bot = `hsl(${30 + k * 15},${80}%,${55 + k * 15}%)`;
      const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, top); gr.addColorStop(1, bot); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      const a = Math.PI * (1 - (.15 + k * .7)), sx = w / 2 + Math.cos(a) * w * .42, sy = h * .95 - Math.sin(a) * h * .8;
      const glow = g.createRadialGradient(sx, sy, 0, sx, sy, h * .5); glow.addColorStop(0, 'rgba(255,240,200,.9)'); glow.addColorStop(.12, 'rgba(255,214,120,.55)'); glow.addColorStop(1, 'rgba(255,200,120,0)');
      g.fillStyle = glow; g.fillRect(0, 0, w, h); g.fillStyle = '#fff6dc'; g.beginPath(); g.arc(sx, sy, 38 + Math.sin(t * 2) * 1.5, 0, 7); g.fill();
      g.strokeStyle = 'rgba(255,255,255,.25)'; g.setLineDash([3, 8]); g.beginPath(); g.ellipse(w / 2, h * .95, w * .42, h * .8, 0, Math.PI, 0); g.stroke(); g.setLineDash([]);
      // roofline of panels
      const n = 14, pw = w / n; for (let i = 0; i < n; i++) { const lit = i / n < k * 1.1 + .1; g.fillStyle = lit ? 'rgba(20,40,90,.85)' : 'rgba(0,0,0,.35)'; g.fillRect(i * pw + 2, h - 46, pw - 4, 40); if (lit) { g.fillStyle = `rgba(255,255,255,${.12 + .1 * Math.sin(t * 2 + i)})`; g.fillRect(i * pw + 2, h - 46, pw - 4, 6); } }
    });
    calc();
  }
};

const heat = {
  id: 'heat', biz: 'Ember & Frost Heat Pumps', fonts: 'Unbounded:wght@400;600;800|Inter:wght@400;600',
  css: `.w-heat{color:#fff;font-family:Inter,sans-serif;background:#120a18}
.w-heat .in{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:auto minmax(0,1fr);gap:clamp(24px,4vw,70px);padding:clamp(24px,4vw,60px);align-items:center}
.w-heat .dial{position:relative;width:min(380px,70vw);aspect-ratio:1;touch-action:none;cursor:grab}
.w-heat .dial svg{width:100%;height:100%}
.w-heat .dial .rd{position:absolute;inset:0;display:grid;place-content:center;text-align:center;pointer-events:none}
.w-heat .dial .rd b{font:800 54px/1 Unbounded}.w-heat .dial .rd small{font-size:13px;opacity:.8;letter-spacing:.1em;text-transform:uppercase}
.w-heat .dial input{position:absolute;opacity:0;pointer-events:none}
.w-heat .dial:focus-within{outline:2px solid #fff;outline-offset:6px;border-radius:50%}
.w-heat h4{font:600 clamp(30px,3.4vw,50px)/1.05 Unbounded;margin:0 0 18px;letter-spacing:-.02em}
.w-heat .ctl{margin-bottom:16px}.w-heat .ctl-l{display:block;font:600 12px Inter;letter-spacing:.14em;text-transform:uppercase;opacity:.75;margin-bottom:8px}
.w-heat .opts{display:flex;flex-wrap:wrap;gap:6px}
.w-heat .opts button{padding:9px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.06);color:#fff;font:600 14px Inter;cursor:pointer}
.w-heat .opts button[aria-pressed=true]{background:#fff;color:#120a18}
.w-heat .res{display:flex;gap:28px;flex-wrap:wrap;align-items:end;margin-top:10px}
.w-heat .res b{display:block;font:800 clamp(44px,5vw,72px)/1 Unbounded;background:linear-gradient(90deg,#ffb36b,#7cc6ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.w-heat .res small{font-size:13px;opacity:.8}
.w-heat .go{margin-top:18px;padding:14px 22px;border-radius:14px;border:0;background:linear-gradient(90deg,#ff7a3d,#3d9dff);color:#fff;font:600 15px Inter;cursor:pointer}
@media(max-width:800px){.w-heat .in{grid-template-columns:1fr;justify-items:center}}`,
  mount(root, c) {
    const cv = c.canvas(root);
    root.insertAdjacentHTML('beforeend', `<div class="in"><div class="dial"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="86" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.18)" stroke-width="10" stroke-dasharray="405 541" transform="rotate(135 100 100)"/><circle class="arc" cx="100" cy="100" r="86" fill="none" stroke="url(#hg)" stroke-width="10" stroke-linecap="round" stroke-dasharray="0 541" transform="rotate(135 100 100)"/><defs><linearGradient id="hg"><stop offset="0" stop-color="#3d9dff"/><stop offset="1" stop-color="#ff7a3d"/></linearGradient></defs><circle class="knob" r="9" fill="#fff"/></svg><div class="rd"><small>Winter bill</small><b class="bv">$0</b><small>per month</small></div><label><span class="sr" style="position:absolute;left:-9999px">Winter heating bill per month</span><input type="range" min="80" max="600" step="10" value="260"></label></div><div><h4>Same warmth.<br>Smaller bill.</h4><div class="ctrls"></div><div class="res"><div><b class="p">$0</b><small>saved a year</small></div><div><b class="f2" style="font-size:clamp(28px,3vw,40px)">0 yrs</b><small>to pay back after rebates</small></div></div><button class="go" type="button">See if my home qualifies</button></div></div>`);
    const ctr = $(root, '.ctrls');
    const fuel = c.chips({ label: 'You heat with', options: [['oil', 'Oil'], ['propane', 'Propane'], ['elec', 'Electric baseboard'], ['gas', 'Natural gas']], value: 'oil' });
    const size = c.chips({ label: 'Home size', options: [['0', 'Under 1,500 sq ft'], ['1', '1,500 to 2,500'], ['2', '2,500+']], value: '1' });
    [fuel, size].forEach(x => { ctr.append(x.el); x.on(calc); });
    const inp = $(root, '.dial input'), dial = $(root, '.dial'), arc = $(root, '.arc'), knob = $(root, '.knob');
    const setDial = () => { const k = (inp.value - 80) / 520, a = (135 + k * 270) * Math.PI / 180; arc.setAttribute('stroke-dasharray', `${k * 405} 541`); knob.setAttribute('cx', 100 + Math.cos(a) * 86); knob.setAttribute('cy', 100 + Math.sin(a) * 86); $(root, '.bv').textContent = '$' + inp.value; };
    const fromPt = e => { const r = dial.getBoundingClientRect(); let a = Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI; a = (a - 135 + 360) % 360; if (a > 270) a = a > 315 ? 0 : 270; inp.value = 80 + Math.round(a / 270 * 52) * 10; setDial(); calc(); };
    dial.addEventListener('pointerdown', e => { dial.setPointerCapture(e.pointerId); fromPt(e); inp.focus({ preventScroll: true }); });
    dial.addEventListener('pointermove', e => { if (dial.hasPointerCapture(e.pointerId)) fromPt(e); });
    inp.addEventListener('input', () => { setDial(); calc(); });
    $(root, '.go').addEventListener('click', () => c.tryIt('Heat pump savings'));
    let warm = .7;
    function calc() { const b = +inp.value, r = { oil: .45, propane: .5, elec: .6, gas: .2 }[fuel.get()], s = b * 6 * r + 150, cost = [9500, 13500, 17500][+size.get()] - 2000;
      c.tween($(root, '.p'), s); $(root, '.f2').textContent = (cost / s).toFixed(1) + ' yrs'; warm = 1 - Math.min(1, s / 2000); }
    const blobs = Array.from({ length: 7 }, (_, i) => ({ x: Math.random(), y: Math.random(), r: .25 + Math.random() * .25, s: .1 + Math.random() * .2, p: i }));
    let wk = warm;
    c.loop(t => { const { g, w, h } = cv; wk += (warm - wk) * .03; g.globalCompositeOperation = 'source-over'; g.fillStyle = '#120a18'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'lighter';
      blobs.forEach((b, i) => { const x = (b.x + Math.sin(t * b.s + b.p) * .15) * w, y = (b.y + Math.cos(t * b.s * 1.3 + b.p) * .15) * h, r = b.r * Math.max(w, h);
        const hot = i / blobs.length < wk; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, hot ? 'rgba(255,110,50,.55)' : 'rgba(60,150,255,.5)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
      g.globalCompositeOperation = 'source-over'; });
    setDial(); calc();
  }
};

const windows = {
  id: 'windows', biz: 'Clearview Windows', fonts: 'DM Serif Display:ital@0;1|Inter:wght@400;600',
  css: `.w-windows{color:#fff;font-family:Inter,sans-serif;background:#1b2a3a}
.w-windows .in{position:relative;z-index:2;width:100%;display:grid;grid-template-columns:minmax(0,1fr) minmax(300px,420px);gap:4vw;padding:clamp(24px,4vw,60px);align-items:center}
.w-windows h4{font:400 clamp(40px,5vw,80px)/.95 'DM Serif Display';margin:0;text-shadow:0 2px 20px rgba(0,0,0,.35)}
.w-windows h4 em{color:#ffd59a}
.w-windows .hint{margin-top:14px;font-size:14px;opacity:.85}
.w-windows .panel{background:rgba(255,255,255,.92);color:#1b2a3a;padding:24px;border-radius:4px;box-shadow:0 30px 60px rgba(0,0,0,.35)}
.w-windows .ctl{margin-bottom:16px}.w-windows .ctl-l,.w-windows .rng label{display:flex;justify-content:space-between;font:600 12px Inter;letter-spacing:.1em;text-transform:uppercase;color:#5c6b7a;margin-bottom:8px}
.w-windows .rng output{color:#1b2a3a;font-size:16px}
.w-windows input[type=range]{width:100%;accent-color:#c46b2c}
.w-windows .opts{display:flex;flex-wrap:wrap;gap:6px}
.w-windows .opts button{padding:8px 12px;border:1px solid #c9d2db;background:#fff;font:600 13px Inter;cursor:pointer;color:#1b2a3a;border-radius:3px}
.w-windows .opts button[aria-pressed=true]{background:#1b2a3a;color:#fff;border-color:#1b2a3a}
.w-windows .res{border-top:1px solid #d7dde3;padding-top:14px;display:flex;justify-content:space-between;align-items:end}
.w-windows .res b{font:400 46px/1 'DM Serif Display'}.w-windows .res small{color:#5c6b7a;font-size:13px}
.w-windows .go{margin-top:14px;width:100%;padding:13px;border:0;background:#c46b2c;color:#fff;font:600 15px Inter;cursor:pointer;border-radius:3px}
@media(max-width:800px){.w-windows .in{grid-template-columns:1fr}}`,
  mount(root, c) {
    const scene = c.canvas(root, 'bgc'); const fog = c.canvas(root, 'bgc'); scene.c.after(fog.c);
    root.insertAdjacentHTML('beforeend', `<div class="in"><div><h4>Stop paying to<br>heat the <em>outside</em>.</h4><p class="hint">Drag across the glass. Every window you upgrade clears a little more.</p></div><div class="panel"><div class="ctrls"></div><div class="res"><div><small>Saved each year</small><br><b class="p">$0</b></div><small class="f2"></small></div><button class="go" type="button">Book a free window check</button></div></div>`);
    const ctr = $(root, '.ctrls');
    const n = c.range({ label: 'Windows to replace', min: 4, max: 30, value: 12 });
    const glass = c.chips({ label: 'What you have now', options: [['single', 'Single pane'], ['old', 'Old double pane'], ['newer', 'Newer double pane']], value: 'old' });
    const clim = c.chips({ label: 'Winters', options: [['1', 'Mild'], ['1.4', 'Cold'], ['1.8', 'Very cold']], value: '1.4' });
    [n, glass, clim].forEach(x => { ctr.append(x.el); x.on(calc); });
    $(root, '.go').addEventListener('click', () => c.tryIt('Window savings'));
    const paintScene = () => { const { g, w, h } = scene; const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#24384f'); gr.addColorStop(1, '#41566e'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(255,255,255,.9)'; const R = c.rand(11); for (let i = 0; i < 70; i++) g.fillRect(R() * w, R() * h * .5, 1.5, 1.5);
      g.fillStyle = '#e8eef4'; g.beginPath(); g.moveTo(0, h * .82); for (let x = 0; x <= w; x += 40) g.lineTo(x, h * .8 + Math.sin(x * .01) * 10); g.lineTo(w, h); g.lineTo(0, h); g.fill();
      for (let i = 0; i < 6; i++) { const x = w * (.08 + i * .17), y = h * .8; g.fillStyle = '#16212d'; g.beginPath(); g.moveTo(x, y - 120); g.lineTo(x - 34, y); g.lineTo(x + 34, y); g.fill(); }
      g.fillStyle = 'rgba(255,190,110,.9)'; g.fillRect(w * .62, h * .55, 46, 40); g.fillStyle = 'rgba(255,210,140,.25)'; g.beginPath(); g.arc(w * .62 + 23, h * .55 + 20, 90, 0, 7); g.fill();
      // window frame
      g.strokeStyle = '#efe7da'; g.lineWidth = 18; g.strokeRect(9, 9, w - 18, h - 18); g.lineWidth = 10; g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2, h); g.moveTo(0, h / 2); g.lineTo(w, h / 2); g.stroke(); };
    new ResizeObserver(paintScene).observe(scene.c); paintScene();
    let clear = 0;
    const frost = k => { const { g, w, h } = fog; g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, w, h); g.fillStyle = `rgba(225,235,245,${.82 - k * .5})`; g.fillRect(0, 0, w, h);
      const R = c.rand(5); g.globalCompositeOperation = 'destination-out'; const holes = Math.round(k * 26); for (let i = 0; i < holes; i++) { const x = R() * w, y = R() * h, r = 60 + R() * 90; const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); } };
    fog.c.style.pointerEvents = 'auto'; fog.c.style.zIndex = 1;
    fog.c.addEventListener('pointermove', e => { const r = fog.c.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, g = fog.g; g.globalCompositeOperation = 'destination-out'; const gr = g.createRadialGradient(x, y, 0, x, y, 70); gr.addColorStop(0, 'rgba(0,0,0,.6)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(x - 70, y - 70, 140, 140); });
    new ResizeObserver(() => frost(clear)).observe(fog.c);
    function calc() { const per = { single: 38, old: 22, newer: 9 }[glass.get()] * +clim.get(), s = per * n.get(), cost = n.get() * 650;
      c.tween($(root, '.p'), s); $(root, '.f2').textContent = `About ${Math.round(cost / s)} years to pay back`; clear = Math.min(1, n.get() / 30 * (glass.get() === 'newer' ? .5 : 1)); frost(clear); }
    calc();
  }
};

/* ================= WEBSITE RESKIN (shared before/after rig, three very different "afters") ================= */
function reskin(cfg) {
  return {
    id: cfg.id, biz: cfg.biz, fonts: cfg.fonts, css: cfg.css + `
.w-${cfg.id} .ba{position:relative;width:min(760px,100%);aspect-ratio:16/10;border-radius:10px;overflow:hidden;box-shadow:0 40px 80px rgba(0,0,0,.4);user-select:none;touch-action:pan-y}
.w-${cfg.id} .ba .side{position:absolute;inset:0}
.w-${cfg.id} .ba .after{clip-path:inset(0 0 0 var(--x,50%))}
.w-${cfg.id} .ba .knob{position:absolute;top:0;bottom:0;left:var(--x,50%);width:3px;background:#fff;transform:translateX(-50%);z-index:3}
.w-${cfg.id} .ba .knob::after{content:"⟷";position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:42px;height:42px;border-radius:50%;background:#fff;color:#111;display:grid;place-items:center;font:600 18px system-ui;box-shadow:0 6px 18px rgba(0,0,0,.3)}
.w-${cfg.id} .ba input{position:absolute;inset:0;width:100%;height:100%;opacity:0;cursor:ew-resize;z-index:4;margin:0}
.w-${cfg.id} .ba .tag{position:absolute;top:10px;z-index:2;font:700 10px system-ui;letter-spacing:.14em;text-transform:uppercase;padding:5px 8px;background:rgba(0,0,0,.65);color:#fff;border-radius:3px}
.w-${cfg.id} .old{background:#e8e8e8;font-family:'Times New Roman',serif;color:#000;padding:4%;font-size:clamp(9px,1.2vw,13px)}
.w-${cfg.id} .old .ob{background:linear-gradient(#5a7fd6,#2a4aa0);color:#ff0;font:bold 2.1em 'Comic Sans MS','Times New Roman';text-align:center;padding:2%;border:3px outset #9ab}
.w-${cfg.id} .old .on{display:flex;gap:4px;margin:2% 0}.w-${cfg.id} .old .on span{flex:1;background:#c0c0c0;border:2px outset #eee;text-align:center;font-size:.9em;padding:1%}
.w-${cfg.id} .old p{margin:2% 0}.w-${cfg.id} .old marquee,.w-${cfg.id} .old .mq{color:red;font-weight:bold}
.w-${cfg.id} .old .ct{display:inline-block;margin-top:2%;padding:1% 3%;background:#ddd;border:2px outset #eee;color:#00e;text-decoration:underline}
.w-${cfg.id} .stats{display:flex;gap:10px;flex-wrap:wrap;margin-top:18px}
.w-${cfg.id} .stats div{padding:10px 14px;border-radius:8px;min-width:120px}
.w-${cfg.id} .stats s{opacity:.55;margin-right:6px}`,
    mount(root, c) {
      cfg.scene && cfg.scene(root, c);
      root.insertAdjacentHTML('beforeend', `<div class="in"><div class="copy">${cfg.copy}</div><div class="rig"><div class="ba" style="--x:22%"><div class="side before old"><div class="ob">${cfg.oldName}</div><div class="on"><span>HOME</span><span>SERVICES</span><span>ABOUT US</span><span>CONTACT</span></div><p class="mq">*** ${cfg.oldBlink} ***</p><p>${cfg.oldText}</p><p>Call us at 555-0123 or fill out our form below!!</p><span class="ct">Click here for more info</span><p style="font-size:.8em;color:#666">Best viewed in Internet Explorer 6 · Last updated 2009</p></div><div class="side after">${cfg.after}</div><span class="tag" style="left:10px">Before</span><span class="tag" style="right:10px">After</span><div class="knob"></div><label style="position:absolute;left:-9999px" for="ba-${cfg.id}">Compare before and after</label><input id="ba-${cfg.id}" type="range" min="0" max="100" value="22"></div><div class="stats">${cfg.stats.map(s => `<div><small>${s[0]}</small><br><s>${s[1]}</s><b>${s[2]}</b></div>`).join('')}</div></div></div>`);
      const ba = $(root, '.ba'), r = $(root, '.ba input');
      r.addEventListener('input', () => ba.style.setProperty('--x', r.value + '%'));
      // a gentle nudge so people notice the slider is draggable
      if (!c.reduce) { let k = 0; const id = setInterval(() => { k++; const v = 22 + Math.sin(k / 6) * 12; if (document.activeElement !== r) { r.value = v; ba.style.setProperty('--x', v + '%'); } if (k > 40) clearInterval(id); }, 40); }
      root.querySelectorAll('[data-try]').forEach(b => b.addEventListener('click', () => c.tryIt('Website reskin')));
    }
  };
}

const plumber = reskin({
  id: 'plumber', biz: 'Flowline Plumbing', fonts: 'Archivo Black|Archivo:wght@400;600',
  oldName: '~*~ FLOWLINE PLUMBING ~*~', oldBlink: 'NOW SERVING THE TRI-COUNTY AREA', oldText: 'Welcome to our web site! We are a family owned plumbing company. We do drains, water heaters and much much more. Please browse our site.',
  copy: `<h4>Leaks don't wait.<br><em>Neither should your site.</em></h4><p>Same plumber, same phone number. Now it loads in a second, shows real arrival times and books the job.</p><button type="button" class="go" data-try>Reskin my site</button>`,
  after: `<div class="nw"><nav><b>FLOWLINE</b><span>Drains</span><span>Water heaters</span><span class="call">Call now</span></nav><div class="hero"><h5>A plumber at your door<br>in about 45 minutes.</h5><p>Licensed, upfront prices, no overtime surprises.</p><div class="eta"><span><i></i>2 plumbers nearby</span><u>Book a visit</u></div></div><div class="tiles"><div>Burst pipe</div><div>No hot water</div><div>Clogged drain</div></div></div>`,
  stats: [['Loads in', '6.8s', '1.2s'], ['Calls per week', '9', '23'], ['Mobile score', '41', '97']],
  css: `.w-plumber{background:#071a2c;color:#e9f6ff;font-family:Archivo,sans-serif}
.w-plumber .in{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:4vw;padding:clamp(24px,4vw,60px);align-items:center}
.w-plumber h4{font:400 clamp(36px,4.2vw,64px)/.98 'Archivo Black';margin:0 0 16px;text-transform:uppercase}
.w-plumber h4 em{font-style:normal;color:#35d0ff}
.w-plumber .go{margin-top:8px;padding:14px 22px;border:0;background:#35d0ff;color:#071a2c;font:400 15px 'Archivo Black';text-transform:uppercase;cursor:pointer}
.w-plumber .nw{position:absolute;inset:0;background:#f4fbff;color:#071a2c;font-family:Archivo,sans-serif;font-size:clamp(9px,1.15vw,14px)}
.w-plumber .nw nav{display:flex;gap:4%;align-items:center;padding:3% 4%;background:#071a2c;color:#fff}.w-plumber .nw nav b{font-family:'Archivo Black';margin-right:auto}.w-plumber .nw .call{background:#35d0ff;color:#071a2c;padding:1% 3%;font-weight:600}
.w-plumber .nw .hero{padding:5% 4%}.w-plumber .nw h5{font:400 2.4em/1 'Archivo Black';margin:0 0 3%}
.w-plumber .nw .eta{display:flex;gap:4%;align-items:center;margin-top:4%}.w-plumber .nw .eta i{display:inline-block;width:.7em;height:.7em;border-radius:50%;background:#1ec97a;margin-right:6px}.w-plumber .nw .eta u{text-decoration:none;background:#071a2c;color:#fff;padding:2% 4%}
.w-plumber .nw .tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:3%;padding:0 4%}.w-plumber .nw .tiles div{background:#dff4ff;padding:6% 5%;font-weight:600}
.w-plumber .stats div{background:rgba(53,208,255,.12)}.w-plumber .stats b{color:#35d0ff;font-family:'Archivo Black';font-size:20px}
@media(max-width:800px){.w-plumber .in{grid-template-columns:1fr}}`,
  scene(root, c) { const cv = c.canvas(root); const pipes = []; const R = c.rand(9);
    const build = () => { pipes.length = 0; const { w, h } = cv; for (let i = 0; i < 9; i++) { let x = R() * w, y = R() * h; const pts = [[x, y]]; for (let j = 0; j < 6; j++) { if (j % 2) y += (R() - .5) * h * .6; else x += (R() - .5) * w * .6; pts.push([x, y]); } pipes.push(pts); } };
    new ResizeObserver(build).observe(cv.c); build();
    c.loop(t => { const { g, w, h } = cv; g.fillStyle = '#071a2c'; g.fillRect(0, 0, w, h); g.lineCap = 'round'; g.lineJoin = 'round';
      pipes.forEach((p, i) => { g.strokeStyle = 'rgba(120,170,200,.16)'; g.lineWidth = 14; g.beginPath(); p.forEach(([x, y], k) => k ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke();
        g.strokeStyle = 'rgba(53,208,255,.55)'; g.lineWidth = 4; g.setLineDash([18, 40]); g.lineDashOffset = -t * 90 - i * 30; g.stroke(); g.setLineDash([]); }); }); }
});

const bakery = reskin({
  id: 'bakery', biz: 'Rise & Crumb Bakery', fonts: 'Fraunces:ital,opsz,wght@1,9..144,400;1,9..144,700|Caveat:wght@600|Work Sans:wght@400;500',
  oldName: 'Rise and Crumb Bakery Inc.', oldBlink: 'ORDER CAKES BY PHONE ONLY', oldText: 'We bake fresh bread and pastries daily. Visit our store during business hours. Custom cakes available with 2 weeks notice. Prices subject to change.',
  copy: `<h4>Smells like<br><em>fresh bread.</em></h4><p class="hand">Now it looks like it too.</p><p>Warm photos, today's bake list, and cake orders that don't need a phone call.</p><button type="button" class="go" data-try>Make mine this warm</button>`,
  after: `<div class="nw"><nav><b>Rise &amp; Crumb</b><span>Today's bake</span><span>Cakes</span><span class="call">Order ahead</span></nav><div class="hero"><div><h5>Baked before<br>you woke up.</h5><p class="hand">sourdough's out at 7 ☀</p><u>See today's bake</u></div><div class="loaf"></div></div><div class="list"><span>Country sourdough <b>$9</b></span><span>Cardamom bun <b>$4.5</b></span><span>Rye &amp; seed <b>$10</b></span></div></div>`,
  stats: [['Cake orders online', '0', '31/mo'], ['Loads in', '5.1s', '1.4s'], ['Bounce rate', '71%', '38%']],
  css: `.w-bakery{background:#f4e9d8;color:#3b2416;font-family:'Work Sans',sans-serif}
.w-bakery .in{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:4vw;padding:clamp(24px,4vw,60px);align-items:center}
.w-bakery h4{font:italic 400 clamp(44px,5.2vw,84px)/.92 Fraunces,serif;margin:0 0 6px}
.w-bakery h4 em{font-weight:700;color:#b5532b}
.w-bakery .hand{font:600 30px Caveat,cursive;color:#b5532b;margin:0 0 12px;transform:rotate(-2deg)}
.w-bakery .go{margin-top:6px;padding:14px 22px;border-radius:999px;border:0;background:#3b2416;color:#f4e9d8;font:500 15px 'Work Sans';cursor:pointer}
.w-bakery .nw{position:absolute;inset:0;background:#fbf4ea;color:#3b2416;font-family:'Work Sans';font-size:clamp(9px,1.15vw,14px)}
.w-bakery .nw nav{display:flex;gap:4%;align-items:center;padding:3% 4%}.w-bakery .nw nav b{font:italic 700 1.4em Fraunces;margin-right:auto}.w-bakery .nw .call{background:#b5532b;color:#fff;padding:1% 3%;border-radius:999px}
.w-bakery .nw .hero{display:grid;grid-template-columns:1.2fr 1fr;gap:4%;padding:2% 4%;align-items:center}.w-bakery .nw h5{font:italic 400 2.6em/.95 Fraunces;margin:0}.w-bakery .nw .hand{font-size:1.8em;margin:2% 0}
.w-bakery .nw u{text-decoration:none;border-bottom:2px solid #b5532b}
.w-bakery .nw .loaf{aspect-ratio:1;border-radius:50%;background:radial-gradient(circle at 35% 30%,#f0c27a,#c47a35 55%,#7a4318);box-shadow:inset -10px -14px 30px rgba(60,20,0,.35)}
.w-bakery .nw .list{display:flex;gap:3%;padding:3% 4%;border-top:1px dashed #d8c3a5;margin:0 4%}.w-bakery .nw .list span{flex:1}
.w-bakery .stats div{background:#fff6e8;border:1px solid #e5d1b3}.w-bakery .stats b{font:italic 700 20px Fraunces;color:#b5532b}
@media(max-width:800px){.w-bakery .in{grid-template-columns:1fr}}`,
  scene(root, c) { const cv = c.canvas(root); const P = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 2.2 + .4, s: Math.random() * .03 + .01 }));
    c.loop((t, dt) => { const { g, w, h } = cv; g.clearRect(0, 0, w, h); const gr = g.createRadialGradient(w * .7, h * .3, 0, w * .7, h * .3, w * .7); gr.addColorStop(0, 'rgba(255,214,150,.45)'); gr.addColorStop(1, 'rgba(255,214,150,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(255,255,255,.85)'; P.forEach(p => { p.y += p.s * dt * 3; p.x += Math.sin(t + p.r * 3) * .0006; if (p.y > 1) p.y = 0; g.beginPath(); g.arc(p.x * w, p.y * h, p.r, 0, 7); g.fill(); }); }); }
});

const landscape = reskin({
  id: 'landscape', biz: 'Greenline Landscapes', fonts: 'Bricolage Grotesque:opsz,wght@12..96,500;12..96,800',
  oldName: 'GreenLine Lawn & Landscape LLC', oldBlink: 'FREE ESTIMATES!!! CALL TODAY!!!', oldText: 'We offer mowing, mulching, hardscaping, tree trimming and snow removal. Serving residential and commercial customers since 1998. Fully insured.',
  copy: `<h4>Curb appeal,<br><em>for your website.</em></h4><p>Big project photos, a yard planner and estimates booked straight into the calendar.</p><button type="button" class="go" data-try>Grow my bookings</button>`,
  after: `<div class="nw"><div class="hero"><nav><b>greenline</b><span>Projects</span><span>Plan my yard</span><span class="call">Free estimate</span></nav><h5>Yards people<br>slow down for.</h5><u>Plan my yard →</u></div><div class="row"><div>Patios</div><div>Planting</div><div>Lighting</div><div>Upkeep</div></div></div>`,
  stats: [['Estimate requests', '6/mo', '27/mo'], ['Loads in', '7.3s', '1.3s'], ['Time on site', '0:41', '3:12']],
  css: `.w-landscape{background:#0f2418;color:#eef6e8;font-family:'Bricolage Grotesque',sans-serif}
.w-landscape .in{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:4vw;padding:clamp(24px,4vw,60px) clamp(24px,4vw,60px) clamp(90px,10vw,140px);align-items:center}
.w-landscape h4{font:800 clamp(40px,5vw,78px)/.92 'Bricolage Grotesque';margin:0 0 16px;letter-spacing:-.03em}
.w-landscape h4 em{font-style:normal;color:#b6e36b}
.w-landscape .go{margin-top:8px;padding:14px 22px;border-radius:12px;border:0;background:#b6e36b;color:#0f2418;font:800 15px 'Bricolage Grotesque';cursor:pointer}
.w-landscape .nw{position:absolute;inset:0;background:#f3f7ef;color:#0f2418;font-family:'Bricolage Grotesque';font-size:clamp(9px,1.15vw,14px)}
.w-landscape .nw .hero{height:68%;padding:3% 4%;background:linear-gradient(rgba(10,30,15,.15),rgba(10,30,15,.65)),radial-gradient(120% 90% at 30% 110%,#5e8f3e,#2b5a2a 45%,#173a1f);color:#fff;display:flex;flex-direction:column}
.w-landscape .nw nav{display:flex;gap:4%;align-items:center}.w-landscape .nw nav b{font-weight:800;font-size:1.3em;margin-right:auto}.w-landscape .nw .call{background:#b6e36b;color:#0f2418;padding:1% 3%;border-radius:8px;font-weight:800}
.w-landscape .nw h5{font:800 2.8em/.92 'Bricolage Grotesque';margin:auto 0 2%;letter-spacing:-.03em}.w-landscape .nw u{text-decoration:none;font-weight:800;color:#b6e36b}
.w-landscape .nw .row{display:grid;grid-template-columns:repeat(4,1fr);gap:2%;padding:3% 4%}.w-landscape .nw .row div{background:#dfe9d6;padding:8% 6%;border-radius:8px;font-weight:800}
.w-landscape .stats div{background:rgba(182,227,107,.12)}.w-landscape .stats b{color:#b6e36b;font-weight:800;font-size:20px}
@media(max-width:800px){.w-landscape .in{grid-template-columns:1fr}}`,
  scene(root, c) { const cv = c.canvas(root); const blades = Array.from({ length: 260 }, (_, i) => ({ x: Math.random(), h: 40 + Math.random() * 90, p: Math.random() * 6, c: 30 + Math.random() * 40 }));
    c.loop(t => { const { g, w, h } = cv; g.fillStyle = '#0f2418'; g.fillRect(0, 0, w, h); g.lineCap = 'round';
      blades.forEach(b => { const x = b.x * w, sway = Math.sin(t * 1.4 + b.p + x * .004) * 14; g.strokeStyle = `hsl(${85 + b.c * .3},${45 + b.c * .3}%,${18 + b.c * .4}%)`; g.lineWidth = 3; g.beginPath(); g.moveTo(x, h); g.quadraticCurveTo(x + sway * .3, h - b.h * .5, x + sway, h - b.h); g.stroke(); }); }); }
});

export const A = { moving, millwork, tile, solar, heat, windows, plumber, bakery, landscape };
