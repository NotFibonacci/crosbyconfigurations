// The workshop: a lit workbench holding one clay model per tool. Hover names it, click opens it.
import * as THREE from '/vendor/three.module.min.js';

export function mountWorkshop(canvas, { tools, onPick, labelEl }) {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0x0c0c0e, 14, 30);
  const cam = new THREE.PerspectiveCamera(32, 1, 0.1, 80);

  // light: one warm key spot from above-right, cool fill, orange rim from behind
  scene.add(new THREE.HemisphereLight(0x8c8f9e, 0x120d0a, 0.55));
  const key = new THREE.SpotLight(0xfff1df, 260, 40, Math.PI / 5.2, 0.55, 1.6);
  key.position.set(4.5, 10, 6); key.castShadow = true; key.shadow.mapSize.set(1536, 1536); key.shadow.bias = -0.0004; key.shadow.radius = 6;
  key.target.position.set(0, 0, 0); scene.add(key, key.target);
  const rim = new THREE.PointLight(0xff5b1f, 36, 16, 1.8); rim.position.set(-6, 3.2, -4); scene.add(rim);
  const fill = new THREE.DirectionalLight(0x9db0ff, 0.35); fill.position.set(-8, 4, 8); scene.add(fill);

  // materials: clay models on a walnut bench
  const clay = new THREE.MeshStandardMaterial({ color: 0xe9e4da, roughness: 0.82, metalness: 0 });
  const clayDark = new THREE.MeshStandardMaterial({ color: 0x2a2826, roughness: 0.7 });
  const accent = new THREE.MeshStandardMaterial({ color: 0xff5b1f, roughness: 0.45, emissive: 0xff5b1f, emissiveIntensity: 0.15 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x55565c, roughness: 0.35, metalness: 0.85 });
  const walnut = new THREE.MeshStandardMaterial({ color: 0x3b2a1f, roughness: 0.55 });

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshStandardMaterial({ color: 0x0e0e10, roughness: 0.95 }));
  floor.rotation.x = -Math.PI / 2; floor.position.y = -2.6; floor.receiveShadow = true; scene.add(floor);

  const bench = new THREE.Group(); scene.add(bench);
  const top = new THREE.Mesh(new THREE.BoxGeometry(13.6, 0.32, 4.4), walnut); top.position.y = -0.16; top.castShadow = top.receiveShadow = true; bench.add(top);
  const edge = new THREE.Mesh(new THREE.BoxGeometry(13.62, 0.04, 4.42), accent); edge.position.y = -0.33; bench.add(edge);
  [-5.9, 5.9].forEach(x => { [-1.7, 1.7].forEach(z => { const l = new THREE.Mesh(new THREE.BoxGeometry(0.22, 2.3, 0.22), steel); l.position.set(x, -1.47, z); l.castShadow = true; bench.add(l); }); });

  const M = (g, m = clay) => { const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; return o; };
  const box = (w, h, d, m) => M(new THREE.BoxGeometry(w, h, d), m);
  const cyl = (rt, rb, h, m, s = 40) => M(new THREE.CylinderGeometry(rt, rb, h, s), m);

  // one small sculpture per tool; each returns { group, tick(t) }
  const builders = {
    quote() { const g = new THREE.Group(); const b = box(1, .7, .8); b.position.y = .35; g.add(b);
      const slot = box(.7, .04, .1, clayDark); slot.position.set(0, .7, .1); g.add(slot);
      const paper = []; for (let i = 0; i < 6; i++) { const p = box(.62, .02, .22); p.position.set(0, .74 + i * .02, .12 + i * .2); p.rotation.x = -i * .12; g.add(p); paper.push(p); }
      const tear = box(.62, .03, .05, accent); g.add(tear);
      return { g, tick(t) { const n = 3 + Math.round((Math.sin(t * .8) + 1) * 1.5); paper.forEach((p, i) => p.visible = i < n); const last = paper[n - 1]; tear.position.copy(last.position); tear.position.z += .12; tear.rotation.x = last.rotation.x; } }; },
    savings() { const g = new THREE.Group(); const st = cyl(.08, .12, .5, steel); st.position.y = .25; g.add(st);
      const face = cyl(.55, .55, .14); face.rotation.x = Math.PI / 2; face.position.y = .95; g.add(face);
      const ring = M(new THREE.TorusGeometry(.56, .04, 12, 48), clayDark); ring.position.set(0, .95, 0); g.add(ring);
      const pivot = new THREE.Group(); pivot.position.set(0, .95, .09); g.add(pivot);
      const needle = box(.04, .42, .03, accent); needle.position.y = .18; pivot.add(needle);
      return { g, tick(t) { pivot.rotation.z = -.9 + Math.sin(t * .9) * .8; } }; },
    reskin() { const g = new THREE.Group(); const cards = [];
      for (let i = 0; i < 6; i++) { const c = box(.36, 1.1, .03, i === 5 ? accent : clay); c.geometry.translate(0, .55, 0); g.add(c); cards.push(c); }
      const pin = cyl(.06, .06, .1, steel); pin.rotation.x = Math.PI / 2; pin.position.y = .08; g.add(pin);
      return { g, tick(t) { const s = (Math.sin(t * .7) + 1) / 2; cards.forEach((c, i) => { c.rotation.z = (i - 2.5) * .22 * (.35 + s * .65); c.position.z = i * .035; }); } }; },
    booking() { const g = new THREE.Group(); const back = box(.9, 1, .12); back.position.set(0, .5, -.08); back.rotation.x = -.12; g.add(back);
      const page = box(.86, .55, .04, clay); page.geometry.translate(0, -.275, 0); const hinge = new THREE.Group(); hinge.position.set(0, 1.02, .02); hinge.add(page); g.add(hinge);
      const date = box(.3, .22, .02, accent); date.position.set(0, .42, .01); back.add(date);
      for (const x of [-.25, .25]) { const r = M(new THREE.TorusGeometry(.06, .015, 8, 20), steel); r.position.set(x, 1.04, 0); g.add(r); }
      return { g, tick(t) { const p = (t * .35) % 1; hinge.rotation.x = p < .5 ? -p * 2 * Math.PI * .95 : -Math.PI * .95 * (1 - (p - .5) * 2); } }; },
    config() { const g = new THREE.Group(); const disc = cyl(.62, .66, .1, clayDark); disc.position.y = .05; g.add(disc);
      const spin = new THREE.Group(); spin.position.y = .1; g.add(spin);
      const mug = cyl(.3, .26, .62); mug.position.y = .31; spin.add(mug);
      const band = cyl(.305, .29, .12, accent); band.position.y = .36; spin.add(band);
      const h = M(new THREE.TorusGeometry(.17, .045, 10, 24, Math.PI * 1.1)); h.position.set(.32, .34, 0); h.rotation.z = -Math.PI * .55; spin.add(h);
      return { g, tick(t) { spin.rotation.y = t * .8; } }; },
    seo() { const g = new THREE.Group(); const arm = new THREE.Group(); arm.position.y = .2; g.add(arm);
      const ring = M(new THREE.TorusGeometry(.36, .07, 14, 40)); ring.position.set(0, .82, 0); arm.add(ring);
      const lens = M(new THREE.CircleGeometry(.33, 36), new THREE.MeshStandardMaterial({ color: 0xffd9c4, roughness: .1, transparent: true, opacity: .35 })); lens.position.set(0, .82, 0); arm.add(lens);
      const hd = cyl(.06, .07, .62, accent); hd.position.set(0, .26, 0); arm.add(hd);
      const base = cyl(.25, .3, .12, clayDark); base.position.y = .06; g.add(base);
      return { g, tick(t) { arm.rotation.z = Math.sin(t * .6) * .25; arm.rotation.y = Math.sin(t * .4) * .5; } }; },
    landing() { const g = new THREE.Group(); const legs = [[-.35, -.2], [.35, -.2], [0, .35]];
      legs.forEach(([x, z]) => { const l = cyl(.025, .025, 1.5, steel, 8); l.position.set(x * .8, .7, z); l.rotation.z = -x * .3; l.rotation.x = z * .25; g.add(l); });
      const board = box(.92, 1.18, .05); board.position.set(0, 1, -.02); board.rotation.x = -.12; g.add(board);
      const stripe = box(.92, .26, .055, accent); stripe.position.set(0, .66, -.03); stripe.rotation.x = -.12; g.add(stripe);
      const head = box(.6, .1, .06, clayDark); head.position.set(0, 1.28, .01); head.rotation.x = -.12; g.add(head);
      return { g, tick(t) { stripe.scale.x = .55 + (Math.sin(t * 1.1) + 1) * .225; } }; },
    dash() { const g = new THREE.Group(); const st = box(.12, .4, .12, steel); st.position.y = .2; g.add(st);
      const scr = box(1.25, .8, .08, clayDark); scr.position.set(0, .82, 0); g.add(scr);
      const bars = []; for (let i = 0; i < 5; i++) { const b = box(.14, 1, .04, i === 3 ? accent : clay); b.geometry.translate(0, .5, 0); b.position.set(-.4 + i * .2, .5, .05); g.add(b); bars.push(b); }
      return { g, tick(t) { bars.forEach((b, i) => b.scale.y = .12 + (Math.sin(t * 1.2 + i * 1.3) + 1) * .2); } }; },
    auto() { const g = new THREE.Group(); const gear = (r, n, m) => { const o = new THREE.Group(); const c = cyl(r, r, .16, m, 32); c.rotation.x = Math.PI / 2; o.add(c);
        for (let i = 0; i < n; i++) { const tth = box(.1, .14, .16, m); const a = i / n * Math.PI * 2; tth.position.set(Math.cos(a) * (r + .05), Math.sin(a) * (r + .05), 0); tth.rotation.z = a; o.add(tth); } return o; };
      const a = gear(.42, 12, clay); a.position.set(-.28, .62, 0); const b = gear(.26, 8, accent); b.position.set(.42, .9, 0); g.add(a, b);
      const post = box(.1, .6, .1, steel); post.position.set(-.28, .3, -.1); g.add(post);
      return { g, tick(t) { a.rotation.z = t * .6; b.rotation.z = -t * .6 * 12 / 8 + .2; } }; },
    intake() { const g = new THREE.Group(); const f = M(new THREE.CylinderGeometry(.5, .08, .8, 40, 1, true), clay); f.material = clay.clone(); f.material.side = THREE.DoubleSide; f.position.y = .95; g.add(f);
      const sp = cyl(.08, .08, .35, clay); sp.position.y = .38; g.add(sp);
      const cup = cyl(.22, .18, .2, clayDark); cup.position.y = .1; g.add(cup);
      const balls = [0, 1, 2].map(i => { const s = M(new THREE.SphereGeometry(.07, 16, 12), i === 0 ? accent : clay); g.add(s); return s; });
      return { g, tick(t) { balls.forEach((s, i) => { const p = ((t * .35) + i / 3) % 1; s.position.set(Math.sin(i * 2.1) * .3 * (1 - p), 1.45 - p * 1.3, Math.cos(i * 2.1) * .2 * (1 - p)); s.visible = !(i > 0 && p > .55); }); } }; }
  };

  // lay the ten models out on the bench: two staggered rows
  const items = [];
  tools.forEach((tool, i) => {
    const b = builders[tool.id](); const row = i % 2, col = Math.floor(i / 2);
    b.g.position.set(-5.2 + col * 2.6 + row * 1.3 - .65, 0, row ? .95 : -.95);
    b.g.rotation.y = (row ? -.25 : .2) + (col - 2) * -.06;
    const hit = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.8, 1.5), new THREE.MeshBasicMaterial({ visible: false })); hit.position.y = .8; b.g.add(hit);
    hit.userData.i = i; bench.add(b.g); items.push({ ...b, tool, hit, lift: 0 });
  });

  // camera rig: gentle pointer parallax and a scroll dolly
  let W = 1, H = 1, px = 0, py = 0, sx = 0, sy = 0, hover = -1, visible = true, raf = 0, t0 = performance.now();
  const ray = new THREE.Raycaster(), m2 = new THREE.Vector2();
  function size() { const r = canvas.getBoundingClientRect(); W = r.width; H = r.height; renderer.setSize(W, H, false); cam.aspect = W / H;
    // keep the whole bench in frame on narrow screens
    const asp = W / H; cam.fov = asp < .8 ? 30 : asp < 1.2 ? 30 : 26;
    // push the bench up and right so the headline (bottom left) stays clear
    const ox = asp > 1.2 ? -W * .25 : 0, oy = asp > 1.2 ? H * .2 : asp < .8 ? H * .17 : H * .2;
    cam.setViewOffset(W, H, ox, oy, W, H); cam.updateProjectionMatrix(); }
  function frame(now) {
    const t = reduce ? 2.4 : (now - t0) / 1000;
    sx += (px - sx) * .05; sy += (py - sy) * .05;
    const sc = Math.min(1, scrollY / (H || 1));
    cam.position.set(sx * 1.6, 7.4 + sy * .7 - sc * 1.2, 21.5 - sc * 3);
    cam.lookAt(0, .2 - sc * .5, 0);
    items.forEach((it, i) => { it.tick(t); it.lift += ((i === hover ? 1 : 0) - it.lift) * .15; it.g.position.y = it.lift * .18; });
    renderer.render(scene, cam);
    if (!reduce && visible) raf = requestAnimationFrame(frame);
  }
  function pick(e) { const r = canvas.getBoundingClientRect(); m2.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(m2, cam); const h = ray.intersectObjects(items.map(i => i.hit))[0]; return h ? h.object.userData.i : -1; }
  function onMove(e) { const r = canvas.getBoundingClientRect(); px = (e.clientX - r.left) / r.width - .5; py = (e.clientY - r.top) / r.height - .5;
    const i = pick(e); if (i !== hover) { hover = i; canvas.style.cursor = i >= 0 ? 'pointer' : ''; if (reduce) frame(performance.now()); }
    if (labelEl) { if (i >= 0) { const tl = items[i].tool; labelEl.innerHTML = `<b>No. ${tl.no}</b> ${tl.name}`; labelEl.style.left = (e.clientX - r.left) + 'px'; labelEl.style.top = (e.clientY - r.top) + 'px'; labelEl.classList.add('on'); } else labelEl.classList.remove('on'); } }
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerleave', () => { px = py = 0; hover = -1; labelEl && labelEl.classList.remove('on'); });
  canvas.addEventListener('click', e => { const i = pick(e); if (i >= 0) onPick(items[i].tool.id); });
  new ResizeObserver(() => { size(); if (reduce || !visible) frame(performance.now()); }).observe(canvas);
  new IntersectionObserver(es => { const v = es[0].isIntersecting; if (v && !visible && !reduce) { visible = true; raf = requestAnimationFrame(frame); } else if (!v) { visible = false; cancelAnimationFrame(raf); } }).observe(canvas);
  size(); frame(performance.now());
  return { renderer };
}
