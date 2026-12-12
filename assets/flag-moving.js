// Flagship: Quote builder × Carryall Moving. A procedural box truck that loads itself as the move grows,
// then closes up and drives the distance you set: road, mile markers, a pin at each end.
const $ = (r, s) => r.querySelector(s);
const SIZES = [
  { n: 'Studio', base: 450, boxes: 9, furn: ['bed'], truck: 16 },
  { n: '1 bed', base: 650, boxes: 14, furn: ['bed', 'sofa'], truck: 16 },
  { n: '2 bed', base: 950, boxes: 22, furn: ['bed', 'sofa', 'bed2', 'table'], truck: 20 },
  { n: '3 bed', base: 1350, boxes: 30, furn: ['bed', 'sofa', 'bed2', 'table', 'bed3', 'dresser'], truck: 26 },
  { n: '4 bed+', base: 1850, boxes: 40, furn: ['bed', 'sofa', 'bed2', 'table', 'bed3', 'dresser', 'bed4', 'fridge'], truck: 26 }
];
// the trip on screen: longer moves get a longer road and a longer drive, eased so 500 miles doesn't take a minute
const tripLen = m => 110 + 300 * Math.sqrt(Math.max(0, m - 5) / 495);   // world units of road
const tripTime = m => 3.6 + 6 * Math.sqrt(Math.max(0, m - 5) / 495);   // seconds behind the wheel
const SETTLE = 2400;
const hasGL = () => { try { const t = document.createElement('canvas'); return !!(t.getContext('webgl2') || t.getContext('webgl')); } catch (e) { return false; } };  // ms after the last change before the truck sets off on its own

const LG_moving = /*logo:moving*/'<svg viewBox="0 0 203.7 47" role="img" aria-label="Carryall Moving"><path d="M19.7 2L37.9 12.5L19.7 23L1.5 12.5Z" fill="#dcbc8e" stroke="#2a1d12" stroke-width="1.8" stroke-linejoin="round"/><path d="M1.5 12.5L19.7 23L19.7 44L1.5 33.5Z" fill="#c49a6c" stroke="#2a1d12" stroke-width="1.8" stroke-linejoin="round"/><path d="M19.7 23L37.9 12.5L37.9 33.5L19.7 44Z" fill="#a97f52" stroke="#2a1d12" stroke-width="1.8" stroke-linejoin="round"/><path d="M7.8 8.9L13.4 5.7L31.6 16.2L26 19.4ZM26 19.4L31.6 16.2L31.6 37.2L26 40.4Z" fill="#b5341c"/><path d="M19.7 2L37.9 12.5L37.9 33.5L19.7 44L1.5 33.5L1.5 12.5Z" fill="none" stroke="#2a1d12" stroke-width="1.8" stroke-linejoin="round"/><path d="M57.2 15v-4.8q.2-.1.7-.1h.8q2 0 3.9.3q1 .2 1.6.3v4.3q-.5 0-1.5-.1q-1.5-.2-2.5-.2q-1.2 0-1.9.1q-.7.1-1.1.2m1.5 16.2q-3 0-4.8-.5q-1.7-.5-2.6-1.7q-.9-1.2-1.2-3.1q-.3-2-.3-5.2q0-2.9.2-4.6q.2-1.8.8-3q.7-1.2 1.9-1.9q1.2-.7 3.2-.9v10.4q0 1.7.1 3.2q0 1.2.4 1.8q.4.6 1.3.8q.8.2 2.5.2q1.7 0 2.9-.2q.5 0 1.2-.1v4.3q-1.5.3-3.4.5q-1 0-2.2 0m7.7-.2l6.5-20.6h.6l2.3 8.2l-3.4 12.4h-6m14.3 0l-1-3.7h-5l1.2-4.6h2.4l-3.5-12.3h5.5l6.6 20.6h-6.2m9.1 0v-20.6h6v20.6h-6m11.1 0l-2.7-7h-1.2v-4.6h1.1q.9 0 1.4-.1q.4-.1.7-.3q.3-.2.3-.6q.1-.4.1-1.2q0-.8-.1-1.3q0-.4-.3-.6q-.2-.2-.7-.3q-.5 0-1.4 0h-1.1v-4.6h3.1q2.2 0 3.5.4q1.3.4 2 1.3q.7.8.9 2q.2 1.2.2 3.1q0 2.4-.4 3.7q-.7 1.7-2.2 2.4l3.1 7.7h-6.3m10 0v-20.6h6v20.6h-6m11.1 0l-2.6-7h-1.2v-4.6h1q.9 0 1.4-.1q.5-.1.7-.3q.3-.2.4-.6q.1-.4.1-1.2q0-.8-.1-1.3q-.1-.4-.4-.6q-.2-.2-.7-.3q-.4 0-1.4 0h-1v-4.6h3q2.2 0 3.5.4q1.3.4 2 1.3q.7.8.9 2q.2 1.2.2 3.1q0 2.4-.4 3.7q-.6 1.7-2.2 2.4l3.1 7.7h-6.3m14 0v-6.8l-.2-.6l-.8-1.5l-.8-1.6q-.1-.2-.3-.7l-1.2-2.5l-3.3-6.9h6.1l6.5 13.8v6.8h-6m6.7-8.2l-2.8-6l2.8-6.4h6l-2.3 4.8l-1 2.1l-1.9 3.9l-.8 1.6m4.7 8.2l6.6-20.6h.5l2.4 8.2l-3.5 12.4h-6m14.4 0l-1.1-3.7h-5l1.3-4.6h2.4l-3.6-12.3h5.5l6.6 20.6h-6.1m9 0v-20.6h6v20.6h-6m7.3 0v-4.8h6.4v4.8h-6.4m9.8 0v-20.6h6v20.6h-6m7.3 0v-4.8h6.4v4.8h-6.4" fill="#2a1d12"/><path d="M51.3 43.5h-1.3v-5.6h2.1l.7 2.5q0 .1.1.3q.1.3.1.5q.1.3.1.4h.1q0-.1.1-.3q0-.2.1-.5q0-.2.1-.4l.7-2.5h2.1v5.6h-1.5v-2.4q0-.4 0-.7q0-.4 0-.7q.1-.3.1-.4h-.1q0 .1-.1.4q0 .2-.1.4q-.1.3-.1.5l-.8 2.9h-1.2l-.8-2.9l-.1-.4q-.1-.3-.2-.5q0-.2-.1-.4q0 .2 0 .5q0 .3 0 .7q0 .3 0 .6v2.4m11.7.1q-.9 0-1.6-.3q-.7-.3-1-1q-.4-.6-.4-1.6q0-1 .4-1.6q.3-.7 1-1q.7-.3 1.6-.3q.9 0 1.6.3q.6.3 1 1q.3.6.3 1.6q0 1-.3 1.6q-.4.7-1 1q-.7.3-1.6.3m0-1.1q.3 0 .6-.2q.3-.1.5-.3q.1-.2.2-.5q.1-.3.1-.6v-.4q0-.4-.1-.7q-.1-.3-.2-.5q-.2-.2-.5-.3q-.3-.1-.6-.1q-.4 0-.7.1q-.2.1-.4.3q-.2.2-.3.5q-.1.3-.1.7v.4q0 .3.1.6q.1.3.3.5q.2.2.4.3q.3.2.7.2m9.8 1h-1.7l-2-5.6h1.5l1.1 3.1q0 .1 0 .3q.1.2.1.3q.1.2.1.3h.1q0-.1.1-.2q0-.2.1-.4q0-.1.1-.2l1-3.2h1.5l-2 5.6m7 0h-1.5v-5.6h1.5v5.6m5.4 0h-1.4v-5.6h1.3l2.1 2.6q0 0 .1.2q.1.1.2.2q.1.1.1.2h.1v-3.2h1.3v5.6h-1.3l-2.1-2.8q-.1-.1-.2-.2q-.1-.2-.2-.3v.1v3.2m10.4.1q-1.3 0-2.1-.7q-.7-.7-.7-2.2q0-1 .4-1.6q.3-.7 1-1q.7-.3 1.6-.3q.6 0 1.1.1q.5.1.9.4q.3.2.6.6q.2.4.2 1h-1.5q0-.3-.1-.4q-.1-.2-.2-.3q-.2-.2-.4-.2q-.3-.1-.5-.1q-.4 0-.7.1q-.3.1-.5.3q-.2.2-.3.5q-.1.3-.1.7v.4q0 .5.2.8q.2.4.5.6q.3.2.8.2q.4 0 .7-.2q.3-.1.5-.3q.1-.2.1-.5v-.1h-1.5v-1h3v3.1h-.9l-.1-.6q-.3.2-.6.4q-.3.2-.6.2q-.4.1-.8.1" fill="#b5341c"/><path d="M104.1 40.6H201.2" stroke="#b5341c" stroke-width="1.6"/></svg>'/*/logo*/;
const TRUCK_ICON = '<svg viewBox="0 0 22 12" aria-hidden="true"><path d="M1 1.5h12v7.5H1zM13 4h4.5l3 3v2H13z" fill="#2a1d12"/><circle cx="5" cy="10" r="1.7" fill="#2a1d12" stroke="#fbf7ef" stroke-width=".9"/><circle cx="16.5" cy="10" r="1.7" fill="#2a1d12" stroke="#fbf7ef" stroke-width=".9"/></svg>';
export const moving = {
  id: 'moving', biz: 'Carryall Moving', fonts: 'Saira Stencil One|Archivo:wdth,wght@75..100,400..800',
  css: `.w-moving{background:#e9dfcf;color:#2a1d12;font-family:Archivo,sans-serif}
.w-moving canvas.truck3d{position:absolute;inset:0;width:100%;height:100%;z-index:0;cursor:grab;touch-action:pan-y}
.w-moving canvas.truck3d:active{cursor:grabbing}
.w-moving .nav{position:absolute;top:0;left:0;right:0;z-index:2;display:flex;align-items:center;gap:22px;padding:16px clamp(16px,2.4vw,32px);font:700 13px Archivo;letter-spacing:.06em;text-transform:uppercase}
.w-moving .nav .lg{margin-right:auto;line-height:0}.w-moving .nav .lg svg{display:block;height:40px;width:auto}
.w-moving .nav span:not(.lg){opacity:.75}.w-moving .nav i{font-style:normal;padding:8px 12px;background:#2a1d12;color:#f4ead8}
.w-moving{min-height:780px!important}
.w-moving .clip{position:absolute;z-index:2;left:clamp(14px,2.4vw,32px);top:70px;bottom:clamp(14px,2.4vw,28px);width:min(380px,40%);display:flex;flex-direction:column;padding:22px 22px 18px;background:#c79f70;border-radius:6px;box-shadow:0 1px 0 rgba(255,255,255,.4) inset,0 22px 40px rgba(60,30,10,.35)}
.w-moving .clip::before{content:"";position:absolute;inset:0;border-radius:6px;background:repeating-linear-gradient(93deg,rgba(80,50,20,.06) 0 2px,transparent 2px 7px),repeating-linear-gradient(2deg,rgba(255,240,210,.08) 0 1px,transparent 1px 5px);pointer-events:none}
.w-moving .clip::after{content:"";position:absolute;top:-10px;left:50%;width:120px;height:30px;margin-left:-60px;background:rgba(236,220,170,.85);transform:rotate(-2deg);box-shadow:0 2px 4px rgba(0,0,0,.12)}
.w-moving h4{position:relative;font:400 clamp(34px,3.6vw,56px)/.9 'Saira Stencil One';margin:6px 0 8px}
.w-moving .sub{position:relative;font-weight:600;font-size:14.5px;margin:0 0 16px}
.w-moving .ctl{position:relative;margin:0 0 16px}
.w-moving .ctl-l,.w-moving .rng label{display:flex;justify-content:space-between;font:800 11px Archivo;letter-spacing:.16em;text-transform:uppercase;margin-bottom:8px}
.w-moving .rng output{font:400 18px 'Saira Stencil One';letter-spacing:.02em}
.w-moving .opts{display:grid;grid-template-columns:repeat(5,1fr);gap:5px}
.w-moving .st .opts{grid-template-columns:repeat(3,1fr)}
.w-moving .opts button{padding:10px 4px;border:2px solid #2a1d12;background:rgba(255,248,235,.35);color:#2a1d12;font:800 13px Archivo;cursor:pointer;border-radius:2px}
.w-moving .opts button[aria-pressed=true]{background:#2a1d12;color:#f4ead8}
.w-moving input[type=range]{width:100%;accent-color:#b5341c}
.w-moving .tgl{position:relative;display:flex;gap:10px;align-items:center;font-weight:700;font-size:14.5px;cursor:pointer;margin-bottom:6px}.w-moving .tgl input{width:20px;height:20px;accent-color:#b5341c}.w-moving .tgl i{display:none}
.w-moving .inv{position:relative;margin-top:auto;padding-top:14px;border-top:2px dashed rgba(42,29,18,.35)}
.w-moving .inv ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:4px 14px;font:700 13.5px Archivo}
.w-moving .inv li{display:flex;justify-content:space-between;border-bottom:1px solid rgba(42,29,18,.15);padding:3px 0}
.w-moving .inv li b{font:400 15px 'Saira Stencil One'}
.w-moving .label{position:absolute;z-index:2;right:clamp(14px,2.4vw,32px);bottom:48px;width:min(320px,38%);background:#fbf7ef;padding:16px 18px 14px;transform:rotate(1.2deg);box-shadow:0 14px 28px rgba(60,30,10,.3)}
.w-moving .label small{display:block;font:800 10px Archivo;letter-spacing:.2em;text-transform:uppercase;color:#7b6450}
.w-moving .label b{display:block;font:400 52px/1 'Saira Stencil One';margin:4px 0 2px}
.w-moving .label .meta{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin:10px 0;font:700 12px Archivo}
.w-moving .label .meta span{padding:6px 8px;background:#efe5d3}
.w-moving .fill{height:8px;background:#e2d6c1;margin-top:4px}.w-moving .fill i{display:block;height:100%;background:#b5341c;transition:width .6s cubic-bezier(.2,.8,.2,1)}
.w-moving .stamp{position:absolute;right:12px;top:12px;border:3px solid #b5341c;color:#b5341c;font:400 15px 'Saira Stencil One';padding:2px 7px;transform:rotate(-10deg);opacity:.85}
.w-moving .go{margin-top:12px;width:100%;padding:13px;border:0;background:#b5341c;color:#fff;font:800 14px Archivo;letter-spacing:.08em;text-transform:uppercase;cursor:pointer}
.w-moving .hint{position:absolute;z-index:2;left:50%;bottom:16px;transform:translateX(-50%);font:700 11px Archivo;letter-spacing:.14em;text-transform:uppercase;color:#5a4634;background:rgba(244,234,216,.85);padding:6px 10px;pointer-events:none}
.w-moving .fallback{position:absolute;inset:0;display:grid;place-items:center;font-weight:700;color:#7b6450}
@media(max-width:800px){.w-moving .nav{position:relative;order:-3;padding:12px 16px}.w-moving .nav .lg svg{height:34px}.w-moving .nav i{display:none}.w-moving canvas.truck3d{order:-2}.w-moving .hint{position:static;order:-1;transform:none;align-self:center;margin:10px 0 0}.w-moving .opts{grid-template-columns:repeat(3,1fr)}.w-moving .label b{font-size:44px}.w-moving .stamp{font-size:12px;top:10px;right:10px}}
@media(max-width:800px){.w-moving{flex-direction:column;min-height:0!important}.w-moving canvas.truck3d{position:relative;height:340px;flex:none}.w-moving .clip,.w-moving .label{position:relative;inset:auto;width:auto;margin:12px;transform:none}.w-moving .clip{top:auto}.w-moving .nav span:not(.lg){display:none}.w-moving .hint{top:300px;bottom:auto}}
.w-moving .route{position:relative;display:flex;align-items:center;gap:7px;margin:12px 0 2px}
.w-moving .route i{flex:none;width:11px;height:11px;border-radius:50% 50% 50% 0;transform:rotate(-45deg);background:#2a1d12}
.w-moving .route i.pb{background:#b5341c}
.w-moving .route .rl{position:relative;flex:1;height:2px;background:repeating-linear-gradient(90deg,#b5341c 0 6px,transparent 6px 10px)}
.w-moving .route .rt{position:absolute;top:50%;left:0;width:22px;height:12px;margin:-9px 0 0 -11px;line-height:0}
.w-moving .route .rt svg{display:block;width:22px;height:12px}
.w-moving .odo{display:flex!important;justify-content:space-between;gap:10px;margin-top:4px}
.w-moving .odo b{font:400 14px/1 'Saira Stencil One'!important;margin:0!important;color:#2a1d12;letter-spacing:.04em;display:inline!important}
.w-moving .again{margin-top:8px;width:100%;padding:10px;border:2px solid #2a1d12;background:transparent;color:#2a1d12;font:800 12.5px Archivo;letter-spacing:.08em;text-transform:uppercase;cursor:pointer}
.w-moving .again:disabled{opacity:.45;cursor:default}
.w-moving .vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.w-moving canvas.truck3d{transition:opacity .18s}`,
  mount(root, c) {
    root.insertAdjacentHTML('beforeend', `<div class="nav" data-hd><span class="lg" data-logo>${LG_moving}</span><span>Local moves</span><span>Long distance</span><span>Packing</span><i>Get a price</i></div>
<div class="clip"><h4>What's your move?</h4><p class="sub">Tell us the size and the distance. Watch the truck load up and drive it, and your price lands on the label.</p><div class="ctrls"></div><div class="inv"><span class="ctl-l">On the truck</span><ul></ul></div></div>
<div class="label"><span class="stamp">FRAGILE</span><small>Your moving price</small><b class="p">$0</b><small class="det"></small><div class="meta"><span class="tk"></span><span class="cr"></span></div><small>Truck filled</small><div class="fill"><i></i></div>
<div class="route" aria-hidden="true"><i class="pa"></i><span class="rl"><em class="rt">${TRUCK_ICON}</em></span><i class="pb"></i></div><small class="odo"><span class="os">Ready to roll</span><b class="om"></b></small>
<button type="button" class="go">Lock in this price</button><button type="button" class="again">Send the truck</button><span class="vh" role="status"></span></div>
<span class="hint">Drag to look inside the truck</span>`);
    const ctr = $(root, '.ctrls');
    const size = c.chips({ label: 'Home size', options: SIZES.map((s, i) => [String(i), s.n]), value: '2' });
    const miles = c.range({ label: 'Distance', min: 5, max: 500, step: 5, value: 30, out: v => v + ' mi' });
    const stairs = c.chips({ label: 'Stairs at either end', options: [['0', 'None'], ['1', 'One flight'], ['2', 'Two+']], value: '0', cls: 'st' });
    const pack = c.toggle({ label: 'We pack everything for you' });
    [size, miles, stairs, pack].forEach(x => ctr.append(x.el));

    let scene = null, dead = false, timer = 0;
    const odo = { s: $(root, '.os'), m: $(root, '.om'), rt: $(root, '.rt'), btn: $(root, '.again'), hint: $(root, '.hint'), live: $(root, '[role=status]') };
    // the trip, as the label shows it: state is idle | rolling | there
    function trip(state, mi, total) {
      odo.rt.style.left = (total ? Math.min(1, mi / total) * 100 : 0) + '%';
      if (state === 'idle') { odo.s.textContent = 'Ready to roll'; odo.m.textContent = total + ' mi'; odo.btn.textContent = 'Send the truck'; odo.btn.disabled = false; odo.hint.textContent = 'Drag to look inside the truck'; }
      else if (state === 'rolling') { odo.s.textContent = 'On the road'; odo.m.textContent = `Mile ${Math.round(mi)} of ${total}`; odo.btn.textContent = 'On the road…'; odo.btn.disabled = true; odo.hint.textContent = `On the road · mile ${Math.round(mi)} of ${total}`; }
      else { odo.s.textContent = 'Delivered'; odo.m.textContent = total + ' mi'; odo.btn.textContent = 'Load again ↺'; odo.btn.disabled = false; odo.hint.textContent = `Delivered · ${total} miles`; }
    }
    const say = t => { odo.live.textContent = t; };
    function settle() { clearTimeout(timer); if (!scene || c.reduce) return; timer = setTimeout(function go() { if (dead || !scene) return; if (!scene.ready()) { timer = setTimeout(go, 400); return; } scene.drive(); }, SETTLE); }

    function price() {
      const s = +size.get(), m = miles.get(), st = +stairs.get(), S = SIZES[s];
      const p = S.base + (m <= 50 ? m * 4 : 200 + (m - 50) * 2.2) + [0, 120, 260][st] + (pack.get() ? [220, 380, 560, 780, 1050][s] : 0);
      c.tween($(root, '.p'), p);
      $(root, '.det').textContent = `${S.n} · ${m} miles${pack.get() ? ' · packed for you' : ''}`;
      $(root, '.tk').textContent = `${S.truck} ft truck`; $(root, '.cr').textContent = `${s < 2 ? 2 : s < 4 ? 3 : 4} movers`;
      const cnt = {}; S.furn.forEach(k => { const n = { bed: 'Beds', bed2: 'Beds', bed3: 'Beds', bed4: 'Beds', sofa: 'Sofa', table: 'Dining table', dresser: 'Dresser', fridge: 'Fridge' }[k]; cnt[n] = (cnt[n] || 0) + 1; });
      $(root, '.inv ul').innerHTML = `<li>Boxes <b>${S.boxes}</b></li>` + Object.entries(cnt).map(([k, v]) => `<li>${k} <b>${v}</b></li>`).join('');
      if (scene) { scene.home(); scene.load(s, pack.get(), m); settle(); } else trip('idle', 0, m);
    }
    [size, miles, stairs, pack].forEach(x => x.on(price));
    $(root, '.go').addEventListener('click', () => { c.tryIt('Moving quote'); clearTimeout(timer); scene && scene.drive(); });
    odo.btn.addEventListener('click', () => { if (!scene) return; clearTimeout(timer); if (scene.state() === 'there') { scene.home(); scene.load(+size.get(), pack.get(), miles.get()); if (!c.reduce) settle(); } else scene.drive(); });

    const noGL = () => root.insertAdjacentHTML('afterbegin', '<div class="fallback">3D view unavailable on this device</div>');
    if (!hasGL()) noGL(); else import('/vendor/three.module.min.js').then(THREE => {
      if (dead) return;
      try { scene = build(THREE, root, c, { fill: pct => { $(root, '.fill i').style.width = pct + '%'; }, trip, say, poke: () => { if (scene && scene.state() === 'idle') settle(); } }); }
      catch (e) { scene = null; root.insertAdjacentHTML('afterbegin', '<div class="fallback">3D view unavailable on this device</div>'); return; }
      price();
    }).catch(() => { root.insertAdjacentHTML('afterbegin', '<div class="fallback">3D view unavailable on this device</div>'); });
    price();
    return { destroy() { dead = true; clearTimeout(timer); scene && scene.dispose(); scene = null; } };
  }
};

/* ---------- the 3D scene ---------- */
function rnd(seed) { let x = seed; return () => (x = (x * 16807) % 2147483647) / 2147483647; }

function build(THREE, root, c, ui) {
  const V3 = THREE.Vector3, reduce = c.reduce;
  const canvas = document.createElement('canvas'); canvas.className = 'truck3d'; canvas.setAttribute('aria-hidden', 'true');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });  // throws without WebGL
  root.prepend(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0xe9dfcf); scene.fog = new THREE.Fog(0xe9dfcf, 60, 150);
  const cam = new THREE.PerspectiveCamera(30, 1, .5, 400);
  const texs = [];
  const canvasTex = (w, h, draw, own = true) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (own) texs.push(t); return t; };

  // late-afternoon light: warm low sun, sky fill; the sun rides along with the truck
  scene.add(new THREE.HemisphereLight(0xfff3e0, 0x7a6450, .9));
  const sun = new THREE.DirectionalLight(0xffd9a8, 2.6); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -44, right: 44, top: 44, bottom: -44, near: 1, far: 120 }); sun.shadow.bias = -.0005; scene.add(sun, sun.target);
  const SUN = new V3(-26, 30, 22);

  // textures made in code: kraft board, tape, the painted truck side, asphalt, the road, a dry field, door slats
  const R = rnd(11);
  const kraft = canvasTex(256, 256, (g, w, h) => { g.fillStyle = '#c49a6c'; g.fillRect(0, 0, w, h); for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(${R() > .5 ? '90,58,28' : '235,210,170'},${R() * .16})`; g.fillRect(R() * w, R() * h, R() * 14 + 2, 1); } g.fillStyle = 'rgba(232,214,160,.95)'; g.fillRect(w * .44, 0, w * .12, h); g.fillStyle = 'rgba(60,35,15,.55)'; g.font = 'bold 22px sans-serif'; g.fillText('THIS SIDE UP', 20, h - 24); });
  const kraftPacked = canvasTex(256, 256, (g, w, h) => { g.drawImage(kraft.image, 0, 0); g.fillStyle = '#b5341c'; g.fillRect(w * .44, 0, w * .12, h); g.fillStyle = '#fff'; g.save(); g.translate(w * .5 + 6, h * .8); g.rotate(-Math.PI / 2); g.font = 'bold 14px sans-serif'; g.fillText('CARRYALL', 0, 0); g.restore(); });
  const side = canvasTex(1024, 448, (g, w, h) => { g.fillStyle = '#f4f0e8'; g.fillRect(0, 0, w, h); g.fillStyle = '#b5341c'; g.fillRect(0, h - 70, w, 34); g.fillStyle = '#2a1d12'; g.font = '700 150px Impact, "Arial Narrow", sans-serif'; g.fillText('CARRYALL', 46, 210); g.font = '700 46px Arial, sans-serif'; g.fillStyle = '#b5341c'; g.fillText('LOCAL · LONG DISTANCE · PACKING', 52, 290); for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(0,0,0,${R() * .025})`; g.fillRect(R() * w, R() * h, 3, 3); } });
  const asphalt = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#8f8678'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { const v = R(); g.fillStyle = `rgba(${v > .5 ? 255 : 0},${v > .5 ? 250 : 0},${v > .5 ? 240 : 0},${R() * .09})`; g.fillRect(R() * w, R() * h, 2, 2); } });
  asphalt.wrapS = asphalt.wrapT = THREE.RepeatWrapping; asphalt.repeat.set(4, 3);
  // 48 units of two-lane road per tile: edge lines, a double yellow center, a worn wheel track in each lane
  const road = canvasTex(512, 256, (g, w, h) => { g.fillStyle = '#7b746a'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { const v = R(); g.fillStyle = `rgba(${v > .5 ? '255,250,240' : '0,0,0'},${R() * .08})`; g.fillRect(R() * w, R() * h, 2, 2); }
    const z = u => (u + 17.5) / 24 * h; g.fillStyle = 'rgba(40,36,32,.12)'; [[-2.6, -1.2], [1.2, 2.6], [-13.6, -12.2], [-8.8, -7.4]].forEach(([a, b]) => g.fillRect(0, z(a), w, z(b) - z(a)));
    g.fillStyle = '#efe9dc'; g.fillRect(0, z(5.6), w, 4); g.fillRect(0, z(-16.6), w, 4); g.fillStyle = '#e0b23a'; g.fillRect(0, z(-5.9), w, 3.5); g.fillRect(0, z(-5.3), w, 3.5); });
  road.wrapS = THREE.RepeatWrapping;
  const field = canvasTex(512, 512, (g, w, h) => { g.fillStyle = '#d2c29c'; g.fillRect(0, 0, w, h); for (let i = 0; i < 7000; i++) { const t = R(); g.strokeStyle = t < .45 ? `rgba(150,140,90,${R() * .35})` : t < .8 ? `rgba(120,100,60,${R() * .25})` : `rgba(245,235,210,${R() * .4})`; g.lineWidth = 1 + R(); const x = R() * w, y = R() * h; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (R() - .5) * 3, y - 3 - R() * 6); g.stroke(); } });
  field.wrapS = field.wrapT = THREE.RepeatWrapping; field.repeat.set(60, 24);
  const slats = canvasTex(64, 512, (g, w, h) => { g.fillStyle = '#ece8df'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 26) { g.fillStyle = 'rgba(60,50,40,.22)'; g.fillRect(0, y, w, 2); g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(0, y + 2, w, 2); } g.fillStyle = '#2a2622'; g.fillRect(0, h - 18, w, 18); });
  const dash = canvasTex(64, 8, (g, w, h) => { g.fillStyle = '#b5341c'; g.fillRect(0, 0, w * .6, h); });
  dash.wrapS = THREE.RepeatWrapping;

  const M = (o) => new THREE.MeshStandardMaterial(o);
  const mat = { body: M({ map: side, roughness: .55 }), white: M({ color: 0xf4f0e8, roughness: .55 }), red: M({ color: 0xb5341c, roughness: .4, metalness: .1 }), dark: M({ color: 0x2a2622, roughness: .7 }), steel: M({ color: 0x9a9690, roughness: .35, metalness: .8 }), glass: M({ color: 0x6f8c9b, roughness: .1, metalness: .2 }), tire: M({ color: 0x1d1b19, roughness: .9 }), floor: M({ color: 0x7a5a3c, roughness: .8 }), kraft: M({ map: kraft, roughness: .85 }), kraftP: M({ map: kraftPacked, roughness: .85 }), fab: M({ color: 0x5f6b5a, roughness: .95 }), fab2: M({ color: 0x8a5a44, roughness: .95 }), wood: M({ color: 0x9a6b44, roughness: .6 }), mattress: M({ color: 0xefe9de, roughness: .95 }),
    door: M({ map: slats, roughness: .5, metalness: .15 }), lamp: M({ color: 0xfff2c8, emissive: 0xfff2c8, emissiveIntensity: .4 }) };

  // ground: a dry field everywhere, an asphalt lot with a dock at the start, the road out
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(1800, 720), M({ map: field, roughness: 1 })); ground.rotation.x = -Math.PI / 2; ground.position.set(560, -.02, 0); ground.receiveShadow = true; scene.add(ground);
  const lot = new THREE.Mesh(new THREE.PlaneGeometry(110, 72), M({ map: asphalt, roughness: .95 })); lot.rotation.x = -Math.PI / 2; lot.position.set(-24, 0, -2); lot.receiveShadow = true; scene.add(lot);
  for (let i = 0; i < 3; i++) { const line = new THREE.Mesh(new THREE.PlaneGeometry(.35, 22), M({ color: 0xf2eee4, roughness: .9 })); line.rotation.x = -Math.PI / 2; line.position.set(-9 + i * 11, .01, -2); scene.add(line); }
  const dock = new THREE.Mesh(new THREE.BoxGeometry(52, 4.2, 8), M({ color: 0xd8cfc0, roughness: .9 })); dock.position.set(-4, 2.1, -18); dock.receiveShadow = true; dock.castShadow = true; scene.add(dock);
  const shed = new THREE.Mesh(new THREE.BoxGeometry(56, 16, 14), M({ color: 0xcdbfa9, roughness: .95 })); shed.position.set(-4, 8, -29); shed.castShadow = shed.receiveShadow = true; scene.add(shed);

  const box = (w, h, d, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.castShadow = o.receiveShadow = true; return o; };
  // truck → body (rides on its springs, sways) → bodyIn (offset so the body pivots between the axles) → cab, cargo, load
  const truck = new THREE.Group(); scene.add(truck);
  const body = new THREE.Group(); truck.add(body); const bodyIn = new THREE.Group(); body.add(bodyIn);
  let cargo = null, L = 16; const W = 7.6, H = 7.2, FLOOR = 3.4;
  const cab = new THREE.Group(); bodyIn.add(cab);
  { const lower = box(7.4, 3.6, 7.6, mat.red); lower.position.set(0, 3.4, 0); cab.add(lower);
    const upper = box(5.4, 3, 7.4, mat.red); upper.position.set(-.9, 6.6, 0); cab.add(upper);
    const shield = box(.2, 2.3, 6.6, mat.glass); shield.position.set(1.85, 6.7, 0); shield.rotation.z = .25; cab.add(shield);
    for (const z of [-3.81, 3.81]) { const win = box(2.6, 1.8, .05, mat.glass); win.position.set(-.4, 6.8, z); cab.add(win); }
    const bumper = box(.6, .9, 7.8, mat.dark); bumper.position.set(3.8, 1.9, 0); cab.add(bumper);
    for (const z of [-2.8, 2.8]) { const lamp = box(.12, .5, 1, mat.lamp); lamp.position.set(3.72, 3.2, z); cab.add(lamp); } }
  const chassis = new THREE.Group(); truck.add(chassis);
  const wheels = [];
  const tireG = new THREE.CylinderGeometry(1.55, 1.55, 1.1, 28), rimG = new THREE.CylinderGeometry(.85, .85, 1.14, 18), hubG = new THREE.BoxGeometry(1.1, .22, 1.16);
  function wheel(x, z) { const g = new THREE.Group(); const t = new THREE.Mesh(tireG, mat.tire); t.rotation.x = Math.PI / 2; t.castShadow = true; g.add(t); const rim = new THREE.Mesh(rimG, mat.steel); rim.rotation.x = Math.PI / 2; g.add(rim);
    const hub = new THREE.Mesh(hubG, mat.dark); g.add(hub); g.position.set(x, 1.55, z); return g; }  // the dark bar across the hub shows the wheel turning
  let door = null, ramp = null, rampOut = null, rampIn = null, x0c = 0;
  function buildCargo(len) {
    if (cargo) { bodyIn.remove(cargo); cargo.traverse(o => o.geometry && o.geometry.dispose()); } chassis.traverse(o => { if (o.geometry && o.geometry !== tireG && o.geometry !== rimG && o.geometry !== hubG) o.geometry.dispose(); }); chassis.clear(); wheels.length = 0;
    L = len; cargo = new THREE.Group(); const x0 = -4.2 - L / 2;  // cargo center behind the cab
    const fl = box(L, .35, W, mat.floor); fl.position.set(x0, FLOOR, 0); cargo.add(fl);
    const roof = box(L + .2, .3, W + .2, mat.white); roof.position.set(x0, FLOOR + H, 0); cargo.add(roof);
    const front = box(.3, H, W, mat.white); front.position.set(x0 + L / 2, FLOOR + H / 2, 0); cargo.add(front);
    // the near wall carries the painted side; the far wall is plain
    const near = new THREE.Mesh(new THREE.BoxGeometry(L, H, .25), [mat.white, mat.white, mat.white, mat.white, mat.body, mat.white]); near.position.set(x0, FLOOR + H / 2, W / 2); near.castShadow = near.receiveShadow = true; cargo.add(near);
    const far = box(L, H, .25, mat.white); far.position.set(x0, FLOOR + H / 2, -W / 2); cargo.add(far);
    const hood = box(.5, 1.1, W - .3, mat.steel); hood.position.set(x0 - L / 2 + .3, FLOOR + H - .6, 0); cargo.add(hood);  // where the roll-up door lives
    // the roll-up door: hangs from its housing, scaled down to a sliver when rolled up
    const dg = new THREE.BoxGeometry(.12, H - .5, W - .5); dg.translate(0, -(H - .5) / 2, 0); door = new THREE.Mesh(dg, mat.door); door.castShadow = door.receiveShadow = true;
    door.position.set(x0 - L / 2 + .2, FLOOR + H - .25, 0); door.scale.y = .02; cargo.add(door);
    // the ramp, and the slot it slides into under the floor
    ramp = box(7, .2, 3.4, mat.steel); cargo.add(ramp);
    rampOut = { x: x0 - L / 2 - 3.2, y: FLOOR / 2 + .1, r: Math.atan2(FLOOR - .2, 6.6) }; rampIn = { x: x0 - L / 2 + 3.7, y: FLOOR - .36, r: 0 };
    const bulb = new THREE.PointLight(0xffe2b0, 60, L + 6, 1.6); bulb.position.set(x0 - L / 4, FLOOR + H - 1, 0); cargo.add(bulb);
    bodyIn.add(cargo);
    const rail = box(L + 8, .6, 3.4, mat.dark); rail.position.set(x0 + 4, 2.6, 0); chassis.add(rail);
    [[3, 0], [x0 - L / 2 + 3.2, 0], [x0 - L / 2 + 6.6, 0]].forEach(([x]) => [-W / 2 + .4, W / 2 - .4].forEach(z => { const wh = wheel(x, z); chassis.add(wh); wheels.push(wh); }));
    const px = (3 + x0 - L / 2 + 4.9) / 2; body.position.set(px, 2.2, 0); bodyIn.position.set(-px, -2.2, 0);
    x0c = x0; setRamp(0); return x0;
  }
  function setRamp(k) {  // 0 = out on the ground, 1 = stowed: first swings level at the tail, then slides in
    const a = Math.min(1, k / .45), b = Math.max(0, (k - .45) / .55), e = t => t * t * (3 - 2 * t);
    const tailX = rampOut.x - .4;
    ramp.position.set(b > 0 ? tailX + (rampIn.x - tailX) * e(b) : rampOut.x + (tailX - rampOut.x) * e(a), rampOut.y + (rampIn.y - rampOut.y) * e(a), 0);
    ramp.rotation.z = rampOut.r * (1 - e(a));
  }
  let cx0 = buildCargo(20);
  const HOME = () => L / 2 - 2;  // the truck's x at the dock, roughly centered
  truck.position.x = HOME();

  // loading: boxes and furniture fly from the ramp to their slot, front of the truck first, bottom up
  const loads = []; let target = [];
  const FURN = {
    bed: () => { const g = new THREE.Group(); const m = box(1, 4.6, 6, mat.mattress); m.position.y = 2.3; g.add(m); const strap = box(1.06, .3, 6.04, mat.red); strap.position.y = 2.6; g.add(strap); g.userData.fp = [1, 4.6, 6]; return g; },
    bed2: () => FURN.bed(), bed3: () => FURN.bed(), bed4: () => FURN.bed(),
    sofa: () => { const g = new THREE.Group(); const b = box(2.8, 1.6, 6.4, mat.fab); b.position.y = .8; g.add(b); const back = box(.8, 1.4, 6.4, mat.fab); back.position.set(-1, 2.2, 0); g.add(back); g.userData.fp = [2.8, 2.9, 6.4]; return g; },
    table: () => { const g = new THREE.Group(); const t = box(3, .25, 5, mat.wood); t.position.y = 2.6; g.add(t); [[-1.2, -2.2], [1.2, -2.2], [-1.2, 2.2], [1.2, 2.2]].forEach(([x, z]) => { const l = box(.25, 2.5, .25, mat.wood); l.position.set(x, 1.25, z); g.add(l); }); g.userData.fp = [3, 2.75, 5]; return g; },
    dresser: () => { const g = new THREE.Group(); const d = box(2, 3.6, 4.4, mat.wood); d.position.y = 1.8; g.add(d); g.userData.fp = [2, 3.6, 4.4]; return g; },
    fridge: () => { const g = new THREE.Group(); const d = box(2.6, 5.6, 2.8, mat.white); d.position.y = 2.8; g.add(d); g.userData.fp = [2.6, 5.6, 2.8]; return g; }
  };
  const FP = Object.fromEntries(Object.keys(FURN).map(k => { const g = FURN[k](); const fp = g.userData.fp; g.traverse(o => o.geometry && o.geometry.dispose()); return [k, fp]; }));
  function plan(sIdx, packed) {
    const S = SIZES[sIdx], items = [];
    let x = cx0 + L / 2 - .4;  // start at the front wall and work toward the doors
    S.furn.forEach(k => { const fp = FP[k]; x -= fp[0] + .25; items.push({ key: k, make: () => FURN[k](), pos: new V3(x + fp[0] / 2, FLOOR + .2, k.startsWith('bed') ? .3 : .2) }); });
    x -= .2;
    const bx = 1.9, bh = 1.55, perRow = 3, perLayer = 4; let col = 0, layer = 0, row = 0;
    for (let i = 0; i < S.boxes; i++) { const cxp = x - bx / 2 - col * (bx + .05); const z = -W / 2 + 1.3 + row * 2.45; const y = FLOOR + .2 + layer * (bh + .02);
      items.push({ key: 'box' + i, box: true, packed, pos: new V3(cxp, y, z), rot: (R() - .5) * .12 });
      row++; if (row >= perRow) { row = 0; layer++; if (layer >= perLayer) { layer = 0; col++; } } }
    return items;
  }
  const boxG = new THREE.BoxGeometry(1.9, 1.55, 2.3);
  function drop(l) { bodyIn.remove(l.obj); if (!l.box) l.obj.traverse(o => o.geometry && o.geometry.dispose()); }
  function load(sIdx, packed) {
    const S = SIZES[sIdx];
    if (S.truck !== L) { loads.forEach(drop); loads.length = 0; cx0 = buildCargo(S.truck); truck.position.x = HOME(); }
    target = plan(sIdx, packed);
    const keep = new Map(loads.map(l => [l.key, l]));
    const t0 = performance.now() / 1000; let k = 0; const dur = reduce ? 0 : .75;
    target.forEach(it => { let l = keep.get(it.key); keep.delete(it.key);
      if (!l) { const obj = it.box ? new THREE.Mesh(boxG, it.packed ? mat.kraftP : mat.kraft) : it.make(); obj.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); bodyIn.add(obj);
        l = { key: it.key, box: !!it.box, obj, from: new V3(cx0 - L / 2 - 9, .2, (R() - .5) * 2), t: t0 + (reduce ? 0 : k++ * .07), dur, out: false }; loads.push(l); }
      else if (it.box) l.obj.material = it.packed ? mat.kraftP : mat.kraft;
      l.to = it.pos.clone(); l.rot = it.rot || 0; l.out = false; if (l.done && !l.obj.position.equals(l.to)) { l.from = l.obj.position.clone(); l.t = t0; l.dur = dur; l.done = false; } });
    keep.forEach(l => { l.out = true; l.from = l.obj.position.clone(); l.to = new V3(cx0 - L / 2 - 12, .2, (R() - .5) * 4); l.t = t0 + (reduce ? 0 : k++ * .03); l.dur = dur; l.done = false; });
    const vol = target.reduce((a, it) => a + (it.box ? 1 : 4), 0), cap = { 16: 26, 20: 40, 26: 62 }[L]; ui.fill(Math.min(100, Math.round(vol / cap * 100)));
    kick();
  }

  /* ---------- the route: road, mile markers, poles, trees, a pin at each end, the new house ---------- */
  let route = null, miles = 30, want = 30, routeT = 0, D = tripLen(30), T = tripTime(30);
  const P = { pinA: M({ color: 0x2a1d12, roughness: .4 }), pinB: M({ color: 0xb5341c, roughness: .35 }), dot: M({ color: 0xfbf7ef, roughness: .5 }), post: M({ color: 0x8c8a85, roughness: .6, metalness: .4 }),
    pole: M({ color: 0x6d5844, roughness: .9 }), trunk: M({ color: 0x5e4a38, roughness: .95 }), leaf: M({ color: 0x7f8656, roughness: .95 }), leaf2: M({ color: 0x9b9963, roughness: .95 }),
    fence: M({ color: 0x8a7258, roughness: .95 }), wire: new THREE.LineBasicMaterial({ color: 0x3a332c, transparent: true, opacity: .55 }), road: M({ map: road, roughness: .92 }), dash: M({ map: dash, transparent: true, alphaTest: .5, roughness: .7, depthWrite: false }),
    houseA: M({ color: 0xf0e8da, roughness: .9 }), houseB: M({ color: 0xa9b39b, roughness: .9 }), houseC: M({ color: 0xd9c3a3, roughness: .9 }), roof: M({ color: 0x4a3a2f, roughness: .8 }), trim: M({ color: 0xfbf7ef, roughness: .7 }), win: M({ color: 0x3c4a52, roughness: .2, metalness: .3 }), drive: M({ color: 0xc8beae, roughness: .95 }) };
  // a map pin: a cone from the tip that meets a sphere on its tangent, turned on a lathe
  const pinGeo = (() => { const rc = 1.25, cy = 4.1, al = Math.asin(rc / cy), tl = Math.sqrt(cy * cy - rc * rc), pts = [new THREE.Vector2(0, 0)];
    for (let i = 1; i <= 4; i++) pts.push(new THREE.Vector2(tl * Math.sin(al) * i / 4, tl * Math.cos(al) * i / 4));
    const th0 = Math.atan2(tl * Math.cos(al) - cy, tl * Math.sin(al)); for (let i = 1; i <= 16; i++) { const th = th0 + (Math.PI / 2 - th0) * i / 16; pts.push(new THREE.Vector2(Math.max(0, rc * Math.cos(th)), cy + rc * Math.sin(th))); }
    return new THREE.LatheGeometry(pts, 28); })();
  const frontX = () => HOME() + 4.1;  // the truck's nose at the dock
  const XS = 26;  // where the trip starts: the lot's exit, pin A
  function buildRoute(m) {
    if (route) { scene.remove(route); route.traverse(o => { if (o.geometry && o.geometry !== pinGeo) o.geometry.dispose(); if (o.userData.tex) o.userData.tex.dispose(); if (o.userData.m) o.userData.m.dispose(); }); }
    miles = m; D = tripLen(m); T = tripTime(m);
    route = new THREE.Group(); scene.add(route);
    const rr = rnd(1000 + m), xs = XS, xe = XS + D, end = xe + 140;
    const strip = new THREE.Mesh(new THREE.PlaneGeometry(end - 24, 24), P.road); strip.rotation.x = -Math.PI / 2; strip.position.set((end + 24) / 2, .012, -5.5); strip.receiveShadow = true; road.repeat.set((end - 24) / 48, 1); route.add(strip);
    const line = new THREE.Mesh(new THREE.PlaneGeometry(xe - xs, .55), P.dash); line.rotation.x = -Math.PI / 2; line.position.set((xs + xe) / 2, .03, .2); dash.repeat.set((xe - xs) / 4, 1); route.add(line);
    // a pin at each end of the trip
    for (const [x, m2] of [[xs, P.pinA], [xe, P.pinB]]) { const p = new THREE.Mesh(pinGeo, m2); p.position.set(x, 0, 9.2); p.castShadow = true; route.add(p); const d = new THREE.Mesh(new THREE.SphereGeometry(.48, 18, 12), P.dot); d.position.set(x, 4.1, 10.25); route.add(d); }
    // mile markers: green plates on the near shoulder, spaced so there are never more than about ten
    const step = [1, 2, 5, 10, 25, 50, 100].find(s => m / s <= 10) || 100;
    const plateG = new THREE.BoxGeometry(1.5, 2.3, .12), postG = new THREE.BoxGeometry(.16, 3.6, .16);
    for (let mi = step; mi < m; mi += step) { const x = xs + (xe - xs) * mi / m;
      const t = canvasTex(96, 144, (g, w, h) => { g.fillStyle = '#2f5d43'; g.fillRect(0, 0, w, h); g.strokeStyle = '#f4f1e8'; g.lineWidth = 5; g.strokeRect(6, 6, w - 12, h - 12); g.fillStyle = '#f4f1e8'; g.textAlign = 'center'; g.font = 'bold 22px Arial, sans-serif'; g.fillText('MILE', w / 2, 46); g.font = `bold ${mi >= 100 ? 40 : 52}px Arial, sans-serif`; g.fillText(String(mi), w / 2, 106); }, false);
      const pm = M({ map: t, roughness: .5 });
      const plate = new THREE.Mesh(plateG.clone(), [P.post, P.post, P.post, P.post, pm, P.post]); plate.rotation.y = -.55; plate.position.set(x, 4.3, 8.2); plate.castShadow = true; plate.userData = { tex: t, m: pm }; route.add(plate);
      const post = new THREE.Mesh(postG.clone(), P.post); post.position.set(x, 1.8, 8.2); post.castShadow = true; route.add(post); }
    plateG.dispose(); postG.dispose();
    // utility poles and wires on the far side, a wire fence on the near side, trees beyond the poles
    const poleN = Math.ceil((end - 20) / 28), poles = new THREE.InstancedMesh(new THREE.CylinderGeometry(.3, .38, 17, 8), P.pole, poleN), arms = new THREE.InstancedMesh(new THREE.BoxGeometry(.4, .35, 5), P.pole, poleN);
    const mm = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new V3(), wire = [];
    for (let i = 0; i < poleN; i++) { const x = 30 + i * 28; mm.compose(new V3(x, 8.5, -21), q.identity(), sc.set(1, 1, 1)); poles.setMatrixAt(i, mm); mm.compose(new V3(x, 15.6, -21), q, sc); arms.setMatrixAt(i, mm);
      if (i) for (const z of [-22.9, -19.1]) for (let k = 0; k < 8; k++) { const a = k / 8, b = (k + 1) / 8, sag = t => 15.8 - Math.sin(t * Math.PI) * 1.4; wire.push(x - 28 + a * 28, sag(a), z, x - 28 + b * 28, sag(b), z); } }
    poles.castShadow = arms.castShadow = true; route.add(poles, arms);
    const postN = Math.ceil((end - 30) / 7), fence = new THREE.InstancedMesh(new THREE.BoxGeometry(.25, 3, .25), P.fence, postN);
    for (let i = 0; i < postN; i++) { const x = 30 + i * 7; mm.compose(new V3(x, 1.5, 12.5), q.identity(), sc.set(1, .9 + rr() * .2, 1)); fence.setMatrixAt(i, mm); }
    fence.castShadow = true; route.add(fence);
    for (const y of [1.6, 2.6]) wire.push(30, y, 12.5, 30 + (postN - 1) * 7, y, 12.5);
    const wg = new THREE.BufferGeometry(); wg.setAttribute('position', new THREE.Float32BufferAttribute(wire, 3)); route.add(new THREE.LineSegments(wg, P.wire));
    const trees = []; for (let x = 36; x < end; x += 7 + rr() * 16) { if (Math.abs(x - (xe - 6)) < 22) continue; const n = 1 + (rr() > .6 ? 1 : 0); for (let k = 0; k < n; k++) trees.push([x + rr() * 6, -30 - rr() * 40, 3.5 + rr() * 3.5]); }
    // each tree: a trunk and a soft canopy of two overlapping lobes
    const crownG = new THREE.IcosahedronGeometry(1, 2), trunks = new THREE.InstancedMesh(new THREE.CylinderGeometry(.3, .45, 1, 7), P.trunk, trees.length), crowns = [new THREE.InstancedMesh(crownG, P.leaf, trees.length * 2), new THREE.InstancedMesh(crownG.clone(), P.leaf2, trees.length * 2)];
    let n0 = 0, n1 = 0;
    trees.forEach(([x, z, s], i) => { mm.compose(new V3(x, s * .9, z), q.identity(), sc.set(1, s * 1.8, 1)); trunks.setMatrixAt(i, mm); const C = rr() > .35 ? 0 : 1;
      for (const [dx, dy, k] of [[0, 2.5, 1], [(rr() - .5) * 1.6, 1.9 + rr() * .5, .72]]) { mm.compose(new V3(x + dx * s * .5, s * dy, z + (rr() - .5) * s * .5), q.identity(), sc.set(s * k * 1.05, s * k * .95, s * k)); crowns[C].setMatrixAt(C ? n1++ : n0++, mm); } });
    crowns[0].count = n0; crowns[1].count = n1; [trunks, ...crowns].forEach(o => { o.castShadow = true; route.add(o); });
    // the new place: a house set back on the far side with a driveway and a mailbox, and two neighbors
    const house = (x, z, m2, w2 = 16, d2 = 12) => { const g = new THREE.Group(); const b = box(w2, 9, d2, m2); b.position.y = 4.5; g.add(b);
      // gable roof: a three-sided prism along the ridge, apex up, flattened to a lower pitch
      const rr2 = d2 * .62, rg = new THREE.CylinderGeometry(rr2, rr2, w2 + 1.2, 3, 1); rg.rotateZ(Math.PI / 2); rg.rotateX(-Math.PI / 2); const roof = new THREE.Mesh(rg, P.roof); roof.scale.set(1, .62, 1); roof.position.y = 9 + rr2 * .5 * .62; roof.castShadow = true; g.add(roof);
      const dr = box(2.6, 5.2, .2, P.trim); dr.position.set(0, 2.6, d2 / 2 + .05); g.add(dr); for (const wx of [-4.8, 4.8]) { const wn = box(2.8, 2.6, .2, P.win); wn.position.set(wx, 5, d2 / 2 + .06); g.add(wn); const sl = box(3.2, .3, .4, P.trim); sl.position.set(wx, 3.6, d2 / 2 + .15); g.add(sl); }
      g.position.set(x, 0, z); route.add(g); return g; };
    const hx = xe + 8; house(hx, -36, P.houseA); house(hx - 34, -38, P.houseB, 14, 11); house(hx + 32, -37, P.houseC, 15, 12);
    const drv = new THREE.Mesh(new THREE.PlaneGeometry(7, 12.6), P.drive); drv.rotation.x = -Math.PI / 2; drv.position.set(hx + 4, .015, -23.8); drv.receiveShadow = true; route.add(drv);
    const mb = box(.9, .8, 1.4, P.pinA); mb.position.set(hx + 9, 3.6, -19.4); route.add(mb); const mp = box(.18, 3.2, .18, P.fence); mp.position.set(hx + 9, 1.6, -19.4); route.add(mp);
    trip.xs = xs; trip.xe = xe;
    kick();
  }

  /* ---------- the trip ---------- */
  const trip = { phase: 'idle', t0: 0, xs: 0, xe: 0, shown: -1 };
  const A = () => Math.min(1.6, T * .3);
  function motion(t) {  // S-curve speed: ease on, cruise, ease off. Returns distance, speed, acceleration.
    const D = trip.Dt, a = A(), v = D / (T - a);
    if (t <= 0) return [0, 0, 0];
    if (t < a) return [v * (t / 2 - a / (2 * Math.PI) * Math.sin(Math.PI * t / a)), v * (1 - Math.cos(Math.PI * t / a)) / 2, v * Math.PI / (2 * a) * Math.sin(Math.PI * t / a)];
    if (t < T - a) return [v * a / 2 + v * (t - a), v, 0];
    if (t < T) { const u = T - t; return [D - v * (u / 2 - a / (2 * Math.PI) * Math.sin(Math.PI * u / a)), v * (1 - Math.cos(Math.PI * u / a)) / 2, -v * Math.PI / (2 * a) * Math.sin(Math.PI * u / a)]; }
    return [D, 0, 0];
  }
  const CLOSE = 1.9, OPEN = 2.3;  // seconds to shut up and start, and to open up on arrival
  function drive() {
    if (trip.phase !== 'idle') return;
    clearTimeout(routeT); if (want !== miles || !route) buildRoute(want);
    trip.phase = 'rolling'; trip.t0 = performance.now() / 1000; trip.shown = -1; trip.Dt = trip.xe - 4 - frontX();
    ui.say(`The truck is on its way: ${miles} miles.`);
    if (reduce) { trip.t0 -= CLOSE + T + OPEN; }  // reduced motion: skip straight to the arrival
    kick();
  }
  function home() {  // back at the dock, door up, ramp down
    if (trip.phase === 'idle') return;
    trip.phase = 'idle'; truck.position.x = HOME(); body.rotation.set(0, 0, 0); body.position.y = 2.2; door.scale.y = .02; setRamp(0);
    wheels.forEach(w => w.rotation.z = 0); taz = -.62; tel = .3; if (!reduce) { canvas.style.opacity = 0; requestAnimationFrame(() => requestAnimationFrame(() => { canvas.style.opacity = 1; })); }
    ui.trip('idle', 0, want); kick();
  }
  function stepTrip(now) {
    if (trip.phase === 'idle') return false;
    const t = now - trip.t0, td = t - CLOSE, ta = td - T;
    setRamp(t < 0 ? 0 : Math.min(1, t / .95) * (ta > 1.3 ? Math.max(0, 1 - (ta - 1.3) / .9) : 1));
    const dk = ta > .5 ? Math.max(0, 1 - (ta - .5) / .9) : Math.min(1, Math.max(0, (t - .6) / .9)), de = dk * dk * (3 - 2 * dk); door.scale.y = .02 + .98 * de;
    const [s, v, a] = motion(td);
    truck.position.x = HOME() + s; wheels.forEach(w => w.rotation.z = -s / 1.55);
    // the body squats on the throttle and dips on the brakes, with a little road shimmy at speed and a shake as the engine catches
    const vmax = trip.Dt / (T - A()), shake = td > -.4 && td < 0 ? Math.sin(now * 70) * .02 * (-td / .4) : 0;
    body.rotation.z = Math.max(-.03, Math.min(.03, a * .0016)); body.rotation.x = Math.sin(now * 6.1) * .004 * (v / vmax);
    body.position.y = 2.2 + shake + Math.sin(now * 9.7) * .03 * (v / vmax);
    if (td < 0) { taz = -.45; tel = .27; }
    else if (ta < -1.4) { taz = -1.05; tel = .2; }
    else { taz = -.5; tel = .28; }
    const mi = Math.max(0, Math.min(miles, (frontX() + s - XS) / D * miles)), shown = ta >= 0 ? -2 : Math.floor(mi);
    if (shown !== trip.shown) { trip.shown = shown; ui.trip(ta >= 0 ? 'there' : 'rolling', mi, miles); if (ta >= 0) ui.say(`Delivered: ${miles} miles.`); }
    camSpeed = v;
    if (ta > OPEN) { trip.phase = 'there'; body.rotation.set(0, 0, 0); body.position.y = 2.2; return false; }
    return true;
  }

  // camera: three-quarter rear view into the open doors; swings to the painted side to follow the drive. Drag to orbit a little.
  let az = -.62, el = .3, taz = az, tel = el, dist = 60, W0 = 1, H0 = 1, dragging = false, px = 0, py = 0, camSpeed = 0, lead = 0;
  function size() { const r = canvas.getBoundingClientRect(); W0 = Math.max(1, r.width); H0 = Math.max(1, r.height); renderer.setSize(W0, H0, false); cam.aspect = W0 / H0; cam.fov = W0 / H0 < 1 ? 42 : 30;
    // shift the truck toward the right so the clipboard (left) doesn't cover it
    const wide = W0 > 800 && W0 / H0 > 1.1; cam.setViewOffset(W0, H0, wide ? -W0 * .14 : 0, wide ? -H0 * .02 : 0, W0, H0); cam.updateProjectionMatrix(); kick(); }
  const pd = e => { if (trip.phase === 'rolling') return; dragging = true; px = e.clientX; py = e.clientY; canvas.setPointerCapture(e.pointerId); ui.poke(); };
  // touch: vertical moves are the page scrolling (pan-y), so only a mouse or pen tilts
  const pm = e => { if (!dragging) return; taz = Math.max(-1.35, Math.min(.25, taz - (e.clientX - px) * .006)); if (e.pointerType !== 'touch') tel = Math.max(.12, Math.min(.62, tel + (e.clientY - py) * .004)); px = e.clientX; py = e.clientY; kick(); ui.poke(); };
  const pu = () => { dragging = false; };
  canvas.addEventListener('pointerdown', pd); canvas.addEventListener('pointermove', pm); canvas.addEventListener('pointerup', pu); canvas.addEventListener('pointercancel', pu);
  const ro = new ResizeObserver(size);

  /* ---------- render on demand: frames run only while something moves ---------- */
  let raf = 0, last = 0, visible = true, dead = false, snap = true;
  let seenAt = 0;  // when the truck came on screen: it doesn't leave before the visitor has seen it loaded
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) { seenAt = performance.now(); kick(); } }, { rootMargin: '0px' }); io.observe(canvas);
  function kick() { if (!raf && !dead) raf = requestAnimationFrame(frame); }
  const ease = k => k < 0 ? 0 : k > 1 ? 1 : 1 - Math.pow(1 - k, 3);
  const ctr = new V3(), sunAt = new V3();
  function frame(nowMs) {
    raf = 0; if (dead) return; const now = nowMs / 1000, dt = Math.min(.1, last ? now - last : .016); last = now;
    let busy = false;
    loads.forEach(l => { if (l.done) return; busy = true; const k = l.dur ? ease((now - l.t) / l.dur) : 1; const p = l.from.clone().lerp(l.to, k); p.y += Math.sin(k * Math.PI) * (l.out ? 3 : 5); l.obj.position.copy(p); l.obj.rotation.y = l.rot * k + (1 - k) * .6;
      if (k >= 1) { l.done = true; if (l.out) { drop(l); loads.splice(loads.indexOf(l), 1); } } });
    camSpeed = 0; if (stepTrip(now)) busy = true;
    // angles ease toward their targets (frame-rate independent); the target point follows the truck exactly, leading it a little at speed
    const kf = snap || reduce ? 1 : 1 - Math.exp(-dt * (dragging ? 12 : 2.4)); snap = false;
    az += (taz - az) * kf; el += (tel - el) * kf; lead += (camSpeed * .16 - lead) * kf;
    const dTarget = (58 + (L - 16) * 1.2) * (trip.phase === 'rolling' && taz < -.9 ? .86 : 1) * (W0 < 600 ? .8 : 1);  // phones: a tighter shot dist += (dTarget - dist) * kf;
    if (Math.abs(taz - az) + Math.abs(tel - el) + Math.abs(dTarget - dist) * .01 > .0015) busy = true;
    ctr.set(truck.position.x + cx0 + 2 + lead, 4.5, 0);
    const a = -az;  // 0 = straight behind the doors, larger = swing round to the painted side
    cam.position.set(ctr.x - Math.cos(a) * Math.cos(el) * dist, ctr.y + Math.sin(el) * dist, ctr.z + Math.sin(a) * Math.cos(el) * dist); cam.lookAt(ctr);
    // the sun rides along; its shadow box snaps to whole texels so shadow edges don't crawl
    const tx = 88 / 2048; sunAt.set(Math.round((truck.position.x - 6) / tx) * tx, 0, 0);
    sun.target.position.copy(sunAt); sun.position.copy(sunAt).add(SUN); sun.target.updateMatrixWorld();
    if (visible) renderer.render(scene, cam);
    if (busy && visible) kick();
  }

  ro.observe(canvas); size(); buildRoute(30);
  return {
    load(s, packed, m) { want = m; clearTimeout(routeT); if (m !== miles) routeT = setTimeout(() => { if (!dead && trip.phase === 'idle') buildRoute(want); }, 160); load(s, packed); ui.trip('idle', 0, m); },
    drive, home, state: () => trip.phase,
    ready: () => trip.phase === 'idle' && !dragging && visible && performance.now() - seenAt > 1500 && loads.every(l => l.done),
    dispose() {
      dead = true; cancelAnimationFrame(raf); clearTimeout(routeT); ro.disconnect(); io.disconnect();
      if (route) route.traverse(o => { if (o.userData.tex) o.userData.tex.dispose(); });
      canvas.removeEventListener('pointerdown', pd); canvas.removeEventListener('pointermove', pm); canvas.removeEventListener('pointerup', pu); canvas.removeEventListener('pointercancel', pu);
      const seen = new Set(); scene.traverse(o => { if (o.geometry) o.geometry.dispose(); [].concat(o.material || []).forEach(m => { if (!seen.has(m)) { seen.add(m); m.dispose(); } }); if (o.isInstancedMesh) o.dispose(); });
      [boxG, tireG, rimG, hubG, pinGeo].forEach(g => g.dispose()); Object.values(mat).forEach(m => m.dispose()); Object.values(P).forEach(m => m.dispose()); texs.forEach(t => t.dispose());
      renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
    }
  };
}
