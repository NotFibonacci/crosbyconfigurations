// Flagship: Quote builder × Carryall Moving. A procedural box truck that loads itself as the move grows.
const $ = (r, s) => r.querySelector(s);
const SIZES = [
  { n: 'Studio', base: 450, boxes: 9, furn: ['bed'], truck: 16 },
  { n: '1 bed', base: 650, boxes: 14, furn: ['bed', 'sofa'], truck: 16 },
  { n: '2 bed', base: 950, boxes: 22, furn: ['bed', 'sofa', 'bed2', 'table'], truck: 20 },
  { n: '3 bed', base: 1350, boxes: 30, furn: ['bed', 'sofa', 'bed2', 'table', 'bed3', 'dresser'], truck: 26 },
  { n: '4 bed+', base: 1850, boxes: 40, furn: ['bed', 'sofa', 'bed2', 'table', 'bed3', 'dresser', 'bed4', 'fridge'], truck: 26 }
];

const LG_moving = /*logo:moving*/'<svg viewBox="0 0 203.7 47" role="img" aria-label="Carryall Moving"><path d="M19.7 2L37.9 12.5L19.7 23L1.5 12.5Z" fill="#dcbc8e" stroke="#2a1d12" stroke-width="1.8" stroke-linejoin="round"/><path d="M1.5 12.5L19.7 23L19.7 44L1.5 33.5Z" fill="#c49a6c" stroke="#2a1d12" stroke-width="1.8" stroke-linejoin="round"/><path d="M19.7 23L37.9 12.5L37.9 33.5L19.7 44Z" fill="#a97f52" stroke="#2a1d12" stroke-width="1.8" stroke-linejoin="round"/><path d="M7.8 8.9L13.4 5.7L31.6 16.2L26 19.4ZM26 19.4L31.6 16.2L31.6 37.2L26 40.4Z" fill="#b5341c"/><path d="M19.7 2L37.9 12.5L37.9 33.5L19.7 44L1.5 33.5L1.5 12.5Z" fill="none" stroke="#2a1d12" stroke-width="1.8" stroke-linejoin="round"/><path d="M57.2 15v-4.8q.2-.1.7-.1h.8q2 0 3.9.3q1 .2 1.6.3v4.3q-.5 0-1.5-.1q-1.5-.2-2.5-.2q-1.2 0-1.9.1q-.7.1-1.1.2m1.5 16.2q-3 0-4.8-.5q-1.7-.5-2.6-1.7q-.9-1.2-1.2-3.1q-.3-2-.3-5.2q0-2.9.2-4.6q.2-1.8.8-3q.7-1.2 1.9-1.9q1.2-.7 3.2-.9v10.4q0 1.7.1 3.2q0 1.2.4 1.8q.4.6 1.3.8q.8.2 2.5.2q1.7 0 2.9-.2q.5 0 1.2-.1v4.3q-1.5.3-3.4.5q-1 0-2.2 0m7.7-.2l6.5-20.6h.6l2.3 8.2l-3.4 12.4h-6m14.3 0l-1-3.7h-5l1.2-4.6h2.4l-3.5-12.3h5.5l6.6 20.6h-6.2m9.1 0v-20.6h6v20.6h-6m11.1 0l-2.7-7h-1.2v-4.6h1.1q.9 0 1.4-.1q.4-.1.7-.3q.3-.2.3-.6q.1-.4.1-1.2q0-.8-.1-1.3q0-.4-.3-.6q-.2-.2-.7-.3q-.5 0-1.4 0h-1.1v-4.6h3.1q2.2 0 3.5.4q1.3.4 2 1.3q.7.8.9 2q.2 1.2.2 3.1q0 2.4-.4 3.7q-.7 1.7-2.2 2.4l3.1 7.7h-6.3m10 0v-20.6h6v20.6h-6m11.1 0l-2.6-7h-1.2v-4.6h1q.9 0 1.4-.1q.5-.1.7-.3q.3-.2.4-.6q.1-.4.1-1.2q0-.8-.1-1.3q-.1-.4-.4-.6q-.2-.2-.7-.3q-.4 0-1.4 0h-1v-4.6h3q2.2 0 3.5.4q1.3.4 2 1.3q.7.8.9 2q.2 1.2.2 3.1q0 2.4-.4 3.7q-.6 1.7-2.2 2.4l3.1 7.7h-6.3m14 0v-6.8l-.2-.6l-.8-1.5l-.8-1.6q-.1-.2-.3-.7l-1.2-2.5l-3.3-6.9h6.1l6.5 13.8v6.8h-6m6.7-8.2l-2.8-6l2.8-6.4h6l-2.3 4.8l-1 2.1l-1.9 3.9l-.8 1.6m4.7 8.2l6.6-20.6h.5l2.4 8.2l-3.5 12.4h-6m14.4 0l-1.1-3.7h-5l1.3-4.6h2.4l-3.6-12.3h5.5l6.6 20.6h-6.1m9 0v-20.6h6v20.6h-6m7.3 0v-4.8h6.4v4.8h-6.4m9.8 0v-20.6h6v20.6h-6m7.3 0v-4.8h6.4v4.8h-6.4" fill="#2a1d12"/><path d="M51.3 43.5h-1.3v-5.6h2.1l.7 2.5q0 .1.1.3q.1.3.1.5q.1.3.1.4h.1q0-.1.1-.3q0-.2.1-.5q0-.2.1-.4l.7-2.5h2.1v5.6h-1.5v-2.4q0-.4 0-.7q0-.4 0-.7q.1-.3.1-.4h-.1q0 .1-.1.4q0 .2-.1.4q-.1.3-.1.5l-.8 2.9h-1.2l-.8-2.9l-.1-.4q-.1-.3-.2-.5q0-.2-.1-.4q0 .2 0 .5q0 .3 0 .7q0 .3 0 .6v2.4m11.7.1q-.9 0-1.6-.3q-.7-.3-1-1q-.4-.6-.4-1.6q0-1 .4-1.6q.3-.7 1-1q.7-.3 1.6-.3q.9 0 1.6.3q.6.3 1 1q.3.6.3 1.6q0 1-.3 1.6q-.4.7-1 1q-.7.3-1.6.3m0-1.1q.3 0 .6-.2q.3-.1.5-.3q.1-.2.2-.5q.1-.3.1-.6v-.4q0-.4-.1-.7q-.1-.3-.2-.5q-.2-.2-.5-.3q-.3-.1-.6-.1q-.4 0-.7.1q-.2.1-.4.3q-.2.2-.3.5q-.1.3-.1.7v.4q0 .3.1.6q.1.3.3.5q.2.2.4.3q.3.2.7.2m9.8 1h-1.7l-2-5.6h1.5l1.1 3.1q0 .1 0 .3q.1.2.1.3q.1.2.1.3h.1q0-.1.1-.2q0-.2.1-.4q0-.1.1-.2l1-3.2h1.5l-2 5.6m7 0h-1.5v-5.6h1.5v5.6m5.4 0h-1.4v-5.6h1.3l2.1 2.6q0 0 .1.2q.1.1.2.2q.1.1.1.2h.1v-3.2h1.3v5.6h-1.3l-2.1-2.8q-.1-.1-.2-.2q-.1-.2-.2-.3v.1v3.2m10.4.1q-1.3 0-2.1-.7q-.7-.7-.7-2.2q0-1 .4-1.6q.3-.7 1-1q.7-.3 1.6-.3q.6 0 1.1.1q.5.1.9.4q.3.2.6.6q.2.4.2 1h-1.5q0-.3-.1-.4q-.1-.2-.2-.3q-.2-.2-.4-.2q-.3-.1-.5-.1q-.4 0-.7.1q-.3.1-.5.3q-.2.2-.3.5q-.1.3-.1.7v.4q0 .5.2.8q.2.4.5.6q.3.2.8.2q.4 0 .7-.2q.3-.1.5-.3q.1-.2.1-.5v-.1h-1.5v-1h3v3.1h-.9l-.1-.6q-.3.2-.6.4q-.3.2-.6.2q-.4.1-.8.1" fill="#b5341c"/><path d="M104.1 40.6H201.2" stroke="#b5341c" stroke-width="1.6"/></svg>'/*/logo*/;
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
@media(max-width:800px){.w-moving{flex-direction:column;min-height:0!important}.w-moving canvas.truck3d{position:relative;height:340px;flex:none}.w-moving .clip,.w-moving .label{position:relative;inset:auto;width:auto;margin:12px;transform:none}.w-moving .clip{top:auto}.w-moving .nav span:not(.lg){display:none}.w-moving .hint{top:300px;bottom:auto}}`,
  mount(root, c) {
    root.insertAdjacentHTML('beforeend', `<div class="nav" data-hd><span class="lg" data-logo>${LG_moving}</span><span>Local moves</span><span>Long distance</span><span>Packing</span><i>Get a price</i></div>
<div class="clip"><h4>What's your move?</h4><p class="sub">Tell us the size and the distance. Watch the truck load, and your price lands on the label.</p><div class="ctrls"></div><div class="inv"><span class="ctl-l">On the truck</span><ul></ul></div></div>
<div class="label"><span class="stamp">FRAGILE</span><small>Your moving price</small><b class="p">$0</b><small class="det"></small><div class="meta"><span class="tk"></span><span class="cr"></span></div><small>Truck filled</small><div class="fill"><i></i></div><button type="button" class="go">Lock in this price</button></div>
<span class="hint">Drag to look inside the truck</span>`);
    const ctr = $(root, '.ctrls');
    const size = c.chips({ label: 'Home size', options: SIZES.map((s, i) => [String(i), s.n]), value: '2' });
    const miles = c.range({ label: 'Distance', min: 5, max: 500, step: 5, value: 30, out: v => v + ' mi' });
    const stairs = c.chips({ label: 'Stairs at either end', options: [['0', 'None'], ['1', 'One flight'], ['2', 'Two+']], value: '0', cls: 'st' });
    const pack = c.toggle({ label: 'We pack everything for you' });
    [size, miles, stairs, pack].forEach(x => ctr.append(x.el));
    $(root, '.go').addEventListener('click', () => c.tryIt('Moving quote'));

    const state = { s: 2 };
    function price() {
      const s = +size.get(), m = miles.get(), st = +stairs.get(), S = SIZES[s];
      const p = S.base + (m <= 50 ? m * 4 : 200 + (m - 50) * 2.2) + [0, 120, 260][st] + (pack.get() ? [220, 380, 560, 780, 1050][s] : 0);
      c.tween($(root, '.p'), p);
      $(root, '.det').textContent = `${S.n} · ${m} miles${pack.get() ? ' · packed for you' : ''}`;
      $(root, '.tk').textContent = `${S.truck} ft truck`; $(root, '.cr').textContent = `${s < 2 ? 2 : s < 4 ? 3 : 4} movers`;
      const cnt = {}; S.furn.forEach(k => { const n = { bed: 'Beds', bed2: 'Beds', bed3: 'Beds', bed4: 'Beds', sofa: 'Sofa', table: 'Dining table', dresser: 'Dresser', fridge: 'Fridge' }[k]; cnt[n] = (cnt[n] || 0) + 1; });
      $(root, '.inv ul').innerHTML = `<li>Boxes <b>${S.boxes}</b></li>` + Object.entries(cnt).map(([k, v]) => `<li>${k} <b>${v}</b></li>`).join('');
      state.s = s; state.pack = pack.get(); scene && scene.load(s, pack.get());
    }
    [size, miles, stairs, pack].forEach(x => x.on(price));

    let scene = null, dead = false;
    import('/vendor/three.module.min.js').then(THREE => { if (dead) return; scene = build(THREE, root, c, (pct) => { $(root, '.fill i').style.width = pct + '%'; }); price(); })
      .catch(() => { root.insertAdjacentHTML('afterbegin', '<div class="fallback">3D view unavailable on this device</div>'); });
    price();
    return { destroy() { dead = true; scene && scene.dispose(); } };
  }
};

/* ---------- the 3D scene ---------- */
function canvasTex(THREE, w, h, draw) { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
function rnd(seed) { let x = seed; return () => (x = (x * 16807) % 2147483647) / 2147483647; }

function build(THREE, root, c, onFill) {
  const canvas = document.createElement('canvas'); canvas.className = 'truck3d'; canvas.setAttribute('aria-hidden', 'true'); root.prepend(canvas);
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.1;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0xe9dfcf); scene.fog = new THREE.Fog(0xe9dfcf, 55, 120);
  const cam = new THREE.PerspectiveCamera(30, 1, .5, 200);

  // late-afternoon light: warm low sun, sky fill
  scene.add(new THREE.HemisphereLight(0xfff3e0, 0x7a6450, .9));
  const sun = new THREE.DirectionalLight(0xffd9a8, 2.6); sun.position.set(-26, 30, 22); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 100 }); sun.shadow.bias = -.0005; sun.shadow.radius = 4; scene.add(sun);

  // textures made in code: kraft board, tape, the painted truck side, asphalt
  const R = rnd(11);
  const kraft = canvasTex(THREE, 256, 256, (g, w, h) => { g.fillStyle = '#c49a6c'; g.fillRect(0, 0, w, h); for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(${R() > .5 ? '90,58,28' : '235,210,170'},${R() * .16})`; g.fillRect(R() * w, R() * h, R() * 14 + 2, 1); } g.fillStyle = 'rgba(232,214,160,.95)'; g.fillRect(w * .44, 0, w * .12, h); g.fillStyle = 'rgba(60,35,15,.55)'; g.font = 'bold 22px sans-serif'; g.fillText('THIS SIDE UP', 20, h - 24); });
  const kraftPacked = canvasTex(THREE, 256, 256, (g, w, h) => { g.drawImage(kraft.image, 0, 0); g.fillStyle = '#b5341c'; g.fillRect(w * .44, 0, w * .12, h); g.fillStyle = '#fff'; g.save(); g.translate(w * .5 + 6, h * .8); g.rotate(-Math.PI / 2); g.font = 'bold 14px sans-serif'; g.fillText('CARRYALL', 0, 0); g.restore(); });
  const side = canvasTex(THREE, 1024, 448, (g, w, h) => { g.fillStyle = '#f4f0e8'; g.fillRect(0, 0, w, h); g.fillStyle = '#b5341c'; g.fillRect(0, h - 70, w, 34); g.fillStyle = '#2a1d12'; g.font = '700 150px Impact, "Arial Narrow", sans-serif'; g.fillText('CARRYALL', 46, 210); g.font = '700 46px Arial, sans-serif'; g.fillStyle = '#b5341c'; g.fillText('LOCAL · LONG DISTANCE · PACKING', 52, 290); for (let i = 0; i < 400; i++) { g.fillStyle = `rgba(0,0,0,${R() * .025})`; g.fillRect(R() * w, R() * h, 3, 3); } });
  const asphalt = canvasTex(THREE, 512, 512, (g, w, h) => { g.fillStyle = '#8f8678'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { const v = R(); g.fillStyle = `rgba(${v > .5 ? 255 : 0},${v > .5 ? 250 : 0},${v > .5 ? 240 : 0},${R() * .09})`; g.fillRect(R() * w, R() * h, 2, 2); } });
  asphalt.wrapS = asphalt.wrapT = THREE.RepeatWrapping; asphalt.repeat.set(10, 10);

  const M = (o) => new THREE.MeshStandardMaterial(o);
  const mat = { body: M({ map: side, roughness: .55 }), white: M({ color: 0xf4f0e8, roughness: .55 }), red: M({ color: 0xb5341c, roughness: .4, metalness: .1 }), dark: M({ color: 0x2a2622, roughness: .7 }), steel: M({ color: 0x9a9690, roughness: .35, metalness: .8 }), glass: M({ color: 0x6f8c9b, roughness: .1, metalness: .2 }), tire: M({ color: 0x1d1b19, roughness: .9 }), floor: M({ color: 0x7a5a3c, roughness: .8 }), kraft: M({ map: kraft, roughness: .85 }), kraftP: M({ map: kraftPacked, roughness: .85 }), fab: M({ color: 0x5f6b5a, roughness: .95 }), fab2: M({ color: 0x8a5a44, roughness: .95 }), wood: M({ color: 0x9a6b44, roughness: .6 }), mattress: M({ color: 0xefe9de, roughness: .95 }) };

  const ground = new THREE.Mesh(new THREE.PlaneGeometry(240, 240), M({ map: asphalt, roughness: .95 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);
  for (let i = 0; i < 3; i++) { const line = new THREE.Mesh(new THREE.PlaneGeometry(.35, 22), M({ color: 0xf2eee4, roughness: .9 })); line.rotation.x = -Math.PI / 2; line.position.set(-9 + i * 11, .01, -2); scene.add(line); }
  const dock = new THREE.Mesh(new THREE.BoxGeometry(60, 4.2, 8), M({ color: 0xd8cfc0, roughness: .9 })); dock.position.set(0, 2.1, -18); dock.receiveShadow = true; dock.castShadow = true; scene.add(dock);

  const box = (w, h, d, m) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.castShadow = o.receiveShadow = true; return o; };
  const truck = new THREE.Group(); scene.add(truck);
  let cargo = null, L = 16; const W = 7.6, H = 7.2, FLOOR = 3.4;

  // the cargo box is rebuilt when the truck length changes (16 / 20 / 26 ft); the cab stays
  const cab = new THREE.Group(); truck.add(cab);
  { const lower = box(7.4, 3.6, 7.6, mat.red); lower.position.set(0, 3.4, 0); cab.add(lower);
    const upper = box(5.4, 3, 7.4, mat.red); upper.position.set(-.9, 6.6, 0); cab.add(upper);
    const shield = box(.2, 2.3, 6.6, mat.glass); shield.position.set(1.85, 6.7, 0); shield.rotation.z = .25; cab.add(shield);
    for (const z of [-3.81, 3.81]) { const win = box(2.6, 1.8, .05, mat.glass); win.position.set(-.4, 6.8, z); cab.add(win); }
    const bumper = box(.6, .9, 7.8, mat.dark); bumper.position.set(3.8, 1.9, 0); cab.add(bumper);
    for (const z of [-2.8, 2.8]) { const lamp = box(.12, .5, 1, M({ color: 0xfff2c8, emissive: 0xfff2c8, emissiveIntensity: .4 })); lamp.position.set(3.72, 3.2, z); cab.add(lamp); } }
  const chassis = new THREE.Group(); truck.add(chassis);
  const wheels = [];
  function wheel(x, z) { const g = new THREE.Group(); const t = new THREE.Mesh(new THREE.CylinderGeometry(1.55, 1.55, 1.1, 28), mat.tire); t.rotation.x = Math.PI / 2; t.castShadow = true; g.add(t); const rim = new THREE.Mesh(new THREE.CylinderGeometry(.85, .85, 1.14, 18), mat.steel); rim.rotation.x = Math.PI / 2; g.add(rim); g.position.set(x, 1.55, z); return g; }
  function buildCargo(len) {
    if (cargo) { truck.remove(cargo); cargo.traverse(o => o.geometry && o.geometry.dispose()); } chassis.clear(); wheels.length = 0;
    L = len; cargo = new THREE.Group(); const x0 = -4.2 - L / 2;  // cargo center behind the cab
    const fl = box(L, .35, W, mat.floor); fl.position.set(x0, FLOOR, 0); cargo.add(fl);
    const roof = box(L + .2, .3, W + .2, mat.white); roof.position.set(x0, FLOOR + H, 0); cargo.add(roof);
    const front = box(.3, H, W, mat.white); front.position.set(x0 + L / 2, FLOOR + H / 2, 0); cargo.add(front);
    // the near wall carries the painted side; the far wall is plain
    const near = new THREE.Mesh(new THREE.BoxGeometry(L, H, .25), [mat.white, mat.white, mat.white, mat.white, mat.body, mat.white]); near.position.set(x0, FLOOR + H / 2, W / 2); near.castShadow = near.receiveShadow = true;
    side.repeat.set(1, 1); cargo.add(near);
    const far = box(L, H, .25, mat.white); far.position.set(x0, FLOOR + H / 2, -W / 2); cargo.add(far);
    const door = box(.5, 1.1, W - .3, mat.steel); door.position.set(x0 - L / 2 + .3, FLOOR + H - .6, 0); cargo.add(door);  // rolled-up door
    const ramp = box(7, .2, 3.4, mat.steel); ramp.position.set(x0 - L / 2 - 3.2, FLOOR / 2 + .1, 0); ramp.rotation.z = Math.atan2(FLOOR - .2, 6.6); cargo.add(ramp);
    const bulb = new THREE.PointLight(0xffe2b0, 60, L + 6, 1.6); bulb.position.set(x0 - L / 4, FLOOR + H - 1, 0); cargo.add(bulb);
    truck.add(cargo);
    const rail = box(L + 8, .6, 3.4, mat.dark); rail.position.set(x0 + 4, 2.6, 0); chassis.add(rail);
    [[3, 0], [x0 - L / 2 + 3.2, 0], [x0 - L / 2 + 6.6, 0]].forEach(([x]) => [-W / 2 + .4, W / 2 - .4].forEach(z => { const wh = wheel(x, z); chassis.add(wh); wheels.push(wh); }));
    truck.position.x = L / 2 - 2;  // keep the truck roughly centered
    return x0;
  }
  let cx0 = buildCargo(20);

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
  function plan(sIdx, packed) {
    const S = SIZES[sIdx], items = [];
    let x = cx0 + L / 2 - .4;  // start at the front wall and work toward the doors
    // furniture goes in first against the front wall; the boxes build a wall facing the doors
    S.furn.forEach(k => { const fp = FURN[k]().userData.fp; x -= fp[0] + .25; items.push({ key: k, make: () => FURN[k](), pos: new THREE.Vector3(x + fp[0] / 2, FLOOR + .2, k.startsWith('bed') ? .3 : .2) }); });
    x -= .2;
    const bx = 1.9, bh = 1.55, perRow = 3, perLayer = 4; let col = 0, layer = 0, row = 0;
    for (let i = 0; i < S.boxes; i++) { const cxp = x - bx / 2 - col * (bx + .05); const z = -W / 2 + 1.3 + row * 2.45; const y = FLOOR + .2 + layer * (bh + .02);
      items.push({ key: 'box' + i, box: true, packed, pos: new THREE.Vector3(cxp, y, z), rot: (R() - .5) * .12 });
      row++; if (row >= perRow) { row = 0; layer++; if (layer >= perLayer) { layer = 0; col++; } } }
    return items;
  }
  function load(sIdx, packed) {
    const S = SIZES[sIdx];
    if (S.truck !== L) { loads.forEach(l => truck.remove(l.obj)); loads.length = 0; cx0 = buildCargo(S.truck); }
    target = plan(sIdx, packed);
    const keep = new Map(loads.map(l => [l.key, l]));
    const t0 = performance.now() / 1000; let k = 0;
    target.forEach(it => { let l = keep.get(it.key); keep.delete(it.key);
      if (!l) { const obj = it.box ? box(1.9, 1.55, 2.3, it.packed ? mat.kraftP : mat.kraft) : it.make(); obj.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = true; }); truck.add(obj);
        l = { key: it.key, obj, from: new THREE.Vector3(cx0 - L / 2 - 9, .2, (R() - .5) * 2), t: t0 + (c.reduce ? 0 : k++ * .07), dur: .75, out: false }; loads.push(l); }
      else if (it.box) l.obj.material = it.packed ? mat.kraftP : mat.kraft;
      l.to = it.pos.clone(); l.rot = it.rot || 0; l.out = false; if (l.done && !l.obj.position.equals(l.to)) { l.from = l.obj.position.clone(); l.t = t0; l.done = false; } });
    keep.forEach(l => { l.out = true; l.from = l.obj.position.clone(); l.to = new THREE.Vector3(cx0 - L / 2 - 12, .2, (R() - .5) * 4); l.t = t0 + (c.reduce ? 0 : k++ * .03); l.done = false; });
    const vol = target.reduce((a, it) => a + (it.box ? 1 : 4), 0), cap = { 16: 26, 20: 40, 26: 62 }[L]; onFill(Math.min(100, Math.round(vol / cap * 100)));
  }

  // camera: three-quarter rear view into the open doors; drag to orbit a little
  let az = -.62, el = .3, taz = az, tel = el, W0 = 1, H0 = 1, dragging = false, px = 0, py = 0;
  function size() { const r = canvas.getBoundingClientRect(); W0 = r.width; H0 = r.height; renderer.setSize(W0, H0, false); cam.aspect = W0 / H0; cam.fov = W0 / H0 < 1 ? 42 : 30;
    // shift the truck toward the right so the clipboard (left) doesn't cover it
    cam.setViewOffset(W0, H0, W0 / H0 > 1.1 ? -W0 * .14 : 0, W0 / H0 > 1.1 ? -H0 * .02 : 0, W0, H0); cam.updateProjectionMatrix(); }
  canvas.addEventListener('pointerdown', e => { dragging = true; px = e.clientX; py = e.clientY; canvas.setPointerCapture(e.pointerId); });
  canvas.addEventListener('pointermove', e => { if (!dragging) return; taz = Math.max(-1.35, Math.min(.25, taz - (e.clientX - px) * .006)); tel = Math.max(.12, Math.min(.62, tel + (e.clientY - py) * .004)); px = e.clientX; py = e.clientY; });
  canvas.addEventListener('pointerup', () => dragging = false);
  const ro = new ResizeObserver(size); ro.observe(canvas); size();

  const ease = k => k < 0 ? 0 : k > 1 ? 1 : 1 - Math.pow(1 - k, 3);
  const stop = c.loop(t => {
    az += (taz - az) * .08; el += (tel - el) * .08; const dist = 58 + (L - 16) * 1.2, ctr = new THREE.Vector3(truck.position.x + cx0 + 2, 4.5, 0);
    const a = -az;  // 0 = straight behind the doors, larger = swing round to the painted side
    cam.position.set(ctr.x - Math.cos(a) * Math.cos(el) * dist, ctr.y + Math.sin(el) * dist, ctr.z + Math.sin(a) * Math.cos(el) * dist); cam.lookAt(ctr);
    loads.forEach(l => { if (l.done) return; const k = ease((t - l.t) / l.dur); const p = l.from.clone().lerp(l.to, k); p.y += Math.sin(k * Math.PI) * (l.out ? 3 : 5); l.obj.position.copy(p); l.obj.rotation.y = l.rot * k + (1 - k) * .6;
      if (k >= 1) { l.done = true; if (l.out) { truck.remove(l.obj); loads.splice(loads.indexOf(l), 1); } } });
    renderer.render(scene, cam);
  });
  return { load, dispose() { stop(); ro.disconnect(); renderer.dispose(); canvas.remove(); } };
}
