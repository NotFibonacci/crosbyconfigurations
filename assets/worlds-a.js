// Worlds for: quote builder, savings calculator, website reskin.
const $ = (r, s) => r.querySelector(s);
// each business's own header: its logo (inline SVG, outlined from the brand's own typeface) and a few nav words that drop away on phones
const hd = (logo, nav = '', cls = '') => `<header class="hd${cls ? ' ' + cls : ''}" data-hd><span class="lg" data-logo>${logo}</span>${nav ? `<nav aria-hidden="true">${nav}</nav>` : ''}</header>`;
const hdCss = (id, x = '') => `.w-${id}>.hd{position:relative;z-index:3;display:flex;align-items:center;gap:clamp(12px,2vw,26px);width:100%;padding:clamp(14px,1.8vw,22px) clamp(18px,3.4vw,52px) 0;${x}}.w-${id}>.hd .lg{display:block;margin-right:auto;line-height:0;min-width:0}.w-${id}>.hd .lg svg{display:block;height:var(--lg,40px);width:auto;max-width:100%}.w-${id}>.hd nav{display:flex;align-items:center;gap:clamp(14px,2vw,26px);white-space:nowrap}@media(max-width:700px){.w-${id}>.hd nav .x{display:none}.w-${id}>.hd .lg svg{height:var(--lgm,34px)}}`;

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

const LG_millwork = /*logo:millwork*/'<svg viewBox="0 0 186.4 62" role="img" aria-label="Oak and Iron Millwork"><path d="M3 60V21A18 18 0 0 1 39 21V60Z" fill="none" stroke="#c8a46a" stroke-width="1.5"/><path d="M7 56.5V21.5A14 14 0 0 1 35 21.5V56.5Z" fill="none" stroke="#c8a46a" stroke-width=".7"/><path d="M3 60H39" stroke="#c8a46a" stroke-width="2.4"/><path d="M18.3 46.5q-2.5 0-4.4-1q-2-1-3.3-2.6q-1.3-1.7-1.8-3.8q-.4-2.1 0-4.2q.5-2.2 1.8-3.9q1.4-1.7 3.3-2.6q1.9-1 4-1q1 0 2 .2q.7.2 1.3.6q.7-.8 1.2-1.5q.9-1.4.9-2.6q0-.8-.3-1.2q-.3-.4-.7-.7q-.4-.2-.7-.6q-.3-.3-.3-1q0-.8.5-1.3q.4-.5 1.2-.5q1.1 0 1.7.9q.5.9.5 2.3q0 1.8-.9 3.5q-.9 1.8-2.4 3.4q-1.5 1.7-3.4 3.3q-1.9 1.6-3.9 3.1q-1.3 1-2.6 2q0 .4.2.8q.4 2 1.6 3.4q1.1 1.4 2.6 2.2q1.6.7 3.4.7q2.3 0 4.2-1.2q2-1.3 3.2-3.7q1-1.8 1.3-4.2q-.5-.2-1-.5q-1.2-.7-2.4-1.2q-1.1-.4-2.1-.4q-.6 0-1 .2q-.3.2-.3.6q0 .4.3.7l.4.7q.2.4.2.8q0 .3-.3.7q-.2.4-.9.4q-.5 0-.9-.3q-.4-.3-.4-1.2q0-1.1.7-2.2q.8-1 2-1.7q1.2-.7 2.5-.7q1.1 0 2.2.5q1.2.4 2.3 1q1.2.6 2.2 1.1q1 .4 1.9.4q.6 0 .9-.2q.3-.2.3-.5q0-.4-.3-.6q-.2-.3-.5-.7q-.3-.3-.3-.8q0-.5.3-.8q.4-.3 1-.3q.5 0 .9.3q.4.3.4 1.2q0 1-.7 2.1q-.6 1.1-1.7 1.8q-1 .7-2.2.7q-1.1 0-2.2-.5q-.3-.1-.6-.2q-.4 3-1.6 5.1q-1.5 2.9-3.9 4.3q-2.4 1.4-5.4 1.4m.3-15.6q-.5-1.4-1.3-1.8q-.8-.5-1.5-.5q-1 0-1.8.7q-.7.7-1.2 1.8q-.5 1.1-.8 2.5q-.2 1.5-.1 2.8q.6-.5 1.3-1.1q1.7-1.3 3.5-2.8q.9-.8 1.9-1.6" fill="#c8a46a"/><path d="M54.5 22.6q0-1.1.5-2q.5-.9 1.3-1.4q.8-.5 1.9-.5q1.1 0 1.9.5q.9.5 1.3 1.4q.5.9.5 2q0 1.1-.5 2q-.4.8-1.3 1.3q-.8.5-1.9.5q-1.1 0-1.9-.5q-.8-.5-1.3-1.3q-.5-.9-.5-2m-1.9 0q0 1.2.4 2.2q.4 1.1 1.2 1.8q.7.8 1.8 1.2q1 .4 2.2.4q1.3 0 2.3-.4q1-.4 1.8-1.2q.7-.7 1.1-1.8q.5-1 .5-2.2q0-1.2-.5-2.3q-.4-1-1.1-1.7q-.8-.8-1.8-1.2q-1.1-.5-2.3-.5q-1.2 0-2.2.5q-1 .4-1.8 1.2q-.8.7-1.2 1.7q-.4 1.1-.4 2.3m19.4 2.6h4l1.2 2.8h2.1l-5.3-11.5l-5.3 11.5h2l1.3-2.8m.5-1.5l1.5-3.5l1.5 3.5h-3m14.6-6.5h-1.9v10.8h1.9v-5.1l4.2 5.1h2.2l-4.8-5.8l4.6-5h-2.2l-4 4.5v-4.5m23.7 4.7q-.4.2-.8.4q-.5.3-.9.7q-.4.4-.7.9q-.3.5-.3 1.2q0 1 .6 1.7q.5.6 1.3 1q.8.4 1.8.4q1 0 1.9-.4q.8-.4 1.5-.9l1 1.1h2l-1.9-2.1q.3-.2.6-.6q.6-.7 1.2-1.5l-1.2-.9q-.5.8-1.1 1.5q-.2.2-.4.5l-2.4-2.7q.4-.2.7-.5q.5-.3.8-.7q.3-.3.5-.7q.1-.4.1-.9q0-.6-.3-1.2q-.3-.5-.9-.9q-.7-.4-1.6-.4q-.9 0-1.5.4q-.7.3-1 .9q-.4.5-.4 1.3q0 .5.3 1q.2.5.6.9q.3.3.5.5m.9 1.1l2.6 2.8q-.5.4-1 .6q-.7.3-1.4.3q-.6 0-1-.2q-.5-.2-.7-.6q-.3-.4-.3-.9q0-.5.3-.9q.3-.4.7-.7q.4-.2.8-.4m.5-1.8q-.4-.4-.7-.7q-.4-.5-.4-1q0-.5.3-.8q.3-.4.9-.4q.4 0 .7.2q.2.2.4.4q.1.3.1.6q0 .5-.4 1q-.4.4-.9.7m23.3-4h-1.9v10.8h1.9v-10.8m10.4 0h-3.4v10.8h1.9v-4.1h1.1l2.7 4.1h2.2l-3-4.3q.3-.1.5-.2q.9-.4 1.4-1.2q.5-.8.5-1.8q0-1-.5-1.8q-.5-.7-1.4-1.1q-.8-.4-2-.4m-.1 5.2h-1.4v-3.7h1.4q.6 0 1.1.2q.5.3.7.7q.3.4.3 1q0 .5-.3.9q-.2.5-.7.7q-.5.2-1.1.2m11.9.2q0-1.1.5-2q.5-.9 1.3-1.4q.8-.5 1.9-.5q1.1 0 1.9.5q.9.5 1.3 1.4q.5.9.5 2q0 1.1-.5 2q-.4.8-1.3 1.3q-.8.5-1.9.5q-1.1 0-1.9-.5q-.8-.5-1.3-1.3q-.5-.9-.5-2m-1.9 0q0 1.2.4 2.2q.4 1.1 1.2 1.8q.7.8 1.8 1.2q1 .4 2.2.4q1.3 0 2.3-.4q1-.4 1.8-1.2q.7-.7 1.1-1.8q.5-1 .5-2.2q0-1.2-.5-2.3q-.4-1-1.1-1.7q-.8-.8-1.8-1.2q-1.1-.5-2.3-.5q-1.2 0-2.2.5q-1 .4-1.8 1.2q-.8.7-1.2 1.7q-.4 1.1-.4 2.3m27.4-5.4h-1.8v7.2l-7.9-7.8v11.4h1.8v-7.3l7.9 7.8v-11.3" fill="#f3e6cf"/><path d="M52 36H184.4" stroke="#c8a46a" stroke-width=".8"/><path d="M85.2 48l.5-4l1.9 3.5l1.9-3.5l.4 4h.7l-.7-6.2l-2.3 4.3l-2.4-4.3l-.7 6.2h.7m11.2-5.9h-.7v5.9h.7v-5.9m6.1 0h-.7v5.9h3v-.7h-2.3v-5.2m7.8 0h-.7v5.9h3v-.7h-2.3v-5.2m13 0l-1.5 4.3l-1.8-4.6l-1.7 4.6l-1.5-4.3h-.8l2.3 6.2l1.7-4.6l1.8 4.6l2.3-6.2h-.8m5.9 3q0-.7.3-1.2q.3-.5.8-.8q.5-.3 1.1-.3q.7 0 1.2.3q.5.3.8.8q.3.5.3 1.2q0 .6-.3 1.1q-.3.6-.8.9q-.5.3-1.2.3q-.6 0-1.1-.3q-.5-.3-.8-.9q-.3-.5-.3-1.1m-.8 0q0 .6.3 1.2q.2.5.6.9q.4.4.9.7q.6.2 1.2.2q.7 0 1.2-.2q.6-.3 1-.7q.4-.4.6-.9q.2-.6.2-1.2q0-.7-.2-1.2q-.2-.6-.6-1q-.4-.4-1-.6q-.5-.3-1.2-.3q-.6 0-1.2.3q-.5.2-.9.6q-.4.4-.6 1q-.3.5-.3 1.2m12.6-3h-1.6v5.9h.8v-2.4h.7l1.6 2.4h.9l-1.8-2.4q.3-.1.5-.2q.4-.2.7-.6q.2-.4.2-.9q0-.6-.2-1q-.3-.4-.7-.6q-.5-.2-1.1-.2m0 2.9h-.8v-2.2h.8q.4 0 .7.1q.3.1.5.4q.1.2.1.6q0 .3-.1.6q-.2.2-.5.4q-.3.1-.7.1m7.9-2.9h-.7v5.9h.7v-2.9l2.4 2.9h.9l-2.7-3.1l2.6-2.8h-.9l-2.3 2.5v-2.5" fill="#c8a46a"/></svg>'/*/logo*/;
const millwork = {
  id: 'millwork', biz: 'Oak & Iron Millwork', fonts: 'Cormorant Garamond:ital,wght@0,500;1,400;1,600|Jost:wght@400;500',
  css: `.w-millwork{background:#1f150e;color:#efe3cf;font-family:Jost,sans-serif}
.w-millwork .in{position:relative;z-index:1;width:100%;display:grid;grid-template-rows:auto 1fr auto;padding:clamp(16px,2.4vw,34px) clamp(24px,3.6vw,56px) clamp(24px,3.6vw,56px);gap:18px}
.w-millwork .in>header{display:flex;justify-content:space-between;align-items:baseline;gap:20px;flex-wrap:wrap}
.w-millwork h4{font:italic 400 clamp(40px,5vw,78px)/.95 'Cormorant Garamond',serif;margin:0;color:#f3e6cf}
.w-millwork h4 em{color:#c8a46a}
.w-millwork .plaque{padding:14px 22px;border:1px solid #c8a46a;background:linear-gradient(135deg,#d9b77d,#a37d43 55%,#d9b77d);color:#2a1a0c;text-align:center;box-shadow:inset 0 0 0 4px rgba(255,255,255,.18),0 10px 30px rgba(0,0,0,.4)}
.w-millwork .plaque small{display:block;font:500 10px Jost;letter-spacing:.3em;text-transform:uppercase}
.w-millwork .plaque b{display:block;font:600 44px/1.08 'Cormorant Garamond';font-variant-numeric:lining-nums;margin:2px 0}
.w-millwork svg.elev{width:100%;height:min(310px,36vh);min-height:230px;align-self:center}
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
@media(max-width:900px){.w-millwork .row{grid-template-columns:1fr 1fr}}
${hdCss('millwork', '--lg:46px;--lgm:44px;padding-bottom:14px;border-bottom:1px solid rgba(200,164,106,.22)')}
.w-millwork>.hd nav span{font:500 10.5px Jost;letter-spacing:.26em;text-transform:uppercase;color:#c8a46a}
@media(max-width:600px){.w-millwork .in{display:flex;flex-direction:column;gap:18px;padding:16px 18px 20px}.w-millwork svg.elev{order:-1;height:250px;min-height:0}.w-millwork .in>header{flex-direction:column;align-items:stretch;gap:14px}.w-millwork h4{font-size:40px}.w-millwork .plaque b{font-size:40px}.w-millwork .row{grid-template-columns:1fr;gap:20px}}`,
  mount(root, c) {
    const cv = c.canvas(root);
    const grain = () => { const { g, w, h } = cv; const R = c.rand(3); g.clearRect(0, 0, w, h); for (let y = 0; y < h; y += 3) { g.strokeStyle = `rgba(${R() > .5 ? '60,38,22' : '18,11,6'},${.25 + R() * .3})`; g.lineWidth = 1 + R() * 2; g.beginPath(); for (let x = 0; x <= w; x += 20) g.lineTo(x, y + Math.sin(x * .004 + y * .02) * 6 + Math.sin(x * .013) * 2); g.stroke(); } };
    new ResizeObserver(grain).observe(cv.c); grain();
    root.insertAdjacentHTML('beforeend', hd(LG_millwork, '<span class="x">Built-ins</span><span class="x">Libraries</span><span class="x">Kitchens</span>') + `<div class="in"><header><h4>Built-ins, <em>drawn</em><br>to your wall.</h4><div class="plaque"><small>Estimated</small><b class="p">$0</b><small class="det"></small></div></header><svg class="elev" viewBox="0 0 1000 340" aria-hidden="true"></svg><div class="row"></div></div>`);
    const row = $(root, '.row');
    const ft = c.range({ label: 'Linear feet', min: 4, max: 30, value: 12, out: v => v + ' ft' });
    const sp_ = c.chips({ label: 'Wood', options: [['oak', 'White oak'], ['walnut', 'Walnut'], ['maple', 'Maple'], ['paint', 'Painted']], value: 'oak', cls: 'wd' }), sp = sp_;
    const door = c.chips({ label: 'Doors', options: [['shaker', 'Shaker'], ['slab', 'Slab'], ['glass', 'Glass']], value: 'shaker' });
    const inst = c.toggle({ label: 'Delivered and installed', checked: true });
    const box = c.el('div', ''); box.append(inst.el); const go = c.el('button', 'go', 'Request a site visit'); go.type = 'button'; go.style.marginTop = '12px'; box.append(go);
    [ft, sp, door].forEach(x => { row.append(x.el); x.on(calc); }); row.append(box); inst.on(calc);
    go.addEventListener('click', () => c.tryIt('Millwork estimate'));
    const svg = $(root, '.elev');
    // the elevation: each unit is drawn in the chosen wood (grain runs with the stiles), door style and hardware
    const WOOD = { oak: ['#c39963', '#9f7645', '#ddba86'], walnut: ['#5d3c26', '#3d2617', '#7c543b'], maple: ['#e1c79a', '#c6a878', '#f2e0bd'], paint: ['#44545d', '#36444c', '#566871'] };
    const grainPat = (id, w3, painted, rot) => { if (painted) return `<pattern id="${id}" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="${w3[0]}"/></pattern>`;
      const R = c.rand(id.length * 31 + w3[0].charCodeAt(2)); let p = `<pattern id="${id}" width="120" height="320" patternUnits="userSpaceOnUse"${rot ? ' patternTransform="rotate(90)"' : ''}><rect width="120" height="320" fill="${w3[0]}"/>`;
      for (let i = 0; i < 30; i++) { const x = R() * 120; p += `<path d="M${x.toFixed(1)} 0C${(x + (R() - .5) * 16).toFixed(1)} 110 ${(x + (R() - .5) * 16).toFixed(1)} 210 ${(x + (R() - .5) * 6).toFixed(1)} 320" stroke="${R() > .42 ? w3[1] : w3[2]}" stroke-width="${(.5 + R() * 1.7).toFixed(2)}" stroke-opacity="${(.22 + R() * .38).toFixed(2)}" fill="none"/>`; }
      return p + '</pattern>'; };
    const BOOKS = ['#8c3b2e', '#c8a46a', '#3d4a3e', '#e6dac3', '#5a4636', '#2f3b45', '#a8613d'];
    let shownUnits = 0;
    function draw() {
      const narrow = svg.clientWidth > 0 && svg.clientWidth < 560, f = ft.get(), units = Math.max(2, Math.round(f / 2.5)), Wm = narrow ? 520 : 900, W = Math.min(Wm, units * (narrow ? 66 : 98)), u = W / units;  // units keep their width: the run grows with the feet
      const d = door.get(), sp = sp_.get(), w3 = WOOD[sp], painted = sp === 'paint', x0 = 50 + (Wm - W) / 2;
      const Y = narrow ? { up0: 64, up1: 262, led: 274, lo1: 392, toe: 404 } : { up0: 58, up1: 200, led: 212, lo1: 318, toe: 330 };
      svg.setAttribute('viewBox', `0 0 ${Wm + 100} ${Y.toe + 46}`);
      const G = 'url(#mw-g)', E = (x, y, w, h) => `<path d="M${x} ${y + h}V${y}H${x + w}" stroke="rgba(0,0,0,.35)" stroke-width="1.2" fill="none"/><path d="M${x} ${y + h}H${x + w}V${y}" stroke="rgba(255,240,215,.22)" stroke-width="1.2" fill="none"/>`;
      const knob = (x, y) => `<circle cx="${x}" cy="${y}" r="3.4" fill="url(#mw-br)"/><circle cx="${x - 1}" cy="${y - 1}" r="1" fill="#fff3d6" fill-opacity=".7"/>`;
      const bar = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1.5" fill="url(#mw-br)"/>`;
      // a shaker door: frame, recessed panel (shadow along the top and left edges inside it)
      const shaker = (x, y, w, h, r = 10) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${G}"/>${E(x, y, w, h)}<rect x="${x + r}" y="${y + r}" width="${w - 2 * r}" height="${h - 2 * r}" fill="${G}"/><rect x="${x + r}" y="${y + r}" width="${w - 2 * r}" height="${h - 2 * r}" fill="#000" fill-opacity=".12"/><path d="M${x + r} ${y + h - r}V${y + r}H${x + w - r}" stroke="rgba(0,0,0,.45)" stroke-width="1.4" fill="none"/><path d="M${x + r} ${y + h - r}H${x + w - r}V${y + r}" stroke="rgba(255,240,215,.25)" stroke-width="1.2" fill="none"/>`;
      const slab = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${G}"/>${E(x, y, w, h)}`;
      // a glass door: lit interior, two shelves of books, the glass catching the light
      const glass = (x, y, w, h, i) => { const r = 9, gx = x + r, gy = y + r, gw = w - 2 * r, gh = h - 2 * r, R = c.rand(i * 7 + 3); let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${G}"/>${E(x, y, w, h)}<rect x="${gx}" y="${gy}" width="${gw}" height="${gh}" fill="url(#mw-in)"/>`;
        for (const k of [1, 2]) { const sy = gy + gh * k / 3; s += `<rect x="${gx}" y="${sy}" width="${gw}" height="3" fill="${w3[2]}" fill-opacity=".9"/>`;
          let bx = gx + 3 + R() * 6; while (bx < gx + gw - 8) { if (R() < .16) { bx += 6 + R() * 8; continue; } const bw = 3 + R() * 4.5, bh = gh / 3 * (.45 + R() * .32), lean = R() < .08 ? 1 : 0; s += `<rect x="${bx.toFixed(1)}" y="${(sy - bh).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" fill="${BOOKS[Math.floor(R() * BOOKS.length)]}" fill-opacity=".85"${lean ? ` transform="rotate(-8 ${bx} ${sy})"` : ''}/>`; bx += bw + .6; } }
        s += `<ellipse cx="${gx + gw * .7}" cy="${gy + gh - 9}" rx="${Math.min(9, gw * .12)}" ry="9" fill="#d9cdb4" fill-opacity=".8"/><rect x="${gx}" y="${gy + gh - 3}" width="${gw}" height="3" fill="${w3[2]}"/>`;
        return s + `<path d="M${gx + gw * .15} ${gy}L${gx + gw * .45} ${gy}L${gx + gw * .05} ${gy + gh}L${gx} ${gy + gh}L${gx} ${gy + gh * .7}Z" fill="#fff" fill-opacity=".06"/>`; };
      let s = `<defs>${grainPat('mw-g', w3, painted)}${grainPat('mw-h', w3, painted, true)}<linearGradient id="mw-br" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f0d49a"/><stop offset=".5" stop-color="#b8904f"/><stop offset="1" stop-color="#7d5e2c"/></linearGradient>
        <linearGradient id="mw-in" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a4128"/><stop offset=".35" stop-color="#2e2015"/><stop offset="1" stop-color="#1a120b"/></linearGradient>
        <linearGradient id="mw-sh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".07"/><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".22"/></linearGradient></defs>`;
      s += `<text x="${x0 + W / 2}" y="20" text-anchor="middle" fill="#c8a46a" font-family="Jost" font-size="13" letter-spacing="3">${units} UNITS · ${sp_.el.querySelector('[aria-pressed=true]').textContent.toUpperCase()} · ${door.el.querySelector('[aria-pressed=true]').textContent.toUpperCase()}</text>`;
      s += `<rect x="${x0 - 14}" y="${Y.up0 - 20}" width="${W + 28}" height="13" fill="url(#mw-h)"/>${E(x0 - 14, Y.up0 - 20, W + 28, 13)}<rect x="${x0 - 7}" y="${Y.up0 - 7}" width="${W + 14}" height="7" fill="url(#mw-h)"/><rect x="${x0 - 7}" y="${Y.up0 - 7}" width="${W + 14}" height="7" fill="#000" fill-opacity=".18"/>`;
      s += `<rect x="${x0}" y="${Y.up0}" width="${W}" height="${Y.toe - Y.up0}" fill="${w3[1]}"/><rect x="${x0}" y="${Y.up0}" width="${W}" height="${Y.toe - Y.up0}" fill="#000" fill-opacity=".35"/>`;
      for (let i = 0; i < units; i++) { const x = x0 + i * u, dx = x + 3, dw = u - 6, top = Y.up0 + 3, uh = Y.up1 - Y.up0 - 6, left = i % 2;
        s += `<g${i >= shownUnits && !c.reduce ? ` style="animation:mwIn .5s ${(i - shownUnits) * .05}s both"` : ''}>`;
        s += d === 'glass' ? glass(dx, top, dw, uh, i) : d === 'slab' ? slab(dx, top, dw, uh) : shaker(dx, top, dw, uh);
        s += d === 'slab' ? bar(left ? dx + 7 : dx + dw - 10, top + uh - 60, 3, 50) : knob(left ? dx + 9 : dx + dw - 9, top + uh - 14);
        const ly = Y.led + 3, lh = Y.lo1 - Y.led - 6;
        if (d === 'slab') { s += slab(dx, ly, dw, lh) + bar(dx + dw / 2 - 16, ly + 9, 32, 3); }
        else { s += shaker(dx, ly, dw, 30, 6) + bar(dx + dw / 2 - 13, ly + 14, 26, 3) + shaker(dx, ly + 34, dw, lh - 34) + knob(left ? dx + 9 : dx + dw - 9, ly + 46); }
        s += '</g>'; }
      s += `<rect x="${x0 - 6}" y="${Y.up1}" width="${W + 12}" height="${Y.led - Y.up1}" fill="url(#mw-h)"/>${E(x0 - 6, Y.up1, W + 12, Y.led - Y.up1)}<rect x="${x0 - 6}" y="${Y.led}" width="${W + 12}" height="3" fill="#000" fill-opacity=".3"/>`;
      s += `<rect x="${x0 + 4}" y="${Y.lo1}" width="${W - 8}" height="${Y.toe - Y.lo1}" fill="#120c08"/><rect x="${x0 - 14}" y="${Y.up0 - 20}" width="${W + 28}" height="${Y.toe - Y.up0 + 20}" fill="url(#mw-sh)" pointer-events="none"/>`;
      // floor line and the width, dimensioned like a shop drawing
      const dy = Y.toe + 24, lab = `${f}′-0″`;
      s += `<path d="M${x0 - 30} ${Y.toe + .5}H${x0 + W + 30}" stroke="#c8a46a" stroke-opacity=".6"/><path d="M${x0} ${dy - 8}v16M${x0 + W} ${dy - 8}v16M${x0} ${dy}H${x0 + W}" stroke="#c8a46a" stroke-width="1.1"/><path d="M${x0} ${dy}l9 -3.5v7zM${x0 + W} ${dy}l-9 -3.5v7z" fill="#c8a46a"/>`;
      s += `<rect x="${x0 + W / 2 - 34}" y="${dy - 10}" width="68" height="20" fill="#1f150e"/><text x="${x0 + W / 2}" y="${dy + 5}" text-anchor="middle" fill="#f3e6cf" font-family="Cormorant Garamond" font-style="italic" font-size="19">${lab}</text>`;
      svg.innerHTML = s; shownUnits = units;
    }
    let lastNarrow = null; new ResizeObserver(() => { const n = svg.clientWidth < 560; if (n !== lastNarrow) { lastNarrow = n; draw(); } }).observe(svg);
    if (!document.getElementById('mwk')) document.head.insertAdjacentHTML('beforeend', '<style id="mwk">@keyframes mwIn{from{opacity:0;transform:translateY(10px)}}</style>');
    function calc() { const f = ft.get(), per = { oak: 420, walnut: 560, maple: 380, paint: 340 }[sp.get()], m = { shaker: 1, slab: .95, glass: 1.2 }[door.get()];
      let p = f * per * m; if (inst.get()) p *= 1.18; c.tween($(root, '.p'), p); $(root, '.det').textContent = `${f} ft · ${sp.el.querySelector('[aria-pressed=true]').textContent}`; draw(); }
    calc();
  }
};

const LG_tile = /*logo:tile*/'<svg viewBox="0 0 276.7 40" role="img" aria-label="Grout and Co. Tile"><clipPath id="lg-tile"><rect x="1" y="1" width="38" height="38" rx="3"/></clipPath><g clip-path="url(#lg-tile)"><path d="M4.7 -10.5L12.4 -2.9L8.5 0.9L0.9 -6.7ZM4.7 -2.9L12.4 4.7L8.5 8.5L0.9 0.9ZM4.7 4.7L12.4 12.4L8.5 16.2L0.9 8.5ZM4.7 12.4L12.4 20L8.5 23.8L0.9 16.2ZM4.7 20L12.4 27.6L8.5 31.5L0.9 23.8ZM4.7 27.6L12.4 35.3L8.5 39.1L0.9 31.5ZM4.7 35.3L12.4 42.9L8.5 46.7L0.9 39.1ZM20 -10.5L27.6 -2.9L23.8 0.9L16.2 -6.7ZM20 -2.9L27.6 4.7L23.8 8.5L16.2 0.9ZM20 4.7L27.6 12.4L23.8 16.2L16.2 8.5ZM20 12.4L27.6 20L23.8 23.8L16.2 16.2ZM20 27.6L27.6 35.3L23.8 39.1L16.2 31.5ZM20 35.3L27.6 42.9L23.8 46.7L16.2 39.1ZM35.3 -10.5L42.9 -2.9L39.1 0.9L31.5 -6.7ZM35.3 -2.9L42.9 4.7L39.1 8.5L31.5 0.9ZM35.3 4.7L42.9 12.4L39.1 16.2L31.5 8.5ZM35.3 12.4L42.9 20L39.1 23.8L31.5 16.2ZM35.3 20L42.9 27.6L39.1 31.5L31.5 23.8ZM35.3 27.6L42.9 35.3L39.1 39.1L31.5 31.5ZM35.3 35.3L42.9 42.9L39.1 46.7L31.5 39.1Z" fill="#14161a" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><path d="M0.9 -6.7L4.7 -2.9L-2.9 4.7L-6.7 0.9ZM0.9 0.9L4.7 4.7L-2.9 12.4L-6.7 8.5ZM0.9 8.5L4.7 12.4L-2.9 20L-6.7 16.2ZM0.9 16.2L4.7 20L-2.9 27.6L-6.7 23.8ZM0.9 23.8L4.7 27.6L-2.9 35.3L-6.7 31.5ZM0.9 31.5L4.7 35.3L-2.9 42.9L-6.7 39.1ZM0.9 39.1L4.7 42.9L-2.9 50.5L-6.7 46.7ZM16.2 -6.7L20 -2.9L12.4 4.7L8.5 0.9ZM16.2 0.9L20 4.7L12.4 12.4L8.5 8.5ZM16.2 8.5L20 12.4L12.4 20L8.5 16.2ZM16.2 16.2L20 20L12.4 27.6L8.5 23.8ZM16.2 23.8L20 27.6L12.4 35.3L8.5 31.5ZM16.2 31.5L20 35.3L12.4 42.9L8.5 39.1ZM16.2 39.1L20 42.9L12.4 50.5L8.5 46.7ZM31.5 -6.7L35.3 -2.9L27.6 4.7L23.8 0.9ZM31.5 0.9L35.3 4.7L27.6 12.4L23.8 8.5ZM31.5 8.5L35.3 12.4L27.6 20L23.8 16.2ZM31.5 16.2L35.3 20L27.6 27.6L23.8 23.8ZM31.5 23.8L35.3 27.6L27.6 35.3L23.8 31.5ZM31.5 31.5L35.3 35.3L27.6 42.9L23.8 39.1ZM31.5 39.1L35.3 42.9L27.6 50.5L23.8 46.7ZM46.7 -6.7L50.5 -2.9L42.9 4.7L39.1 0.9ZM46.7 0.9L50.5 4.7L42.9 12.4L39.1 8.5ZM46.7 8.5L50.5 12.4L42.9 20L39.1 16.2ZM46.7 16.2L50.5 20L42.9 27.6L39.1 23.8ZM46.7 23.8L50.5 27.6L42.9 35.3L39.1 31.5ZM46.7 31.5L50.5 35.3L42.9 42.9L39.1 39.1ZM46.7 39.1L50.5 42.9L42.9 50.5L39.1 46.7Z" fill="#3b4048" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><path d="M20 20L27.6 27.6L23.8 31.5L16.2 23.8Z" fill="#c97b5a" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/></g><rect x="1" y="1" width="38" height="38" rx="3" fill="none" stroke="#14161a" stroke-width="1.2"/><path d="M66.3 29.6q-3.7 0-6.7-.5q-3-.4-5.3-1.5q-2.2-1-3.4-2.8q-1.2-1.8-1.2-4.6q0-2.8 1.2-4.7q1.2-1.8 3.6-2.9q2.3-1.1 5.5-1.6q3.2-.5 7.1-.5q5.2 0 8.7 1q3.5.9 5.4 2.7q1.8 1.7 2 4.1h-7.3q-.3-.6-1.2-1.2q-.9-.5-2.7-.9q-1.8-.4-4.9-.4q-3.6 0-5.8.5q-2.2.4-3.3 1.4q-1 .9-1 2.5q0 1.4 1.1 2.2q1 .9 3.4 1.4q2.3.4 6.2.4q2.7 0 4.7-.2q2-.2 3.7-.7q.8-.3 1.6-.6h-9.1v-3h15v9.3h-5.5q0-.8.2-1.9q.2-1.1.6-2.2q.1-.3.2-.6q-1.7 2.2-4.3 3.5q-3.4 1.8-8.5 1.8m20.2-.6v-13.7h6.7v4.7q.1-.1.1-.2q.4-.8 1-1.7q.6-.8 1.5-1.6q.9-.7 2.1-1.2q1.1-.4 2.5-.4v5.6q-1.8 0-3.3.3q-1.5.3-2.6.8q-.8.3-1.3.7v6.7h-6.7m28.5.4q-4.4 0-7.4-.7q-3-.7-4.4-2.3q-1.5-1.6-1.5-4.2q0-2.6 1.5-4.2q1.4-1.7 4.4-2.4q3-.7 7.4-.7q4.4 0 7.4.7q2.9.7 4.3 2.4q1.5 1.6 1.5 4.2q0 2.6-1.5 4.2q-1.4 1.6-4.3 2.3q-3 .7-7.4.7m0-4q2.1 0 3.5-.4q1.4-.3 2.1-1.1q.7-.7.7-1.7q0-1.1-.7-1.8q-.7-.8-2.1-1.1q-1.4-.4-3.5-.4q-2.1 0-3.5.4q-1.5.3-2.2 1.1q-.7.7-.7 1.8q0 1 .7 1.7q.7.8 2.2 1.1q1.4.4 3.5.4m40.6-10.1v13.7h-6.7v-4.8q-.1.2-.2.4q-.5.8-1.3 1.7q-.8.8-2 1.5q-1.2.7-2.7 1.2q-1.5.4-3.4.4q-1.8 0-3.5-.4q-1.6-.3-2.9-1.2q-1.3-.9-2-2.3q-.7-1.5-.7-3.7v-6.5h6.7v5.8q0 1.5.5 2.4q.5.8 1.6 1.1q1.1.3 2.9.3q1.7 0 3.1-.4q1.4-.5 2.5-1.2q.8-.6 1.4-1.1v-6.9h6.7m1.5 4.2v-4.2h4.9v-4.2h6.7v4.2h4.9v4.2h-4.9v9.5h-6.7v-9.5h-4.9M228.2 21.5h7.3q-.2 2.7-2 4.5q-1.7 1.8-5.2 2.7q-3.5.9-8.8.9q-4.1 0-7.3-.5q-3.2-.4-5.5-1.5q-2.3-1-3.5-2.8q-1.2-1.8-1.2-4.6q0-2.8 1.2-4.7q1.2-1.8 3.5-2.9q2.3-1.1 5.5-1.6q3.2-.5 7.3-.5q5.3 0 8.8 1q3.5 1 5.3 2.8q1.8 1.9 1.9 4.6h-7.3q-.3-.9-1.2-1.6q-.9-.7-2.7-1.1q-1.8-.4-4.8-.4q-3.6 0-5.9.5q-2.2.4-3.2 1.4q-1.1.9-1.1 2.5q0 1.4 1.1 2.3q1 .9 3.2 1.3q2.3.4 5.9.4q3 0 4.8-.3q1.8-.4 2.7-1q.9-.6 1.2-1.4m23 7.9q-4.5 0-7.4-.7q-3-.7-4.4-2.3q-1.5-1.6-1.5-4.2q0-2.6 1.5-4.2q1.4-1.7 4.4-2.4q2.9-.7 7.4-.7q4.4 0 7.3.7q3 .7 4.4 2.4q1.5 1.6 1.5 4.2q0 2.6-1.5 4.2q-1.4 1.6-4.4 2.3q-2.9.7-7.3.7m0-4q2.1 0 3.5-.4q1.4-.3 2.1-1.1q.7-.7.7-1.7q0-1.1-.7-1.8q-.7-.8-2.1-1.1q-1.4-.4-3.5-.4q-2.1 0-3.5.4q-1.5.3-2.2 1.1q-.8.7-.8 1.8q0 1 .8 1.7q.7.8 2.1 1.1q1.5.4 3.6.4m15-.6h7.1v4.2h-7.1v-4.2" fill="#14161a"/><path d="M186.5 29.4q-1.6 0-3-.5q-1.5-.5-2.5-1.5q-.8-.9-1.1-1.9q-.4-1-.4-2.2q0-1.2.3-2.2q.4-1.1 1.1-1.9q.2-.3.5-.5q.2-.2.5-.4q-.8-.9-1.1-1.7q-.4-.8-.4-1.9q0-1.7 1-3.1q.9-1.4 2.6-2q.7-.2 1.4-.3q.7-.1 1.4-.1q1.3 0 2.5.4q1.2.4 2.1 1.4q.5.5.8 1.2q.4.6.5 1.3l-3.6.7q-.2-.5-.6-.9q-.3-.4-.9-.5q-.5-.2-1-.2q-.7 0-1.3.3q-.6.3-.9.8q-.3.4-.3 1.1q0 .6.3 1q.2.3.5.7q.2.2.6.6q.3.3.7.6l4.5 4.2v-3.3h3.2v3.7q0 .6-.1 1.3q0 .6-.1 1.1l2.4 2.2l-2.4 2.5l-1.8-1.7q-.7.6-1.6 1q-.9.4-1.8.6q-.5.1-1 .1q-.5 0-1 0m.2-3.5q.3 0 .6 0q.3 0 .6-.1q.4-.1.7-.2q.4-.2.7-.4l-4.8-4.4q-.2.2-.5.3q-.2.2-.4.4q-.2.3-.3.7q-.1.4-.1.9q0 .6.2 1q.2.4.4.8q.5.5 1.3.8q.9.2 1.6.2" fill="#c97b5a"/></svg>'/*/logo*/;
const tile = {
  id: 'tile', biz: 'Grout & Co. Tile', fonts: 'Syne:wght@600;800|Manrope:wght@400;600;700',
  css: `.w-tile{background:#ddd;color:#14161a;font-family:Manrope,sans-serif}
.w-tile .room{position:absolute;inset:0;overflow:hidden;perspective:1200px}
.w-tile .floor{position:absolute;inset:-30% -20% -10%;transform:rotateX(52deg) translateY(-6%);transform-origin:50% 100%;transition:filter .4s}
.w-tile .floor svg{width:100%;height:100%}
.w-tile .room::after{content:"";position:absolute;inset:0;background:radial-gradient(80% 70% at 50% 30%,transparent,rgba(0,0,0,.35));pointer-events:none}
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
.w-tile .tgl{display:flex;gap:10px;align-items:center;font-size:14px;cursor:pointer}.w-tile .tgl input{accent-color:#14161a;width:18px;height:18px}.w-tile .tgl i{display:none}
${hdCss('tile', '--lg:40px;padding-bottom:12px')}
.w-tile>.hd nav span{font:700 12px Manrope;letter-spacing:.06em;color:#14161a}.w-tile>.hd nav b{font:700 12px Manrope;padding:9px 14px;background:#14161a;color:#fff}
@media(max-width:600px){.w-tile>.hd{order:-2}.w-tile .room{position:relative;inset:auto;order:-1;flex:none;height:250px;margin-top:4px}.w-tile .floor{inset:-40% -30% -8%}.w-tile .card{margin:0 12px;width:auto;padding:18px 16px;border-width:6px}.w-tile .tot{flex-wrap:wrap;gap:6px 14px}.w-tile .tot b{font-size:34px}}`,
  mount(root, c) {
    const COL = { chalk: ['#f2efe9', '#d8d3ca'], sage: ['#a9b8a0', '#8e9d86'], clay: ['#c97b5a', '#b06a4b'], ink: ['#1f2933', '#151c23'], sky: ['#9cc3d5', '#86adbf'], sand: ['#dcc7a4', '#c8b18c'], rose: ['#e2b3ad', '#cc9b95'], moss: ['#4f6b4a', '#3f593b'] };
    root.insertAdjacentHTML('beforeend', `<div class="room" aria-hidden="true"><div class="floor"><svg><defs><pattern id="tp" patternUnits="userSpaceOnUse"></pattern></defs><rect width="100%" height="100%" fill="url(#tp)"/></svg></div></div>` + hd(LG_tile, '<span class="x">Patterns</span><span class="x">Installation</span><b class="x">Book a measure</b>') + `<div class="card"><h4>See it on the floor.</h4><p class="sub">Pick a pattern and color. The whole room changes, and so does your price.</p><div class="ctrls"></div><div class="tot"><div><small class="det"></small><br><b class="p">$0</b></div><small>installed,<br>materials included</small></div><button class="go" type="button">Get my exact quote</button></div>`);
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
const LG_solar = /*logo:solar*/'<svg viewBox="-2 0 163.8 42" role="img" aria-label="Sunward Solar"><path d="M5 23.5A11 11 0 0 1 27 23.5Z" fill="#ffd166"/><path d="M1 23.5H31" stroke="#ffd166" stroke-width="1.6" stroke-linecap="round"/><path d="M3 27L11.2 27L8.3 40L-1 40ZM12.4 27L20.6 27L18.9 40L9.6 40ZM21.8 27L30 27L29.5 40L20.2 40Z" fill="#fff"/><path d="M48.6 31.4q-3.1 0-5-1.3q-1.9-1.3-2.3-3.7l3.6-.9q.2 1.1.7 1.7q.5.6 1.3.9q.8.2 1.7.2q1.3 0 2-.4q.6-.5.6-1.2q0-.8-.6-1.1q-.6-.4-2-.7l-.8-.1q-1.7-.3-3-.9q-1.3-.5-2.1-1.5q-.8-.9-.8-2.5q0-2.3 1.6-3.5q1.7-1.2 4.4-1.2q2.6 0 4.3 1.1q1.7 1.2 2.2 3l-3.6 1.2q-.2-1.2-1-1.7q-.7-.5-1.9-.5q-1.1 0-1.7.4q-.6.4-.6 1q0 .8.7 1.1q.6.4 1.6.6l.9.1q1.7.4 3.2.9q1.4.5 2.2 1.4q.8 1 .8 2.6q0 2.4-1.7 3.7q-1.8 1.3-4.7 1.3m14.3-.2q-1.8 0-3.2-.8q-1.3-.8-2.1-2.3q-.7-1.4-.7-3.3v-9.2h3.9v8.9q0 1.7.9 2.6q.8.9 2.4.9q1.8 0 2.8-1.2q1-1.2 1-3.4v-7.8h3.9v15.4h-3.9v-2h-.5q-.4.8-1.4 1.5q-1 .7-3.1.7m15.7-.2h-3.9v-15.4h3.9v2h.5q.4-.8 1.4-1.5q1-.7 3.1-.7q1.8 0 3.2.8q1.3.8 2.1 2.3q.7 1.4.7 3.3v9.2h-3.9v-8.9q0-1.7-.9-2.6q-.8-.8-2.4-.8q-1.8 0-2.8 1.2q-1 1.1-1 3.3v7.8m21.5 0h-6.4l-2.2-15.4h3.9l1.3 12.8h.6l2-12.8h6.2l2 12.8h.6l1.3-12.8h3.9l-2.2 15.4h-6.4l-2-12.7h-.6l-2 12.7m20 .4q-1.6 0-2.9-.5q-1.3-.6-2.1-1.7q-.8-1.1-.8-2.7q0-1.6.8-2.6q.8-1.1 2.1-1.7q1.4-.5 3.1-.5h4.2v-.9q0-1.1-.7-1.8q-.7-.6-2.1-.6q-1.5 0-2.2.6q-.7.7-.9 1.7l-3.6-1.2q.3-1.1 1.2-2.1q.8-1 2.2-1.6q1.3-.6 3.3-.6q3.1 0 4.8 1.5q1.8 1.5 1.8 4.4v5.7q0 1 .9 1h1.2v3.2h-2.6q-1.2 0-1.9-.6q-.7-.5-.7-1.4v-.1h-.6q-.2.4-.6 1q-.4.6-1.4 1.1q-.9.4-2.5.4m.7-3.1q1.6 0 2.7-.9q1-1 1-2.5v-.3h-3.9q-1.1 0-1.7.5q-.7.4-.7 1.3q0 .8.7 1.3q.6.6 1.9.6m15 2.7h-3.9v-15.4h3.8v1.8h.6q.3-1 1.1-1.4q.8-.4 1.8-.4h1.9v3.4h-1.9q-1.5 0-2.5.8q-.9.8-.9 2.5v8.7m12.6.4q-1.9 0-3.4-.9q-1.6-.9-2.6-2.7q-1-1.7-1-4.2v-.5q0-2.5 1-4.3q1-1.8 2.5-2.7q1.6-.9 3.5-.9q1.4 0 2.3.3q1 .3 1.6.8q.5.5.8 1.1h.6v-8.1h3.9v21.7h-3.8v-1.9h-.6q-.5.9-1.6 1.6q-1.1.7-3.2.7m1.2-3.4q1.8 0 3-1.1q1.2-1.2 1.2-3.4v-.3q0-2.3-1.2-3.4q-1.2-1.2-3-1.2q-1.8 0-3.1 1.2q-1.2 1.1-1.2 3.4v.3q0 2.2 1.2 3.4q1.3 1.1 3.1 1.1" fill="#fff"/></svg>'/*/logo*/;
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
@media(max-width:800px){.w-solar .in{grid-template-columns:1fr}}
${hdCss('solar', '--lg:40px')}
.w-solar>.hd nav span{font:500 14px 'Space Grotesk';color:#fff}
@media(max-width:600px){.w-solar{background:#1f3b66}.w-solar>.hd{order:-2;padding-bottom:12px}.w-solar .bgc{position:relative;inset:auto;order:-1;flex:none;height:230px}.w-solar .in{padding:20px 18px 18px;gap:24px}.w-solar h4{font-size:34px}.w-solar .facts{gap:6px}.w-solar .facts div{padding:10px 8px}.w-solar .facts b{font-size:18px}}`,
  mount(root, c) {
    const cv = c.canvas(root);
    root.insertAdjacentHTML('beforeend', hd(LG_solar, '<span class="x">How it works</span><span class="x">Financing</span><span class="x">Reviews</span>') + `<div class="in"><div><h4>How much sun is on your roof?</h4><div class="glass ctrls"></div></div><div class="big"><small>You'd keep about</small><b class="p">$0</b><small>a year, instead of paying the utility</small><div class="facts"><div><b class="f1">0</b><small>panels</small></div><div><b class="f2">$0</b><small>over 25 years</small></div><div><b class="f3">0 yrs</b><small>to pay back</small></div></div><button class="go" type="button">Check my address</button></div></div>`);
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

const LG_heat = /*logo:heat*/'<svg viewBox="0 0 181.8 44" role="img" aria-label="Ember and Frost Heat Pumps"><path d="M4 20L17 7L30 20" fill="none" stroke="#ff7a3d" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M4 26L17 39L30 26" fill="none" stroke="#3d9dff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M45.9 17.8h6v1.9h-6l-.3 2.1h6.7v2.2h-9.6l.8-5.2l-.8-5.3h9.5v2.2h-6.6l.3 2.1m19.4-4.3h4.1v10.5h-2.5v-8.2l-3.7 8.2h-2.7l-3.7-8.1v8.1h-2.5v-10.5h4.1l3.5 8l3.4-8m14.8 5q.5.1.8.2q.8.4 1.1 1q.4.6.4 1.4q0 .8-.4 1.5q-.4.6-1.1 1q-.8.4-2 .4h-7.5l.8-5.4l-.8-5.1h7.3q1.4 0 2.2.7q.8.7.8 1.8q0 .7-.3 1.3q-.3.6-1 1q-.1.1-.3.2m-5.5 1l-.4 2.6h4.1q.7 0 1.1-.3q.4-.3.4-.9q0-.7-.5-1q-.4-.4-1.2-.4h-3.5m0-1.8h3.1q.6 0 1-.3q.4-.4.4-.9q0-.5-.4-.8q-.3-.3-.9-.3h-3.6l.4 2.3m12.5.1h5.9v1.9h-5.9l-.4 2.1h6.8v2.2h-9.6l.8-5.2l-.8-5.3h9.5v2.2h-6.7l.4 2.1m12.7 2.3h-1.6v3.9h-2.7v-10.5h6.1q1.2 0 2.1.4q.9.4 1.4 1.2q.4.7.4 1.7q0 1-.4 1.7q-.5.8-1.4 1.2q-.4.2-1 .3l3.2 4h-3.1l-3-3.9m-1.6-4.6v2.6h3.1q.7 0 1.2-.3q.4-.4.4-1q0-.6-.4-.9q-.5-.4-1.2-.4h-3.1m22.6-2h9.1v2.3h-6.5v2.1h6.3v2.2h-6.3v3.9h-2.6v-10.5m15.3 6.6h-1.7v3.9h-2.7v-10.5h6.2q1.1 0 2 .4q.9.4 1.4 1.2q.5.7.5 1.7q0 1-.5 1.7q-.5.8-1.4 1.2q-.4.2-.9.3l3.1 4h-3.1l-2.9-3.9m-1.7-4.6v2.6h3.1q.8 0 1.2-.3q.4-.4.4-1q0-.6-.4-.9q-.4-.4-1.2-.4h-3.1m15.1 8.7q-1.9 0-3.3-.7q-1.4-.6-2.1-1.9q-.8-1.2-.8-2.8q0-1.7.8-2.9q.7-1.3 2.1-1.9q1.4-.7 3.3-.7q1.8 0 3.2.7q1.4.6 2.2 1.9q.8 1.2.8 2.9q0 1.6-.8 2.8q-.8 1.3-2.2 1.9q-1.4.7-3.2.7m0-2.3q1.1 0 1.9-.4q.7-.4 1.2-1.1q.4-.7.4-1.6q0-1-.4-1.7q-.5-.7-1.2-1.1q-.8-.4-1.9-.4q-1.1 0-1.9.4q-.8.4-1.2 1.1q-.4.7-.4 1.7q0 .9.4 1.6q.4.7 1.2 1.1q.8.4 1.9.4m7.5-1.3h2.7q.1.4.4.8q.4.4 1 .6q.6.2 1.4.2q1.2 0 1.8-.4q.7-.3.7-.9q0-.4-.4-.7q-.4-.2-1.4-.3l-2-.2q-2.2-.2-3.1-1q-.9-.8-.9-2.1q0-1.1.6-1.8q.6-.7 1.7-1.1q1.2-.4 2.7-.4q1.5 0 2.6.4q1.2.4 1.8 1.2q.7.8.8 1.8h-2.7q0-.4-.4-.7q-.3-.3-.9-.5q-.5-.2-1.3-.2q-1 0-1.7.3q-.6.3-.6.9q0 .4.4.7q.4.2 1.3.3l2.1.2q1.5.2 2.4.5q.9.4 1.3 1q.4.5.4 1.4q0 1.1-.7 1.9q-.6.8-1.8 1.3q-1.2.4-2.7.4q-1.6 0-2.9-.4q-1.2-.5-1.9-1.3q-.6-.8-.7-1.9m11.7-4.8v-2.3h10.8v2.3h-4.1v8.2h-2.6v-8.2h-4.1" fill="#fff"/><path d="M116.8 16.5h-2.6q0-.6-.5-1q-.4-.4-1.2-.4q-.4 0-.8.2q-.3.1-.5.3q-.2.2-.2.5q0 .3.2.5q.2.3.5.6l3.3 2.8l1.3-1.7h2.7l-2.6 2.9l3.2 2.8h-3.2l-1.4-1.2q-.3.3-.5.4q-.7.5-1.6.8q-.8.2-1.8.2q-1.3 0-2.2-.4q-.9-.4-1.4-1.1q-.5-.7-.5-1.6q0-.8.4-1.4q.4-.7 1.3-1.1q.4-.2.9-.3q-.5-.6-.9-1.1q-.4-.6-.4-1.2q0-.8.5-1.4q.5-.6 1.4-1q.9-.3 2.2-.3q1.4 0 2.4.4q.9.4 1.4 1.1q.6.7.6 1.7m-3.2 5.1l-2.8-2.3q-.4.1-.7.4q-.5.5-.5 1.1q0 .4.2.7q.2.4.7.6q.4.2 1 .2q1 0 1.7-.4q.2-.1.4-.3" fill="#ff9a5c"/><path d="M44 37.5h-1v-5.4h1v2.2h2.5v-2.2h1v5.4h-1v-2.3h-2.5v2.3m11.2 0h-3.5v-5.4h3.5v.8h-2.6v1.5h2.4v.8h-2.4v1.5h2.6v.8m4.7 0h-1l1.9-5.4h1.2l1.9 5.4h-1l-.5-1.3h-2l-.5 1.3m.7-2.1h1.5l-.2-.7q-.1-.4-.3-1q-.1-.4-.2-.8q-.1.4-.2.8q-.2.6-.3 1l-.3.7m8.6-2.5h-1.7v-.8h4.3v.8h-1.7v4.6h-.9v-4.6m12.5 4.6h-1v-5.4h2q.6 0 1.1.2q.4.3.6.7q.2.4.2.9q0 .5-.2.9q-.2.4-.6.6q-.5.3-1.1.3h-1v1.8m0-4.6v2h.9q.3 0 .6-.1q.2-.2.3-.4q.1-.2.1-.5q0-.3-.1-.5q-.1-.2-.3-.4q-.3-.1-.6-.1h-.9m9.1 4.7q-.7 0-1.2-.3q-.5-.2-.7-.7q-.3-.4-.3-1v-3.5h1v3.5q0 .3.1.6q.2.2.4.4q.3.1.7.1q.3 0 .6-.1q.3-.2.4-.4q.2-.3.2-.6v-3.5h1v3.5q0 .6-.3 1q-.3.5-.8.7q-.5.3-1.1.3m7.3-.1h-1v-5.4h1.5l1 2.8q.1.2.1.4q.1.2.2.5q.1.3.1.6q0 0 0 0q0 0 0 0q.1-.3.2-.6q0-.3.1-.5q.1-.2.1-.4l1-2.8h1.5v5.4h-1v-2.7q0-.2 0-.4q0-.3 0-.6q0-.2.1-.5q0-.2 0-.3q-.1.1-.1.3q-.1.3-.2.6q-.1.3-.1.5q-.1.2-.2.4l-1 2.7h-.8l-1-2.7q-.1-.2-.1-.4q-.1-.2-.2-.5q-.1-.3-.2-.6q0-.1 0-.3q0 .1 0 .2q0 .3 0 .6q0 .3 0 .6q0 .2 0 .4v2.7m9.9 0h-.9v-5.4h2q.6 0 1 .2q.5.3.7.7q.2.4.2.9q0 .5-.2.9q-.2.4-.7.6q-.4.3-1 .3h-1.1v1.8m0-4.6v2h1q.3 0 .6-.1q.2-.2.3-.4q.1-.2.1-.5q0-.3-.1-.5q-.1-.2-.4-.4q-.2-.1-.6-.1h-.9m8.9 4.7q-.7 0-1.1-.2q-.5-.2-.8-.6q-.2-.4-.2-.9h.9q0 .3.2.5q.1.2.4.3q.2.1.5.1q.4 0 .6-.1q.3-.1.4-.3q.1-.2.1-.4q0-.2-.1-.4q-.1-.1-.3-.2q-.3-.1-.5-.2l-.7-.1q-.6-.2-1-.5q-.4-.4-.4-1q0-.4.3-.8q.2-.4.7-.6q.4-.2 1-.2q.6 0 1 .2q.4.2.7.6q.2.3.2.8h-.9q-.1-.4-.3-.5q-.3-.2-.7-.2q-.3 0-.6.1q-.2 0-.3.2q-.1.2-.1.4q0 .2.1.3q.2.2.4.3q.2.1.4.1l.5.1q.3.1.6.2q.3.2.5.3q.2.2.4.5q.1.2.1.6q0 .5-.3.8q-.2.4-.6.6q-.5.2-1.1.2" fill="#fff" fill-opacity=".62"/></svg>'/*/logo*/;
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
@media(max-width:800px){.w-heat .in{grid-template-columns:1fr;justify-items:center}}
${hdCss('heat', '--lg:40px')}
.w-heat>.hd nav span{font:600 13px Inter;color:rgba(255,255,255,.8)}
@media(max-width:600px){.w-heat .in{padding:20px 18px 18px;gap:22px}.w-heat .in>div:last-child{justify-self:stretch}.w-heat h4{font-size:32px}}`,
  mount(root, c) {
    const cv = c.canvas(root);
    root.insertAdjacentHTML('beforeend', hd(LG_heat, '<span class="x">Heat pumps</span><span class="x">Rebates</span><span class="x">Service</span>') + `<div class="in"><div class="dial"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="86" fill="rgba(255,255,255,.04)" stroke="rgba(255,255,255,.18)" stroke-width="10" stroke-dasharray="405 541" transform="rotate(135 100 100)"/><circle class="arc" cx="100" cy="100" r="86" fill="none" stroke="url(#hg)" stroke-width="10" stroke-linecap="round" stroke-dasharray="0 541" transform="rotate(135 100 100)"/><defs><linearGradient id="hg"><stop offset="0" stop-color="#3d9dff"/><stop offset="1" stop-color="#ff7a3d"/></linearGradient></defs><circle class="knob" r="9" fill="#fff"/></svg><div class="rd"><small>Winter bill</small><b class="bv">$0</b><small>per month</small></div><label><span class="sr" style="position:absolute;left:-9999px">Winter heating bill per month</span><input type="range" min="80" max="600" step="10" value="260"></label></div><div><h4>Same warmth.<br>Smaller bill.</h4><div class="ctrls"></div><div class="res"><div><b class="p">$0</b><small>saved a year</small></div><div><b class="f2" style="font-size:clamp(28px,3vw,40px)">0 yrs</b><small>to pay back after rebates</small></div></div><button class="go" type="button">See if my home qualifies</button></div></div>`);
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

const LG_windows = /*logo:windows*/'<svg viewBox="0 0 177.6 44" role="img" aria-label="Clearview Windows"><rect x="2.5" y="3.5" width="29" height="36" rx="2" fill="none" stroke="#efe7da" stroke-width="2.6"/><path d="M17 4V39M3 21.5H31" stroke="#efe7da" stroke-width="2"/><path d="M21.5 15L26.5 9.5M21.5 18.5L28 11.5" stroke="#ffd59a" stroke-width="1.5" stroke-linecap="round"/><path d="M53 27.5q-2.9 0-5.3-1.1q-2.3-1.2-3.7-3.6q-1.4-2.3-1.4-5.7q0-2.6.8-4.5q.9-2 2.3-3.3q1.5-1.3 3.4-2q1.9-.6 4-.6q1.7 0 3.2.4q1.4.3 2.7 1l.1 3.7h-.3l-1.5-2.4q-.3-.5-.7-1q-.3-.5-.9-.7q-.4-.2-.8-.3q-.5-.1-1.1-.1q-1.8 0-3.2.9q-1.4.9-2.3 3.1q-.8 2.1-.8 5.8q0 3.7.8 5.9q.8 2.1 2.2 3q1.4.9 3.1.9q1 0 1.5-.1q.6-.1 1.2-.4q.6-.2.9-.7q.3-.5.5-1l1.3-2.9h.3l-.1 4.2q-1.2.7-2.8 1.1q-1.6.4-3.4.4m15-.5h-7.2v-.3l.3-.1q1.1-.4 1.1-1.5v-16.1q0-.6-.2-.9q-.3-.3-.9-.4l-.3-.1v-.3l5.4-1.3l.4.2l-.1 4.2v10.3q0 1.1 0 2.2q0 1.1 0 2.2q0 .6.3 1q.2.3.8.5l.4.1v.3m8.8-14.9q2 0 3.3.8q1.4.8 2.1 2.2q.8 1.3.8 3.1q0 .3 0 .7q-.1.3-.2.6h-8.9q0 3.2 1.1 4.6q1.2 1.5 3.4 1.5q1.5 0 2.4-.5q1-.5 1.8-1.4l.3.2q-1 1.7-2.5 2.6q-1.6 1-3.7 1q-2.1 0-3.8-1q-1.6-.9-2.6-2.6q-.9-1.7-.9-4.1q0-2.4 1.1-4.2q1.1-1.7 2.7-2.6q1.7-.9 3.6-.9m-.1.6q-.9 0-1.5.5q-.6.6-.9 1.9q-.4 1.3-.4 3.8h5.1q.3-3.3-.2-4.7q-.6-1.5-2.1-1.5m12.2 14.8q-1.8 0-3-1q-1.1-1-1.1-2.9q0-1.4 1.4-2.6q1.4-1.2 4.5-1.8q.5-.1 1.1-.2q.6-.1 1.3-.2v-2.4q0-2-.5-2.8q-.5-.8-1.6-.8q-.7 0-1.1.4q-.4.5-.6 1.6v.4q-.1 1.2-.7 1.8q-.5.6-1.4.6q-.7 0-1.3-.4q-.5-.5-.5-1.3q0-1.3.9-2.1q.8-.8 2.3-1.3q1.4-.4 3-.4q2.7 0 4.1 1.3q1.5 1.3 1.5 4.3v6.6q0 1.4 1.3 1.4h.6l.3.2q-.6.7-1.3 1.1q-.6.4-1.9.4q-1.3 0-2-.6q-.8-.6-1.1-1.7q-.8 1-1.8 1.7q-.9.7-2.4.7m1.8-1.9q.6 0 1.1-.3q.5-.2 1.3-.8v-5.1q-.3.1-.6.1q-.3.1-.7.2q-1.4.3-2.2 1.2q-.9.8-.9 2.3q0 1.2.6 1.8q.6.6 1.4.6m17.1 1.4h-7.8v-.3l.5-.1q.6-.2.8-.6q.2-.3.2-.9v-9.4q0-.6-.2-1q-.2-.3-.8-.4l-.5-.1v-.3l5.2-1.7l.3.3l.3 2.5v.3q.4-.9 1-1.6q.7-.7 1.5-1.1q.9-.5 1.7-.5q1.1 0 1.7.7q.6.6.6 1.5q0 1.1-.6 1.6q-.5.6-1.4.6q-1.2 0-2.2-1.3q-.3-.5-.7-.5q-.4-.1-.7.4q-.3.2-.5.6q-.2.4-.4.9v8.3q0 1.2 1 1.5l1 .3v.3m13.9.1h-1.7l-5.3-12.8q-.5-1-1.5-1.3l-.4-.1v-.3h7.8v.3l-.6.1q-1.1.3-.7 1.6l3.2 8.3l2.9-8.3q.2-.6.1-1q-.1-.4-.7-.5l-.7-.2v-.3h4.3v.3l-.9.2q-.5.1-.9.4q-.3.3-.5.9l-4.4 12.7m11.1-16.5q-1.1 0-1.8-.7q-.7-.6-.7-1.6q0-1 .7-1.7q.7-.6 1.8-.6q1 0 1.7.6q.7.7.7 1.7q0 1-.7 1.6q-.7.7-1.7.7m3.4 16.4h-7v-.3l.4-.1q.6-.2.9-.6q.2-.3.2-.9v-9.4q0-.6-.2-1q-.3-.3-.9-.4l-.4-.1v-.3l5.5-1.7l.3.3l-.1 4.2v8.4q0 .6.2 1q.3.3.8.5l.3.1v.3m8.9-14.9q1.9 0 3.3.8q1.4.8 2.1 2.2q.8 1.3.8 3.1q0 .3-.1.7q0 .3-.1.6h-8.9q0 3.2 1.1 4.6q1.2 1.5 3.4 1.5q1.5 0 2.4-.5q.9-.5 1.7-1.4l.3.2q-.9 1.7-2.4 2.6q-1.6 1-3.7 1q-2.2 0-3.8-1q-1.7-.9-2.6-2.6q-.9-1.7-.9-4.1q0-2.4 1.1-4.2q1-1.7 2.7-2.6q1.7-.9 3.6-.9m-.1.6q-.9 0-1.5.5q-.6.6-1 1.9q-.3 1.3-.3 3.8h5.1q.3-3.3-.2-4.7q-.6-1.5-2.1-1.5m15.7 14.4h-1.8l-4.6-12.7q-.3-1-1.3-1.3l-.5-.2v-.3h7.3v.3l-.4.1q-1.2.4-.8 1.4l2.8 8.5l2.5-6.6l-.6-1.7q-.2-.6-.4-1q-.3-.3-.6-.5l-.5-.2v-.3h6.2v.3l-.4.2q-.5.1-.6.4q-.1.3.1.9l2.8 8.4l2.8-8.3q.5-1.1-.4-1.4l-.7-.2v-.3h3.6v.3l-.7.2q-.5.1-.7.4q-.2.4-.4.9l-4.3 12.7h-1.6l-3.3-9.8l-3.5 9.8" fill="#fff"/><path d="M45.7 39.5h-1.1l-1.4-5.4h1l.7 2.9q.1.3.2.6q0 .4.1.7q0 .1 0 .3q0-.2.1-.3q0-.3.1-.7q.1-.3.1-.6l.8-2.9h1l.7 2.9q.1.3.2.6q0 .4.1.7q0 .1 0 .2q0-.1.1-.2q0-.3.1-.7q.1-.3.1-.6l.7-2.9h1.1l-1.5 5.4h-1.1l-.8-3q-.1-.4-.2-.9q0-.2 0-.3q-.1.1-.1.3q-.1.5-.2.9l-.8 3m8.8-5.4h1v5.4h-1v-5.4m6.4 5.4h-1v-5.4h1.1l1.9 3q.1.2.2.4q.2.2.3.5q.1.2.2.3q-.1-.1-.1-.3q0-.3 0-.6q0-.3 0-.5v-2.8h1v5.4h-1.1l-1.7-2.7q-.2-.2-.3-.5q-.1-.2-.3-.5q-.1-.2-.2-.5q0 .2 0 .4q0 .4 0 .7q0 .3 0 .4v2.7m9.9 0h-1.8v-5.4h1.8q.8 0 1.4.3q.6.4.9 1q.3.6.3 1.4q0 .8-.3 1.4q-.3.7-.9 1q-.6.3-1.4.3m-.9-4.5v3.7h.8q.6 0 1-.2q.4-.3.6-.7q.1-.4.1-1q0-.6-.1-1q-.2-.4-.6-.6q-.4-.2-.9-.2h-.9m10.1 4.6q-.7 0-1.2-.4q-.6-.3-.9-.9q-.4-.6-.4-1.5q0-.9.4-1.5q.3-.6.9-.9q.5-.4 1.2-.4q.7 0 1.3.4q.5.3.9.9q.3.6.3 1.5q0 .9-.3 1.5q-.4.6-.9.9q-.6.4-1.3.4m0-.9q.5 0 .8-.2q.3-.2.5-.7q.2-.4.2-1q0-.6-.2-1q-.2-.5-.5-.7q-.3-.2-.8-.2q-.4 0-.8.2q-.3.2-.5.7q-.2.4-.2 1q0 .6.2 1q.2.5.5.7q.4.2.8.2m9 .8h-1.1l-1.5-5.4h1.1l.7 2.9q.1.3.1.6q.1.4.1.7q.1.1.1.3q0-.2 0-.3q.1-.3.2-.7q0-.3.1-.6l.7-2.9h1.1l.7 2.9q.1.3.1.6q.1.4.2.7q0 .1 0 .2q0-.1 0-.2q.1-.3.2-.7q0-.3.1-.6l.7-2.9h1l-1.4 5.4h-1.1l-.8-3q-.1-.4-.2-.9q0-.2-.1-.3q0 .1 0 .3q-.1.5-.2.9l-.8 3m10.7.1q-.7 0-1.1-.2q-.5-.2-.8-.6q-.2-.4-.2-.9h.9q0 .3.2.5q.1.2.4.3q.2.1.5.1q.4 0 .6-.1q.2-.1.4-.3q.1-.2.1-.4q0-.2-.1-.4q-.1-.1-.3-.2q-.3-.1-.5-.2l-.7-.1q-.6-.2-1-.5q-.4-.4-.4-1q0-.4.3-.8q.2-.4.7-.6q.4-.2 1-.2q.6 0 1 .2q.4.2.7.6q.2.3.2.8h-.9q-.1-.4-.3-.5q-.3-.2-.7-.2q-.3 0-.6.1q-.2 0-.3.2q-.1.2-.1.4q0 .2.1.3q.2.2.4.3q.2.1.4.1l.5.1q.3.1.6.2q.3.2.5.3q.2.2.4.5q.1.2.1.6q0 .5-.3.8q-.2.4-.7.6q-.4.2-1 .2" fill="#ffd59a"/></svg>'/*/logo*/;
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
@media(max-width:800px){.w-windows .in{grid-template-columns:1fr}}
.w-windows .scene{position:absolute;inset:0}
${hdCss('windows', '--lg:42px')}
.w-windows>.hd nav span{font:600 13px Inter;color:#fff;text-shadow:0 1px 8px rgba(0,0,0,.35)}
@media(max-width:600px){.w-windows>.hd{order:-2;padding-bottom:12px}.w-windows .scene{position:relative;inset:auto;order:-1;flex:none;height:280px}.w-windows .in{padding:20px 16px 18px;gap:20px}.w-windows h4{font-size:38px}.w-windows .panel{padding:20px 18px}.w-windows .res{flex-wrap:wrap;gap:6px 14px}}`,
  mount(root, c) {
    const scene = c.canvas(root, 'bgc'); const fog = c.canvas(root, 'bgc'); const box = c.el('div', 'scene'); root.prepend(box); box.append(scene.c, fog.c);
    root.insertAdjacentHTML('beforeend', hd(LG_windows, '<span class="x">Replacement</span><span class="x">Doors</span><span class="x">Free check</span>') + `<div class="in"><div><h4>Stop paying to<br>heat the <em>outside</em>.</h4><p class="hint">Drag across the glass. Every window you upgrade clears a little more.</p></div><div class="panel"><div class="ctrls"></div><div class="res"><div><small>Saved each year</small><br><b class="p">$0</b></div><small class="f2"></small></div><button class="go" type="button">Book a free window check</button></div></div>`);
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
.w-${cfg.id} .stats s{opacity:.55;margin-right:6px}
.w-${cfg.id} .nw nav b svg{display:block;height:1.9em;width:auto}
${hdCss(cfg.id, '--lg:40px')}
.w-${cfg.id} .ba{box-sizing:content-box;padding-top:28px;background:#1d1d1f}.w-${cfg.id} .ba .side{inset:28px 0 0}.w-${cfg.id} .ba .knob{top:28px}.w-${cfg.id} .ba .tag{top:6px}
@media(max-width:600px){.w-${cfg.id} .in{display:flex;flex-direction:column;gap:22px;padding:18px 16px 20px}.w-${cfg.id} .rig{display:contents}.w-${cfg.id} .ba{order:-1;aspect-ratio:4/3.6}.w-${cfg.id} .nw nav span:not(.call){display:none}.w-${cfg.id} .stats{order:1;margin-top:0;gap:8px}.w-${cfg.id} .stats div{min-width:0;flex:1 1 40%}}`,
    mount(root, c) {
      cfg.scene && cfg.scene(root, c);
      root.insertAdjacentHTML('beforeend', hd(cfg.logo, cfg.nav) + `<div class="in"><div class="copy">${cfg.copy}</div><div class="rig"><div class="ba" style="--x:22%"><div class="side before old"><div class="ob">${cfg.oldName}</div><div class="on"><span>HOME</span><span>SERVICES</span><span>ABOUT US</span><span>CONTACT</span></div><p class="mq">*** ${cfg.oldBlink} ***</p><p>${cfg.oldText}</p><p>Call us at 555-0123 or fill out our form below!!</p><span class="ct">Click here for more info</span><p style="font-size:.8em;color:#666">Best viewed in Internet Explorer 6 · Last updated 2009</p></div><div class="side after">${cfg.after}</div><span class="tag" style="left:10px">Before</span><span class="tag" style="right:10px">After</span><div class="knob"></div><label style="position:absolute;left:-9999px" for="ba-${cfg.id}">Compare before and after</label><input id="ba-${cfg.id}" type="range" min="0" max="100" value="22"></div><div class="stats">${cfg.stats.map(s => `<div><small>${s[0]}</small><br><s>${s[1]}</s><b>${s[2]}</b></div>`).join('')}</div></div></div>`);
      const ba = $(root, '.ba'), r = $(root, '.ba input');
      r.addEventListener('input', () => ba.style.setProperty('--x', r.value + '%'));
      // a gentle nudge so people notice the slider is draggable
      if (!c.reduce) { let k = 0; const id = setInterval(() => { k++; const v = 22 + Math.sin(k / 6) * 12; if (document.activeElement !== r) { r.value = v; ba.style.setProperty('--x', v + '%'); } if (k > 40) clearInterval(id); }, 40); }
      root.querySelectorAll('[data-try]').forEach(b => b.addEventListener('click', () => c.tryIt('Website reskin')));
    }
  };
}

const LG_plumber = /*logo:plumber*/'<svg viewBox="0 0 165.1 44" role="img" aria-label="Flowline Plumbing"><path d="M8 41V20Q8 11 17 11H27" fill="none" stroke="#35d0ff" stroke-width="7"/><path d="M3.5 33H12.5M27 6.5V15.5" stroke="#35d0ff" stroke-width="3.2"/><path d="M30.5 21.5Q33.5 26.5 33.5 28.5A3 3 0 0 1 27.5 28.5Q27.5 26.5 30.5 21.5Z" fill="#fff"/><path d="M50 8.6q.6 0 1.6.2q.9.1 1.5.3v3.4h-1.3q-1 0-1.3.4q-.4.3-.4 1.2v.6h3v3.9h-3v11.4h-5.7v-11.4h-2.2v-3.9h2.2v-.6q0-3 1.4-4.2q1.5-1.3 4.2-1.3m10.4 21.4h-5.8v-21h5.8v21m11-15.7q4.1 0 6.4 2.1q2.3 2 2.3 5.9q0 4-2.3 6q-2.3 2-6.4 2q-4 0-6.3-2q-2.3-2-2.3-6q0-3.9 2.3-5.9q2.3-2.1 6.3-2.1m0 4q-2.8 0-2.8 3.2v1.7q0 3.2 2.8 3.2q2.9 0 2.9-3.2v-1.7q0-3.2-2.9-3.2m30.4 11.7h-5.7l-2.3-8.5h-.2l-2.4 8.5h-5.6l-5.6-15.3h6.2l2.3 9h.2l2.5-9h5.7l2.3 9h.2l2.4-9h5.6l-5.6 15.3m12.7 0h-5.7v-21h5.7v21m9.1-17.1h-5.8v-3.9h5.8v3.9m0 17.1h-5.8v-15.3h5.8v15.3m13.7-15.7q2.6 0 4 1.5q1.3 1.5 1.3 4.3v9.9h-5.8v-9.2q0-1-.5-1.6q-.5-.6-1.4-.6q-1.1 0-1.8.7q-.6.7-.6 1.7v9h-5.8v-15.3h4.7l.4 2.3q.9-1.2 2.4-1.9q1.4-.8 3.1-.8m16.1 0q4.2 0 6.4 2q2.2 2 2.2 6v1h-11.5q0 1.7.8 2.5q.7.9 2.3.9q1.5 0 2.2-.6q.6-.7.6-1.7h5.6q0 2.8-2.1 4.4q-2.1 1.5-6.2 1.5q-4.2 0-6.6-1.9q-2.3-2-2.3-6.1q0-3.9 2.3-5.9q2.3-2.1 6.3-2.1m.2 3.7q-2.7 0-3 2.6h5.6q0-1.2-.7-1.9q-.7-.7-1.9-.7" fill="#fff"/></svg>'/*/logo*/;
const plumber = reskin({
  id: 'plumber', biz: 'Flowline Plumbing', fonts: 'Archivo Black|Archivo:wght@400;600', logo: LG_plumber,
  nav: '<span class="x">Services</span><span class="x">Areas</span><span class="x">Book a visit</span>',
  oldName: '~*~ FLOWLINE PLUMBING ~*~', oldBlink: 'NOW SERVING THE TRI-COUNTY AREA', oldText: 'Welcome to our web site! We are a family owned plumbing company. We do drains, water heaters and much much more. Please browse our site.',
  copy: `<h4>Leaks don't wait.<br><em>Neither should your site.</em></h4><p>Same plumber, same phone number. Now it loads in a second, shows real arrival times and books the job.</p><button type="button" class="go" data-try>Reskin my site</button>`,
  after: `<div class="nw"><nav><b>${LG_plumber}</b><span>Drains</span><span>Water heaters</span><span class="call">Call now</span></nav><div class="hero"><h5>A plumber at your door<br>in about 45 minutes.</h5><p>Licensed, upfront prices, no overtime surprises.</p><div class="eta"><span><i></i>2 plumbers nearby</span><u>Book a visit</u></div></div><div class="tiles"><div>Burst pipe</div><div>No hot water</div><div>Clogged drain</div></div></div>`,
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
.w-plumber>.hd nav span{font:600 14px Archivo;color:#e9f6ff}
.w-plumber .stats div{background:rgba(53,208,255,.12)}.w-plumber .stats b{color:#35d0ff;font-family:'Archivo Black';font-size:20px}
@media(max-width:800px){.w-plumber .in{grid-template-columns:1fr}}`,
  scene(root, c) { const cv = c.canvas(root); const pipes = []; const R = c.rand(9);
    const build = () => { pipes.length = 0; const { w, h } = cv; for (let i = 0; i < 9; i++) { let x = R() * w, y = R() * h; const pts = [[x, y]]; for (let j = 0; j < 6; j++) { if (j % 2) y += (R() - .5) * h * .6; else x += (R() - .5) * w * .6; pts.push([x, y]); } pipes.push(pts); } };
    new ResizeObserver(build).observe(cv.c); build();
    c.loop(t => { const { g, w, h } = cv; g.fillStyle = '#071a2c'; g.fillRect(0, 0, w, h); g.lineCap = 'round'; g.lineJoin = 'round';
      pipes.forEach((p, i) => { g.strokeStyle = 'rgba(120,170,200,.16)'; g.lineWidth = 14; g.beginPath(); p.forEach(([x, y], k) => k ? g.lineTo(x, y) : g.moveTo(x, y)); g.stroke();
        g.strokeStyle = 'rgba(53,208,255,.55)'; g.lineWidth = 4; g.setLineDash([18, 40]); g.lineDashOffset = -t * 90 - i * 30; g.stroke(); g.setLineDash([]); }); }); }
});

const LG_bakery = /*logo:bakery*/'<svg viewBox="0 0 220.4 44" role="img" aria-label="Rise and Crumb Bakery"><ellipse cx="19" cy="24" rx="17.5" ry="13.5" fill="#b5532b"/><path d="M7.5 27.5C12 18.5 22 14.5 31.5 17.5" fill="none" stroke="#f4e9d8" stroke-width="2.6" stroke-linecap="round"/><path d="M10 31.5C15 27 21 25 27 25.5" fill="none" stroke="#f4e9d8" stroke-opacity=".45" stroke-width="1.4" stroke-linecap="round"/><path d="M58.9 19.4l1 3.4q.2.4.3.7q.2.3.4.5q.2.1.5.1q.2 0 .5-.2q.3-.1.5-.4q.2-.1.3-.2q.2 0 .4.1q.3 0 .3.3q.1.3-.1.7q-.5 1.4-1.8 2.2q-1.3.8-2.8.8q-.7 0-1.3-.3q-.5-.2-.9-.7q-.3-.5-.5-1.4l-1.3-5q-1.3 0-2.1-.2q-.2.7-.4 1.3q-.3 1.1-.5 2q-.2.8-.3 1.2q-.1.5 0 .6q.1.2.4.3l.6.2q.3.1.4.3q.2.2.2.5q0 .3-.3.6q-.2.2-.8.2h-6.6q-.5 0-.7-.2q-.2-.2-.2-.5q0-.4.2-.6q.2-.2.5-.3l.7-.2q.3 0 .5-.3q.1-.2.3-.6q.1-.3.3-1.1q.2-.8.5-1.9q.3-1.1.6-2.3q.4-1.3.7-2.6q.3-1.2.6-2.3q.3-1.1.5-1.9q.2-.8.3-1.2q.1-.6.1-.8q0-.2-.4-.4l-.7-.1q-.2-.2-.4-.3q-.1-.2-.1-.4q0-.4.3-.7q.2-.2.7-.2h7.8q2.4 0 4.1.8q1.7.7 2.4 2.1q.7 1.5.3 3.4q-.4 1.7-1.6 2.9q-1.2 1.3-3.1 2q-.1 0-.3.1m-5.7-3l-.6 2q.1 0 .3 0q.7.2 1.5.2q1.3 0 2.3-.6q1-.6 1.6-1.7q.6-1.1.8-2.5q.3-1.5 0-2.4q-.3-.9-1-1.4q-.7-.4-1.6-.4q-.9 0-1.3.3q-.4.4-.6 1.1q-.1.4-.3 1.2q-.3.8-.5 1.9q-.3 1-.6 2.3m18.7 1.7l-1.6 4.5q-.3 1-.2 1.4q0 .3.3.3q.2 0 .4-.1q.2-.1.5-.3q.3-.2.4-.3q.2 0 .4.1q.2.1.2.4q.1.3-.2.8q-.6 1.1-1.8 1.8q-1.2.7-2.8.7q-1.1 0-1.7-.5q-.6-.5-.6-1.4q0-.8.4-2l1.7-4.7q.4-.9.3-1.3q-.1-.4-.4-.4q-.2 0-.4.1q-.2.1-.5.4q-.3.2-.4.2q-.2.1-.4 0q-.2-.1-.2-.4q0-.3.2-.8q.6-1.1 1.8-1.8q1.2-.7 2.7-.7q1.1 0 1.6.4q.6.5.7 1.4q.1.9-.4 2.2m-1-5.8q-1.2 0-1.9-.6q-.6-.6-.6-1.4q0-.7.4-1.4q.5-.6 1.3-1q.7-.4 1.8-.4q1.3 0 1.9.7q.6.6.6 1.4q0 .8-.5 1.4q-.4.6-1.2 1q-.8.3-1.8.3m8.1 13.6q.7 0 1.1-.4q.4-.3.4-.9q0-.4-.2-.8q-.2-.3-.7-.7q-.5-.4-1.4-.9q-1.1-.7-1.8-1.2q-.6-.6-.9-1.2q-.3-.6-.3-1.4q0-1.2.7-2.2q.8-.9 2.2-1.5q1.4-.6 3.5-.6q1.6 0 2.6.4q1.1.4 1.6 1.1q.5.6.5 1.5q.1.9-.3 1.3q-.3.5-.9.5q-.6 0-1-.4q-.5-.4-.9-1.3q-.4-.9-1-1.3q-.5-.4-1.2-.4q-.6 0-1 .3q-.4.4-.4 1q0 .4.2.8q.1.3.6.8q.5.4 1.5 1q1.2.8 1.9 1.4q.6.6.9 1.2q.2.6.2 1.3q0 1.2-.8 2.1q-.7.9-2.1 1.4q-1.5.6-3.4.6q-1.8 0-2.9-.5q-1.1-.4-1.7-1.2q-.5-.7-.5-1.6q0-.7.3-1.2q.4-.4 1-.4q.7 0 1.1.4q.5.5.9 1.3q.5 1 1 1.3q.6.4 1.2.4m12.6-3.9q.1 1 .5 1.6q.7 1 2.1 1q.7 0 1.3-.2q.7-.3 1.2-.8q.6-.4 1-1.1q.4-.4.6-.5q.2-.2.5-.2q.3 0 .5.3q.2.3.1.9q-.3 1.2-1.2 2.1q-.9 1-2.4 1.7q-1.4.6-3.6.6q-1.9 0-3.2-.7q-1.2-.7-1.8-1.9q-.5-1.2-.3-2.9q.1-1.7.8-3.1q.7-1.4 1.8-2.5q1.1-1 2.6-1.6q1.5-.6 3.2-.6q1.3 0 2.2.4q.9.5 1.3 1.3q.5.8.6 1.8q0 .2.1.4q.1.3.3.3q.2.1.3.2q.1.1.1.3q0 .3-.2.6q-.2.2-.9.4q-.6.2-1.5.4q-1 .3-2.1.6q-1.1.4-2.2.7q-.9.3-1.7.5m0-1.4q.4-.1.9-.3q.8-.2 1.7-.5q.6-.2 1-.3q.1-.3.2-.7q0-.6.1-1.5q0-.7-.3-1.2q-.3-.4-.8-.4q-.4 0-.9.3q-.5.4-.9 1.1q-.4.6-.6 1.5q-.3.9-.4 2M144.1 20.9q.3.1.4.4q.1.4-.3 1.1q-.8 1.6-2 2.7q-1.2 1.1-2.7 1.7q-1.6.5-3.4.5q-2.4 0-4.1-1q-1.8-1.1-2.5-3.2q-.8-2.1-.2-5.2q.4-2.2 1.4-4.1q1-1.8 2.5-3.2q1.4-1.4 3.2-2.1q1.8-.8 3.7-.8q.9 0 1.5.2q.6.2 1 .4q.4.2.7.4q.3.2.5.2q.2 0 .5-.2q.2-.2.5-.4q.2-.2.5-.4q.2-.1.5-.1q.4 0 .6.2q.2.2.2.6l-.1 5.1q0 .4-.3.6q-.2.2-.6.2q-.7 0-1-.8l-.2-.9q-.5-1.8-1.4-2.5q-.8-.8-2.1-.8q-1 0-2 .6q-.9.5-1.7 1.5q-.8 1.1-1.4 2.5q-.6 1.4-.9 3.2q-.5 2.7-.2 4.4q.3 1.6 1.1 2.3q.9.8 2.2.8q.8 0 1.6-.4q.8-.3 1.6-1q.8-.7 1.5-1.9q.4-.4.7-.6q.4-.2.7 0m2.8-3.1q-.2-.1-.2-.4q0-.3.2-.8q.4-.8 1.1-1.3q.7-.6 1.6-.9q.8-.3 1.8-.3q1 0 1.4.4q.5.4.5 1.2q0 .5-.2 1.1q-.1.3-.2.6q.6-1.1 1.3-1.8q.8-.8 1.6-1.1q.9-.4 1.6-.4q1.2 0 1.9.7q.6.8.6 2q-.1 1-.5 1.7q-.4.8-1 1.2q-.6.4-1.4.4q-.8 0-1.1-.4q-.4-.4-.4-.8q0-.4.1-.7q.1-.3.1-.6q0-.3-.1-.5q-.2-.2-.4-.2q-.4 0-.9.5q-.5.4-1 1.4q-.5 1-1.1 2.6q-.3 1-.4 1.5q-.1.6-.1 1.1q0 .4.1.7q.2.2.4.4q.2.2.2.6q0 .5-.5.9q-.4.3-1.3.5q-1 .3-2.4.3q-.9 0-1.3-.4q-.4-.4-.4-1.1q0-.7.3-1.7l1.9-5.4q.4-.9.3-1.3q-.1-.4-.4-.4q-.2 0-.4.1q-.2.1-.5.4q-.2.2-.4.2q-.2.1-.4 0m28.6 5.8q.3.2.3.5q0 .3-.3.7q-.6 1.2-1.8 1.9q-1.2.7-2.8.7q-1 0-1.5-.4q-.6-.4-.6-1.2q0-.5.2-1.1q.2-.5.5-1q-.1.1-.2.2q-.9 1.3-2 2q-1 .8-2 1.1q-1 .4-1.9.4q-1.2 0-1.8-.6q-.6-.5-.6-1.5q0-.9.4-2.2l1.5-4.3q.3-1 .2-1.3q-.1-.4-.4-.4q-.1 0-.3.1q-.2.1-.5.3q-.3.3-.5.3q-.1.1-.3 0q-.2-.1-.2-.4q-.1-.3.2-.8q.6-1.1 1.8-1.8q1.2-.7 2.7-.7q1.2 0 1.8.4q.6.5.6 1.4q0 .8-.4 2l-1.5 4.3q-.4 1-.3 1.5q.1.5.7.5q.4 0 .9-.3q.5-.3 1-.8q.6-.5 1-1.3q.5-.8.9-1.7q.2-.8.4-1.3q.2-.5.2-.8q.1-.4.1-.7q0-.4-.1-.7q-.1-.3-.1-.8q0-.8.9-1.2q1-.5 2.8-.5q1.2 0 1.5.8q.2.8-.3 2.3l-2 5.4q-.3 1-.2 1.3q.1.4.4.4q.1 0 .3-.1q.2-.1.5-.3q.3-.2.5-.3q.2-.1.3 0m10.5.6l1.7-5q.4-1 .3-1.5q-.1-.5-.7-.5q-.5 0-1.2.5q-.7.5-1.3 1.4q-.7 1-1.2 2.3q-.2.7-.4 1.2q-.2.5-.3.9q-.1.3-.1.6q0 .4.2.7q.1.4.1.8q0 .8-1 1.3q-.9.5-2.7.5q-1.2 0-1.5-.9q-.3-.8.3-2.3l1.9-5.4q.4-.9.3-1.3q-.1-.4-.4-.4q-.2 0-.4.1q-.2.1-.4.4q-.3.2-.5.2q-.2.1-.4 0q-.2-.1-.2-.4q0-.3.2-.8q.6-1.1 1.9-1.8q1.2-.7 2.8-.7q1 0 1.5.4q.5.4.5 1.2q0 .4-.2 1q-.1.5-.4 1q.4-.5.8-1q1.3-1.4 2.7-2q1.3-.6 2.5-.6q1.2 0 1.8.4q.6.4.6 1.3q0 .4-.2 1q-.1.3-.3.8q0 0 0 0q.9-1.3 2-2.1q1-.8 2-1.1q1-.3 1.9-.3q1.2 0 1.8.5q.5.6.6 1.5q0 1-.5 2.2l-1.4 4.3q-.4 1-.3 1.4q.1.3.4.3q.2 0 .4-.1q.2 0 .5-.3q.3-.2.4-.3q.2 0 .4.1q.2.1.2.4q0 .3-.2.8q-.6 1.1-1.8 1.8q-1.2.7-2.8.7q-1.1 0-1.7-.5q-.6-.5-.6-1.3q0-.9.4-2.1l1.5-4.3q.3-1 .2-1.5q-.1-.5-.6-.5q-.6 0-1.2.5q-.7.5-1.4 1.4q-.6 1-1.1 2.3q-.3.7-.4 1.2q-.2.5-.3.9q-.1.3-.1.6q0 .4.2.7q.1.4.1.8q0 .8-1 1.3q-.9.5-2.7.5q-.8 0-1.2-.4q-.4-.4-.4-1.1q0-.7.4-1.7m24-12.2l-1.3 4.4q1-1.2 2.2-1.8q1.3-.5 2.5-.5q1.8 0 2.7 1q.9 1.1.9 2.9q0 1.9-.6 3.6q-.7 1.7-1.8 3q-1.2 1.3-2.6 2q-1.4.8-2.9.8q-1.7 0-2.7-.9q-.6-.5-.8-1.2l-1.2 1q-.5.5-.9.6q-.5.2-.8.2q-.6 0-.8-.5q-.2-.5.1-1.8l2.9-10.3q.7-2.2 1.9-3.7q1.2-1.6 3-2.4q1.9-.8 4.6-.8q2.1 0 3.3.7q1.1.6 1.1 1.7q0 .9-.6 1.5q-.5.7-1.5.7q-.7 0-1.3-.4q-.6-.4-1.1-1q-.6-.5-1.1-.9q-.5-.4-1-.4q-.8 0-1.3.6q-.5.6-.9 1.9m1.2 4.3q-.5 0-1.1.5q-.5.5-1 1.3q-.5.8-1 1.8q-.4 1-.6 2q-.3 1.1-.3 2q0 .8.3 1.3q.3.4.8.4q.5 0 1.1-.5q.6-.4 1.1-1.2q.5-.8.9-1.8q.4-.9.7-2q.2-1.1.2-2.2q0-.6-.1-1q-.2-.3-.4-.5q-.3-.1-.6-.1" fill="#3b2416"/><path d="M124.2 29.6q0 .4-.4.5q-.5.2-1.1.1q-.7 0-1.4-.2q-.7-.2-1.1-.5q-.6-.1-1.5-1.1q-.8-1-2-2.3q-1.2.6-2 1q-.7.4-1.3.7q-.6.2-1.5.5q-2 .2-3.6-.4q-.3-.1-.7-.4q-.5-.2-.9-.5q-.4-.3-.6-.5q-.1-.1-.2-.6q-.1-.4-.1-.9q0-.5 0-.6q.1-.2.5-.9q.5-.7 1.2-1.6q.6-.9 1.4-1.8q.8-.9 1.6-1.7q-.7-1.1-1-2.1q-.3-1 0-2.2q.3-1.2 1.2-2.7q.3-.5.7-1q.5-.6 1.1-1.1q.5-.6.9-.9q.3-.3.4-.2q0 0 0 0q.1.2.2.2q.2-.1.3-.1q.1-.1.5-.1q.4.1.9.1q.5.1.9.2q1.1.2 1.5.3q.5.1.8.5q.5.3.9.8q.4.5.6 1q.3.4.3.7q0 .4-.6 1.2q-.7.8-1.7 1.7q-.4.5-.8.9l-.4.3q0 .2-.1.4q-.2.2-.4.3q-.3.3-.9.8q-.6.6-1.1 1q-.5.5-.5.5q-.1.1.2.5q.2.4.6 1q.4.5.8 1q.4.5.7.9q.4.3.5.3q1-.9 2-1.8q1.1-1 2.2-2q.8-.8 1.2-1q.3-.2.6-.1q.2.1.4.3q.4 0 .5.5q0 .5-.1.9q-.2.4-.2.5q-.4.5-1 1.1q-.7.6-1.4 1.3q-.7.6-1.4 1.2q-.7.6-1.1 1.1l.4.4q.3.5.7.8q1 1 1.5 1.4q.6.4 1.3.7q.9.3 1.2.7q.4.4.4 1m-14.4-3.9q.9.3 1.5.2q.6-.1 1.4-.5q.7-.4 1.9-1.2l.6-.4l-.8-.9q-.2-.2-.5-.7q-.2-.4-.7-.9q-.4-.4-.5-.6l-.2-.3q-.1 0-.4.3q-.3.3-.7.7q-.3.4-.5.7q-.7.6-1 1.1q-.4.5-.8 1.2q-.2.5-.2.7q.1.2.3.3q.3.1.6.3m2.8-9q.3-.4.9-.8q.6-.5 1.3-1q.7-.5 1.3-1.1q.6-.6.9-1.1q.4-.6.2-1.1q0-.1-.3-.2q-.3-.2-.6-.3q-.4-.1-.8-.1q-.6-.1-1.1.4q-.5.5-1.2 1.5q-.7 1.1-1 2q-.2.9.4 1.8" fill="#b5532b"/><path d="M48.7 40.5h-2v-4.9h1.9q.9 0 1.3.4q.4.3.4 1q0 .3-.2.6q-.2.3-.6.4q.4.1.7.4q.3.3.3.7q0 .7-.5 1q-.4.4-1.3.4m-1.2-2.1v1.4h1.2q.5 0 .7-.2q.2-.1.2-.5q0-.3-.2-.5q-.2-.2-.7-.2h-1.2m0-2.1v1.4h1.1q.9 0 .9-.7q0-.7-.9-.7h-1.1m10.9-.7l1.9 4.9h-.9l-.4-1.3h-2.1l-.5 1.3h-.8l1.9-4.9h.9m-.5.7l-.8 2.3h1.6l-.8-2.3m10.9-.7h.9l-1.8 2l1.9 2.9h-1l-1.5-2.4l-.8.9v1.5h-.8v-4.9h.8v2.5l2.3-2.5m10.1 4.9h-3.7v-4.9h3.6v.7h-2.8v1.4h2.2v.7h-2.2v1.4h2.9v.7m5.6-4.9h2q.8 0 1.3.4q.4.4.4 1.1q0 .7-.4 1q-.3.2-.6.3l1.3 2.1h-.9l-1.2-2h-1.1v2h-.8v-4.9m.8 2.3h1.2q.5 0 .7-.2q.2-.2.2-.6q0-.4-.2-.6q-.2-.2-.7-.2h-1.2v1.6m11.5-2.3h.9l-1.7 3v1.9h-.8v-1.9l-1.8-3h.9l.9 1.6l.4.7l.4-.7l.8-1.6" fill="#3b2416" fill-opacity=".7"/></svg>'/*/logo*/;
const bakery = reskin({
  id: 'bakery', biz: 'Rise & Crumb Bakery', fonts: 'Fraunces:ital,opsz,wght@1,9..144,400;1,9..144,700|Caveat:wght@600|Work Sans:wght@400;500', logo: LG_bakery,
  nav: '<span class="x">Today\'s bake</span><span class="x">Cakes</span><span class="x">Visit</span>',
  oldName: 'Rise and Crumb Bakery Inc.', oldBlink: 'ORDER CAKES BY PHONE ONLY', oldText: 'We bake fresh bread and pastries daily. Visit our store during business hours. Custom cakes available with 2 weeks notice. Prices subject to change.',
  copy: `<h4>Smells like<br><em>fresh bread.</em></h4><p class="hand">Now it looks like it too.</p><p>Warm photos, today's bake list, and cake orders that don't need a phone call.</p><button type="button" class="go" data-try>Make mine this warm</button>`,
  after: `<div class="nw"><nav><b>${LG_bakery}</b><span>Today's bake</span><span>Cakes</span><span class="call">Order ahead</span></nav><div class="hero"><div><h5>Baked before<br>you woke up.</h5><p class="hand">sourdough's out at 7 ☀</p><u>See today's bake</u></div><div class="loaf"></div></div><div class="list"><span>Country sourdough <b>$9</b></span><span>Cardamom bun <b>$4.5</b></span><span>Rye &amp; seed <b>$10</b></span></div></div>`,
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
.w-bakery>.hd nav span{font:500 14px 'Work Sans';color:#3b2416}
.w-bakery .stats div{background:#fff6e8;border:1px solid #e5d1b3}.w-bakery .stats b{font:italic 700 20px Fraunces;color:#b5532b}
@media(max-width:800px){.w-bakery .in{grid-template-columns:1fr}}`,
  scene(root, c) { const cv = c.canvas(root); const P = Array.from({ length: 90 }, () => ({ x: Math.random(), y: Math.random(), r: Math.random() * 2.2 + .4, s: Math.random() * .03 + .01 }));
    c.loop((t, dt) => { const { g, w, h } = cv; g.clearRect(0, 0, w, h); const gr = g.createRadialGradient(w * .7, h * .3, 0, w * .7, h * .3, w * .7); gr.addColorStop(0, 'rgba(255,214,150,.45)'); gr.addColorStop(1, 'rgba(255,214,150,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      g.fillStyle = 'rgba(255,255,255,.85)'; P.forEach(p => { p.y += p.s * dt * 3; p.x += Math.sin(t + p.r * 3) * .0006; if (p.y > 1) p.y = 0; g.beginPath(); g.arc(p.x * w, p.y * h, p.r, 0, 7); g.fill(); }); }); }
});

const LG_landscape = /*logo:landscape*/'<svg viewBox="0 0 178.8 42" role="img" aria-label="Greenline Landscapes"><g fill="none" stroke="#b6e36b" stroke-width="2.4" stroke-linecap="round"><path d="M2 38A16 16 0 0 1 34 38"/><path d="M8.5 38A9.5 9.5 0 0 1 27.5 38"/><path d="M14.5 38A3.5 3.5 0 0 1 21.5 38"/></g><path d="M50.5 35.7q-2.7 0-4.5-.4q-1.7-.4-2.5-1.2q-.8-.8-.8-2q0-1.4 1.1-2.3q1.1-.9 3.3-1.1v-.6q-1.7 0-2.6-.4q-.9-.3-.9-1.2q0-.9.9-1.6q.9-.7 3-1.1v-.7q-1.9-.1-3-1.2q-1.1-1.1-1.1-2.9q0-1.6.8-2.8q.9-1.3 2.6-2q1.8-.8 4.4-.8h8.5v3.8l-5.2-.7v.7q2 .3 2.9 1q.8.6.8 1.8q0 1.2-.8 2.2q-.9.9-2.4 1.5q-1.6.5-3.7.5q-.4 0-.8 0q-.5 0-1.7-.2q-.5.5-.8.8q-.2.3-.2.5q0 .2.1.3q.2.2.5.2q.3 0 .6 0h5q.6 0 1.6.1q1 .1 2 .5q1 .4 1.7 1.3q.7.9.7 2.6q0 1.8-1 3q-1 1.3-3.1 1.8q-2.1.6-5.4.6m.7-3.9q1.8 0 2.8-.2q1-.2 1.3-.6q.4-.4.4-1q0-.6-.2-.9q-.2-.3-.5-.4q-.4-.2-.7-.2q-.4 0-.6 0h-4q-1.2 0-1.7.5q-.6.6-.6 1.3q0 .6.4.9q.4.3 1.2.4q.8.2 2.2.2m-.2-10q1.3 0 2-.8q.6-.7.6-1.8q0-1.1-.7-1.9q-.6-.8-1.9-.8q-1.3 0-2 .8q-.7.8-.7 1.9q0 .8.3 1.3q.3.6.9.9q.6.4 1.5.4m15.5 8.2h-5v-16.4h4.1l.1 5.6h.6q.2-2.2.8-3.5q.6-1.3 1.8-1.9q1.1-.5 2.8-.5q.2 0 .5 0q.3 0 .7.1l-.1 5.3q-.5-.3-1.1-.3q-.6-.1-1-.1q-1.2 0-2.1.4q-.9.5-1.4 1.5q-.5.9-.7 2.4v7.4m15.4.4q-2.1 0-3.7-.5q-1.6-.6-2.7-1.6q-1.2-1.1-1.8-2.6q-.5-1.6-.5-3.6q0-1.9.5-3.6q.6-1.6 1.7-2.8q1-1.2 2.6-1.9q1.6-.6 3.5-.6q2 0 3.5.6q1.5.7 2.5 1.9q1 1.2 1.4 3q.5 1.8.3 4.1l-11.2.1q.1 1.9 1 2.8q1.1 1.2 2.8 1.2q.9 0 1.4-.3q.6-.2.9-.6q.4-.3.6-.7q.2-.5.3-.9l4.4 1q-.3 1.1-.8 2q-.6 1-1.5 1.6q-.9.7-2.2 1.1q-1.3.3-3 .3m-3.8-10.1l6.6-.1q0-.7-.3-1.3q-.4-1-1.1-1.4q-.8-.5-1.7-.5q-1.1 0-1.9.6q-.8.6-1.3 1.7q-.2.4-.3 1m20.7 10.1q-2 0-3.6-.5q-1.6-.6-2.8-1.6q-1.1-1.1-1.7-2.6q-.6-1.6-.6-3.6q0-1.9.6-3.6q.6-1.6 1.6-2.8q1.1-1.2 2.7-1.9q1.5-.6 3.5-.6q2 0 3.5.6q1.5.7 2.4 1.9q1 1.2 1.5 3q.5 1.8.3 4.1l-11.3.1q.2 1.9 1.1 2.8q1.1 1.2 2.8 1.2q.8 0 1.4-.3q.5-.2.9-.6q.4-.3.6-.7q.2-.5.3-.9l4.3 1q-.2 1.1-.8 2q-.5 1-1.4 1.6q-.9.7-2.2 1.1q-1.3.3-3.1.3m-3.8-10.1l6.6-.1q0-.7-.2-1.3q-.4-1-1.2-1.4q-.8-.5-1.7-.5q-1 0-1.9.6q-.8.6-1.2 1.7q-.2.4-.4 1m18 9.7h-5v-16.4h4l.1 4.8h.6q.4-1.7 1.2-2.9q.7-1.2 1.8-1.7q1.2-.6 2.7-.6q2.9 0 4.4 2q1.5 2 1.5 6.4v8.4h-5v-7.8q0-2.6-.7-3.7q-.7-1.2-2.2-1.2q-1.1 0-1.9.7q-.8.7-1.1 1.9q-.4 1.2-.4 2.7v7.4m18.6 0h-4.9v-22.3h4.9v22.3m7.6 0h-5v-16.4h5v16.4m7.6 0h-4.9v-16.4h4v4.8h.7q.4-1.7 1.1-2.9q.8-1.2 1.9-1.7q1.1-.6 2.7-.6q2.9 0 4.4 2q1.5 2 1.5 6.4v8.4h-5v-7.8q0-2.6-.8-3.7q-.7-1.2-2.1-1.2q-1.2 0-2 .7q-.7.7-1.1 1.9q-.4 1.2-.4 2.7v7.4m21.5.4q-2 0-3.6-.5q-1.6-.6-2.8-1.6q-1.1-1.1-1.7-2.6q-.6-1.6-.6-3.6q0-1.9.6-3.6q.6-1.6 1.6-2.8q1.1-1.2 2.7-1.9q1.5-.6 3.5-.6q2 0 3.5.6q1.5.7 2.5 1.9q.9 1.2 1.4 3q.5 1.8.3 4.1l-11.3.1q.2 1.9 1.1 2.8q1.1 1.2 2.8 1.2q.8 0 1.4-.3q.5-.2.9-.6q.4-.3.6-.7q.2-.5.3-.9l4.3 1q-.2 1.1-.8 2q-.5 1-1.4 1.6q-.9.7-2.2 1.1q-1.3.3-3.1.3m-3.8-10.1l6.6-.1q0-.7-.2-1.3q-.4-1-1.2-1.4q-.8-.5-1.7-.5q-1 0-1.9.6q-.8.6-1.2 1.7q-.2.4-.4 1" fill="#eef6e8"/><path d="M132.1 9.2Q133.7 2 141.7 2.6Q140.1 9.8 132.1 9.2Z" fill="#b6e36b"/></svg>'/*/logo*/;
const landscape = reskin({
  id: 'landscape', biz: 'Greenline Landscapes', fonts: 'Bricolage Grotesque:opsz,wght@12..96,500;12..96,800', logo: LG_landscape,
  nav: '<span class="x">Projects</span><span class="x">Plan my yard</span><span class="x">Upkeep</span>',
  oldName: 'GreenLine Lawn & Landscape LLC', oldBlink: 'FREE ESTIMATES!!! CALL TODAY!!!', oldText: 'We offer mowing, mulching, hardscaping, tree trimming and snow removal. Serving residential and commercial customers since 1998. Fully insured.',
  copy: `<h4>Curb appeal,<br><em>for your website.</em></h4><p>Big project photos, a yard planner and estimates booked straight into the calendar.</p><button type="button" class="go" data-try>Grow my bookings</button>`,
  after: `<div class="nw"><div class="hero"><nav><b>${LG_landscape}</b><span>Projects</span><span>Plan my yard</span><span class="call">Free estimate</span></nav><h5>Yards people<br>slow down for.</h5><u>Plan my yard →</u></div><div class="row"><div>Patios</div><div>Planting</div><div>Lighting</div><div>Upkeep</div></div></div>`,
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
.w-landscape>.hd nav span{font:500 14px 'Bricolage Grotesque';color:#eef6e8}
.w-landscape .stats div{background:rgba(182,227,107,.12)}.w-landscape .stats b{color:#b6e36b;font-weight:800;font-size:20px}
@media(max-width:800px){.w-landscape .in{grid-template-columns:1fr}}`,
  scene(root, c) { const cv = c.canvas(root); const blades = Array.from({ length: 260 }, (_, i) => ({ x: Math.random(), h: 40 + Math.random() * 90, p: Math.random() * 6, c: 30 + Math.random() * 40 }));
    c.loop(t => { const { g, w, h } = cv; g.fillStyle = '#0f2418'; g.fillRect(0, 0, w, h); g.lineCap = 'round';
      blades.forEach(b => { const x = b.x * w, sway = Math.sin(t * 1.4 + b.p + x * .004) * 14; g.strokeStyle = `hsl(${85 + b.c * .3},${45 + b.c * .3}%,${18 + b.c * .4}%)`; g.lineWidth = 3; g.beginPath(); g.moveTo(x, h); g.quadraticCurveTo(x + sway * .3, h - b.h * .5, x + sway, h - b.h); g.stroke(); }); }); }
});

export const A = { moving, millwork, tile, solar, heat, windows, plumber, bakery, landscape };
