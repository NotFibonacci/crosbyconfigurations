// The Counter, in 3D: a cobalt countertop device on a concrete desk, lit through window blinds.
// Scroll dives the camera into its screen. Keys press; the printer feeds a real curling receipt line by line.
import * as THREE from 'three';
import { RoundedBoxGeometry } from '/vendor/addons/RoundedBoxGeometry.js';

const C = { body: 0x1e3a9e, bodyDk: 0x16307f, key: 0xf5f6f8, legend: '#12162b', act: 0xffd21f, scr: '#0e1220', desk: '#cfcfcb', paper: '#fbfaf5' };

export function mountDevice({ canvas, hero, tools, biz, onKey, onKnob, onReceipt, reduce }) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0xc9c9c4); scene.fog = new THREE.Fog(0xc9c9c4, 26, 60);
  const cam = new THREE.PerspectiveCamera(30, 1, .1, 120);
  const tex = (w, h, draw) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; t.userData = { c, g }; return t; };
  let seed = 7; const R = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  /* light: cool sky fill + warm sun through blinds (a spotlight carrying a striped map) */
  scene.add(new THREE.HemisphereLight(0xeef2ff, 0x8a8a84, 1.1));
  const sun = new THREE.SpotLight(0xfff0d8, 900, 60, Math.PI / 7, .35, 1.4);
  sun.position.set(-14, 20, 8); sun.target.position.set(1, 0, 0); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.radius = 3;
  sun.map = tex(512, 512, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 46) { const gr = g.createLinearGradient(0, y, 0, y + 30); gr.addColorStop(0, '#000'); gr.addColorStop(.2, '#fff'); gr.addColorStop(.8, '#fff'); gr.addColorStop(1, '#000'); g.fillStyle = gr; g.fillRect(0, y, w, 30); } g.fillStyle = '#000'; g.fillRect(w * .48, 0, 14, h); });
  scene.add(sun, sun.target);
  const fill = new THREE.DirectionalLight(0xdfe6ff, .5); fill.position.set(10, 8, 12); scene.add(fill);

  /* the desk: pale concrete, drawn in code */
  const desk = tex(1024, 1024, (g, w, h) => { g.fillStyle = C.desk; g.fillRect(0, 0, w, h); for (let i = 0; i < 26000; i++) { const v = R(); g.fillStyle = `rgba(${v > .55 ? '255,255,255' : '70,70,66'},${R() * .07})`; const s = R() * 3 + .5; g.fillRect(R() * w, R() * h, s, s); } for (let i = 0; i < 60; i++) { g.fillStyle = `rgba(90,90,84,${R() * .08})`; g.beginPath(); g.arc(R() * w, R() * h, R() * 3 + 1, 0, 7); g.fill(); } });
  desk.wrapS = desk.wrapT = THREE.RepeatWrapping; desk.repeat.set(4, 4);
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), new THREE.MeshStandardMaterial({ map: desk, roughness: .92 })); floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor);

  /* the device */
  const dev = new THREE.Group(); scene.add(dev);
  const plastic = new THREE.MeshPhysicalMaterial({ color: C.body, roughness: .42, clearcoat: .35, clearcoatRoughness: .5 });
  const plasticDk = new THREE.MeshStandardMaterial({ color: C.bodyDk, roughness: .55 });
  const RB = (w, h, d, r, m) => { const o = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 4, r), m); o.castShadow = o.receiveShadow = true; return o; };
  const base = RB(10, 1.7, 6.6, .45, plastic); base.position.y = .85; dev.add(base);
  const foot = RB(9.6, .2, 6.2, .1, plasticDk); foot.position.y = .1; dev.add(foot);
  // screen pod, tilted back
  const pod = new THREE.Group(); pod.position.set(-1.9, 1.6, -1.6); pod.rotation.x = -.32; dev.add(pod);
  const podBody = RB(5.6, 4, .7, .3, plastic); podBody.position.y = 2; pod.add(podBody);
  const neck = RB(2, 1, 1, .2, plasticDk); neck.position.set(0, .3, -.1); pod.add(neck);
  const screenTex = tex(1024, 640, () => {}); const sg = screenTex.userData.g;
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(5, 3.125), new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false }));
  screen.position.set(0, 2.05, .36); pod.add(screen);
  const bezelLine = new THREE.Mesh(new THREE.PlaneGeometry(5.16, 3.28), new THREE.MeshStandardMaterial({ color: 0x0b0e18, roughness: .3 })); bezelLine.position.set(0, 2.05, .355); pod.add(bezelLine);
  // keypad (2 rows x 5) on the right half of the deck
  const keys = [], keyGeo = new RoundedBoxGeometry(.78, .34, .78, 3, .1);
  tools.forEach((t, i) => {
    const col = i % 5, row = Math.floor(i / 5);
    const lt = tex(256, 256, (g, w, h) => { g.fillStyle = '#f5f6f8'; g.fillRect(0, 0, w, h); g.fillStyle = C.legend; g.font = '700 46px "Krona One", sans-serif'; g.fillText(t.no, 26, 74); g.font = '700 26px "Schibsted Grotesk", sans-serif'; const words = t.name.toUpperCase().split(' '); words.forEach((wd, k) => g.fillText(wd, 26, 150 + k * 34)); });
    const m = [new THREE.MeshStandardMaterial({ color: C.key, roughness: .5 })]; const top = new THREE.MeshStandardMaterial({ map: lt, roughness: .5 });
    const k = new THREE.Mesh(keyGeo, [m[0], m[0], top, m[0], m[0], m[0]]); k.castShadow = k.receiveShadow = true;
    // RoundedBoxGeometry has one material group; put the legend on a thin decal instead
    k.material = m[0]; const dec = new THREE.Mesh(new THREE.PlaneGeometry(.66, .66), top); dec.rotation.x = -Math.PI / 2; dec.position.y = .171; k.add(dec);
    k.position.set(1.4 + col * .92, 1.87, -1.55 + row * .98); k.userData = { i, t, rest: 1.87, press: 0 }; dev.add(k); keys.push(k);
  });
  const act = RB(2.2, .34, .78, .1, new THREE.MeshStandardMaterial({ color: C.act, roughness: .45 })); act.position.set(3.24, 1.87, .41); act.userData = { act: true, rest: 1.87, press: 0 }; dev.add(act);
  { const t = tex(512, 160, (g, w, h) => { g.fillStyle = '#ffd21f'; g.fillRect(0, 0, w, h); g.fillStyle = '#12162b'; g.font = '400 54px "Krona One", sans-serif'; g.fillText('PRINT', 120, 104); }); const d = new THREE.Mesh(new THREE.PlaneGeometry(2.05, .64), new THREE.MeshStandardMaterial({ map: t, roughness: .45 })); d.rotation.x = -Math.PI / 2; d.position.y = .171; act.add(d); }
  // knob (business type), front left
  const knob = new THREE.Group(); knob.position.set(-3.6, 1.7, 2.1); dev.add(knob);
  { const k = new THREE.Mesh(new THREE.CylinderGeometry(.62, .66, .5, 48), new THREE.MeshStandardMaterial({ color: 0xf5f6f8, roughness: .4, metalness: .05 })); k.position.y = .25; k.castShadow = true; knob.add(k);
    for (let i = 0; i < 36; i++) { const r = new THREE.Mesh(new THREE.BoxGeometry(.04, .44, .06), new THREE.MeshStandardMaterial({ color: 0xd9dbe0 })); const a = i / 36 * Math.PI * 2; r.position.set(Math.cos(a) * .64, .25, Math.sin(a) * .64); r.rotation.y = -a; knob.add(r); }
    const ptr = new THREE.Mesh(new THREE.BoxGeometry(.1, .04, .42), new THREE.MeshStandardMaterial({ color: C.act })); ptr.position.set(0, .52, -.3); knob.add(ptr); }
  // printer: slot on the front edge, center-left
  const slotX = -.9, slotZ = 2.4;
  const slot = new THREE.Mesh(new THREE.BoxGeometry(3.2, .06, .14), new THREE.MeshStandardMaterial({ color: 0x05070d })); slot.position.set(slotX, 1.71, slotZ); dev.add(slot);
  // label-maker tape stuck on the deck: the brand
  { const t = tex(1024, 160, (g, w, h) => { g.fillStyle = '#111'; g.fillRect(0, 0, w, h); g.font = '400 92px "Krona One", sans-serif'; g.fillStyle = 'rgba(0,0,0,.7)'; g.fillText('CROSBY CONFIG', 44, 118); g.fillStyle = '#f2f2ee'; g.fillText('CROSBY CONFIG', 40, 112); });
    const tp = new THREE.Mesh(new THREE.PlaneGeometry(3.4, .53), new THREE.MeshStandardMaterial({ map: t, roughness: .35 })); tp.rotation.x = -Math.PI / 2; tp.rotation.z = .03; tp.position.set(-2, 1.705, .9); tp.receiveShadow = true; dev.add(tp); }
  dev.position.set(1.2, 0, 0); dev.rotation.y = -.18;

  /* the screen: drawn every time something changes */
  let screenMsg = { biz: biz(), line: 'PRESS A TOOL KEY' };
  function drawScreen(t = 0) {
    const g = sg, w = 1024, h = 640; g.fillStyle = C.scr; g.fillRect(0, 0, w, h);
    g.fillStyle = 'rgba(255,255,255,.035)'; for (let y = 0; y < h; y += 4) g.fillRect(0, y, w, 1);
    g.fillStyle = '#8b93ad'; g.font = '400 26px "Krona One"'; g.fillText('BUILT FOR', 56, 86); g.fillStyle = '#ffd21f'; g.fillText(screenMsg.biz.toUpperCase(), 250, 86);
    g.fillStyle = '#f5f6f8'; g.font = '400 70px "Krona One"'; ['WEBSITES,', 'CONFIGURED', 'TO SELL.'].forEach((s, i) => { g.fillStyle = i === 1 ? '#ffd21f' : '#f5f6f8'; g.fillText(s, 56, 200 + i * 84); });
    g.fillStyle = '#8b93ad'; g.font = '400 24px "Krona One"'; g.fillText(screenMsg.line + (Math.floor(t * 2) % 2 ? ' _' : ''), 56, 560);
    screenTex.needsUpdate = true;
  }

  /* receipts: a bending paper strip whose texture reveals rows as they "print" */
  const RW = 2.9, LINE = .27; let rec = null; const falling = [];
  function receipt(lines) {
    if (rec) { rec.fall = true; falling.push(rec); }
    const rows = lines.length, total = rows * LINE + .5, cvH = Math.round(total / RW * 512);
    const t = tex(512, cvH, (g, w, h) => { g.fillStyle = C.paper; g.fillRect(0, 0, w, h); g.fillStyle = '#1d1d1d';
      lines.forEach((ln, i) => { const y = Math.round((i + 1) * LINE / total * h) + 8; g.font = ln.big ? '700 44px "Courier Prime", monospace' : (ln.b ? '700 ' : '400 ') + '30px "Courier Prime", monospace';
        if (ln.c) { g.textAlign = 'center'; g.fillText(ln.l, w / 2, y); g.textAlign = 'left'; } else { g.fillText(ln.l, 26, y); if (ln.r) { g.textAlign = 'right'; g.fillText(ln.r, w - 26, y); g.textAlign = 'left'; } }
        if (ln.rule) { g.setLineDash([8, 8]); g.strokeStyle = '#888'; g.beginPath(); g.moveTo(20, y + 14); g.lineTo(w - 20, y + 14); g.stroke(); g.setLineDash([]); } });
      // torn top edge
      g.fillStyle = 'rgba(0,0,0,0)'; });
    t.wrapT = THREE.ClampToEdgeWrapping;
    const geo = new THREE.PlaneGeometry(RW, 1, 1, 48); const mat = new THREE.MeshStandardMaterial({ map: t, roughness: .9, side: THREE.DoubleSide });
    const mesh = new THREE.Mesh(geo, mat); mesh.castShadow = true; dev.add(mesh);
    rec = { mesh, geo, t, total, shown: 0, target: total, next: 0, fall: false, vy: 0 }; bendReceipt(rec);
  }
  // shape the strip: straight up out of the slot, then curling toward the viewer under its own weight
  function bendReceipt(r) {
    const pos = r.geo.attributes.position, uv = r.geo.attributes.uv, n = pos.count / 2, L = Math.max(.001, r.shown);
    for (let i = 0; i < n; i++) { const s = (i / (n - 1)) * L;  // distance from the slot along the paper
      const up = Math.min(s, .9), rest = Math.max(0, s - .9), ang = Math.min(rest * .55, 2.2);
      const y = up + (ang > 0 ? Math.sin(ang) / .55 : 0), z = ang > 0 ? -(1 - Math.cos(ang)) / .55 : 0;
      for (const side of [0, 1]) { const k = i * 2 + side; pos.setXYZ(k, (side ? 1 : -1) * RW / 2, y, z);
        // the tip (s = L) shows the first printed row (top of the texture); the slot shows the newest row
        uv.setXY(k, side, 1 - (L - s) / r.total); } }
    pos.needsUpdate = uv.needsUpdate = true; r.geo.computeVertexNormals();
    r.mesh.position.set(slotX, 1.72, slotZ - .02); }

  /* camera rig + scroll dive */
  let W = 1, H = 1, p = 0, mx = 0, my = 0, sx = 0, sy = 0;
  const screenWorld = new THREE.Vector3(), screenN = new THREE.Vector3();
  function size() { const r = canvas.getBoundingClientRect(); W = r.width; H = r.height; renderer.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); }
  // on wide screens the device sits in the right half so the headline (left) never covers it; the offset fades out during the dive
  function offset(e) { if (W / H > 1.1) cam.setViewOffset(W, H, -W * .2 * (1 - e), 0, W, H); else cam.clearViewOffset(); }
  new ResizeObserver(size).observe(canvas); size();
  const start = { pos: new THREE.Vector3(10, 15.5, 21), look: new THREE.Vector3(0, 1.6, .6) };
  function camAt(k) {
    screen.getWorldPosition(screenWorld); screenN.set(0, 0, 1).applyQuaternion(screen.getWorldQuaternion(new THREE.Quaternion()));
    const narrow = W / H < .9, fitD = (3.125 / 2) / Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)) * (narrow ? 1.9 : 1.04);
    const endPos = screenWorld.clone().addScaledVector(screenN, fitD), e = k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    const sp = narrow ? new THREE.Vector3(4, 15, 19) : start.pos;
    cam.position.lerpVectors(sp, endPos, e); cam.position.x += sx * (1 - e) * 1.2; cam.position.y += sy * (1 - e) * .6;
    const look = start.look.clone().lerp(screenWorld, e); cam.lookAt(look);
    cam.fov = narrow ? 40 : 30; offset(e); cam.updateProjectionMatrix();
  }

  /* picking */
  const ray = new THREE.Raycaster(), m2 = new THREE.Vector2();
  const pickables = () => [...keys, act, ...knob.children, ...(rec ? [rec.mesh] : [])];
  function pick(e) { const r = canvas.getBoundingClientRect(); m2.set((e.clientX - r.left) / r.width * 2 - 1, -(e.clientY - r.top) / r.height * 2 + 1); ray.setFromCamera(m2, cam); const h = ray.intersectObjects(pickables(), false)[0]; if (!h) return null; let o = h.object; while (o && o.parent !== dev) o = o.parent; return o; }
  canvas.addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); mx = (e.clientX - r.left) / r.width - .5; my = (e.clientY - r.top) / r.height - .5; canvas.style.cursor = pick(e) ? 'pointer' : ''; });
  canvas.addEventListener('click', e => { const o = pick(e); if (!o) return; if (o === knob) turnKnob(); else if (rec && o === rec.mesh) onReceipt(); else press(o); });

  let lastTool = null;
  function press(k) {
    k.userData.press = 1;
    if (k.userData.t) { lastTool = k.userData.t; onKey(k.userData.t); }
    else if (k.userData.act && lastTool) onKey(lastTool);
  }
  function pressTool(id) { const k = keys.find(x => x.userData.t.id === id); if (k) press(k); }
  let knobA = 0; function turnKnob() { knobA -= Math.PI / 2; onKnob(); }
  function setScreen(msg) { Object.assign(screenMsg, msg); drawScreen(); }

  /* loop */
  let visible = true, t0 = performance.now(), lastStep = 0;
  new IntersectionObserver(es => { visible = es[0].isIntersecting; }).observe(canvas);
  function frame(now) {
    requestAnimationFrame(frame); if (!visible) return;
    const t = (now - t0) / 1000;
    const r = hero.getBoundingClientRect(); p = reduce ? 0 : Math.min(1, Math.max(0, -r.top / Math.max(1, r.height - innerHeight)));
    sx += (mx - sx) * .05; sy += (my - sy) * .05; camAt(p);
    // blinds drift slowly, like a passing cloud
    sun.position.x = -14 + Math.sin(t * .05) * 1.5;
    [...keys, act].forEach(k => { k.userData.press = Math.max(0, k.userData.press - .06); k.position.y = k.userData.rest - Math.sin(Math.min(1, k.userData.press) * Math.PI) * .12; });
    knob.rotation.y += (knobA - knob.rotation.y) * .15;
    if (rec && rec.shown < rec.target && t - lastStep > (reduce ? 0 : .045)) { rec.shown = reduce ? rec.target : Math.min(rec.target, rec.shown + LINE / 2); lastStep = t; bendReceipt(rec); }
    for (let i = falling.length - 1; i >= 0; i--) { const f = falling[i]; f.vy -= .012; f.mesh.position.y += f.vy; f.mesh.position.z += .05; f.mesh.rotation.x += .04; if (f.mesh.position.y < -6) { dev.remove(f.mesh); f.geo.dispose(); f.t.dispose(); falling.splice(i, 1); } }
    if (Math.floor(t * 2) !== Math.floor((t - .016) * 2)) drawScreen(t);
    renderer.render(scene, cam);
  }
  document.fonts.ready.then(() => drawScreen());
  drawScreen(); requestAnimationFrame(frame);
  return { receipt, pressTool, setScreen, progress: () => p };
}
