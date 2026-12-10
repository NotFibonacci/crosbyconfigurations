// Worlds for: landing page, lead dashboard, admin automation, lead qualifier.
const $ = (r, s) => r.querySelector(s);
const ctlCss = (id, lab, btn, on) => `.w-${id} .ctl{margin-bottom:16px}.w-${id} .ctl-l,.w-${id} .rng label{display:flex;justify-content:space-between;${lab};margin-bottom:8px}.w-${id} .opts{display:flex;flex-wrap:wrap;gap:6px}.w-${id} .opts button{cursor:pointer;${btn}}.w-${id} .opts button[aria-pressed=true]{${on}}.w-${id} input[type=range]{width:100%}.w-${id} .tgl{display:flex;gap:10px;align-items:center;cursor:pointer}.w-${id} .tgl i{display:none}.w-${id} .tgl input{width:18px;height:18px}`;

/* ================= LANDING PAGE ================= */
const skin = {
  id: 'skin', biz: 'Lumen Skin', fonts: 'Italiana|Jost:wght@300;400;500',
  css: `.w-skin{background:#f6e6e1;color:#3b1d17;font-family:Jost,sans-serif}
.w-skin .in{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4vw;padding:clamp(24px,4vw,60px);align-items:center}
.w-skin h4{font:400 clamp(46px,5.6vw,92px)/.92 Italiana,serif;margin:0 0 12px}
.w-skin .sub{max-width:30em;margin:0 0 20px;font-weight:300}
${ctlCss('skin', 'font:500 11px Jost;letter-spacing:.24em;text-transform:uppercase;color:#a0675a', 'padding:9px 14px;border-radius:999px;border:1px solid #d9b2a8;background:transparent;color:#3b1d17;font:400 14px Jost', 'background:#3b1d17;color:#f6e6e1;border-color:#3b1d17')}
.w-skin .phone{width:min(300px,70vw);aspect-ratio:9/18.5;border-radius:42px;background:#1a0f0c;padding:10px;box-shadow:0 40px 70px rgba(59,29,23,.3)}
.w-skin .scr{position:relative;height:100%;border-radius:34px;overflow:hidden;background:#fbf1ee;display:flex;flex-direction:column}
.w-skin .scr .img{flex:1.2;transition:background .6s}
.w-skin .scr .txt{padding:18px 18px 22px;text-align:center}
.w-skin .scr .hl{font:400 26px/1.02 Italiana;margin:0 0 8px;transition:opacity .3s}
.w-skin .scr .of{font:500 11px Jost;letter-spacing:.18em;text-transform:uppercase;color:#a0675a;margin:0 0 12px}
.w-skin .scr u{display:block;text-decoration:none;padding:12px;border-radius:999px;background:#3b1d17;color:#fbf1ee;font:500 13px Jost}
.w-skin .meter{margin-top:16px;max-width:360px}.w-skin .meter small{font-size:12px;color:#a0675a}.w-skin .meter div{height:8px;border-radius:9px;background:#ead0c9;overflow:hidden;margin-top:6px}.w-skin .meter i{display:block;height:100%;background:#3b1d17;transition:width .7s cubic-bezier(.2,.8,.2,1)}
@media(max-width:800px){.w-skin .in{grid-template-columns:1fr;justify-items:center}}`,
  mount(root, c) {
    const cv = c.canvas(root); const drops = [];
    c.loop((t, dt) => { const { g, w, h } = cv; g.clearRect(0, 0, w, h); if (Math.random() < dt * .9) drops.push({ x: Math.random() * w, y: Math.random() * h, r: 0 });
      drops.forEach(d => { d.r += dt * 60; g.strokeStyle = `rgba(201,123,107,${Math.max(0, .35 - d.r / 400)})`; g.lineWidth = 1.5; g.beginPath(); g.arc(d.x, d.y, d.r, 0, 7); g.stroke(); g.beginPath(); g.arc(d.x, d.y, d.r * .6, 0, 7); g.stroke(); }); while (drops.length && drops[0].r > 160) drops.shift(); });
    const HL = { a: 'Calm, clear skin in four weeks.', b: 'The serum your mirror will notice.', c: 'Less routine. More glow.' }, OF = { a: '10% off your first order', b: 'Free shipping, always', c: 'Free travel-size sample' }, IMG = { bottle: 'radial-gradient(circle at 50% 55%,#fff 0 18%,#e9b9ab 19% 34%,transparent 35%),linear-gradient(160deg,#f3d5cc,#e6a99a)', texture: 'radial-gradient(circle at 30% 30%,#fff7f3,#f0c6ba 40%,#d98f7e)', model: 'radial-gradient(ellipse 30% 38% at 50% 48%,#e8b49e 98%,transparent),radial-gradient(ellipse 50% 30% at 50% 100%,#c98f7b 98%,transparent),linear-gradient(#f7ddd5,#eec3b6)' };
    root.insertAdjacentHTML('beforeend', `<div class="in"><div><h4>Write the page.<br>Watch it convert.</h4><p class="sub">Swap the headline, the offer and the photo. The phone shows the page; the bar shows how many visitors tap "Shop".</p><div class="ctrls"></div><div class="meter"><small>Sample: visitors who tap "Shop" <b class="cv">0%</b></small><div><i class="bar"></i></div></div></div><div class="phone" aria-hidden="true"><div class="scr"><div class="img"></div><div class="txt"><p class="hl"></p><p class="of"></p><u>Shop the serum</u></div></div></div></div>`);
    const ctr = $(root, '.ctrls');
    const hl = c.chips({ label: 'Headline', options: [['a', 'Results'], ['b', 'Curiosity'], ['c', 'Simplicity']], value: 'a' });
    const of = c.chips({ label: 'Offer', options: [['a', '10% off'], ['b', 'Free shipping'], ['c', 'Free sample']], value: 'b' });
    const im = c.chips({ label: 'Hero photo', options: [['bottle', 'Product'], ['texture', 'Texture'], ['model', 'On skin']], value: 'bottle' });
    [hl, of, im].forEach(x => { ctr.append(x.el); x.on(calc); });
    function calc() { $(root, '.hl').textContent = HL[hl.get()]; $(root, '.of').textContent = OF[of.get()]; $(root, '.img').style.background = IMG[im.get()];
      const v = 2.1 + { a: 1.1, b: .6, c: .9 }[hl.get()] + { a: .8, b: .5, c: 1.2 }[of.get()] + { bottle: .4, texture: .2, model: .9 }[im.get()]; $(root, '.bar').style.width = (v / 6 * 100) + '%'; c.tween($(root, '.cv'), v, x => x.toFixed(1) + '%'); }
    root.addEventListener('click', e => { if (e.target.closest('.phone')) c.tryIt('Landing page'); });
    calc();
  }
};

const brew = {
  id: 'brew', biz: 'Dockside Brewing', fonts: 'Anton|Archivo:wght@500;700',
  css: `.w-brew{color:#111;font-family:Archivo,sans-serif;transition:background .5s}
.w-brew .in{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,.8fr);gap:3vw;padding:clamp(24px,4vw,60px);align-items:center}
.w-brew .poster h4{font:400 clamp(70px,10vw,170px)/.82 Anton;margin:0;text-transform:uppercase;letter-spacing:-.01em;transition:color .5s}
.w-brew .poster p{font:700 clamp(16px,1.6vw,22px)/1.2 Archivo;text-transform:uppercase;margin:12px 0 0;max-width:24em}
.w-brew .can{display:grid;place-items:center}.w-brew .can svg{width:min(240px,50vw);height:auto;filter:drop-shadow(0 30px 30px rgba(0,0,0,.35))}
${ctlCss('brew', 'font:700 11px Archivo;letter-spacing:.2em;text-transform:uppercase', 'padding:10px 14px;border:3px solid currentColor;background:transparent;color:inherit;font:400 18px Anton;text-transform:uppercase', 'background:#111;color:#fff;border-color:#111')}
.w-brew .row{grid-column:1/-1;display:flex;gap:24px;flex-wrap:wrap;align-items:end;border-top:4px solid #111;padding-top:16px}
.w-brew .go{padding:14px 22px;border:0;background:#111;color:#fff;font:400 20px Anton;text-transform:uppercase;cursor:pointer}
@media(max-width:800px){.w-brew .in{grid-template-columns:1fr}}`,
  mount(root, c) {
    const BEER = { ipa: { bg: '#f2b134', ink: '#111', name: 'Low Tide IPA', tag: 'Hazy. Juicy. 6.8%', can: '#1f6f78' }, stout: { bg: '#2b1d16', ink: '#f2e3c6', name: 'Fog Horn Stout', tag: 'Coffee. Cocoa. 7.2%', can: '#d8b98b' }, lager: { bg: '#e9efe9', ink: '#111', name: 'Deckhand Lager', tag: 'Crisp. Clean. 4.6%', can: '#c8382b' } };
    const cv = c.canvas(root); const bub = Array.from({ length: 70 }, () => ({ x: Math.random(), y: Math.random(), r: 1 + Math.random() * 5, s: .03 + Math.random() * .08 }));
    root.insertAdjacentHTML('beforeend', `<div class="in"><div class="poster"><h4 class="nm"></h4><p class="tg"></p></div><div class="can" aria-hidden="true"><svg viewBox="0 0 160 300"><rect x="20" y="20" width="120" height="260" rx="18" class="cb"/><rect x="20" y="20" width="120" height="260" rx="18" fill="url(#csh)"/><rect x="34" y="8" width="92" height="20" rx="6" fill="#bbb"/><text x="80" y="140" text-anchor="middle" font-family="Anton" font-size="30" class="ct">DOCK</text><text x="80" y="172" text-anchor="middle" font-family="Anton" font-size="30" class="ct">SIDE</text><path d="M30 220q25-14 50 0t50 0" class="cw" fill="none" stroke-width="5"/><defs><linearGradient id="csh" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset=".35" stop-color="#fff" stop-opacity=".35"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs></svg></div><div class="row"><div class="ctrls" style="display:flex;gap:24px;flex-wrap:wrap"></div><button class="go" type="button">Find us on tap</button></div></div>`);
    const ctr = $(root, '.ctrls');
    const beer = c.chips({ label: 'Beer of the month', options: [['ipa', 'IPA'], ['stout', 'Stout'], ['lager', 'Lager']], value: 'ipa' });
    const ev = c.chips({ label: 'Headline offer', options: [['launch', 'Launch party'], ['fri', 'Taproom Fridays'], ['4pk', '4-pack to go']], value: 'launch' });
    [beer, ev].forEach(x => { ctr.append(x.el); x.on(calc); });
    $(root, '.go').addEventListener('click', () => c.tryIt('Landing page'));
    let B = BEER.ipa;
    function calc() { B = BEER[beer.get()]; root.style.background = B.bg; root.style.color = B.ink; $(root, '.nm').textContent = B.name; $(root, '.tg').textContent = B.tag + ' · ' + { launch: 'Release party Saturday, 2 pm', fri: 'Live music every Friday night', '4pk': 'Grab a 4-pack on the way home' }[ev.get()];
      $(root, '.cb').setAttribute('fill', B.can); root.querySelectorAll('.ct').forEach(t => t.setAttribute('fill', B.bg)); $(root, '.cw').setAttribute('stroke', B.bg); root.querySelectorAll('.opts button[aria-pressed=true]').forEach(b => { b.style.background = B.ink; b.style.color = B.bg; b.style.borderColor = B.ink; }); root.querySelectorAll('.opts button[aria-pressed=false]').forEach(b => { b.style.background = ''; b.style.color = ''; b.style.borderColor = ''; }); $(root, '.go').style.background = B.ink; $(root, '.go').style.color = B.bg; $(root, '.row').style.borderColor = B.ink; }
    c.loop((t, dt) => { const { g, w, h } = cv; g.clearRect(0, 0, w, h); g.fillStyle = B === BEER.stout ? 'rgba(242,227,198,.18)' : 'rgba(255,255,255,.45)'; bub.forEach(b => { b.y -= b.s * dt * 3; if (b.y < -.05) { b.y = 1.05; b.x = Math.random(); } g.beginPath(); g.arc((b.x + Math.sin(t + b.r) * .005) * w, b.y * h, b.r, 0, 7); g.fill(); }); });
    calc();
  }
};

const sauce = {
  id: 'sauce', biz: 'Diablo Drip', fonts: 'Shrikhand|Inter:wght@400;700;900',
  css: `.w-sauce{background:#0d0605;color:#fff3e6;font-family:Inter,sans-serif}
.w-sauce .in{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:auto minmax(0,1fr);gap:4vw;padding:clamp(24px,4vw,60px);align-items:center}
.w-sauce .bot{display:grid;place-items:center}.w-sauce .bot svg{width:min(200px,40vw);height:auto;filter:drop-shadow(0 0 40px rgba(255,80,0,.45))}
.w-sauce h4{font:400 clamp(48px,6vw,104px)/.9 Shrikhand,serif;margin:0 0 10px;transition:color .4s}
.w-sauce .sub{margin:0 0 20px;max-width:30em}
.w-sauce .rng label{display:flex;justify-content:space-between;font:900 12px Inter;letter-spacing:.2em;text-transform:uppercase;margin-bottom:10px}
.w-sauce input[type=range]{width:100%;height:16px;-webkit-appearance:none;appearance:none;border-radius:99px;background:linear-gradient(90deg,#3fae49,#f2c12e,#ff6a00,#d4101e,#5b0010)}
.w-sauce input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:34px;height:34px;border-radius:50%;background:#fff3e6;border:4px solid #0d0605;cursor:pointer}
.w-sauce input[type=range]::-moz-range-thumb{width:28px;height:28px;border-radius:50%;background:#fff3e6;border:4px solid #0d0605}
.w-sauce .ctl{margin-bottom:18px}
.w-sauce .warn{display:inline-block;font:900 13px Inter;letter-spacing:.1em;text-transform:uppercase;padding:8px 12px;border:2px solid currentColor;margin-bottom:16px;transition:color .4s}
.w-sauce .go{display:block;padding:16px 26px;border:0;border-radius:999px;background:#ff4d00;color:#0d0605;font:900 16px Inter;text-transform:uppercase;cursor:pointer}
@media(max-width:800px){.w-sauce .in{grid-template-columns:1fr}}`,
  mount(root, c) {
    const LV = [['Mild Mannered', '#3fae49', 'Gateway heat. Eggs will thank you.'], ['Medium Rare', '#f2c12e', 'A warm hug that lingers.'], ['Scorched Earth', '#ff6a00', 'Sweat a little. Smile a lot.'], ['Diablo Reserve', '#d4101e', 'Sign the waiver first.'], ['Final Answer', '#ff2a3d', 'We are not responsible.']];
    const cv = c.canvas(root); let heat = .5;
    root.insertAdjacentHTML('beforeend', `<div class="in"><div class="bot" aria-hidden="true"><svg viewBox="0 0 120 320"><rect x="48" y="8" width="24" height="34" rx="4" fill="#111" stroke="#333"/><path d="M44 42h32v30c22 16 30 34 30 60v160q0 16-16 16H30q-16 0-16-16V132c0-26 8-44 30-60z" class="bt"/><rect x="18" y="170" width="84" height="80" fill="#fff3e6"/><text x="60" y="205" text-anchor="middle" font-family="Shrikhand" font-size="17" fill="#0d0605">Diablo</text><text x="60" y="228" text-anchor="middle" font-family="Inter" font-weight="900" font-size="7" letter-spacing="1" class="lv" fill="#0d0605"></text></svg></div><div><span class="warn"></span><h4 class="nm"></h4><p class="sub tag"></p><div class="ctrls"></div><button class="go" type="button">Feel the burn · order now</button></div></div>`);
    const shu = c.range({ label: 'Pick your heat', min: 0, max: 100, value: 55, out: v => Math.round(1000 + v * v * 120).toLocaleString() + ' SHU' });
    $(root, '.ctrls').append(shu.el); shu.on(calc);
    $(root, '.go').addEventListener('click', () => c.tryIt('Landing page'));
    function calc() { const v = shu.get(), i = Math.min(4, Math.floor(v / 20.01)), L = LV[i]; heat = v / 100; $(root, '.nm').textContent = L[0]; $(root, '.nm').style.color = L[1]; $(root, '.tag').textContent = L[2]; $(root, '.warn').textContent = ['Heat level 1', 'Heat level 2', 'Heat level 3', 'Heat level 4', 'Heat level 5 · seriously'][i]; $(root, '.warn').style.color = L[1]; $(root, '.bt').setAttribute('fill', L[1]); $(root, '.lv').textContent = L[0].toUpperCase(); }
    c.loop(t => { const { g, w, h } = cv; g.fillStyle = 'rgba(13,6,5,.35)'; g.fillRect(0, 0, w, h); const n = 40;
      for (let i = 0; i < n; i++) { const x = (i / n) * w + Math.sin(t * 2 + i) * 10, fh = (h * .25 + Math.sin(t * 3 + i * 1.7) * h * .06) * (.4 + heat * 1.1);
        const gr = g.createLinearGradient(0, h, 0, h - fh); gr.addColorStop(0, `rgba(255,${80 + heat * 40},0,.35)`); gr.addColorStop(.6, `rgba(255,${30 + heat * 60},0,.12)`); gr.addColorStop(1, 'rgba(255,0,0,0)'); g.fillStyle = gr; g.beginPath(); g.moveTo(x - 40, h); g.quadraticCurveTo(x + Math.sin(t * 4 + i) * 20, h - fh, x + 40, h); g.fill(); } });
    calc();
  }
};

/* ================= LEAD DASHBOARD ================= */
const gym = {
  id: 'gym', biz: 'Ironclad Gym', fonts: 'Rajdhani:wght@500;700|Inter:wght@400;600',
  css: `.w-gym{background:#050605;color:#e7ffe0;font-family:Inter,sans-serif}
.w-gym .in{position:relative;z-index:1;width:100%;display:grid;grid-template-rows:auto auto 1fr;gap:16px;padding:clamp(20px,3vw,44px)}
.w-gym header{display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap}
.w-gym h4{font:700 clamp(30px,3.4vw,52px)/1 Rajdhani;margin:0;text-transform:uppercase;letter-spacing:.04em}.w-gym h4 em{font-style:normal;color:#a6ff3f}
.w-gym .opts{display:flex;gap:4px;padding:4px;border:1px solid #1f2a1c;border-radius:10px}.w-gym .ctl-l{position:absolute;left:-9999px}
.w-gym .opts button{padding:8px 14px;border:0;border-radius:7px;background:transparent;color:#9fb79a;font:700 14px Rajdhani;letter-spacing:.08em;cursor:pointer}
.w-gym .opts button[aria-pressed=true]{background:#a6ff3f;color:#050605}
.w-gym .kpis{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}
.w-gym .kpis div{padding:14px 16px;border:1px solid #1f2a1c;border-radius:14px;background:rgba(166,255,63,.04)}
.w-gym .kpis small{font:600 11px Inter;letter-spacing:.14em;text-transform:uppercase;color:#7f957b}.w-gym .kpis b{display:block;font:700 40px/1.05 Rajdhani;color:#fff}.w-gym .kpis span{font-size:12px;color:#a6ff3f}
.w-gym .grid{display:grid;grid-template-columns:1.4fr 1fr;gap:12px;min-height:0}
.w-gym .pane{border:1px solid #1f2a1c;border-radius:14px;padding:14px 16px;position:relative;min-height:220px}
.w-gym .pane h5{margin:0 0 8px;font:700 13px Rajdhani;letter-spacing:.14em;text-transform:uppercase;color:#7f957b}
.w-gym .pane canvas{position:absolute;inset:40px 12px 12px;width:calc(100% - 24px);height:calc(100% - 52px)}
.w-gym .bars>div{display:grid;grid-template-columns:110px 1fr 46px;gap:10px;align-items:center;margin:10px 0;font-size:13px}.w-gym .bars i{display:block;height:10px;border-radius:9px;background:#a6ff3f;transition:width .7s cubic-bezier(.2,.8,.2,1)}.w-gym .bars b{text-align:right;font:700 16px Rajdhani}
@media(max-width:800px){.w-gym .kpis{grid-template-columns:1fr 1fr}.w-gym .grid{grid-template-columns:1fr}}`,
  mount(root, c) {
    root.insertAdjacentHTML('beforeend', `<div class="in"><header><h4>Ironclad <em>live</em></h4><div class="rg"></div></header><div class="kpis"><div><small>New leads</small><b class="k1">0</b><span class="d1"></span></div><div><small>Free trials</small><b class="k2">0</b><span>booked from the site</span></div><div><small>Joined</small><b class="k3">0</b><span>members</span></div><div><small>New revenue</small><b class="k4">$0</b><span>per month</span></div></div><div class="grid"><div class="pane"><h5>Check-ins right now</h5><canvas aria-hidden="true"></canvas></div><div class="pane src"><h5>Where leads came from</h5><div class="bars"></div></div></div></div>`);
    const rg = c.chips({ label: 'Range', options: [['7', '7 days'], ['30', '30 days'], ['90', '90 days']], value: '30' }); $(root, '.rg').append(rg.el); rg.on(calc);
    function calc() { const d = +rg.get(), m = d / 30; const L = Math.round(118 * m), T = Math.round(L * .42), J = Math.round(T * .55);
      c.tween($(root, '.k1'), L, v => Math.round(v)); c.tween($(root, '.k2'), T, v => Math.round(v)); c.tween($(root, '.k3'), J, v => Math.round(v)); c.tween($(root, '.k4'), J * 59); $(root, '.d1').textContent = `▲ ${12 + d % 7}% vs last ${d} days`;
      const S = [['Google search', .38], ['Instagram', .24], ['Referral', .17], ['Google Maps', .13], ['Walk-in', .08]];
      $(root, '.bars').innerHTML = S.map(([n, p]) => `<div><span>${n}</span><i style="width:0"></i><b>${Math.round(L * p)}</b></div>`).join(''); requestAnimationFrame(() => root.querySelectorAll('.bars i').forEach((el, i) => el.style.width = S[i][1] * 250 + '%')); }
    const cv = $(root, '.pane canvas'), g = cv.getContext('2d'); const pts = [];
    c.loop((t, dt) => { const r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio); if (cv.width !== Math.round(r.width * dpr)) { cv.width = r.width * dpr; cv.height = r.height * dpr; } g.setTransform(dpr, 0, 0, dpr, 0, 0); const w = r.width, h = r.height;
      pts.push(h * .55 - (Math.abs(Math.sin(t * 7)) > .97 ? h * .4 : 0) + Math.sin(t * 2) * 6 + (Math.random() - .5) * 4); if (pts.length > w / 3) pts.shift();
      g.clearRect(0, 0, w, h); g.strokeStyle = '#1f2a1c'; for (let y = 0; y < h; y += 24) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      g.strokeStyle = '#a6ff3f'; g.lineWidth = 2; g.shadowColor = '#a6ff3f'; g.shadowBlur = 12; g.beginPath(); pts.forEach((y, i) => i ? g.lineTo(i * 3, y) : g.moveTo(0, y)); g.stroke(); g.shadowBlur = 0;
      g.fillStyle = '#fff'; g.font = '700 28px Rajdhani'; g.fillText(Math.round(38 + Math.sin(t * .3) * 6) + ' in the gym', 8, 28); });
    calc();
  }
};

const resto = {
  id: 'resto', biz: 'Ember Kitchen', fonts: 'Courier Prime:wght@400;700|DM Serif Display',
  css: `.w-resto{background:#2b1e18;color:#f6eadb;font-family:'Courier Prime',monospace}
.w-resto .in{position:relative;z-index:1;width:100%;display:grid;grid-template-rows:auto auto 1fr;gap:14px;padding:clamp(20px,3vw,44px)}
.w-resto h4{font:400 clamp(34px,3.8vw,58px)/1 'DM Serif Display';margin:0}
.w-resto .rail{position:relative;height:190px;border-top:8px solid #8a8f94;overflow:hidden;background:linear-gradient(#3a2a22,transparent)}
.w-resto .tk{position:absolute;top:0;width:150px;padding:12px 12px 16px;background:#fffdf6;color:#222;font:400 12px/1.4 'Courier Prime';box-shadow:0 8px 14px rgba(0,0,0,.3);transition:transform 1.2s cubic-bezier(.2,.8,.2,1);clip-path:polygon(0 0,100% 0,100% 92%,92% 100%,84% 92%,76% 100%,68% 92%,60% 100%,52% 92%,44% 100%,36% 92%,28% 100%,20% 92%,12% 100%,4% 92%,0 100%)}
.w-resto .tk b{display:block;font-weight:700;font-size:13px;border-bottom:1px dashed #999;margin-bottom:6px;padding-bottom:4px}.w-resto .tk em{font-style:normal;background:#ffde59;padding:0 3px}
.w-resto .low{display:grid;grid-template-columns:1fr 1fr;gap:20px}
.w-resto .chalk{padding:18px 20px;background:#1d1714;border:6px solid #6b4a32;border-radius:4px}
.w-resto .chalk h5{font:400 22px 'DM Serif Display';margin:0 0 10px;color:#ffde59}
.w-resto .chalk .src>div{display:grid;grid-template-columns:120px 1fr 40px;gap:10px;align-items:center;margin:9px 0;font-size:14px}.w-resto .chalk .src i{display:block;height:12px;background:repeating-linear-gradient(90deg,#f6eadb 0 6px,transparent 6px 9px);transition:width .8s}
.w-resto .big b{display:block;font:400 64px/1 'DM Serif Display';color:#ffde59}
@media(max-width:800px){.w-resto .low{grid-template-columns:1fr}}`,
  mount(root, c) {
    root.insertAdjacentHTML('beforeend', `<div class="in"><h4>Tonight at Ember Kitchen</h4><div class="rail" aria-label="Incoming reservations"></div><div class="low"><div class="chalk"><h5>Covers by source</h5><div class="src"></div></div><div class="chalk big"><h5>Booked tonight</h5><b class="cov">0</b><span>covers · <span class="rev">$0</span> expected</span><p style="margin:14px 0 0;font-size:13px;color:#c9b8a3">Website bookings skip the 18% app fee.</p></div></div></div>`);
    const rail = $(root, '.rail'); const NAMES = ['Patel', 'Nguyen', 'O\'Brien', 'Garcia', 'Kim', 'Rossi', 'Haddad', 'Smith', 'Novak', 'Lopez'], SRC = ['Website', 'Website', 'Phone', 'Website', 'App', 'Walk-in'];
    let covers = 64, src = { Website: 31, App: 14, Phone: 11, 'Walk-in': 8 }, n = 0, x0 = 0;
    const add = () => { const s = SRC[n % SRC.length], p = 2 + (n * 3) % 5, nm = NAMES[n % NAMES.length], t = `${6 + (n % 4)}:${n % 2 ? '30' : '00'} pm`;
      const el = c.el('div', 'tk', `<b>${nm}, party of ${p}</b>${t}<br>via <em>${s}</em>${n % 3 === 0 ? '<br>note: anniversary' : ''}`); el.style.transform = `translateX(${rail.clientWidth + 20}px)`; rail.prepend(el);
      requestAnimationFrame(() => requestAnimationFrame(() => { [...rail.children].forEach((k, i) => { k.style.transform = `translateX(${10 + i * 162}px) rotate(${(i % 2 ? 1 : -1) * .8}deg)`; if (i > 8) k.remove(); }); }));
      covers += p; src[s] = (src[s] || 0) + p; n++; draw(); };
    const draw = () => { const tot = Object.values(src).reduce((a, b) => a + b, 0); $(root, '.src').innerHTML = Object.entries(src).map(([k, v]) => `<div><span>${k}</span><i style="width:${v / tot * 100}%"></i><b>${v}</b></div>`).join(''); c.tween($(root, '.cov'), covers, v => Math.round(v)); c.tween($(root, '.rev'), covers * 48); };
    for (let i = 0; i < 5; i++) add();
    const id = setInterval(() => { if (!document.hidden && rail.isConnected) add(); }, c.reduce ? 999999 : 2600);
    return { destroy() { clearInterval(id); } };
  }
};

const realty = {
  id: 'realty', biz: 'Harbor Realty', fonts: 'Manrope:wght@400;600;800|Playfair Display:ital,wght@1,600',
  css: `.w-realty{background:#0c1a2b;color:#e8eef6;font-family:Manrope,sans-serif}
.w-realty .in{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:16px;padding:clamp(20px,3vw,44px)}
.w-realty .map{position:relative;border-radius:16px;overflow:hidden;background:#11253b;min-height:420px}
.w-realty .map svg{position:absolute;inset:0;width:100%;height:100%}
.w-realty .side h4{font:italic 600 clamp(32px,3.4vw,50px)/1 'Playfair Display';margin:0 0 12px}
${ctlCss('realty', 'font:800 11px Manrope;letter-spacing:.16em;text-transform:uppercase;color:#7f95ad', 'padding:8px 12px;border-radius:8px;border:1px solid #29425e;background:transparent;color:#e8eef6;font:600 13px Manrope', 'background:#e8eef6;color:#0c1a2b')}
.w-realty table{width:100%;border-collapse:collapse;font-size:14px;margin-top:6px}.w-realty td,.w-realty th{padding:9px 6px;border-bottom:1px solid #1d3550;text-align:left}.w-realty th{font:800 11px Manrope;letter-spacing:.12em;text-transform:uppercase;color:#7f95ad}.w-realty td.r{text-align:right;font-weight:800;color:#ffc857}
.w-realty tr{transition:background .3s}.w-realty tr.hot{background:rgba(255,200,87,.1)}
@media(max-width:800px){.w-realty .in{grid-template-columns:1fr}}`,
  mount(root, c) {
    const L = [['14 Wharf St', 'Harbor', 42, 30, 40], ['9 Bay View Ct', 'Harbor', 31, 62, 28], ['220 Elm Ave', 'Uptown', 26, 45, 70], ['5 Cedar Ln', 'Uptown', 19, 20, 66], ['77 Mill Rd', 'Riverside', 23, 78, 58], ['3 Ferry Pl', 'Riverside', 12, 70, 20], ['41 Oak Hill', 'Uptown', 9, 35, 82]];
    root.insertAdjacentHTML('beforeend', `<div class="in"><div class="map" aria-hidden="true"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M0 0H38Q30 30 42 52T34 100H0z" fill="#16324f"/><path d="M0 70Q50 60 100 76" stroke="#1e3e60" stroke-width="1.2" fill="none"/><path d="M60 0Q55 50 70 100" stroke="#1e3e60" stroke-width="1" fill="none"/><path d="M38 40H100" stroke="#1e3e60" stroke-width=".8"/><g class="pins"></g></svg></div><div class="side"><h4>Which listings bring buyers?</h4><div class="ctrls"></div><table><thead><tr><th>Listing</th><th>Area</th><th style="text-align:right">Leads</th></tr></thead><tbody class="tbl"></tbody></table></div></div>`);
    const area = c.chips({ label: 'Neighborhood', options: [['All', 'All'], ['Harbor', 'Harbor'], ['Uptown', 'Uptown'], ['Riverside', 'Riverside']], value: 'All' });
    $(root, '.ctrls').append(area.el); area.on(draw);
    function draw() { const a = area.get(), rows = L.filter(l => a === 'All' || l[1] === a).sort((x, y) => y[2] - x[2]);
      $(root, '.tbl').innerHTML = rows.map((l, i) => `<tr class="${i === 0 ? 'hot' : ''}"><td>${l[0]}</td><td>${l[1]}</td><td class="r">${l[2]}</td></tr>`).join('');
      $(root, '.pins').innerHTML = L.map(l => { const on = a === 'All' || l[1] === a, r = 1.2 + l[2] / 14; return `<g opacity="${on ? 1 : .2}"><circle cx="${l[3]}" cy="${l[4]}" r="${r}" fill="#ffc857"><animate attributeName="r" values="${r};${r * 2.2};${r}" dur="${2 + l[2] % 3}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".35;0;.35" dur="${2 + l[2] % 3}s" repeatCount="indefinite"/></circle><circle cx="${l[3]}" cy="${l[4]}" r="${r * .7}" fill="#ffc857"/></g>`; }).join(''); }
    draw();
  }
};

/* ================= ADMIN AUTOMATION ================= */
const cpa = {
  id: 'cpa', biz: 'Ledgerline CPA', fonts: 'IBM Plex Mono:wght@400;600|IBM Plex Serif:wght@600',
  css: `.w-cpa{background:#f4f7ef;color:#1d2a20;font-family:'IBM Plex Mono',monospace}
.w-cpa .in{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4vw;padding:clamp(24px,4vw,60px) clamp(24px,4vw,60px) clamp(24px,4vw,60px) clamp(70px,7vw,110px);align-items:start}
.w-cpa h4{font:600 clamp(32px,3.6vw,54px)/1.02 'IBM Plex Serif';margin:0 0 16px}
${ctlCss('cpa', 'font:600 11px "IBM Plex Mono";letter-spacing:.12em;text-transform:uppercase;color:#5f7a62', 'padding:8px 12px;border:1px solid #9db39f;background:#fff;color:#1d2a20;font:400 13px "IBM Plex Mono"', 'background:#1d2a20;color:#f4f7ef')}
.w-cpa input[type=range]{accent-color:#2f7a4a}
.w-cpa .tot{margin-top:10px;padding:16px;border:2px solid #1d2a20;background:#fff}.w-cpa .tot b{display:block;font:600 52px/1 'IBM Plex Serif'}.w-cpa .tot small{color:#5f7a62}
.w-cpa .feed{background:#1d2a20;color:#b9f3c6;padding:16px;min-height:340px;font-size:13px;line-height:1.7;border-radius:4px;overflow:hidden}
.w-cpa .feed p{margin:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;animation:cpI .4s both}.w-cpa .feed span{color:#6fae7d}
@keyframes cpI{from{opacity:0;transform:translateY(6px)}}
@media(max-width:800px){.w-cpa .in{grid-template-columns:1fr}}`,
  mount(root, c) {
    const cv = c.canvas(root); const paint = () => { const { g, w, h } = cv; g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(80,140,95,.22)'; for (let y = 30; y < h; y += 28) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } g.strokeStyle = 'rgba(196,60,44,.5)'; g.lineWidth = 2; g.beginPath(); g.moveTo(56, 0); g.lineTo(56, h); g.stroke(); g.lineWidth = 1; }; new ResizeObserver(paint).observe(cv.c); paint();
    root.insertAdjacentHTML('beforeend', `<div class="in"><div><h4>Tax season, on autopilot.</h4><div class="ctrls"></div><div class="tot"><small>Hours back each year</small><b class="p">0</b><small class="det"></small></div></div><div class="feed" aria-live="off"></div></div>`);
    const cl = c.range({ label: 'Clients', min: 20, max: 600, step: 10, value: 180 });
    const jobs = c.chips({ label: 'Automate', options: [['docs', 'Document requests'], ['remind', 'Deadline reminders'], ['sign', 'E-sign engagement letters'], ['bill', 'Invoices and receipts']], value: ['docs', 'remind'], multi: true });
    [cl, jobs].forEach(x => { $(root, '.ctrls').append(x.el); x.on(calc); });
    function calc() { const per = { docs: .9, remind: .5, sign: .4, bill: .6 }, h = jobs.get().reduce((a, k) => a + per[k], 0) * cl.get(); c.tween($(root, '.p'), h, v => Math.round(v).toLocaleString()); $(root, '.det').textContent = `About ${Math.round(h / 40)} work weeks at the desk`; }
    const LINES = ['Sent organizer to {n}', 'Received W-2 from {n}, filed to /2026/{n}', 'Reminder: {n}, estimated payment due Jan 15', 'Engagement letter signed by {n}', 'Invoice #{i} paid by {n}', 'Missing 1099-INT, nudged {n}'], N = ['Alvarez', 'Chen LLC', 'Okafor', 'Brightwater Inc', 'Murphy', 'Singh', 'Dubois', 'Park Family Trust'];
    const feed = $(root, '.feed'); let k = 0;
    const tick = () => { const s = LINES[k % LINES.length].replace(/\{n\}/g, N[(k * 3) % N.length]).replace('{i}', 1040 + k); const tm = new Date(); feed.insertAdjacentHTML('beforeend', `<p><span>${tm.toTimeString().slice(0, 8)}</span> ✓ ${s}</p>`); if (feed.children.length > 16) feed.firstElementChild.remove(); k++; };
    for (let i = 0; i < 8; i++) tick(); const id = setInterval(() => { if (feed.isConnected) tick(); }, c.reduce ? 999999 : 1400);
    calc(); return { destroy() { clearInterval(id); } };
  }
};

const law = {
  id: 'law', biz: 'Barrow & Lane Law', fonts: 'Libre Baskerville:ital,wght@0,400;0,700;1,400',
  css: `.w-law{background:#fbf3c2;color:#1f1d17;font-family:'Libre Baskerville',serif}
.w-law .in{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:4vw;padding:clamp(24px,4vw,60px) clamp(24px,4vw,60px) clamp(24px,4vw,60px) clamp(80px,8vw,120px);align-items:center}
.w-law h4{font:400 clamp(32px,3.6vw,54px)/1.08 'Libre Baskerville';margin:0 0 14px}.w-law h4 i{color:#8c1c13}
${ctlCss('law', 'font:700 11px "Libre Baskerville";letter-spacing:.14em;text-transform:uppercase;color:#6b5f3a', 'padding:8px 12px;border:1px solid #1f1d17;background:transparent;color:#1f1d17;font:400 13px "Libre Baskerville"', 'background:#1f1d17;color:#fbf3c2')}
.w-law input[type=range]{accent-color:#8c1c13}
.w-law .flow svg{width:100%;height:auto}
.w-law .node rect{fill:#fffdf0;stroke:#1f1d17;stroke-width:1.5;transition:fill .4s}.w-law .node.on rect{fill:#1f1d17}.w-law .node text{font:400 13px 'Libre Baskerville';fill:#1f1d17;transition:fill .4s}.w-law .node.on text{fill:#fbf3c2}
.w-law .tot{margin-top:14px;font-size:15px}.w-law .tot b{font:700 46px/1 'Libre Baskerville';color:#8c1c13;display:block}
@media(max-width:800px){.w-law .in{grid-template-columns:1fr}}`,
  mount(root, c) {
    const cv = c.canvas(root); const paint = () => { const { g, w, h } = cv; g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(70,110,170,.28)'; for (let y = 40; y < h; y += 30) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); } g.strokeStyle = 'rgba(200,40,40,.55)'; g.beginPath(); g.moveTo(64, 0); g.lineTo(64, h); g.moveTo(68, 0); g.lineTo(68, h); g.stroke(); }; new ResizeObserver(paint).observe(cv.c); paint();
    const NODES = ['Website inquiry', 'Conflict check', 'Fee agreement sent', 'Signed and paid', 'Consult booked', 'Matter opened'];
    root.insertAdjacentHTML('beforeend', `<div class="in"><div><h4>From inquiry to <i>retained</i>, before lunch.</h4><div class="ctrls"></div><div class="tot"><b class="p">0</b>paralegal hours saved a month</div></div><div class="flow" aria-hidden="true"><svg viewBox="0 0 420 380">${NODES.map((n, i) => { const x = i % 2 ? 230 : 20, y = 20 + i * 58; return `<g class="node" data-i="${i}"><rect x="${x}" y="${y}" width="170" height="40" rx="3"/><text x="${x + 85}" y="${y + 25}" text-anchor="middle">${n}</text></g>${i < 5 ? `<path d="M${x + (i % 2 ? 0 : 170)} ${y + 20}C${i % 2 ? x - 30 : x + 200} ${y + 20},${i % 2 ? 200 : 220} ${y + 78},${i % 2 ? 190 : 230} ${y + 78}" fill="none" stroke="#8c1c13" stroke-width="1.5" stroke-dasharray="4 4"/>` : ''}`; }).join('')}</svg></div></div>`);
    const q = c.range({ label: 'New inquiries a week', min: 2, max: 60, value: 14 });
    const pa = c.chips({ label: 'Practice', options: [['fam', 'Family'], ['pi', 'Injury'], ['est', 'Estate'], ['biz', 'Business']], value: 'est' });
    [q, pa].forEach(x => { $(root, '.ctrls').append(x.el); x.on(calc); });
    function calc() { c.tween($(root, '.p'), q.get() * 4.3 * { fam: .9, pi: 1.1, est: .8, biz: 1 }[pa.get()], v => Math.round(v)); }
    let step = 0; c.loop(t => { const s = Math.floor(t / .9) % (NODES.length + 2); if (s !== step) { step = s; root.querySelectorAll('.node').forEach((n, i) => n.classList.toggle('on', i < s)); } });
    calc();
  }
};

const property = {
  id: 'property', biz: 'Keystone Property', fonts: 'Space Grotesk:wght@400;700',
  css: `.w-property{background:#0f1115;color:#eef0f3;font-family:'Space Grotesk',sans-serif}
.w-property .in{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4vw;padding:clamp(24px,4vw,60px);align-items:center}
.w-property .bld{display:grid;gap:5px;padding:16px;background:#1b1f27;border:1px solid #2a303b;align-content:end;max-height:min(560px,72vh);overflow:hidden}
.w-property .bld i{aspect-ratio:1/1.3;background:#232833;transition:background .5s,box-shadow .5s}
.w-property .bld i.on{background:#ffd27a;box-shadow:0 0 14px rgba(255,210,122,.55)}
.w-property h4{font:700 clamp(32px,3.6vw,56px)/1 'Space Grotesk';margin:0 0 14px;letter-spacing:-.02em}
${ctlCss('property', 'font:700 11px "Space Grotesk";letter-spacing:.16em;text-transform:uppercase;color:#8b93a1', 'padding:9px 13px;border-radius:10px;border:1px solid #2f3643;background:#171a21;color:#eef0f3;font:500 13.5px "Space Grotesk"', 'background:#ffd27a;color:#0f1115;border-color:#ffd27a')}
.w-property input[type=range]{accent-color:#ffd27a}
.w-property .tot{display:flex;gap:24px;flex-wrap:wrap;margin-top:8px}.w-property .tot b{display:block;font:700 46px/1 'Space Grotesk';color:#ffd27a}.w-property .tot small{color:#8b93a1}
@media(max-width:800px){.w-property .in{grid-template-columns:1fr}}`,
  mount(root, c) {
    root.insertAdjacentHTML('beforeend', `<div class="in"><div class="bld" aria-hidden="true"></div><div><h4>Every unit handled.<br>Nobody chasing.</h4><div class="ctrls"></div><div class="tot"><div><b class="p">0</b><small>hours back a month</small></div><div><b class="p2">0</b><small>late payments chased by hand</small></div></div></div></div>`);
    const u = c.range({ label: 'Units you manage', min: 8, max: 240, step: 8, value: 64 });
    const t = c.chips({ label: 'Put on autopilot', options: [['rent', 'Rent reminders'], ['maint', 'Maintenance triage'], ['renew', 'Lease renewals'], ['show', 'Showing scheduling']], value: ['rent', 'maint'], multi: true });
    [u, t].forEach(x => { $(root, '.ctrls').append(x.el); x.on(calc); });
    const bld = $(root, '.bld');
    function calc() { const n = u.get(), cols = n > 120 ? 12 : n > 48 ? 8 : 6; bld.style.gridTemplateColumns = `repeat(${cols},1fr)`;
      if (bld.children.length !== n) bld.innerHTML = '<i></i>'.repeat(n);
      const k = t.get().length / 4; [...bld.children].forEach((w, i) => w.classList.toggle('on', ((i * 7) % 11) / 11 < k));
      const per = { rent: .12, maint: .2, renew: .08, show: .15 }; c.tween($(root, '.p'), t.get().reduce((a, x) => a + per[x], 0) * n, v => Math.round(v)); c.tween($(root, '.p2'), t.get().includes('rent') ? 0 : Math.round(n * .08), v => Math.round(v)); }
    calc();
  }
};

/* ================= LEAD QUALIFIER ================= */
function qualifier(cfg) {
  return {
    id: cfg.id, biz: cfg.biz, fonts: cfg.fonts, css: cfg.css,
    mount(root, c) {
      cfg.scene && cfg.scene(root, c);
      root.insertAdjacentHTML('beforeend', `<div class="in"><div class="intro">${cfg.intro}</div><div class="card"><div class="qs"></div><div class="fit"><div class="fbar"><i></i></div><p class="verdict" aria-live="polite"></p></div></div></div>`);
      const qs = $(root, '.qs'), ans = {};
      const ctls = cfg.q.map(q => { const x = c.chips({ label: q.l, options: q.o.map(o => [o[0], o[1]]), value: null }); qs.append(x.el); x.on(() => { ans[q.k] = q.o.find(o => o[0] === x.get()); calc(); }); return x; });
      function calc() { const got = Object.values(ans), score = got.reduce((a, o) => a + o[2], 0) / cfg.q.length, done = got.length === cfg.q.length;
        $(root, '.fbar i').style.width = (got.length ? Math.max(8, score) : 0) + '%';
        $(root, '.fbar').style.setProperty('--h', (got.length ? Math.max(8, score) : 0) + '%');
        $(root, '.verdict').innerHTML = !got.length ? cfg.idle : !done ? `${cfg.q.length - got.length} more to go…` : cfg.verdict(score, ans);
        root.classList.toggle('good', done && score >= 70); if (done) c.tryIt('Lead qualifier'); }
      calc();
    }
  };
}

const venue = qualifier({
  id: 'venue', biz: 'Willowmere Estate', fonts: 'Pinyon Script|Cormorant Garamond:ital,wght@0,500;1,500',
  intro: `<h4>Your day,<br><span>at Willowmere</span></h4><p>Three quick questions and we'll tell you honestly whether we're the right fit.</p>`,
  idle: 'Answer above to see your fit.',
  q: [{ k: 'g', l: 'Guests', o: [['a', 'Under 60', 60], ['b', '60 to 150', 100], ['c', '150 to 220', 90], ['d', '220+', 20]] }, { k: 's', l: 'Season', o: [['a', 'Spring', 90], ['b', 'Summer', 80], ['c', 'Fall', 100], ['d', 'Winter', 70]] }, { k: 'b', l: 'Venue budget', o: [['a', 'Under $8k', 30], ['b', '$8k to $15k', 90], ['c', '$15k+', 100]] }],
  verdict: (s, a) => s >= 70 ? `<b>A lovely fit.</b> ${a.s[1]} dates for ${a.g[1].toLowerCase()} guests are open. We'll send available Saturdays and a tour invitation.` : `<b>Maybe not us, and that's okay.</b> We'll send two venues nearby that suit ${a.g[1].toLowerCase()} guests better.`,
  css: `.w-venue{background:#f3ece4;color:#4a3b34;font-family:'Cormorant Garamond',serif}
.w-venue .in{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:4vw;padding:clamp(24px,4vw,60px);align-items:center}
.w-venue h4{font:500 clamp(40px,4.6vw,72px)/1 'Cormorant Garamond';margin:0 0 10px}.w-venue h4 span{font:400 1.1em 'Pinyon Script';color:#9c6b5a}
.w-venue .intro p{font-size:20px}
.w-venue .card{background:#fffaf4;padding:clamp(24px,3vw,40px);border:1px solid #d9c5b4;outline:1px solid #d9c5b4;outline-offset:-10px;box-shadow:0 30px 60px rgba(74,59,52,.15)}
.w-venue .ctl{margin-bottom:18px}.w-venue .ctl-l{display:block;font:italic 500 22px 'Cormorant Garamond';margin-bottom:8px;color:#9c6b5a}
.w-venue .opts{display:flex;flex-wrap:wrap;gap:6px}.w-venue .opts button{padding:8px 14px;border:1px solid #d9c5b4;background:transparent;color:#4a3b34;font:500 17px 'Cormorant Garamond';cursor:pointer;border-radius:999px}.w-venue .opts button[aria-pressed=true]{background:#4a3b34;color:#fffaf4}
.w-venue .fbar{height:6px;background:#efe3d6;border-radius:9px;overflow:hidden}.w-venue .fbar i{display:block;height:100%;width:0;background:#9c6b5a;transition:width .7s cubic-bezier(.2,.8,.2,1)}
.w-venue .verdict{font-size:19px;margin:12px 0 0;min-height:3em}.w-venue .verdict b{font-style:italic}
@media(max-width:800px){.w-venue .in{grid-template-columns:1fr}}`,
  scene(root, c) { const cv = c.canvas(root); const P = Array.from({ length: 24 }, () => ({ x: Math.random(), y: Math.random(), r: 4 + Math.random() * 6, s: .01 + Math.random() * .02, a: Math.random() * 6 }));
    c.loop((t, dt) => { const { g, w, h } = cv; g.clearRect(0, 0, w, h); P.forEach(p => { p.y += p.s * dt * 2; p.a += dt; if (p.y > 1.05) { p.y = -.05; p.x = Math.random(); } g.save(); g.translate((p.x + Math.sin(t * .5 + p.r) * .03) * w, p.y * h); g.rotate(p.a); g.fillStyle = 'rgba(214,160,150,.55)'; g.beginPath(); g.ellipse(0, 0, p.r, p.r * .55, 0, 0, 7); g.fill(); g.restore(); }); }); }
});

const cater = qualifier({
  id: 'cater', biz: 'Saffron Table', fonts: 'Fraunces:opsz,wght@9..144,600|Karla:wght@400;700',
  intro: `<h4>Feeding a crowd?</h4><p>Tell us the occasion and we'll say if we're your caterer, with a per-guest price.</p>`,
  idle: 'Your plate fills as you answer.',
  q: [{ k: 'e', l: 'Occasion', o: [['a', 'Wedding', 100], ['b', 'Corporate', 90], ['c', 'Birthday', 80], ['d', 'Drop-off lunch', 50]] }, { k: 'g', l: 'Guests', o: [['a', 'Under 25', 40], ['b', '25 to 100', 100], ['c', '100 to 250', 90], ['d', '250+', 60]] }, { k: 'd', l: 'Style', o: [['a', 'Plated', 100], ['b', 'Family style', 95], ['c', 'Buffet', 80], ['d', 'Food stations', 90]] }],
  verdict: (s, a) => { const pp = { a: 85, b: 62, c: 48, d: 28 }[a.e[0]] + { a: 18, b: 10, c: 0, d: 8 }[a.d[0]]; return s >= 70 ? `<b>Right up our alley.</b> ${a.d[1]} for a ${a.e[1].toLowerCase()} runs about $${pp} a guest. A tasting invite is on its way.` : `<b>Probably a better fit elsewhere.</b> For ${a.e[1].toLowerCase()}s that size, we'll point you to a partner kitchen.`; },
  css: `.w-cater{background:#1e3a34;color:#f4ecdf;font-family:Karla,sans-serif}
.w-cater .in{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:4vw;padding:clamp(24px,4vw,60px);align-items:center}
.w-cater h4{font:600 clamp(38px,4.4vw,68px)/1 Fraunces,serif;margin:0 0 12px;color:#f2b84b}
.w-cater .card{display:grid;grid-template-columns:1fr auto;gap:24px;align-items:center;background:#f4ecdf;color:#1e3a34;padding:clamp(22px,3vw,36px);border-radius:24px}
.w-cater .ctl{margin-bottom:14px}.w-cater .ctl-l{display:block;font:700 11px Karla;letter-spacing:.16em;text-transform:uppercase;color:#a4602a;margin-bottom:8px}
.w-cater .opts{display:flex;flex-wrap:wrap;gap:6px}.w-cater .opts button{padding:8px 12px;border-radius:10px;border:2px solid #d8c9b2;background:#fff;font:700 14px Karla;color:#1e3a34;cursor:pointer}.w-cater .opts button[aria-pressed=true]{border-color:#1e3a34;background:#1e3a34;color:#f4ecdf}
.w-cater .fit{width:200px;text-align:center}
.w-cater .fbar{position:relative;width:180px;aspect-ratio:1;border-radius:50%;background:#fff;box-shadow:inset 0 0 0 12px #efe5d4,0 14px 30px rgba(0,0,0,.18);overflow:hidden;margin:0 auto}
.w-cater .fbar i{position:absolute;left:0;bottom:0;width:100%!important;height:var(--h,0%);background:radial-gradient(circle at 30% 30%,#f2b84b 0 14%,transparent 15%),radial-gradient(circle at 65% 55%,#7aa35b 0 16%,transparent 17%),radial-gradient(circle at 40% 72%,#c4552d 0 13%,transparent 14%),#f7e3b8;transition:height .7s}
.w-cater .verdict{font-size:15px;margin:12px 0 0}
@media(max-width:900px){.w-cater .in,.w-cater .card{grid-template-columns:1fr}.w-cater .fit{width:auto}}`,
  scene(root, c) { const cv = c.canvas(root); const paint = () => { const { g, w, h } = cv; g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(242,184,75,.12)'; g.lineWidth = 1; for (let i = 0; i < 18; i++) { g.beginPath(); g.arc(w * .85, h * .2, 40 + i * 34, 0, 7); g.stroke(); } }; new ResizeObserver(paint).observe(cv.c); paint(); }
});

const supper = qualifier({
  id: 'supper', biz: 'The Gilded Spoon', fonts: 'Poiret One|Josefin Sans:wght@300;600',
  intro: `<h4>The Gilded Spoon</h4><p class="dc">Twelve seats. One seating. Tell us about your evening.</p>`,
  idle: 'The candle burns brighter the better the fit.',
  q: [{ k: 'p', l: 'Party', o: [['a', 'Two', 100], ['b', 'Four', 90], ['c', 'Six', 70], ['d', 'Eight+', 30]] }, { k: 'o', l: 'Occasion', o: [['a', 'Anniversary', 100], ['b', 'Birthday', 90], ['c', 'Business', 70], ['d', 'Just because', 85]] }, { k: 'd', l: 'Diet', o: [['a', 'Anything goes', 100], ['b', 'Vegetarian', 90], ['c', 'Allergies', 75]] }],
  verdict: (s, a) => s >= 70 ? `<b>We'd be honored.</b> We'll hold the chef's counter for a party of ${a.p[1].toLowerCase()} and call to confirm the menu.` : `<b>Our room may be too intimate.</b> For larger parties we'll suggest our sister restaurant's private room.`,
  css: `.w-supper{background:#0b0a09;color:#e9dcc0;font-family:'Josefin Sans',sans-serif}
.w-supper .in{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:4vw;padding:clamp(24px,4vw,60px);align-items:center}
.w-supper h4{font:400 clamp(42px,5vw,82px)/1 'Poiret One';margin:0 0 10px;letter-spacing:.06em;color:#d4af6a}
.w-supper .dc{font:300 18px 'Josefin Sans';letter-spacing:.08em}
.w-supper .card{position:relative;padding:clamp(24px,3vw,40px);border:1px solid #d4af6a;background:rgba(11,10,9,.7)}
.w-supper .card::before,.w-supper .card::after{content:"";position:absolute;width:40px;height:40px;border:1px solid #d4af6a}
.w-supper .card::before{top:8px;left:8px;border-right:0;border-bottom:0}.w-supper .card::after{bottom:8px;right:8px;border-left:0;border-top:0}
.w-supper .ctl{margin-bottom:18px}.w-supper .ctl-l{display:block;font:600 11px 'Josefin Sans';letter-spacing:.3em;text-transform:uppercase;color:#d4af6a;margin-bottom:10px}
.w-supper .opts{display:flex;flex-wrap:wrap;gap:6px}.w-supper .opts button{padding:9px 14px;border:1px solid rgba(212,175,106,.45);background:transparent;color:#e9dcc0;font:300 15px 'Josefin Sans';letter-spacing:.06em;cursor:pointer}.w-supper .opts button[aria-pressed=true]{background:#d4af6a;color:#0b0a09}
.w-supper .fbar{height:1px;background:rgba(212,175,106,.3)}.w-supper .fbar i{display:block;height:3px;margin-top:-1px;width:0;background:#d4af6a;box-shadow:0 0 14px #d4af6a;transition:width .8s}
.w-supper .verdict{margin:14px 0 0;font-size:16px;min-height:3em}.w-supper .verdict b{font-weight:600;color:#d4af6a}
@media(max-width:800px){.w-supper .in{grid-template-columns:1fr}}`,
  scene(root, c) { const cv = c.canvas(root);
    c.loop(t => { const { g, w, h } = cv; g.clearRect(0, 0, w, h); const good = root.classList.contains('good'); const pos = [[.12, .82], [.3, .9], [.5, .86], [.72, .9], [.9, .8]];
      pos.forEach(([x, y], i) => { const f = 1 + Math.sin(t * 9 + i * 2) * .06 + Math.sin(t * 5.3 + i) * .05, r = (good ? 190 : 110) * f; const gx = x * w, gy = y * h; const gr = g.createRadialGradient(gx, gy, 0, gx, gy, r); gr.addColorStop(0, 'rgba(255,190,110,.32)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); g.fillStyle = '#e9dcc0'; g.fillRect(gx - 4, gy, 8, 40); g.fillStyle = '#ffd59a'; g.beginPath(); g.ellipse(gx, gy - 7 * f, 3.5, 8 * f, 0, 0, 7); g.fill(); });
      g.strokeStyle = 'rgba(212,175,106,.08)'; for (let i = 0; i < 12; i++) { g.beginPath(); g.moveTo(w / 2, 0); g.lineTo(w / 2 + (i - 5.5) * w * .12, h); g.stroke(); } }); }
});

export const C = { skin, brew, sauce, gym, resto, realty, cpa, law, property, venue, cater, supper };
