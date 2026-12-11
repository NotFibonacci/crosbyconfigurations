// Small helpers shared by the three landing-page flagships (Lumen Skin, Dockside Brewing, Diablo Drip).
export const hasGL = () => { try { const t = document.createElement('canvas'); return !!(t.getContext('webgl2') || t.getContext('webgl')); } catch (e) { return false; } };
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const ease = {
  io: k => (k = clamp(k, 0, 1), k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2),
  out: k => 1 - Math.pow(1 - clamp(k, 0, 1), 3),
  sine: k => -(Math.cos(Math.PI * clamp(k, 0, 1)) - 1) / 2
};
// frame-rate independent approach toward a target (rate ~ 1/seconds)
export const damp = (a, b, rate, dt) => a + (b - a) * (1 - Math.exp(-rate * dt));

export function makeTex(THREE, w, h, draw, list) {
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; list && list.push(t); return t;
}
export function rnd(seed) { let x = seed; return () => (x = (x * 16807) % 2147483647) / 2147483647; }

// a photo studio for reflections: a dim room with a few soft boxes, prefiltered for PBR materials
export function studioEnv(THREE, renderer, boxes, room = 0x2a2522) {
  const s = new THREE.Scene(), geos = [], mats = [];
  const bg = new THREE.Mesh(new THREE.BoxGeometry(30, 30, 30), new THREE.MeshBasicMaterial({ color: room, side: THREE.BackSide })); s.add(bg); geos.push(bg.geometry); mats.push(bg.material);
  for (const b of boxes) {
    const m = new THREE.MeshBasicMaterial({ color: new THREE.Color(b.c || 0xffffff).multiplyScalar(b.i || 4), side: THREE.DoubleSide });
    const p = new THREE.Mesh(new THREE.PlaneGeometry(b.s[0], b.s[1]), m); p.position.set(...b.p); p.lookAt(0, b.p[1] * .3, 0); s.add(p); geos.push(p.geometry); mats.push(m);
  }
  const pm = new THREE.PMREMGenerator(renderer); const rt = pm.fromScene(s, .03); pm.dispose();
  geos.forEach(g => g.dispose()); mats.forEach(m => m.dispose());
  return rt.texture;
}

// seamless backdrop: a floor that curves up into a wall (photo sweep), extruded along x
export function sweepGeo(THREE, { w = 24, front = 6, back = -2, r = 2.4, wall = 10, seg = 48 } = {}) {
  const floorL = front - back, arcL = Math.PI / 2 * r, total = floorL + arcL + wall;
  const g = new THREE.PlaneGeometry(w, total, 1, seg), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const s = (p.getY(i) + total / 2) / total * total;  // distance along the profile, from the front edge
    let y, z;
    if (s < floorL) { y = 0; z = front - s; }
    else if (s < floorL + arcL) { const a = (s - floorL) / r; y = r - Math.cos(a) * r; z = back - Math.sin(a) * r; }
    else { y = r + (s - floorL - arcL); z = back - r; }
    p.setXYZ(i, p.getX(i), y, z);
  }
  g.computeVertexNormals(); return g;
}

// grayscale height canvas -> tangent-space normal map canvas
export function normalFromHeight(src, strength = 2) {
  const w = src.width, h = src.height, sd = src.getContext('2d').getImageData(0, 0, w, h).data;
  const out = document.createElement('canvas'); out.width = w; out.height = h; const og = out.getContext('2d'), od = og.createImageData(w, h);
  const H = (x, y) => sd[(((y + h) % h) * w + ((x + w) % w)) * 4] / 255;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const dx = (H(x + 1, y) - H(x - 1, y)) * strength, dy = (H(x, y + 1) - H(x, y - 1)) * strength, l = Math.hypot(dx, dy, 1), i = (y * w + x) * 4;
    od.data[i] = (-dx / l * .5 + .5) * 255; od.data[i + 1] = (dy / l * .5 + .5) * 255; od.data[i + 2] = (1 / l * .5 + .5) * 255; od.data[i + 3] = 255;
  }
  og.putImageData(od, 0, 0); return out;
}

// the top edge of what the visitor can see: under the full-screen bar, or under the site's fixed top bar
export function viewTop(root) {
  const st = root.closest('.stage');
  if (st && st.classList.contains('is-fs')) { const b = st.querySelector(':scope>.fs-bar'); return st.getBoundingClientRect().top + (b ? b.offsetHeight : 0); }
  const top = document.querySelector('.top'); if (top) { const r = top.getBoundingClientRect(); if (r.bottom > 0 && getComputedStyle(top).visibility !== 'hidden') return r.bottom; }
  return 0;
}
// any scroll on the page (the window, or the full-screen stage) -> fn, once per frame
export function onScroll(fn) {
  let q = 0; const h = () => { if (!q) q = requestAnimationFrame(() => { q = 0; fn(); }); };
  document.addEventListener('scroll', h, { capture: true, passive: true }); addEventListener('resize', h);
  return () => { cancelAnimationFrame(q); document.removeEventListener('scroll', h, { capture: true }); removeEventListener('resize', h); };
}

export function disposeAll(scene, extra = []) {
  const seen = new Set();
  scene.traverse(o => { if (o.geometry) o.geometry.dispose(); [].concat(o.material || []).forEach(m => { if (!m || seen.has(m)) return; seen.add(m); for (const k in m) { const v = m[k]; if (v && v.isTexture) v.dispose(); } m.dispose(); }); });
  extra.forEach(x => x && x.dispose && x.dispose());
}
