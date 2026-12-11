// A small product studio shared by the three configurator flagships (Summit, Wick & Ember, Terra Pots):
// renderer, a softbox environment built in code, a key light with soft shadows, a contact shadow, a turntable
// the buyer can drag, eased camera moves and render-on-demand. Each brand brings its own set, light and product.
export const hasGL = () => { try { const t = document.createElement('canvas'); return !!(t.getContext('webgl2') || t.getContext('webgl')); } catch (e) { return false; } };
export const reduceQ = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const ease3 = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
export const out3 = k => 1 - Math.pow(1 - k, 3);
export function rnd(seed) { let x = seed % 2147483647 || 1; return () => (x = (x * 16807) % 2147483647) / 2147483647; }

// rounds the corners of a profile polyline [[r,y],...]; rad is one radius or one per point (0 keeps the corner sharp)
export function fillet(pts, rad, steps = 5) {
  const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const r = Array.isArray(rad) ? rad[i] : rad, p = pts[i], a = pts[i - 1], b = pts[i + 1];
    if (!r) { out.push(p); continue; }
    const da = Math.hypot(a[0] - p[0], a[1] - p[1]), db = Math.hypot(b[0] - p[0], b[1] - p[1]), k = Math.min(r, da / 2.05, db / 2.05);
    const A = [p[0] + (a[0] - p[0]) / da * k, p[1] + (a[1] - p[1]) / da * k], B = [p[0] + (b[0] - p[0]) / db * k, p[1] + (b[1] - p[1]) / db * k];
    for (let s = 0; s <= steps; s++) { const t = s / steps, u = 1 - t; out.push([u * u * A[0] + 2 * u * t * p[0] + t * t * B[0], u * u * A[1] + 2 * u * t * p[1] + t * t * B[1]]); }
  }
  out.push(pts[pts.length - 1]); return out;
}

export function makeStudio(THREE, host, o) {
  const V3 = THREE.Vector3, reduce = o.reduce;
  const canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });  // throws without WebGL
  host.append(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.VSMShadowMap;  // blurred: studio shadows are soft
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = o.exposure ?? 1;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(o.bg);
  const cam = new THREE.PerspectiveCamera(o.fov || 30, 1, .5, 900);
  const texs = new Set(), extra = [];
  const tex = (w, h, draw, opt = {}) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h); const t = new THREE.CanvasTexture(cv);
    t.colorSpace = opt.data ? THREE.NoColorSpace : THREE.SRGBColorSpace; t.anisotropy = 8; if (opt.rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; texs.add(t); return t; };

  // reflections: a dim room with the brand's softboxes in it, prefiltered once
  const envFrom = spec => {
    const env = new THREE.Scene(), bm = c => new THREE.MeshBasicMaterial({ color: c, side: THREE.BackSide });
    const shell = new THREE.Mesh(new THREE.SphereGeometry(60, 32, 16), bm(new THREE.Color(...spec.room))); env.add(shell);
    if (spec.floor) { const f = new THREE.Mesh(new THREE.CircleGeometry(60, 32), new THREE.MeshBasicMaterial({ color: new THREE.Color(...spec.floor) })); f.rotation.x = -Math.PI / 2; f.position.y = -8; env.add(f); }
    for (const b of spec.boxes) { const m = new THREE.Mesh(new THREE.PlaneGeometry(b.s[0], b.s[1]), new THREE.MeshBasicMaterial({ color: new THREE.Color(...(b.c || [1, 1, 1])).multiplyScalar(b.i), side: THREE.DoubleSide }));
      m.position.set(...b.p); m.lookAt(0, b.p[1] * .3, 0); env.add(m); }
    const pm = new THREE.PMREMGenerator(renderer), rt = pm.fromScene(env, .03); pm.dispose();
    env.traverse(x => { if (x.isMesh) { x.geometry.dispose(); x.material.dispose(); } });
    return rt;
  };
  let envRT = envFrom(o.env); scene.environment = envRT.texture; scene.environmentIntensity = o.envI ?? 1;

  const hemi = new THREE.HemisphereLight(...(o.hemi || [0xffffff, 0x888888, .3])); scene.add(hemi);
  const key = new THREE.DirectionalLight(o.key.c ?? 0xffffff, o.key.i); key.position.set(...o.key.p); key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024); const sc = o.key.box || 14; Object.assign(key.shadow.camera, { left: -sc, right: sc, top: sc, bottom: -sc, near: 1, far: 200 });
  key.shadow.bias = -.0004; key.shadow.normalBias = .02; key.shadow.radius = o.key.soft || 10; key.shadow.blurSamples = 16; scene.add(key, key.target);

  // a seamless sweep: floor that curves up into the backdrop
  let cyc = null;
  if (o.cyc) { const { w = 160, d = 60, r = 26, h = 90 } = o.cyc, pts = [];
    for (let z = d; z > 0; z -= 4) pts.push([z, 0]);
    for (let i = 0; i <= 24; i++) { const a = i / 24 * Math.PI / 2; pts.push([-Math.sin(a) * r, r - Math.cos(a) * r]); }
    pts.push([-r, h]);
    const nx = 2, pos = [], uv = [], idx = []; let acc = 0;
    pts.forEach((p, j) => { if (j) acc += Math.hypot(p[0] - pts[j - 1][0], p[1] - pts[j - 1][1]); for (let i = 0; i <= nx; i++) { pos.push(-w / 2 + w * i / nx, p[1], p[0]); uv.push(i / nx * w, acc); } });
    for (let j = 0; j < pts.length - 1; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; idx.push(a, a + 1, b, a + 1, b + 1, b); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(idx); g.computeVertexNormals();
    cyc = new THREE.Mesh(g, o.cyc.mat); cyc.position.z = -(o.cyc.back ?? 22); cyc.receiveShadow = true; scene.add(cyc); }

  // the turntable: everything the buyer configures lives in prod; spin is what dragging turns
  const spin = new THREE.Group(), prod = new THREE.Group(); spin.add(prod); scene.add(spin);
  spin.rotation.y = o.yaw0 || 0;

  // soft contact shadow: a radial falloff under the product, sized by the world
  const blob = tex(256, 256, (g, w, h) => { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); const gr = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2); gr.addColorStop(0, '#fff'); gr.addColorStop(.35, '#a8a8a8'); gr.addColorStop(.7, '#2a2a2a'); gr.addColorStop(1, '#000'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }, { data: true });
  const contactMat = new THREE.MeshBasicMaterial({ color: 0x000000, alphaMap: blob, transparent: true, opacity: o.contact ?? .5, depthWrite: false });
  const contact = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), contactMat); contact.rotation.x = -Math.PI / 2; contact.position.y = .012; contact.renderOrder = 1; scene.add(contact);
  const setContact = (rx, rz = rx, x = 0, z = 0) => { contact.scale.set(rx * 2, rz * 2, 1); contact.position.x = x; contact.position.z = z; };

  /* ---------- camera: orbit pose around a target, eased between poses ---------- */
  const view = { t: new V3(...o.view.t), d: o.view.d, p: o.view.p, y: o.view.y || 0 };
  let from = null, to = null, v0 = 0, vDur = 1;
  const setView = (v, instant) => {
    const T = { t: new V3(...(v.t || view.t.toArray())), d: v.d ?? view.d, p: v.p ?? view.p, y: v.y ?? view.y };
    if (instant || reduce) { Object.assign(view, T); to = null; } else { from = { t: view.t.clone(), d: view.d, p: view.p, y: view.y }; to = T; v0 = performance.now() / 1000; vDur = v.dur || 1.1; }
    kick();
  };
  const placeCam = () => { const cp = Math.cos(view.p); cam.position.set(view.t.x + Math.sin(view.y) * cp * view.d, view.t.y + Math.sin(view.p) * view.d, view.t.z + Math.cos(view.y) * cp * view.d); cam.lookAt(view.t); };
  function stepView(now) { if (!to) return false; const k = Math.min(1, (now - v0) / vDur), e = ease3(k);
    view.t.lerpVectors(from.t, to.t, e); view.d = from.d + (to.d - from.d) * e; view.p = from.p + (to.p - from.p) * e; view.y = from.y + (to.y - from.y) * e; if (k >= 1) to = null; return true; }

  /* ---------- drag to turn, with a little momentum ---------- */
  let yaw = o.yaw0 || 0, vel = 0, drag = null, bumpT = -1, par = 0;
  const down = e => { if (e.button > 0) return; drag = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId, on: false }; };
  const move = e => { if (!drag || e.pointerId !== drag.id) return; const dx = e.clientX - drag.x;
    if (!drag.on) { if (Math.abs(dx) < 6) return; if (Math.abs(e.clientY - drag.y) > Math.abs(dx)) { drag = null; return; } drag.on = true; host.setPointerCapture && host.setPointerCapture(e.pointerId); host.classList.add('dragging'); }
    const now = performance.now(), dt = Math.max(8, now - drag.t), dy = dx / host.clientWidth * 5.2; yaw += dy; vel = dy / dt * 16; drag.x = e.clientX; drag.t = now; kick(); };
  const up = () => { if (drag && drag.on) host.classList.remove('dragging'); drag = null; if (reduce) vel = 0; kick(); };
  host.addEventListener('pointerdown', down); host.addEventListener('pointermove', move); host.addEventListener('pointerup', up); host.addEventListener('pointercancel', up);
  const turnBy = (a, instant) => { if (instant || reduce) { yaw += a; spin.rotation.y = yaw; } else { vel = 0; turnTo = { a0: yaw, a1: yaw + a, t0: performance.now() / 1000 }; } kick(); };
  let turnTo = null;
  const faceFront = () => { const tw = Math.PI * 2, a = ((yaw % tw) + tw) % tw; turnBy(a > Math.PI ? tw - a : -a); };
  function stepSpin(now) {
    let busy = false;
    if (turnTo) { const k = Math.min(1, (now - turnTo.t0) / 1), e = ease3(k); yaw = turnTo.a0 + (turnTo.a1 - turnTo.a0) * e; if (k >= 1) turnTo = null; busy = true; }
    else if (!drag && Math.abs(vel) > .0004) { yaw += vel; vel *= .92; busy = true; }
    let wob = 0; if (bumpT >= 0) { const k = (now - bumpT) / .9; if (k >= 1) bumpT = -1; else { wob = (1 - out3(k)) * .5; busy = true; } }
    spin.rotation.y = yaw + wob + par; return busy || !!drag;
  }
  // a change of model: the product turns in to settle, so the change reads as physical
  const bump = () => { if (reduce) return; bumpT = performance.now() / 1000; kick(); };

  /* ---------- size, framing, render on demand ---------- */
  let W0 = 1, H0 = 1;
  function size() { const r = host.getBoundingClientRect(); W0 = Math.max(1, r.width); H0 = Math.max(1, r.height); renderer.setSize(W0, H0, false); cam.aspect = W0 / H0;
    const sh = o.layout ? o.layout(W0, H0) : { x: 0, y: 0 }; cam.setViewOffset(W0, H0, -sh.x, -(sh.y || 0), W0, H0); cam.updateProjectionMatrix();
    // the product sits off the lens axis, so the camera sees it a little from the side: turn it back to face the lens
    par = -Math.atan(sh.x / (H0 / 2 / Math.tan(cam.fov * Math.PI / 360))); spin.rotation.y = yaw + par; o.onSize && o.onSize(W0, H0); kick(); }
  const frames = [];
  let raf = 0, visible = true, dead = false, always = 0;
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) kick(); }, { rootMargin: '60px' }); io.observe(host);
  function kick() { if (!raf && !dead) raf = requestAnimationFrame(frame); }
  function frame() {
    raf = 0; if (dead) return; const now = performance.now() / 1000;
    let busy = stepView(now) | stepSpin(now);
    for (const f of frames) busy |= !!f(now);
    placeCam();
    if (visible) renderer.render(scene, cam);
    if ((busy || always) && visible) kick();
  }
  const ro = new ResizeObserver(size); ro.observe(host); (o.watch || []).forEach(el => el && ro.observe(el));
  size();

  return {
    THREE, renderer, scene, cam, prod, spin, key, hemi, cyc, tex, setContact, contact, setView, view, bump, turnBy, faceFront, kick, size,
    track: x => (extra.push(x), x),
    onFrame: f => frames.push(f),
    keepAlive(on) { always = on ? 1 : 0; kick(); },
    setEnv(spec) { const old = envRT; envRT = envFrom(spec); scene.environment = envRT.texture; old.dispose(); kick(); },
    get size2() { return [W0, H0]; },
    dispose() {
      dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect();
      host.removeEventListener('pointerdown', down); host.removeEventListener('pointermove', move); host.removeEventListener('pointerup', up); host.removeEventListener('pointercancel', up);
      const seen = new Set(), dm = m => { if (seen.has(m)) return; seen.add(m); for (const k in m) { const v = m[k]; if (v && v.isTexture) v.dispose(); } if (m.uniforms) for (const k in m.uniforms) { const v = m.uniforms[k].value; if (v && v.isTexture) v.dispose(); } m.dispose(); };
      scene.traverse(x => { if (x.geometry) x.geometry.dispose(); if (x.material) [].concat(x.material).forEach(dm); });
      extra.forEach(x => { if (x.dispose) x.dispose(); }); texs.forEach(t => t.dispose());
      envRT.dispose(); key.shadow.map && key.shadow.map.dispose();
      renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
    }
  };
}

// no WebGL: a flat drawing that redraws with the layout
export function flat2d(host, draw) {
  const cv = document.createElement('canvas'); cv.className = 'fallback'; cv.setAttribute('aria-hidden', 'true'); host.append(cv);
  const g = cv.getContext('2d');
  const redraw = () => { const r = host.getBoundingClientRect(), dpr = Math.min(devicePixelRatio, 2); cv.width = Math.max(1, r.width * dpr); cv.height = Math.max(1, r.height * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, r.width, r.height); draw(g, r.width, r.height); };
  const ro = new ResizeObserver(redraw); ro.observe(host);
  return { redraw, dispose() { ro.disconnect(); cv.remove(); } };
}
// draws a lathe profile [[r,y],...] mirrored, as a shaded silhouette (used by the fallbacks)
export function drawProfile(g, pts, cx, by, s, fill, shade = true) {
  g.beginPath(); pts.forEach(([r, y], i) => { const X = cx + r * s, Y = by - y * s; i ? g.lineTo(X, Y) : g.moveTo(X, Y); });
  for (let i = pts.length - 1; i >= 0; i--) g.lineTo(cx - pts[i][0] * s, by - pts[i][1] * s);
  g.closePath(); g.fillStyle = fill; g.fill();
  if (shade) { const mr = Math.max(...pts.map(p => p[0])) * s, gr = g.createLinearGradient(cx - mr, 0, cx + mr, 0); gr.addColorStop(0, 'rgba(0,0,0,.28)'); gr.addColorStop(.3, 'rgba(255,255,255,.16)'); gr.addColorStop(.55, 'rgba(255,255,255,0)'); gr.addColorStop(1, 'rgba(0,0,0,.3)'); g.fillStyle = gr; g.fill(); }
}
