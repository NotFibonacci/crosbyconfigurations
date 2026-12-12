// Hero: a laptop on a pale concrete desk, lit through window blinds. Its screen shows Bailey's old blueprint site.
// Scroll: the camera swings square to the screen and pushes in while the old site scrolls inside it,
// lands on the old "Tools you can try right now." section, then dives through the glass into the new collection.
import * as THREE from 'three';
import { RoundedBoxGeometry } from '/vendor/addons/RoundedBoxGeometry.js';

// Scroll beats as fractions of the hero's scroll distance. The captions in counter/index.html are timed against these.
export const BEATS = { swing: [0, .4], site: [.3, .84], dive: [.84, 1] };

const C = { alu: 0xc9ccd3, aluDk: 0x8d929c, key: 0x41454e, well: 0x16181d, bezel: 0x07080b, desk: '#cfcfcb', bg: 0xc9c9c4, yellow: 0xffd21f, scr: '#0e1220' };
// the old site screenshot: 1280 wide, cropped above the old price list; the view stops with its tools heading mid-screen
const SITE = { src: '/assets/oldsite.webp', w: 1280, h: 6188, view: 800, end: 5530, pad: '#e8ebfc', url: 'crosbyconfig.netlify.app' };
const GLASS = .15;  // strength of the window reflection in the screen glass at the opening angle
const clamp01 = v => Math.min(1, Math.max(0, v));
const seg = (p, [a, b]) => clamp01((p - a) / (b - a));
const inOut = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
const inOut2 = k => k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;

export function mountLaptop({ canvas, hero, reduce, onDive, onReady, area }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;  // nothing that casts shadows moves; the map is redrawn only when the sun drifts
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.02;
  const maxAniso = renderer.capabilities.getMaxAnisotropy();
  const scene = new THREE.Scene(); scene.background = new THREE.Color(C.bg); scene.fog = new THREE.Fog(C.bg, 40, 95);
  const cam = new THREE.PerspectiveCamera(30, 1, .25, 200);
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = Math.min(8, maxAniso); t.userData = { c, g }; return t; };
  let seed = 7; const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const RB = (w, h, d, r, m, seg = 4) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, seg, r), m); o.castShadow = o.receiveShadow = true; return o; };
  // soft contact shadow: a blurred rounded rectangle, drawn with canvas shadowBlur (works everywhere, unlike ctx.filter)
  const contact = (w, d, op) => {
    const t = tex(256, 256, (g, cw, ch) => { g.shadowColor = '#000'; g.shadowBlur = 34; g.shadowOffsetX = 1000; g.fillStyle = '#000'; g.beginPath(); g.roundRect(48 - 1000, 48, cw - 96, ch - 96, 20); g.fill(); });
    t.colorSpace = THREE.NoColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), new THREE.MeshBasicMaterial({ color: 0x000000, alphaMap: t, transparent: true, opacity: op, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.renderOrder = -1; return m;
  };
  const at = (o, x, y, z) => (o.position.set(x, y, z), o);

  /* reflections: a small room drawn in code (window with blinds on the sun side, a soft ceiling), prefiltered once.
     Only the aluminum and glass see it, at low strength, so metal reads as metal without a chrome look. */
  const env = (() => {
    const s = new THREE.Scene(), lum = v => new THREE.MeshBasicMaterial({ color: new THREE.Color().setScalar(v), side: THREE.DoubleSide });
    const room = new THREE.Mesh(new THREE.BoxGeometry(40, 16, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color(.34, .34, .33), side: THREE.BackSide })); room.position.y = 6; s.add(room);
    const floorE = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), lum(.5)); floorE.rotation.x = -Math.PI / 2; floorE.position.y = -1.9; s.add(floorE);
    const slat = lum(7);  // bright daylight between the slats: one window on the sun side, one on the front wall
    for (let i = 0; i < 10; i++) {
      const a = new THREE.Mesh(new THREE.PlaneGeometry(18, .6), slat); a.position.set(-19.8, 2.4 + i * .95, 8); a.rotation.y = Math.PI / 2; s.add(a);
      const b = new THREE.Mesh(new THREE.PlaneGeometry(16, .6), slat); b.position.set(-10, 2.4 + i * .95, 19.8); b.rotation.y = Math.PI; s.add(b);
    }
    const ceil = new THREE.Mesh(new THREE.PlaneGeometry(16, 10), lum(1.6)); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, 13.8, 0); s.add(ceil);
    const back = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), lum(.9)); back.position.set(6, 6, 19.8); back.rotation.y = Math.PI; s.add(back);
    const pm = new THREE.PMREMGenerator(renderer), rt = pm.fromScene(s, .03); pm.dispose(); return rt.texture;
  })();

  /* light: cool sky fill + warm sun through blinds (a spotlight carrying a striped map) */
  scene.add(new THREE.HemisphereLight(0xeef2ff, 0x8a8a84, 1.15));
  const sun = new THREE.SpotLight(0xfff0d8, 1500, 90, Math.PI / 7, .35, 1.4);
  sun.position.set(-18, 26, 6); sun.target.position.set(0, 0, 0); sun.castShadow = true;
  sun.shadow.mapSize.setScalar(Math.min(innerWidth, innerHeight) < 700 ? 1024 : 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .02; sun.shadow.radius = 3; sun.shadow.camera.near = 12; sun.shadow.camera.far = 60;
  sun.map = tex(512, 512, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 46) { const gr = g.createLinearGradient(0, y, 0, y + 30); gr.addColorStop(0, '#000'); gr.addColorStop(.2, '#fff'); gr.addColorStop(.8, '#fff'); gr.addColorStop(1, '#000'); g.fillStyle = gr; g.fillRect(0, y, w, 30); } g.fillStyle = '#000'; g.fillRect(w * .48, 0, 14, h); });
  scene.add(sun, sun.target);
  const fill = new THREE.DirectionalLight(0xdfe6ff, .5); fill.position.set(10, 8, 14); scene.add(fill);

  /* the desk: pale concrete, drawn in code */
  const desk = tex(1024, 1024, (g, w, h) => { g.fillStyle = C.desk; g.fillRect(0, 0, w, h); for (let i = 0; i < 26000; i++) { const v = R(); g.fillStyle = `rgba(${v > .55 ? '255,255,255' : '70,70,66'},${R() * .07})`; const s = R() * 3 + .5; g.fillRect(R() * w, R() * h, s, s); } for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(90,90,84,${R() * .08})`; g.beginPath(); g.arc(R() * w, R() * h, R() * 3 + 1, 0, 7); g.fill(); } });
  desk.wrapS = desk.wrapT = THREE.RepeatWrapping; desk.repeat.set(5, 5);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), new THREE.MeshStandardMaterial({ map: desk, roughness: .92 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  /* the laptop: bead-blasted aluminum, graphite keys, black glass bezel */
  const lap = new THREE.Group(); scene.add(lap);
  const alu = new THREE.MeshPhysicalMaterial({ color: C.alu, roughness: .36, metalness: .72, envMap: env, envMapIntensity: .55, clearcoat: .15, clearcoatRoughness: .5 });
  const aluDk = new THREE.MeshStandardMaterial({ color: C.aluDk, roughness: .45, metalness: .6, envMap: env, envMapIntensity: .4 });
  const BW = 10.4, BD = 7.0, BH = .34;
  const base = RB(BW, BH, BD, .16, alu, 5); base.position.y = BH / 2 + .03; lap.add(base);
  const TOP = BH + .03;  // the deck surface
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([x, z]) => { const f = new THREE.Mesh(new THREE.CylinderGeometry(.22, .22, .04, 20), new THREE.MeshStandardMaterial({ color: 0x2a2c31, roughness: .9 })); f.position.set(x * (BW / 2 - .7), .02, z * (BD / 2 - .6)); lap.add(f); });
  lap.add(at(contact(BW * 1.18, BD * 1.25, .55), 0, .004, .05));
  // keyboard well + keys (one instanced mesh)
  const KZ = -3.12, rows = [[14, .42], [14, .58], [14, .58], [13, .58], [12, .58], [11, .58]];  // [keys, depth]; widths stretched to fill the row
  const KD = rows.reduce((a, r) => a + r[1] + .07, -.07);
  const well = new THREE.Mesh(new THREE.PlaneGeometry(9.12, KD + .2), new THREE.MeshStandardMaterial({ color: C.well, roughness: .85 }));
  well.rotation.x = -Math.PI / 2; well.position.set(0, TOP + .003, KZ + KD / 2); well.receiveShadow = true; lap.add(well);
  {
    let n = 0; rows.forEach(r => n += r[0]);
    const inst = new THREE.InstancedMesh(new RoundedBoxGeometry(1, .07, 1, 2, .03), new THREE.MeshStandardMaterial({ color: C.key, roughness: .48, metalness: .1, envMap: env, envMapIntensity: .6 }), n); inst.receiveShadow = true;
    const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), p = new THREE.Vector3(); let i = 0, z = KZ;
    rows.forEach(([cnt, dep], ri) => {
      const gap = .075, total = 8.9, kw = (total - gap * (cnt - 1)) / cnt;
      // bottom row: a wide space bar in the middle
      const widths = Array.from({ length: cnt }, () => kw);
      if (ri === 5) { const sb = 4.1, side = (total - sb - gap * (cnt - 1)) / (cnt - 1); widths.fill(side); widths[Math.floor(cnt / 2)] = sb; }
      // a wider first and last key on the middle rows, like tab / caps / shift
      if (ri >= 2 && ri <= 4) { const ex = [.35, .55, .8][ri - 2], adj = ex / (cnt - 2); widths.forEach((w, k) => widths[k] = (k === 0 || k === cnt - 1) ? w + ex / 2 : w - adj); }
      let x = -total / 2;
      widths.forEach(w => { p.set(x + w / 2, TOP + .04, z + dep / 2); s.set(w, 1, dep); m.compose(p, q, s); inst.setMatrixAt(i++, m); x += w + gap; });
      z += dep + .07;
    });
    lap.add(inst);
  }
  // trackpad: glass, almost flush
  const pad = RB(4.6, .02, 2.5, .01, new THREE.MeshPhysicalMaterial({ color: 0xbfc3ca, roughness: .22, metalness: .5, envMap: env, envMapIntensity: .5, clearcoat: .6, clearcoatRoughness: .2 }), 2);
  pad.position.set(0, TOP - .004, (KZ + KD + BD / 2) / 2 + .02); pad.castShadow = false; lap.add(pad);
  // label-maker tape on the palm rest: the brand
  {
    const draw = (g, w, h) => { g.fillStyle = '#121212'; g.fillRect(0, 0, w, h); g.font = '400 84px "Krona One", sans-serif'; g.textBaseline = 'middle'; g.fillStyle = 'rgba(0,0,0,.75)'; g.fillText('CROSBY CONFIG', 46, h / 2 + 5); g.fillStyle = '#f2f2ee'; g.fillText('CROSBY CONFIG', 42, h / 2); };
    const t = tex(1024, 150, draw);
    const tp = new THREE.Mesh(new THREE.PlaneGeometry(2.2, .32), new THREE.MeshStandardMaterial({ map: t, roughness: .4 }));
    tp.rotation.x = -Math.PI / 2; tp.rotation.z = .045; tp.position.set(3.55, TOP + .003, 2.55); tp.receiveShadow = true; lap.add(tp);
    document.fonts.load('400 84px "Krona One"').then(() => { draw(t.userData.g, 1024, 150); t.needsUpdate = true; dirty = true; }).catch(() => {});
  }
  // the lid hinges at the back edge, open about 107 degrees
  const LH = 6.9, LT = .2;
  const lid = new THREE.Group(); lid.position.set(0, TOP, -BD / 2 + .14); lid.rotation.x = -.3; lap.add(lid);
  const lidBody = RB(BW, LH, LT, .1, alu, 5); lidBody.position.set(0, LH / 2, -LT / 2); lid.add(lidBody);
  const bez = new THREE.Mesh(new THREE.PlaneGeometry(BW - .24, LH - .22), new THREE.MeshPhysicalMaterial({ color: C.bezel, roughness: .12, metalness: 0, clearcoat: 1, clearcoatRoughness: .05, envMap: env, envMapIntensity: .8 }));
  bez.position.set(0, LH / 2, .004); lid.add(bez);
  const camDot = new THREE.Mesh(new THREE.CircleGeometry(.045, 20), new THREE.MeshBasicMaterial({ color: 0x1b1f2a })); camDot.position.set(0, LH - .2, .008); lid.add(camDot);
  const hinge = new THREE.Mesh(new THREE.CylinderGeometry(.14, .14, BW - 2.6, 24), aluDk); hinge.rotation.z = Math.PI / 2; hinge.position.set(0, .04, -.12); lid.add(hinge);

  // the screen: a canvas that draws a browser frame and a window onto the tall old-site image
  const CW = 1280, BAR = 44, CH = SITE.view + BAR, SW = BW - .86, SH = SW * CH / CW;
  const screenTex = tex(CW, CH, () => {}); const sg = screenTex.userData.g;
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH), new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false, fog: false }));
  screen.position.set(0, LH - .2 - .12 - SH / 2, .01); lid.add(screen);
  // the glass: reflection only (additive), so the blinds show faintly in it from an angle and vanish when we face it
  const glass = new THREE.Mesh(new THREE.PlaneGeometry(BW - .24, LH - .22), new THREE.MeshPhysicalMaterial({ color: 0x000000, roughness: .03, metalness: 0, envMap: env, envMapIntensity: GLASS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  glass.position.set(0, LH / 2, .016); lid.add(glass);

  const img = new Image(); let imgOk = false; img.decoding = 'async'; img.src = SITE.src;
  img.onload = () => { imgOk = true; drawScreen(lastY, lastDark, true); dirty = true; ready(); };
  img.onerror = () => ready();
  let lastY = 0, lastDark = 0;
  function drawScreen(y, dark, force) {
    y = Math.round(y); dark = Math.round(dark * 60) / 60;
    if (!force && y === lastY && dark === lastDark) return; lastY = y; lastDark = dark;
    const g = sg;
    if (dark < 1) {
      g.fillStyle = imgOk ? SITE.pad : '#2140e8'; g.fillRect(0, BAR, CW, SITE.view);
      if (imgOk) { const h = Math.min(SITE.view, SITE.h - y); g.drawImage(img, 0, y, CW, h, 0, BAR, CW, h); }
      // browser frame
      g.fillStyle = '#e9ebf0'; g.fillRect(0, 0, CW, BAR); g.fillStyle = '#c8ccd6'; g.fillRect(0, BAR - 1, CW, 1);
      ['#bfc3cd', '#bfc3cd', '#bfc3cd'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(24 + i * 22, BAR / 2, 6.5, 0, 7); g.fill(); });
      g.fillStyle = '#fff'; g.beginPath(); g.roundRect(CW / 2 - 240, 9, 480, BAR - 18, 7); g.fill();
      g.fillStyle = '#5b6278'; g.font = '400 16px "Schibsted Grotesk", sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(SITE.url, CW / 2, BAR / 2 + 1); g.textAlign = 'left';
    }
    // the dive: the screen turns the new collection's color, so the page below carries straight on from it
    if (dark > 0) { g.globalAlpha = dark; g.fillStyle = C.scr; g.fillRect(0, 0, CW, CH); g.globalAlpha = 1; }
    screenTex.needsUpdate = true;
  }
  drawScreen(0, 0, true); document.fonts.ready.then(() => { drawScreen(lastY, lastDark, true); dirty = true; });

  /* on the desk: a yellow pencil, so it reads as a real workspace */
  let pencil;
  {
    pencil = new THREE.Group(); scene.add(pencil);  // placed per layout in fitStart()
    const shaft = new THREE.Mesh(new THREE.CylinderGeometry(.17, .17, 4.2, 6), new THREE.MeshStandardMaterial({ color: C.yellow, roughness: .45 })); shaft.rotation.z = Math.PI / 2; shaft.rotation.x = Math.PI / 6; shaft.castShadow = true; pencil.add(shaft);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(.17, .55, 6), new THREE.MeshStandardMaterial({ color: 0xe6c79a, roughness: .8 })); cone.rotation.z = -Math.PI / 2; cone.position.x = 2.37; cone.castShadow = true; pencil.add(cone);
    const tip = new THREE.Mesh(new THREE.ConeGeometry(.06, .2, 6), new THREE.MeshStandardMaterial({ color: 0x2b2b2b, roughness: .6 })); tip.rotation.z = -Math.PI / 2; tip.position.x = 2.74; pencil.add(tip);
    const ferr = new THREE.Mesh(new THREE.CylinderGeometry(.18, .18, .35, 16), new THREE.MeshStandardMaterial({ color: 0xb8bcc4, metalness: .7, roughness: .35, envMap: env })); ferr.rotation.z = Math.PI / 2; ferr.position.x = -2.27; ferr.castShadow = true; pencil.add(ferr);
    const eraser = new THREE.Mesh(new THREE.CylinderGeometry(.17, .17, .3, 16), new THREE.MeshStandardMaterial({ color: 0xe58f8f, roughness: .9 })); eraser.rotation.z = Math.PI / 2; eraser.position.x = -2.6; pencil.add(eraser);
  }
  lap.rotation.y = -.04;
  scene.updateMatrixWorld(true);

  /* camera */
  let W = 1, H = 1, mx = 0, my = 0, sx = 0, sy = 0, dirty = true;
  const sc = new THREE.Vector3(), sn = new THREE.Vector3(), look = new THREE.Vector3(), endPos = new THREE.Vector3(), startPos = new THREE.Vector3(), dir = new THREE.Vector3(), v = new THREE.Vector3();
  screen.getWorldPosition(sc); sn.set(0, 0, 1).applyQuaternion(screen.getWorldQuaternion(new THREE.Quaternion()));
  const lapC = new THREE.Vector3(0, 2.3, -.4);   // what the opening shot looks at
  // the laptop's extremes, for fitting the opening shot into the free part of the page
  const hull = [];
  [-1, 1].forEach(x => [-1, 1].forEach(z => hull.push(new THREE.Vector3(x * BW / 2, 0, z * BD / 2).applyMatrix4(lap.matrixWorld))));
  [-1, 1].forEach(x => [0, -LT].forEach(z => hull.push(new THREE.Vector3(x * BW / 2, LH, z).applyMatrix4(lid.matrixWorld))));
  const pencilEnds = [new THREE.Vector3(), new THREE.Vector3()];  // the pencil stays in shot too
  hull.push(...pencilEnds);
  const start = { d: 30, ox: 0, oy: 0 };
  const lerp = (a, b, k) => a + (b - a) * k;
  function bbox() {
    cam.updateMatrixWorld(); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    for (const c of hull) { v.copy(c).project(cam); const px = (v.x + 1) / 2 * W, py = (1 - v.y) / 2 * H; x0 = Math.min(x0, px); x1 = Math.max(x1, px); y0 = Math.min(y0, py); y1 = Math.max(y1, py); }
    return { x0, x1, y0, y1 };
  }
  // opening shot: a 3/4 view from the front right, distance and offset solved so the laptop fills the free rectangle
  // the page gives us (between the top bar and the info block under the laptop), centered in it
  function fitStart() {
    const A = W / H, Rr = (area && area()) || { l: W * .5, r: W * .97, t: H * .12, b: H * .92 };
    const rw = Math.max(40, Rr.r - Rr.l), rh = Math.max(40, Rr.b - Rr.t);
    const narrow = A < 1.1;
    // tall phones look down from higher, so the deck reads deeper and the laptop fills the tall frame
    const tall = A < .6;
    dir.set(narrow ? (tall ? .24 : .3) : .5, narrow ? (tall ? .92 : .62) : .28, 1).normalize();
    // wide screens: the pencil lies off the laptop's front-left corner, outside the fit, so the laptop gets the height;
    // narrow screens: in front of it, inside the laptop's width and inside the fit
    if (narrow) { pencil.position.set(2.9, .148, 4.75); pencil.rotation.y = .2; } else { pencil.position.set(-7.3, .148, 3.3); pencil.rotation.y = -.55; }
    pencil.updateMatrixWorld(true); renderer.shadowMap.needsUpdate = true;
    [-2.85, 2.85].forEach((x, i) => narrow ? pencilEnds[i].set(x, -.15, 0).applyMatrix4(pencil.matrixWorld) : pencilEnds[i].copy(hull[0]));
    cam.clearViewOffset(); cam.updateProjectionMatrix();
    let d = 30, b, k = 1;
    const fit = () => { for (let i = 0; i < 5; i++) {   // apparent size goes roughly as 1/distance, so a few rescales converge
      cam.position.copy(lapC).addScaledVector(dir, d); cam.lookAt(lapC); b = bbox();
      d *= Math.max((b.x1 - b.x0) / (rw * k), (b.y1 - b.y0) / rh);
    } };
    fit();
    // tall phones: the free rectangle is far taller than the laptop is, so a width fit leaves a band of empty desk.
    // Let it run a little past the sides (up to 9% each) so it takes that height instead.
    if (tall) { const kk = Math.min(1.18, ((b.x1 - b.x0) / (b.y1 - b.y0)) / (rw / rh)); if (kk > 1.02) { k = kk; fit(); } }
    cam.position.copy(lapC).addScaledVector(dir, d); cam.lookAt(lapC); b = bbox();
    // phones sit low, right above the text; tall phones split what height is left above and below
    start.d = d; start.ox = (b.x0 + b.x1) / 2 - (Rr.l + Rr.r) / 2; start.oy = (b.y0 + b.y1) / 2 - lerp(Rr.t + (b.y1 - b.y0) / 2, Rr.b - (b.y1 - b.y0) / 2, narrow ? (tall ? .45 : .8) : .5);
    scene.fog.near = Math.max(40, d + 12); scene.fog.far = scene.fog.near + 55;  // the desk fades at the horizon, never the laptop
  }
  function size() { const r = canvas.getBoundingClientRect(); W = Math.max(1, r.width); H = Math.max(1, r.height); renderer.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); fitStart(); dirty = true; }
  new ResizeObserver(size).observe(canvas); size();
  document.fonts.ready.then(() => { fitStart(); dirty = true; });  // the headline's width changes once its font arrives
  function camAt(p) {
    const A = W / H, narrow = A < .8, t = Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
    const k = inOut(seg(p, BEATS.swing)), drift = inOut2(seg(p, [BEATS.swing[1], BEATS.dive[0]])), dive = seg(p, BEATS.dive);
    startPos.copy(lapC).addScaledVector(dir, start.d);
    // square on: the screen fits with a margin (room for captions under it), then a slow push while the old site scrolls
    const fw = narrow ? .93 : .8, fh = narrow ? .9 : .78;
    const fitD = Math.max(SH / 2 / (t * fh), SW / 2 / (t * A * fw));
    const coverD = Math.min(SH / 2 / t, SW / 2 / (t * A));
    let d = fitD * (1 - .07 * drift);
    // the dive: zoom in log space (each bit of scroll multiplies the size the same amount), through the glass
    d *= Math.pow(coverD * .6 / d, inOut2(dive));
    endPos.copy(sc).addScaledVector(sn, d);
    // the swing rises on a gentle arc rather than a straight dolly
    cam.position.lerpVectors(startPos, endPos, k); cam.position.y += 2.2 * Math.sin(Math.PI * k);
    // pointer parallax, only before the zoom
    const pk = (1 - k) * (reduce ? 0 : 1); cam.position.x += sx * pk * 1.6; cam.position.y -= sy * pk * .9;
    look.lerpVectors(lapC, sc, k); cam.lookAt(look);
    // composition: the opening offset (from fitStart) hands over to a centered screen, lifted a little on narrow screens
    const ox = start.ox * (1 - k);
    const oy = lerp(start.oy, H * (narrow ? .13 : A < 1.1 ? .05 : .03), k) * (1 - Math.min(1, dive * 1.7));
    cam.setViewOffset(W, H, ox, oy, W, H);
    cam.updateProjectionMatrix();
    glass.material.envMapIntensity = GLASS * (1 - k) * (A < 1.1 ? .4 : 1);
    // the old site scrolls once the camera is close enough to read it; then the screen goes dark for the dive
    // and once the screen covers the whole view, it turns the new collection's color as we go through
    drawScreen(inOut(seg(p, BEATS.site)) * SITE.end, clamp01((coverD - d) / (coverD * .3)));
  }

  /* click the screen to dive straight to the tools */
  const ray = new THREE.Raycaster(), m2 = new THREE.Vector2();
  const onScreen = e => { const r = canvas.getBoundingClientRect(); m2.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(m2, cam); return ray.intersectObject(screen, false).length > 0; };
  addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; canvas.style.cursor = onScreen(e) ? 'pointer' : ''; }, { passive: true });
  canvas.addEventListener('click', e => { if (onScreen(e)) onDive(); });

  /* loop: render only while the hero is on screen and something changed */
  let visible = true, p = -1, shadowT = 0, first = true, isReady = false; const t0 = performance.now();
  function ready() { if (isReady) return; isReady = true; dirty = true; }
  new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) dirty = true; }).observe(canvas);
  renderer.shadowMap.needsUpdate = true;
  function tick(now) {
    raf = requestAnimationFrame(tick); if (!visible) return;
    const t = (now - t0) / 1000, r = hero.getBoundingClientRect();
    const np = reduce ? 0 : clamp01(-r.top / Math.max(1, r.height - innerHeight));
    const nsx = sx + (mx - sx) * .06, nsy = sy + (my - sy) * .06;
    const moved = np !== p || Math.abs(nsx - sx) + Math.abs(nsy - sy) > 1e-4; sx = nsx; sy = nsy;
    // blinds drift slowly, like a passing cloud; the shadow map is redrawn a few times a second, not every frame
    if (!reduce && np < BEATS.swing[1] && t - shadowT > .25) { sun.position.x = -18 + Math.sin(t * .05) * 1.5; renderer.shadowMap.needsUpdate = true; shadowT = t; dirty = true; }
    if (!moved && !dirty) return;
    p = np; dirty = false; camAt(p); renderer.render(scene, cam);
    if (first && isReady) { first = false; onReady && onReady(); }
  }
  let raf = requestAnimationFrame(tick);
  return { progress: () => p, dispose() { cancelAnimationFrame(raf); renderer.dispose(); } };
}
