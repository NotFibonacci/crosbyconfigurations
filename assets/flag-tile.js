// Flagship: Quote builder × Grout & Co. Tile. A small tile showroom in 3D: a floor, a shower wall and a kitchen backsplash.
// The tile goes down from the corner as the square footage grows; bare substrate (or the old tile) shows beyond it.
const $ = (r, s) => r.querySelector(s);
const IN = 1 / 12;  // the scene is in feet; tile sizes are given in inches
const hasGL = () => { try { const t = document.createElement('canvas'); return !!(t.getContext('webgl2') || t.getContext('webgl')); } catch (e) { return false; } };
const reduceQ = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const COLORS = { chalk: ['#efebe3', 'Chalk'], sage: ['#a3b39a', 'Sage'], clay: ['#c4714f', 'Clay'], ink: ['#1f2933', 'Ink'], sky: ['#98c0d3', 'Sky'], sand: ['#d9c39e', 'Sand'], rose: ['#ddaaa3', 'Rose'], moss: ['#4d6a48', 'Moss'] };
const GROUTS = { white: ['#f1efe9', 'Bright white'], gray: ['#9d9992', 'Warm gray'], char: ['#3a3c3f', 'Charcoal'] };
const PATS = [['herring', 'Herringbone'], ['subway', 'Subway'], ['stack', 'Stacked'], ['basket', 'Basketweave'], ['hex', 'Hexagon']];
const MULT = { herring: 1.35, subway: 1, stack: .95, basket: 1.25, hex: 1.2 };
// per surface: slider range, sample rates, tile sizes in inches ([length, width, turn] or [hex flat-to-flat]), joint, old tile size
const SURF = {
  floor: { n: 'Floor', min: 30, max: 300, step: 10, def: 140, rate: 11, demo: 3, minJob: 450, joint: .22, old: 12,
    sizes: { herring: [12, 4], subway: [12, 4], stack: [12, 4, 0], basket: [8, 4], hex: [6] } },
  wall: { n: 'Wall', min: 20, max: 100, step: 5, def: 60, rate: 14, demo: 4, minJob: 450, joint: .16, old: 4.25,
    sizes: { herring: [12, 3], subway: [6, 3], stack: [12, 3, 1], basket: [6, 3], hex: [4] } },
  splash: { n: 'Backsplash', min: 10, max: 40, step: 1, def: 24, rate: 22, demo: 5, minJob: 450, joint: .13, old: 4.25,
    sizes: { herring: [8, 2], subway: [6, 3], stack: [8, 2, 1], basket: [4, 2], hex: [3] } }
};
const ICON = {
  floor: '<svg viewBox="0 0 28 18" aria-hidden="true"><path d="M2 16L9 5H26L19 16Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M7 12.6H21.5M11.6 5.4L7.6 16M17.6 5.4L13.6 16" stroke="currentColor" stroke-width="1.1"/></svg>',
  wall: '<svg viewBox="0 0 28 18" aria-hidden="true"><rect x="6" y="1.5" width="16" height="15" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M6 6.5H22M6 11.5H22M14 1.5V6.5M10 6.5V11.5M18 6.5V11.5M14 11.5V16.5" stroke="currentColor" stroke-width="1.1"/></svg>',
  splash: '<svg viewBox="0 0 28 18" aria-hidden="true"><path d="M2 2.5H11M17 2.5H26M2 2.5V6.5H11V2.5M17 2.5V6.5H26V2.5M12 2.5L13 9.5H15L16 2.5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round"/><path d="M2 9.5H26V16.5H2Z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M2 8H26" stroke="currentColor" stroke-width="1.1" stroke-dasharray="2 1.2"/></svg>'
};
const HEAD = { floor: 'See it on your floor.', wall: 'See it on your wall.', splash: 'See it on your backsplash.' };

const LG_tile = /*logo:tile*/'<svg viewBox="0 0 276.7 40" role="img" aria-label="Grout and Co. Tile"><clipPath id="lg-tile"><rect x="1" y="1" width="38" height="38" rx="3"/></clipPath><g clip-path="url(#lg-tile)"><path d="M4.7 -10.5L12.4 -2.9L8.5 0.9L0.9 -6.7ZM4.7 -2.9L12.4 4.7L8.5 8.5L0.9 0.9ZM4.7 4.7L12.4 12.4L8.5 16.2L0.9 8.5ZM4.7 12.4L12.4 20L8.5 23.8L0.9 16.2ZM4.7 20L12.4 27.6L8.5 31.5L0.9 23.8ZM4.7 27.6L12.4 35.3L8.5 39.1L0.9 31.5ZM4.7 35.3L12.4 42.9L8.5 46.7L0.9 39.1ZM20 -10.5L27.6 -2.9L23.8 0.9L16.2 -6.7ZM20 -2.9L27.6 4.7L23.8 8.5L16.2 0.9ZM20 4.7L27.6 12.4L23.8 16.2L16.2 8.5ZM20 12.4L27.6 20L23.8 23.8L16.2 16.2ZM20 27.6L27.6 35.3L23.8 39.1L16.2 31.5ZM20 35.3L27.6 42.9L23.8 46.7L16.2 39.1ZM35.3 -10.5L42.9 -2.9L39.1 0.9L31.5 -6.7ZM35.3 -2.9L42.9 4.7L39.1 8.5L31.5 0.9ZM35.3 4.7L42.9 12.4L39.1 16.2L31.5 8.5ZM35.3 12.4L42.9 20L39.1 23.8L31.5 16.2ZM35.3 20L42.9 27.6L39.1 31.5L31.5 23.8ZM35.3 27.6L42.9 35.3L39.1 39.1L31.5 31.5ZM35.3 35.3L42.9 42.9L39.1 46.7L31.5 39.1Z" fill="#14161a" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><path d="M0.9 -6.7L4.7 -2.9L-2.9 4.7L-6.7 0.9ZM0.9 0.9L4.7 4.7L-2.9 12.4L-6.7 8.5ZM0.9 8.5L4.7 12.4L-2.9 20L-6.7 16.2ZM0.9 16.2L4.7 20L-2.9 27.6L-6.7 23.8ZM0.9 23.8L4.7 27.6L-2.9 35.3L-6.7 31.5ZM0.9 31.5L4.7 35.3L-2.9 42.9L-6.7 39.1ZM0.9 39.1L4.7 42.9L-2.9 50.5L-6.7 46.7ZM16.2 -6.7L20 -2.9L12.4 4.7L8.5 0.9ZM16.2 0.9L20 4.7L12.4 12.4L8.5 8.5ZM16.2 8.5L20 12.4L12.4 20L8.5 16.2ZM16.2 16.2L20 20L12.4 27.6L8.5 23.8ZM16.2 23.8L20 27.6L12.4 35.3L8.5 31.5ZM16.2 31.5L20 35.3L12.4 42.9L8.5 39.1ZM16.2 39.1L20 42.9L12.4 50.5L8.5 46.7ZM31.5 -6.7L35.3 -2.9L27.6 4.7L23.8 0.9ZM31.5 0.9L35.3 4.7L27.6 12.4L23.8 8.5ZM31.5 8.5L35.3 12.4L27.6 20L23.8 16.2ZM31.5 16.2L35.3 20L27.6 27.6L23.8 23.8ZM31.5 23.8L35.3 27.6L27.6 35.3L23.8 31.5ZM31.5 31.5L35.3 35.3L27.6 42.9L23.8 39.1ZM31.5 39.1L35.3 42.9L27.6 50.5L23.8 46.7ZM46.7 -6.7L50.5 -2.9L42.9 4.7L39.1 0.9ZM46.7 0.9L50.5 4.7L42.9 12.4L39.1 8.5ZM46.7 8.5L50.5 12.4L42.9 20L39.1 16.2ZM46.7 16.2L50.5 20L42.9 27.6L39.1 23.8ZM46.7 23.8L50.5 27.6L42.9 35.3L39.1 31.5ZM46.7 31.5L50.5 35.3L42.9 42.9L39.1 39.1ZM46.7 39.1L50.5 42.9L42.9 50.5L39.1 46.7Z" fill="#3b4048" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/><path d="M20 20L27.6 27.6L23.8 31.5L16.2 23.8Z" fill="#c97b5a" stroke="#fff" stroke-width="1.3" stroke-linejoin="round"/></g><rect x="1" y="1" width="38" height="38" rx="3" fill="none" stroke="#14161a" stroke-width="1.2"/><path d="M66.3 29.6q-3.7 0-6.7-.5q-3-.4-5.3-1.5q-2.2-1-3.4-2.8q-1.2-1.8-1.2-4.6q0-2.8 1.2-4.7q1.2-1.8 3.6-2.9q2.3-1.1 5.5-1.6q3.2-.5 7.1-.5q5.2 0 8.7 1q3.5.9 5.4 2.7q1.8 1.7 2 4.1h-7.3q-.3-.6-1.2-1.2q-.9-.5-2.7-.9q-1.8-.4-4.9-.4q-3.6 0-5.8.5q-2.2.4-3.3 1.4q-1 .9-1 2.5q0 1.4 1.1 2.2q1 .9 3.4 1.4q2.3.4 6.2.4q2.7 0 4.7-.2q2-.2 3.7-.7q.8-.3 1.6-.6h-9.1v-3h15v9.3h-5.5q0-.8.2-1.9q.2-1.1.6-2.2q.1-.3.2-.6q-1.7 2.2-4.3 3.5q-3.4 1.8-8.5 1.8m20.2-.6v-13.7h6.7v4.7q.1-.1.1-.2q.4-.8 1-1.7q.6-.8 1.5-1.6q.9-.7 2.1-1.2q1.1-.4 2.5-.4v5.6q-1.8 0-3.3.3q-1.5.3-2.6.8q-.8.3-1.3.7v6.7h-6.7m28.5.4q-4.4 0-7.4-.7q-3-.7-4.4-2.3q-1.5-1.6-1.5-4.2q0-2.6 1.5-4.2q1.4-1.7 4.4-2.4q3-.7 7.4-.7q4.4 0 7.4.7q2.9.7 4.3 2.4q1.5 1.6 1.5 4.2q0 2.6-1.5 4.2q-1.4 1.6-4.3 2.3q-3 .7-7.4.7m0-4q2.1 0 3.5-.4q1.4-.3 2.1-1.1q.7-.7.7-1.7q0-1.1-.7-1.8q-.7-.8-2.1-1.1q-1.4-.4-3.5-.4q-2.1 0-3.5.4q-1.5.3-2.2 1.1q-.7.7-.7 1.8q0 1 .7 1.7q.7.8 2.2 1.1q1.4.4 3.5.4m40.6-10.1v13.7h-6.7v-4.8q-.1.2-.2.4q-.5.8-1.3 1.7q-.8.8-2 1.5q-1.2.7-2.7 1.2q-1.5.4-3.4.4q-1.8 0-3.5-.4q-1.6-.3-2.9-1.2q-1.3-.9-2-2.3q-.7-1.5-.7-3.7v-6.5h6.7v5.8q0 1.5.5 2.4q.5.8 1.6 1.1q1.1.3 2.9.3q1.7 0 3.1-.4q1.4-.5 2.5-1.2q.8-.6 1.4-1.1v-6.9h6.7m1.5 4.2v-4.2h4.9v-4.2h6.7v4.2h4.9v4.2h-4.9v9.5h-6.7v-9.5h-4.9M228.2 21.5h7.3q-.2 2.7-2 4.5q-1.7 1.8-5.2 2.7q-3.5.9-8.8.9q-4.1 0-7.3-.5q-3.2-.4-5.5-1.5q-2.3-1-3.5-2.8q-1.2-1.8-1.2-4.6q0-2.8 1.2-4.7q1.2-1.8 3.5-2.9q2.3-1.1 5.5-1.6q3.2-.5 7.3-.5q5.3 0 8.8 1q3.5 1 5.3 2.8q1.8 1.9 1.9 4.6h-7.3q-.3-.9-1.2-1.6q-.9-.7-2.7-1.1q-1.8-.4-4.8-.4q-3.6 0-5.9.5q-2.2.4-3.2 1.4q-1.1.9-1.1 2.5q0 1.4 1.1 2.3q1 .9 3.2 1.3q2.3.4 5.9.4q3 0 4.8-.3q1.8-.4 2.7-1q.9-.6 1.2-1.4m23 7.9q-4.5 0-7.4-.7q-3-.7-4.4-2.3q-1.5-1.6-1.5-4.2q0-2.6 1.5-4.2q1.4-1.7 4.4-2.4q2.9-.7 7.4-.7q4.4 0 7.3.7q3 .7 4.4 2.4q1.5 1.6 1.5 4.2q0 2.6-1.5 4.2q-1.4 1.6-4.4 2.3q-2.9.7-7.3.7m0-4q2.1 0 3.5-.4q1.4-.3 2.1-1.1q.7-.7.7-1.7q0-1.1-.7-1.8q-.7-.8-2.1-1.1q-1.4-.4-3.5-.4q-2.1 0-3.5.4q-1.5.3-2.2 1.1q-.8.7-.8 1.8q0 1 .8 1.7q.7.8 2.1 1.1q1.5.4 3.6.4m15-.6h7.1v4.2h-7.1v-4.2" fill="#14161a"/><path d="M186.5 29.4q-1.6 0-3-.5q-1.5-.5-2.5-1.5q-.8-.9-1.1-1.9q-.4-1-.4-2.2q0-1.2.3-2.2q.4-1.1 1.1-1.9q.2-.3.5-.5q.2-.2.5-.4q-.8-.9-1.1-1.7q-.4-.8-.4-1.9q0-1.7 1-3.1q.9-1.4 2.6-2q.7-.2 1.4-.3q.7-.1 1.4-.1q1.3 0 2.5.4q1.2.4 2.1 1.4q.5.5.8 1.2q.4.6.5 1.3l-3.6.7q-.2-.5-.6-.9q-.3-.4-.9-.5q-.5-.2-1-.2q-.7 0-1.3.3q-.6.3-.9.8q-.3.4-.3 1.1q0 .6.3 1q.2.3.5.7q.2.2.6.6q.3.3.7.6l4.5 4.2v-3.3h3.2v3.7q0 .6-.1 1.3q0 .6-.1 1.1l2.4 2.2l-2.4 2.5l-1.8-1.7q-.7.6-1.6 1q-.9.4-1.8.6q-.5.1-1 .1q-.5 0-1 0m.2-3.5q.3 0 .6 0q.3 0 .6-.1q.4-.1.7-.2q.4-.2.7-.4l-4.8-4.4q-.2.2-.5.3q-.2.2-.4.4q-.2.3-.3.7q-.1.4-.1.9q0 .6.2 1q.2.4.4.8q.5.5 1.3.8q.9.2 1.6.2" fill="#c97b5a"/></svg>'/*/logo*/;
const hd = (logo, nav) => `<header class="hd" data-hd><span class="lg" data-logo>${logo}</span><nav aria-hidden="true">${nav}</nav></header>`;

/* ---------- tile layouts (pure geometry, feet) ---------- */
function rnd(seed) { let x = seed % 2147483647 || 1; return () => (x = (x * 16807) % 2147483647) / 2147483647; }
// every tile of a pattern whose cell touches the box b = {u0,u1,v0,v1}; the pattern starts at (u0, v0)
function layout(pat, sz, b) {
  const out = [];
  const keep = (u, v, r, hx, hy) => { if (u + hx > b.u0 && u - hx < b.u1 && v + hy > b.v0 && v - hy < b.v1) out.push({ u, v, r }); };
  const ext = (l, w, r) => { const c = Math.abs(Math.cos(r)), s = Math.abs(Math.sin(r)); return [c * l / 2 + s * w / 2, s * l / 2 + c * w / 2]; };
  if (pat === 'hex') {  // pointy-top honeycomb: rows 1.5R apart, odd rows shifted half a tile
    const F = sz[0] * IN, R = F / Math.sqrt(3);
    for (let j = -1; b.v0 + j * 1.5 * R < b.v1 + R; j++) for (let i = -1; b.u0 + i * F < b.u1 + F; i++) keep(b.u0 + i * F + (j & 1 ? F / 2 : 0), b.v0 + R * .5 + j * 1.5 * R, 0, F / 2, R);
    return { tiles: out, shape: { hex: F }, cell: F * F * Math.sqrt(3) / 2 };
  }
  const l = sz[0] * IN, w = sz[1] * IN, cell = l * w;
  if (pat === 'herring') {
    // True herringbone: planks w×l (l = k·w). In pattern space a horizontal plank sits at [0,l]×[0,w] and its partner stands
    // at [l,l+w]×[w-l,w]; the pair repeats on the lattice a·(w,w) + b·(l,−l). Rotating that space −45° lays the zig-zag along u.
    const S = Math.SQRT1_2, H = ext(l, w, Math.PI / 4);
    // a lattice point lands at u−u0 = √2·a·w, v−v0 = −√2·k·l
    const a0 = Math.floor(-2 * l / (2 * S * w)), a1 = Math.ceil((b.u1 - b.u0 + 2 * l) / (2 * S * w));
    const c0 = Math.floor(-(b.v1 - b.v0 + 2 * l) / (2 * S * l)), c1 = Math.ceil(2 * l / (2 * S * l));
    for (let a = a0; a <= a1; a++) for (let k = c0; k <= c1; k++) {
      const ox = a * w + k * l, oy = a * w - k * l;
      for (const [px, py, r] of [[ox + l / 2, oy + w / 2, -Math.PI / 4], [ox + l + w / 2, oy + w - l / 2, Math.PI / 4]])
        keep(b.u0 + (px + py) * S, b.v0 + (py - px) * S, r, H[0], H[1]);
    }
    return { tiles: out, shape: { l, w }, cell };
  }
  if (pat === 'basket') {  // square blocks of two planks, turned 90° on alternate blocks
    for (let j = -1; b.v0 + j * l < b.v1 + l; j++) for (let i = -1; b.u0 + i * l < b.u1 + l; i++) {
      const u = b.u0 + i * l, v = b.v0 + j * l;
      if ((i + j) & 1) { keep(u + w / 2, v + l / 2, Math.PI / 2, w / 2, l / 2); keep(u + 1.5 * w, v + l / 2, Math.PI / 2, w / 2, l / 2); }
      else { keep(u + l / 2, v + w / 2, 0, l / 2, w / 2); keep(u + l / 2, v + 1.5 * w, 0, l / 2, w / 2); }
    }
    return { tiles: out, shape: { l, w }, cell };
  }
  const turn = pat === 'stack' && sz[2] ? Math.PI / 2 : 0, cu = turn ? w : l, cv = turn ? l : w;
  for (let j = -1; b.v0 + j * cv < b.v1 + cv; j++) {
    const off = pat === 'subway' && (j & 1) ? cu / 2 : 0;  // running bond: every other row shifts half a tile
    for (let i = -2; b.u0 + i * cu < b.u1 + cu; i++) keep(b.u0 + i * cu + off + cu / 2, b.v0 + j * cv + cv / 2, turn, cu / 2, cv / 2);
  }
  return { tiles: out, shape: { l, w }, cell };
}
// convex polygon (CCW in x,z) of a shape, grown (d > 0) or shrunk (d < 0) by d
function poly(shape, d) {
  if (shape.hex) { const R = (shape.hex + 2 * d) / Math.sqrt(3); return [0, 1, 2, 3, 4, 5].map(i => { const a = Math.PI / 2 + i * Math.PI / 3; return [R * Math.cos(a), R * Math.sin(a)]; }); }
  const x = shape.l / 2 + d, z = shape.w / 2 + d; return [[-x, -z], [x, -z], [x, z], [-x, z]];
}
function inset(p, d) {  // moves every edge of a CCW polygon inward by d
  const n = p.length, L = p.map((a, i) => { const b = p[(i + 1) % n], dx = b[0] - a[0], dz = b[1] - a[1], h = Math.hypot(dx, dz); return [a[0] - dz / h * d, a[1] + dx / h * d, dx, dz]; });
  return L.map((l, i) => { const q = L[(i + n - 1) % n], den = q[2] * l[3] - q[3] * l[2], t = ((l[0] - q[0]) * l[3] - (l[1] - q[1]) * l[2]) / den; return [q[0] + q[2] * t, q[1] + q[3] * t]; });
}
// fraction of a tile's box inside the region rectangles (good enough for counting square feet)
function inside(t, hx, hy, rects) {
  let a = 0; for (const r of rects) { const w = Math.min(t.u + hx, r[1]) - Math.max(t.u - hx, r[0]), h = Math.min(t.v + hy, r[3]) - Math.max(t.v - hy, r[2]); if (w > 0 && h > 0) a += w * h; }
  return Math.min(1, a / (4 * hx * hy));
}

/* ---------- the world ---------- */
export const tile = {
  id: 'tile', biz: 'Grout & Co. Tile', fonts: 'Syne:wght@600;800|Manrope:wght@400;600;700',
  css: `.w-tile{background:#d9d6d0;color:#14161a;font-family:Manrope,sans-serif}
.w-tile .room{position:absolute;inset:0;overflow:hidden;background:#d9d6d0}
.w-tile .room canvas{position:absolute;inset:0;display:block;width:100%;height:100%}
.w-tile .room .fallback{position:absolute;inset:0;width:100%;height:100%}
.w-tile>.hd{position:relative;z-index:3;display:flex;align-items:center;gap:clamp(12px,2vw,26px);width:100%;padding:clamp(14px,1.8vw,22px) clamp(18px,3.4vw,52px) 12px;pointer-events:none}
.w-tile>.hd .lg{display:block;margin-right:auto;line-height:0;min-width:0}.w-tile>.hd .lg svg{display:block;height:40px;width:auto;max-width:100%}
.w-tile>.hd nav{display:flex;align-items:center;gap:clamp(14px,2vw,26px);white-space:nowrap}
.w-tile>.hd nav span{font:700 12px Manrope;letter-spacing:.06em;color:#14161a}.w-tile>.hd nav b{font:700 12px Manrope;padding:9px 14px;background:#14161a;color:#fff}
.w-tile .card{position:relative;z-index:2;margin:4px 0 28px clamp(18px,3.4vw,52px);width:min(410px,calc(100% - 36px));background:#fff;padding:20px 22px 20px;border:8px solid #f2f0ec;outline:1px solid #d9d5ce;box-shadow:0 30px 60px rgba(20,22,26,.22)}
.w-tile h4{font:800 clamp(26px,2.5vw,34px)/1.02 Syne,sans-serif;margin:0 0 6px;letter-spacing:-.02em}
.w-tile .sub{margin:0 0 14px;color:#555;font-size:14px;line-height:1.45}
.w-tile .ctl{margin-bottom:13px}
.w-tile .ctl-l,.w-tile .rng label{display:flex;justify-content:space-between;font:700 10.5px Manrope;letter-spacing:.14em;text-transform:uppercase;color:#6f6f6f;margin-bottom:7px}
.w-tile .rng output{color:#14161a}
.w-tile input[type=range]{width:100%;accent-color:#14161a}
.w-tile .opts{display:flex;flex-wrap:wrap;gap:6px}
.w-tile .opts button{padding:8px 11px;border:1px solid #d6d3cd;background:#faf9f7;font:600 13px Manrope;cursor:pointer;color:#14161a}
.w-tile .opts button[aria-pressed=true]{background:#14161a;color:#fff;border-color:#14161a}
.w-tile .surf .opts{display:grid;grid-template-columns:repeat(3,1fr);gap:0;border:1px solid #14161a}
.w-tile .surf .opts button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;padding:9px 4px 8px;border:0;border-right:1px solid #14161a;background:#fff;font:700 12.5px Manrope}
.w-tile .surf .opts button:last-child{border-right:0}
.w-tile .surf .opts button[aria-pressed=true]{background:#14161a;color:#fff}
.w-tile .surf svg{display:block;width:28px;height:18px}
.w-tile .sw{display:flex;gap:16px;flex-wrap:wrap}
.w-tile .col .opts button,.w-tile .gr .opts button{width:32px;height:32px;padding:0;font-size:0;border:2px solid #fff;box-shadow:0 0 0 1px #d6d3cd}
.w-tile .col .opts button[aria-pressed=true],.w-tile .gr .opts button[aria-pressed=true]{box-shadow:0 0 0 2px #14161a}
.w-tile .gr .opts button{border-radius:50%}
.w-tile .tot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:end;gap:8px 14px;border-top:2px solid #14161a;padding-top:12px;margin-top:4px}
.w-tile .tot b{font:800 38px/1 Syne;white-space:nowrap}
.w-tile .tot small{color:#6f6f6f;font-size:12px}
.w-tile .spec{display:block;margin-top:8px;font-size:12px;color:#6f6f6f}
.w-tile .go{margin-top:12px;width:100%;padding:13px;background:#14161a;color:#fff;border:0;font:700 14px Manrope;cursor:pointer}
.w-tile .tgl{display:flex;gap:10px;align-items:center;font-size:14px;cursor:pointer}.w-tile .tgl input{accent-color:#14161a;width:18px;height:18px}.w-tile .tgl i{display:none}
@media(max-width:700px){.w-tile>.hd nav .x{display:none}.w-tile>.hd .lg svg{height:34px}}
@media(max-width:600px){.w-tile>.hd{order:-2;padding-bottom:10px}.w-tile .room{position:relative;inset:auto;order:-1;flex:none;height:340px}.w-tile .card{margin:12px;width:auto;padding:18px 16px;border-width:6px}.w-tile .tot b{font-size:34px}.w-tile .col .opts button,.w-tile .gr .opts button{width:40px;height:40px}.w-tile .sw{gap:12px}}`,
  mount(root, c) {
    const reduce = c.reduce || reduceQ();
    root.insertAdjacentHTML('beforeend', `<div class="room" aria-hidden="true"></div>` + hd(LG_tile, '<span class="x">Patterns</span><span class="x">Installation</span><b class="x">Book a measure</b>') +
      `<div class="card"><h4></h4><p class="sub">Choose the surface, pattern and color. The tile goes down as you set the size, and the price follows.</p><div class="ctrls"></div><div class="tot"><div><small class="det"></small><br><b class="p">$0</b></div><small>installed,<br>materials included</small></div><small class="spec"></small><button class="go" type="button">Get my exact quote</button></div>`);
    const ctr = $(root, '.ctrls');
    const surf = c.chips({ label: 'Surface', options: Object.keys(SURF).map(k => [k, ICON[k] + SURF[k].n]), value: 'floor', cls: 'surf' });
    const pat = c.chips({ label: 'Pattern', options: PATS, value: 'herring' });
    const col = c.chips({ label: 'Tile color', options: Object.keys(COLORS).map(k => [k, COLORS[k][1]]), value: 'chalk', cls: 'col' });
    const gr = c.chips({ label: 'Grout', options: Object.keys(GROUTS).map(k => [k, GROUTS[k][1]]), value: 'gray', cls: 'gr' });
    col.el.querySelectorAll('button').forEach(b => { b.style.background = COLORS[b.dataset.v][0]; b.setAttribute('aria-label', COLORS[b.dataset.v][1]); });
    gr.el.querySelectorAll('button').forEach(b => { b.style.background = GROUTS[b.dataset.v][0]; b.setAttribute('aria-label', GROUTS[b.dataset.v][1] + ' grout'); });
    const S0 = SURF.floor, area = c.range({ label: 'Area', min: S0.min, max: S0.max, step: S0.step, value: S0.def, out: v => v + ' sq ft' });
    const demo = c.toggle({ label: 'Remove the old tile first' });
    const sw = c.el('div', 'sw'); sw.append(col.el, gr.el);
    [surf.el, pat.el, sw, area.el, demo.el].forEach(e => ctr.append(e));
    $(root, '.go').addEventListener('click', () => c.tryIt('Tile quote'));

    const st = { surf: 'floor', pat: 'herring', col: 'chalk', grout: 'gray', demo: false, area: { floor: SURF.floor.def, wall: SURF.wall.def, splash: SURF.splash.def } };
    let view = null, dead = false, count = 0;
    function price() {
      const S = SURF[st.surf], a = st.area[st.surf];
      const p = Math.max(S.minJob, a * S.rate * MULT[st.pat] + (st.demo ? a * S.demo : 0));
      c.tween($(root, '.p'), p);
      $(root, '.det').textContent = `${a} sq ft ${S.n.toLowerCase()} · ${PATS.find(x => x[0] === st.pat)[1]}`;
      const z = S.sizes[st.pat], dim = z.length === 1 ? `${z[0]} in hexagon` : `${z[1]} × ${z[0]} in`;
      const cell = z.length === 1 ? (z[0] * IN) ** 2 * Math.sqrt(3) / 2 : z[0] * z[1] * IN * IN;
      count = Math.ceil(a / cell * 1.1 / 10) * 10;
      $(root, '.spec').textContent = `${dim} tiles · we'd order about ${count.toLocaleString('en-US')}, 10% extra for cuts`;
      $(root, 'h4').textContent = HEAD[st.surf];
    }
    const set = what => { price(); view && view.set(st, what); };
    surf.on(() => { st.surf = surf.get(); const S = SURF[st.surf], inp = area.input; inp.min = S.min; inp.max = S.max; inp.step = S.step; inp.value = st.area[st.surf]; inp.dispatchEvent(new Event('input')); set('surf'); });
    pat.on(() => { st.pat = pat.get(); set('pat'); });
    col.on(() => { st.col = col.get(); set('col'); });
    gr.on(() => { st.grout = gr.get(); set('grout'); });
    area.on(() => { const v = area.get(); if (v === st.area[st.surf]) return; st.area[st.surf] = v; set('area'); });
    demo.on(() => { st.demo = demo.get(); set('demo'); });
    price();

    const roomEl = $(root, '.room');
    const fallback = () => { if (dead || roomEl.querySelector('.fallback')) return; view = plan2d(roomEl, st); view.set(st, 'all'); };
    if (!hasGL()) fallback(); else import('/vendor/three.module.min.js').then(THREE => {
      if (dead) return;
      try { view = build(THREE, root, roomEl, $(root, '.card'), reduce); view.set(st, 'all'); }
      catch (e) { view && view.dispose && view.dispose(); view = null; fallback(); }
    }).catch(fallback);
    return { destroy() { dead = true; view && view.dispose(); view = null; } };
  }
};

/* ---------- vignettes: each panel is a tiled surface with its own frame (origin O, axes U/V, normal N) ---------- */
// regions are lists of [u0,u1,v0,v1]; metric() orders the tiles from the corner outward
const VIG = {
  floor: { at: 0, panels: [{ O: [0, 0, 0], U: [1, 0, 0], V: [0, 0, 1], N: [0, 1, 0], region: [[0, 24, 0, 22]], clip: [0, 24, 0, 22], m: (u, v) => Math.max(u, v * 1.08), sub: 'ply' }],
    margin: 1.1, sun: [-15, 9.5, 4.5], pose: { d: [[21, 15.5, 31], [7, .5, 7.4], 35], n: [[17, 18, 26], [5.2, 0, 6.8], 46] } },
  wall: { at: 34, panels: [{ O: [0, 0, 0], U: [1, 0, 0], V: [0, 1, 0], N: [0, 0, 1], region: [[0, 12, 0, 8.5]], clip: [0, 12, 0, 8.5], m: (u, v) => Math.max(u, v * 12 / 8.5), sub: 'cem' }],
    margin: .9, sun: [6.5, 8, 13], pose: { d: [[7.6, 4.6, 31], [6.0, 4.3, 0], 31], n: [[7.4, 4.5, 20], [6.1, 4.2, 0], 46] } },
  splash: { at: 68, panels: [
      { O: [0, 0, 0], U: [1, 0, 0], V: [0, 1, 0], N: [0, 0, 1], region: [[0, 16, 3.1, 4.6], [8.7, 11.3, 4.6, 5.5]], clip: [0, 16.05, 3.1, 5.5], m: u => u },
      { O: [0, 0, 0], U: [0, 0, 1], V: [0, 1, 0], N: [1, 0, 0], region: [[.03, 10, 3.1, 4.6]], clip: [.03, 10, 3.1, 4.65], m: u => u * 2 }],  // the return fills at half speed: the long wall is the one in view
    margin: .7, sun: [5, 6.5, 16], pose: { d: [[15.5, 6.6, 14.5], [6.4, 4.1, 1.2], 36], n: [[16.5, 7, 17], [6.8, 4, 1.4], 44] } }
};

function build(THREE, root, roomEl, card, reduce) {
  const V3 = THREE.Vector3;
  const canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });  // throws without WebGL: caller falls back
  roomEl.append(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.12; renderer.localClippingEnabled = true;
  const scene = new THREE.Scene(); const BG = 0xd9d6d0; scene.background = new THREE.Color(BG); scene.fog = new THREE.Fog(BG, 44, 96);
  const cam = new THREE.PerspectiveCamera(40, 1, .3, 300);
  const texs = [], R = rnd(7);
  const tex = (w, h, draw, rep) => { const cv = document.createElement('canvas'); cv.width = w; cv.height = h; draw(cv.getContext('2d'), w, h); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; } texs.push(t); return t; };
  const M = o => new THREE.MeshStandardMaterial(o);

  // daylight reflections: a soft gray room with one tall window, prefiltered once (no stock HDRI)
  { const env = new THREE.Scene(), bm = c => new THREE.MeshBasicMaterial({ color: c, side: THREE.BackSide });
    const shell = new THREE.Mesh(new THREE.BoxGeometry(30, 14, 30), bm(new THREE.Color(.42, .41, .39))); shell.position.y = 5; env.add(shell);
    const win = new THREE.Mesh(new THREE.PlaneGeometry(9, 7), new THREE.MeshBasicMaterial({ color: new THREE.Color(5.2, 5.4, 5.8) })); win.position.set(-14.9, 6, 2); win.rotation.y = Math.PI / 2; env.add(win);
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(26, 26), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.15, 1.13, 1.1) })); sky.position.y = 11.9; sky.rotation.x = Math.PI / 2; env.add(sky);
    const flo = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), new THREE.MeshBasicMaterial({ color: new THREE.Color(.3, .28, .26) })); flo.position.y = -1.9; flo.rotation.x = -Math.PI / 2; env.add(flo);
    const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(env, .02).texture; scene.environmentIntensity = .68; pm.dispose();
    env.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); }
  scene.add(new THREE.HemisphereLight(0xfbf8f3, 0xb7aea1, .4));
  const sun = new THREE.DirectionalLight(0xfff5ea, 4.6); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  Object.assign(sun.shadow.camera, { left: -17, right: 17, top: 17, bottom: -17, near: 1, far: 70 }); sun.shadow.bias = -.0004; sun.shadow.normalBias = .02;
  scene.add(sun, sun.target);

  /* textures drawn in code */
  const ply = tex(1024, 1024, (g, w, h) => {  // 8×8 ft of plywood subfloor: two sheets, a seam, nail lines on 16" centers
    g.fillStyle = '#cfb48e'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 900; i++) { const y = R() * h, len = 80 + R() * 400, x = R() * w; g.strokeStyle = `rgba(${R() > .5 ? '128,96,62' : '238,218,186'},${.04 + R() * .1})`; g.lineWidth = 1 + R() * 3; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + len * .3, y + (R() - .5) * 8, x + len * .7, y + (R() - .5) * 8, x + len, y + (R() - .5) * 6); g.stroke(); }
    for (let i = 0; i < 5; i++) { const x = R() * w, y = R() * h; g.fillStyle = 'rgba(222,198,160,.85)'; g.beginPath(); g.ellipse(x, y, 22, 8, 0, 0, 7); g.fill(); g.strokeStyle = 'rgba(120,90,60,.25)'; g.stroke(); }
    g.fillStyle = 'rgba(70,45,20,.55)'; g.fillRect(0, h / 2 - 1, w, 2); g.fillRect(w / 2 - 1, 0, 2, h / 2); g.fillRect(w * .25 - 1, h / 2, 2, h / 2);
    for (let x = 16; x < w; x += 128 * 16 / 12) for (let y = 12; y < h; y += 64) { g.fillStyle = 'rgba(60,50,40,.55)'; g.beginPath(); g.arc(x, y, 2.6, 0, 7); g.fill(); }
  }, true);
  const cem = tex(1024, 1024, (g, w, h) => {  // 6×6 ft of cement board: 3×5 sheets, taped seams, screws, the printed guide grid
    g.fillStyle = '#b4b5b1'; g.fillRect(0, 0, w, h);
    for (let i = 0; i < 26000; i++) { const v = R(); g.fillStyle = `rgba(${v > .5 ? '230,230,225' : '60,60,58'},${R() * .18})`; g.fillRect(R() * w, R() * h, 1 + R() * 2, 1); }
    g.strokeStyle = 'rgba(255,255,255,.1)'; g.lineWidth = 1; for (let x = 0; x < w; x += w / 18) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); } for (let y = 0; y < h; y += h / 18) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
    const tape = (x, y, ww, hh) => { g.fillStyle = 'rgba(205,205,198,.55)'; g.fillRect(x, y, ww, hh); g.strokeStyle = 'rgba(150,150,145,.4)'; for (let k = 0; k < Math.max(ww, hh); k += 6) { g.beginPath(); if (ww > hh) { g.moveTo(x + k, y); g.lineTo(x + k, y + hh); } else { g.moveTo(x, y + k); g.lineTo(x + ww, y + k); } g.stroke(); } };
    tape(w / 2 - 18, 0, 36, h); tape(0, h * 5 / 6 - 18, w / 2, 36); tape(w / 2, h / 2 - 18, w / 2, 36);
    for (let x = w / 12; x < w; x += w * 16 / 72) for (let y = 30; y < h; y += h * 8 / 72) { g.fillStyle = 'rgba(40,40,40,.45)'; g.beginPath(); g.arc(x, y, 2.6, 0, 7); g.fill(); }
  }, true);
  const oak = tex(1024, 1024, (g, w, h) => {  // 8×8 ft of white-oak plank floor, 7" boards
    const bw = w / (96 / 7); for (let i = 0; i * bw < w; i++) { let y = -R() * 400; while (y < h) { const len = 260 + R() * 420, s = .9 + R() * .18; g.fillStyle = `rgb(${Math.round(200 * s)},${Math.round(176 * s)},${Math.round(142 * s)})`; g.fillRect(i * bw, y, bw, len);
      for (let k = 0; k < 14; k++) { g.strokeStyle = `rgba(110,75,40,${.05 + R() * .1})`; g.lineWidth = 1 + R() * 2; const x = i * bw + R() * bw; g.beginPath(); g.moveTo(x, y); g.bezierCurveTo(x + (R() - .5) * 10, y + len * .4, x + (R() - .5) * 10, y + len * .7, x + (R() - .5) * 6, y + len); g.stroke(); }
      g.fillStyle = 'rgba(70,45,20,.4)'; g.fillRect(i * bw, y, bw, 2); y += len; } g.fillStyle = 'rgba(70,45,20,.45)'; g.fillRect(i * bw, 0, 2, h); }
  }, true);
  const quartz = tex(1024, 512, (g, w, h) => { g.fillStyle = '#f1efea'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9; i++) { g.strokeStyle = `rgba(150,145,138,${.08 + R() * .14})`; g.lineWidth = .8 + R() * 2.2; let x = R() * w, y = 0; g.beginPath(); g.moveTo(x, y); while (y < h) { x += (R() - .4) * 60; y += 20 + R() * 40; g.lineTo(x, y); } g.stroke(); } for (let i = 0; i < 6000; i++) { g.fillStyle = `rgba(120,115,110,${R() * .08})`; g.fillRect(R() * w, R() * h, 2, 2); } }, true);
  const conc = tex(512, 512, (g, w, h) => { g.fillStyle = '#aaa59d'; g.fillRect(0, 0, w, h); for (let i = 0; i < 14000; i++) { g.fillStyle = `rgba(${R() > .5 ? '255,255,250' : '90,85,80'},${R() * .06})`; g.fillRect(R() * w, R() * h, 2 + R() * 3, 2 + R() * 3); } }, true);
  const stoneT = tex(512, 512, (g, w, h) => { g.fillStyle = '#c9c4bb'; g.fillRect(0, 0, w, h); for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(${R() > .5 ? '250,248,242' : '110,104,96'},${R() * .07})`; g.fillRect(R() * w, R() * h, 2 + R() * 4, 2 + R() * 4); } g.fillStyle = 'rgba(90,85,78,.35)'; g.fillRect(0, h / 2 - 1, w, 2); g.fillRect(w / 2 - 1, 0, 2, h); g.fillRect(0, 0, w, 1); g.fillRect(0, 0, 1, h); }, true);
  const skyT = tex(64, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#dfe8ee'); gr.addColorStop(.7, '#f4f2ec'); gr.addColorStop(1, '#e4e2d8'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  const doorT = tex(256, 640, (g, w, h) => { g.fillStyle = '#f0ede6'; g.fillRect(0, 0, w, h); const pan = (x, y, ww, hh) => { g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(x, y, ww, hh); g.fillStyle = '#f3f0ea'; g.fillRect(x + 5, y + 5, ww - 10, hh - 10); g.fillStyle = 'rgba(255,255,255,.7)'; g.fillRect(x, y + hh - 3, ww, 3); g.fillRect(x + ww - 3, y, 3, hh); }; pan(30, 30, w - 60, 270); pan(30, 340, w - 60, 270); });
  const shaker = tex(256, 256, (g, w, h) => { g.fillStyle = '#e8e3d9'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(0,0,0,.1)'; g.fillRect(34, 34, w - 68, h - 68); g.fillStyle = '#e6e1d6'; g.fillRect(40, 40, w - 80, h - 80); g.fillStyle = 'rgba(255,255,255,.6)'; g.fillRect(34, h - 37, w - 68, 3); g.fillRect(w - 37, 34, 3, h - 68); g.strokeStyle = 'rgba(0,0,0,.14)'; g.lineWidth = 3; g.strokeRect(1.5, 1.5, w - 3, h - 3); });
  const cook = tex(512, 256, (g, w, h) => { g.fillStyle = '#121314'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(200,200,200,.28)'; g.lineWidth = 3; [[130, 75, 52], [380, 75, 40], [130, 185, 40], [380, 185, 52]].forEach(([x, y, r]) => { g.beginPath(); g.arc(x, y, r, 0, 7); g.stroke(); g.beginPath(); g.arc(x, y, r * .55, 0, 7); g.stroke(); }); });

  const mat = {
    paint: M({ color: 0xf0ebe3, roughness: .92 }), paint2: M({ color: 0xebe6dd, roughness: .92 }), trim: M({ color: 0xf4f2ee, roughness: .42 }),
    plinth: M({ color: 0x1c1e22, roughness: .6 }), floor: M({ map: conc, roughness: .75 }), oak: M({ map: oak, roughness: .55 }), stone: M({ map: stoneT, roughness: .6 }),
    ply: M({ map: ply, roughness: .86 }), cem: M({ map: cem, roughness: .95 }), chrome: M({ color: 0xe9ecef, metalness: 1, roughness: .1 }), steel: M({ color: 0xc9ccce, metalness: .85, roughness: .3 }),
    black: M({ color: 0x17181a, roughness: .45, metalness: .3 }), teak: M({ color: 0x9a6a42, roughness: .55 }), door: M({ map: doorT, roughness: .5 }), cab: M({ map: shaker, roughness: .6 }), cabSide: M({ color: 0xe6e1d6, roughness: .6 }),
    quartz: M({ map: quartz, roughness: .3 }), cook: M({ map: cook, roughness: .12, metalness: .2 }), glassDk: M({ color: 0x1a1c1f, roughness: .08, metalness: .4 }),
    sky: new THREE.MeshBasicMaterial({ map: skyT, fog: false }), ghost: new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })
  };
  // showroom floor
  { const f = new THREE.Mesh(new THREE.PlaneGeometry(360, 160), mat.floor); f.rotation.x = -Math.PI / 2; f.position.set(40, -.5, 0); f.receiveShadow = true; conc.repeat.set(36, 16); scene.add(f); }

  const box = (g, m, x0, y0, z0, x1, y1, z1, cast = true) => { const o = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), m); o.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); o.castShadow = cast; o.receiveShadow = true; g.add(o); return o; };
  const plinth = (g, x0, z0, x1, z1, top) => { box(g, mat.plinth, x0 - .08, -.5, z0 - .08, x1 + .08, -.02, z1 + .08, false); const t = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, z1 - z0), top); t.rotation.x = -Math.PI / 2; t.position.set((x0 + x1) / 2, -.019, (z0 + z1) / 2); t.receiveShadow = true; g.add(t); if (top.map) top.map.repeat.set((x1 - x0) / 8, (z1 - z0) / 8); return t; };

  /* the floor room: back wall with a door, left wall with a window the sun comes through */
  const G = {};
  { const g = G.floor = new THREE.Group(); g.position.x = VIG.floor.at; scene.add(g);
    const X = 24, Z = 22, w0 = 3.6, w1 = 8.4;  // room size; the window's span along the left wall
    box(g, mat.plinth, -.6, -.5, -.6, X + .1, -.02, Z + .1, false);
    box(g, mat.paint, -.45, 0, -.45, X, 9, 0); // back wall
    box(g, mat.paint2, -.45, 0, 0, 0, 2.8, Z); box(g, mat.paint2, -.45, 7.6, 0, 0, 9, Z); box(g, mat.paint2, -.45, 2.8, 0, 0, 7.6, w0); box(g, mat.paint2, -.45, 2.8, w1, 0, 7.6, Z);
    box(g, mat.ghost, -.45, 9, -.45, X, 9.3, Z);  // ceiling: casts shadow only
    // window: casing, stool, sash and muntins, daylight outside
    box(g, mat.trim, 0, 7.6, w0 - .25, .07, 7.92, w1 + .25); box(g, mat.trim, 0, 2.48, w0 - .25, .07, 2.8, w1 + .25); box(g, mat.trim, 0, 2.8, w0 - .25, .07, 7.6, w0); box(g, mat.trim, 0, 2.8, w1, .07, 7.6, w1 + .25);
    box(g, mat.trim, 0, 2.72, w0 - .35, .42, 2.82, w1 + .35);
    box(g, mat.trim, -.32, 2.8, w0, -.18, 7.6, w0 + .14); box(g, mat.trim, -.32, 2.8, w1 - .14, -.18, 7.6, w1); box(g, mat.trim, -.32, 7.46, w0, -.18, 7.6, w1); box(g, mat.trim, -.32, 2.8, w0, -.18, 2.94, w1);
    box(g, mat.trim, -.3, 5.14, w0, -.2, 5.26, w1); box(g, mat.trim, -.3, 2.8, (w0 + w1) / 2 - .06, -.2, 7.6, (w0 + w1) / 2 + .06);
    { const s = new THREE.Mesh(new THREE.PlaneGeometry(w1 - w0 + 2.5, 6.4), mat.sky); s.position.set(-1.3, 5.1, (w0 + w1) / 2); s.rotation.y = Math.PI / 2; g.add(s); }
    // door and casing on the back wall
    const d0 = 12.6, d1 = d0 + 2.8;
    box(g, mat.door, d0, 0, 0, d1, 6.85, .1); box(g, mat.trim, d0 - .3, 0, 0, d0, 7.15, .14); box(g, mat.trim, d1, 0, 0, d1 + .3, 7.15, .14); box(g, mat.trim, d0 - .3, 6.85, 0, d1 + .3, 7.15, .14);
    { const k = new THREE.Mesh(new THREE.SphereGeometry(.12, 20, 14), M({ color: 0xb08d57, metalness: 1, roughness: .3 })); k.position.set(d0 + .35, 3.05, .22); k.castShadow = true; g.add(k); }
    // baseboards with a small cap
    box(g, mat.trim, 0, 0, 0, d0 - .3, .34, .07); box(g, mat.trim, 0, .34, 0, d0 - .3, .38, .045); box(g, mat.trim, d1 + .3, 0, 0, X, .34, .07); box(g, mat.trim, d1 + .3, .34, 0, X, .38, .045);
    box(g, mat.trim, 0, 0, .07, .07, .34, Z); box(g, mat.trim, 0, .34, .045, .045, .38, Z);
  }
  /* the shower wall: an alcove with a teak bench, valve and head */
  { const g = G.wall = new THREE.Group(); g.position.x = VIG.wall.at; scene.add(g);
    plinth(g, -.45, -.45, 12.45, 15, mat.stone);
    box(g, mat.paint, -.45, 0, -.45, 12.45, 9.4, 0); box(g, mat.paint2, -.45, 0, 0, 0, 9.4, 6.2); box(g, mat.paint2, 12, 0, 0, 12.45, 9.4, 6.2);
    box(g, mat.trim, 0, 8.5, 0, 12, 8.6, .09);  // a slim ledge where the tile stops
    const ch = (geo, x, y, z, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(geo, mat.chrome); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = true; g.add(o); return o; };
    ch(new THREE.CylinderGeometry(.3, .3, .05, 40), 3.4, 3.9, .1, Math.PI / 2); ch(new THREE.CylinderGeometry(.06, .07, .22, 20), 3.4, 3.9, .22, Math.PI / 2); ch(new THREE.BoxGeometry(.5, .06, .06), 3.55, 3.9, .32);
    ch(new THREE.CylinderGeometry(.04, .04, .75, 16), 3.4, 6.75, .42, Math.PI / 2); ch(new THREE.CylinderGeometry(.26, .26, .05, 40), 3.4, 6.73, .82); ch(new THREE.CylinderGeometry(.09, .09, .05, 20), 3.4, 6.75, .07, Math.PI / 2);
    for (let i = 0; i < 6; i++) box(g, mat.teak, 7.6, 1.42, .55 + i * .2, 10.6, 1.55, .7 + i * .2);
    for (const [x, z] of [[7.75, .6], [10.3, .6], [7.75, 1.5], [10.3, 1.5]]) box(g, mat.teak, x, 0, z, x + .15, 1.42, z + .12);
    box(g, mat.teak, 7.75, .35, .6, 10.45, .45, .72); box(g, mat.teak, 7.75, .35, 1.5, 10.45, .45, 1.62);
  }
  /* the kitchen corner: base cabinets, counters, range and hood, uppers, a fridge; under-cabinet lights */
  const under = [];
  { const g = G.splash = new THREE.Group(); g.position.x = VIG.splash.at; scene.add(g);
    plinth(g, -.45, -.45, 19.6, 11.2, mat.oak);
    box(g, mat.paint, -.45, 0, -.45, 19.6, 9, 0); box(g, mat.paint2, -.45, 0, 0, 0, 9, 11.2);
    box(g, mat.ghost, -.45, 9, -.45, 19.6, 9.3, 11.2);
    const cab = (x0, z0, x1, z1, y0, y1, face) => { const o = box(g, [mat.cabSide, mat.cabSide, mat.cabSide, mat.cabSide, mat.cabSide, mat.cabSide], x0, y0, z0, x1, y1, z1); const m = o.material.slice(); m[face] = mat.cab; o.material = m; return o; };
    const pull = (x, y, z, alongZ, len = .5) => box(g, mat.black, alongZ ? x : x - len / 2, y - .02, alongZ ? z - len / 2 : z, alongZ ? x + .06 : x + len / 2, y + .02, alongZ ? z + len / 2 : z + .06);
    // back run lowers (doors face +z) and side run lowers (face +x); toe kick in shadow
    const runB = [[0, 2], [2, 3.5], [3.5, 5.25], [5.25, 7], [7, 8.7], [11.3, 13.3], [13.3, 16]];
    for (const [a, b] of runB) { cab(a, 0, b, 1.95, .33, 2.98, 4); pull((a + b) / 2, 2.65, 1.95, false, .45); }
    box(g, mat.black, 0, 0, 0, 8.7, .33, 1.75, false); box(g, mat.black, 11.3, 0, 0, 16, .33, 1.75, false);
    for (let z = 2; z < 10; z += 2) { cab(0, z, 1.95, z + 2, .33, 2.98, 0); pull(1.95, 2.65, z + 1, true, .45); }
    box(g, mat.black, 0, 0, 2, 1.75, .33, 10, false);
    // counters (1¼" quartz)
    box(g, mat.quartz, 0, 2.98, 0, 8.7, 3.1, 2.08); box(g, mat.quartz, 11.3, 2.98, 0, 16.05, 3.1, 2.08); box(g, mat.quartz, 0, 2.98, 2.08, 2.08, 3.1, 10.05);
    quartz.repeat.set(1, 1);
    // range: steel body, glass top, oven window, knobs
    box(g, mat.steel, 8.72, 0, 0, 11.28, 2.98, 2.1); { const t = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 2), mat.cook); t.rotation.x = -Math.PI / 2; t.position.set(10, 2.99, 1.05); g.add(t); }
    box(g, mat.glassDk, 9.05, .7, 2.1, 10.95, 2.05, 2.12, false); box(g, mat.steel, 9.1, 2.25, 2.12, 10.9, 2.3, 2.3); box(g, mat.steel, 9.1, 2.25, 2.1, 9.16, 2.3, 2.3); box(g, mat.steel, 10.84, 2.25, 2.1, 10.9, 2.3, 2.3);
    for (let i = 0; i < 5; i++) { const k = new THREE.Mesh(new THREE.CylinderGeometry(.075, .075, .1, 18), mat.black); k.rotation.x = Math.PI / 2; k.position.set(9.3 + i * .35, 2.65, 2.15); g.add(k); }
    // hood: tapered canopy and chimney
    { const hg = new THREE.CylinderGeometry(.62, 1.42, .7, 4, 1); hg.rotateY(Math.PI / 4); hg.scale(1, 1, .62); const h = new THREE.Mesh(hg, mat.steel); h.position.set(10, 5.85, .63); h.castShadow = true; g.add(h);
      box(g, mat.steel, 9.5, 6.2, 0, 10.5, 9, .78); }
    // uppers
    const runU = [[0, 1.5], [1.5, 3.25], [3.25, 5], [5, 6.85], [6.85, 8.7], [11.3, 13.3], [13.3, 16]];
    for (const [a, b] of runU) { cab(a, 0, b, 1.05, 4.6, 7.15, 4); pull(b - .2, 4.95, 1.05, false, .06).scale.set(1, 8, 1); }
    for (let z = 1.05; z < 10; z += 1.8) { const z1 = Math.min(10, z + 1.8); cab(0, z, 1.05, z1, 4.6, 7.15, 0); pull(1.05, 4.95, z1 - .2, true, .06).scale.set(1, 8, 1); }
    // fridge, with a cabinet over it
    box(g, mat.steel, 16.1, 0, 0, 19.1, 6.4, 2.45); box(g, mat.black, 17.58, .2, 2.45, 17.62, 6.2, 2.47, false);
    box(g, mat.steel, 17.35, 2.2, 2.45, 17.42, 5.4, 2.62); box(g, mat.steel, 17.78, 2.2, 2.45, 17.85, 5.4, 2.62);
    cab(16.1, 0, 19.1, 2.1, 6.5, 7.15, 4);
    // sink and faucet on the side run
    { const s = new THREE.Mesh(new THREE.PlaneGeometry(1.35, 2.3), M({ color: 0x8d9092, metalness: .8, roughness: .35 })); s.rotation.x = -Math.PI / 2; s.position.set(1.05, 3.105, 6.4); g.add(s);
      const curve = new THREE.CatmullRomCurve3([new V3(.32, 3.1, 6.4), new V3(.32, 4.05, 6.4), new V3(.5, 4.42, 6.4), new V3(.82, 4.3, 6.4), new V3(.95, 3.92, 6.4)]);
      const f = new THREE.Mesh(new THREE.TubeGeometry(curve, 40, .05, 12), mat.chrome); f.castShadow = true; g.add(f); }
    // a crock of spoons and a board, for scale
    { const cr = new THREE.Mesh(new THREE.CylinderGeometry(.22, .2, .55, 28), M({ color: 0xece6da, roughness: .35 })); cr.position.set(7.9, 3.38, .55); cr.castShadow = true; g.add(cr);
      for (let i = 0; i < 3; i++) { const sp = new THREE.Mesh(new THREE.CylinderGeometry(.025, .025, 1.0, 8), mat.teak); sp.position.set(7.86 + i * .06, 3.75, .55 + (i - 1) * .06); sp.rotation.set((i - 1) * .18, 0, (i - 1) * .14); sp.castShadow = true; g.add(sp); }
      box(g, mat.teak, 12.4, 3.1, .25, 13.9, 3.16, 1.25); }
    for (const [x, z] of [[2.2, .55], [6.2, .55], [13.6, .55], [.55, 4.2], [.55, 8.2]]) { const L = new THREE.PointLight(0xffd8a0, 1.5, 5.5, 2); L.position.set(G.splash.position.x + x, 4.5, z); scene.add(L); under.push(L); }
  }

  /* ---------- tiles ---------- */
  const v3 = a => new V3(...a);
  const VV = {};
  for (const k in VIG) { const D = VIG[k], off = new V3(D.at, 0, 0);
    VV[k] = { D, panels: D.panels.map(p => { const P = { ...p, O: v3(p.O).add(off), U: v3(p.U), V: v3(p.V), N: v3(p.N) };
      const pl = (n, d) => new THREE.Plane(n.clone(), d);
      const ou = P.O.dot(P.U), ov = P.O.dot(P.V);
      P.planes = [pl(P.U, -(ou + p.clip[0])), pl(P.U.clone().negate(), ou + p.clip[1]), pl(P.V, -(ov + p.clip[2])), pl(P.V.clone().negate(), ov + p.clip[3])];
      const r = p.region; P.box = { u0: Math.min(...r.map(x => x[0])), u1: Math.max(...r.map(x => x[1])), v0: Math.min(...r.map(x => x[2])), v1: Math.max(...r.map(x => x[3])) };
      P.total = r.reduce((a, x) => a + (x[1] - x[0]) * (x[3] - x[2]), 0);
      P.tileMat = M({ color: 0xffffff, roughness: .24, metalness: 0, envMapIntensity: .9, clippingPlanes: P.planes });
      P.tileMat.onBeforeCompile = sh => {  // each tile's glaze is a touch glossier or flatter than its neighbors
        sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aVar;\nvarying float vVar;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvVar = aVar;');
        sh.fragmentShader = sh.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vVar;').replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = clamp(roughnessFactor + (vVar - .5) * .2, .05, 1.);');
      };
      P.groutMat = M({ color: 0x9d9992, roughness: .95, clippingPlanes: P.planes });
      P.oldMat = M({ color: 0xffffff, roughness: .38, envMapIntensity: .7, clippingPlanes: P.planes }); P.oldGroutMat = M({ color: 0x8d877c, roughness: .95, clippingPlanes: P.planes });
      if (p.sub) { const m = mat[p.sub], s = new THREE.Mesh(new THREE.PlaneGeometry(P.box.u1 - P.box.u0, P.box.v1 - P.box.v0), m.clone()); s.material.map = m.map.clone(); texs.push(s.material.map);
        s.material.map.repeat.set((P.box.u1 - P.box.u0) / (p.sub === 'ply' ? 8 : 6), (P.box.v1 - P.box.v0) / (p.sub === 'ply' ? 8 : 6)); s.material.map.needsUpdate = true;
        const mb = new THREE.Matrix4().makeBasis(P.U, P.N.clone().cross(P.U), P.N); s.quaternion.setFromRotationMatrix(mb);
        s.position.copy(P.O).addScaledVector(P.U, (P.box.u0 + P.box.u1) / 2).addScaledVector(P.V, (P.box.v0 + P.box.v1) / 2).addScaledVector(P.N, .002); s.receiveShadow = true; scene.add(s); }
      return P; }) };
  }
  // a tile body: convex outline, thickness t, rounded top edge of radius b (three rings, normals blended edge-out to up)
  function tileGeo(pg, t, b) {
    const pos = [], nor = [], n = pg.length;
    const on = pg.map((a, i) => { const q = pg[(i + 1) % n], dx = q[0] - a[0], dz = q[1] - a[1], h = Math.hypot(dx, dz); return [dz / h, -dx / h]; });
    const rings = [[0, t - b, Math.PI], [b * (1 - Math.SQRT1_2), t - b + b * Math.SQRT1_2, Math.PI * .75], [b, t, Math.PI / 2]].map(([d, h, f]) => ({ p: inset(pg, d), h, f }));
    const face = (A, B, C, NA, NB, NC) => {
      const ux = B[0] - A[0], uy = B[1] - A[1], uz = B[2] - A[2], wx = C[0] - A[0], wy = C[1] - A[1], wz = C[2] - A[2];
      const s = (uy * wz - uz * wy) * (NA[0] + NB[0] + NC[0]) + (uz * wx - ux * wz) * (NA[1] + NB[1] + NC[1]) + (ux * wy - uy * wx) * (NA[2] + NB[2] + NC[2]);
      const T = s >= 0 ? [A, B, C, NA, NB, NC] : [A, C, B, NA, NC, NB]; pos.push(...T[0], ...T[1], ...T[2]); nor.push(...T[3], ...T[4], ...T[5]); };
    for (let i = 0; i < n; i++) { const j = (i + 1) % n, a = rings[0].p[i], c = rings[0].p[j], N = [on[i][0], 0, on[i][1]], h = rings[0].h;
      face([a[0], 0, a[1]], [c[0], 0, c[1]], [c[0], h, c[1]], N, N, N); face([a[0], 0, a[1]], [c[0], h, c[1]], [a[0], h, a[1]], N, N, N); }
    for (let r = 0; r < 2; r++) { const A = rings[r], B = rings[r + 1];
      for (let i = 0; i < n; i++) { const j = (i + 1) % n, nf = f => [-on[i][0] * Math.cos(f), Math.sin(f), -on[i][1] * Math.cos(f)], N0 = nf(A.f), N1 = nf(B.f);
        const a0 = A.p[i], c0 = A.p[j], a1 = B.p[i], c1 = B.p[j];
        face([a0[0], A.h, a0[1]], [c0[0], A.h, c0[1]], [c1[0], B.h, c1[1]], N0, N0, N1); face([a0[0], A.h, a0[1]], [c1[0], B.h, c1[1]], [a1[0], B.h, a1[1]], N0, N1, N1); } }
    const top = rings[2].p, UP = [0, 1, 0];
    for (let i = 1; i < n - 1; i++) face([top[0][0], t, top[0][1]], [top[i][0], t, top[i][1]], [top[i + 1][0], t, top[i + 1][1]], UP, UP, UP);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); return g;
  }
  function flatGeo(pg, h) { const pos = []; for (let i = 1; i < pg.length - 1; i++) pos.push(pg[0][0], h, pg[0][1], pg[i + 1][0], h, pg[i + 1][1], pg[i][0], h, pg[i][1]);
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); if (g.attributes.normal.array[1] < 0) { const p = g.attributes.position.array; for (let i = 0; i < p.length; i += 9) for (let k = 0; k < 3; k++) { const t = p[i + 3 + k]; p[i + 3 + k] = p[i + 6 + k]; p[i + 6 + k] = t; } g.computeVertexNormals(); } return g; }

  const m4 = new THREE.Matrix4(), tilt = new THREE.Matrix4(), eu = new THREE.Euler(), xd = new V3(), zd = new V3(), ps = new V3();
  const TH = .034, LIFT = .5, DUR = .42;  // tile thickness, drop height (ft), drop time (s)
  function compose(P, t, out, o, h, jit) { // tile basis in the panel: long axis along U turned by t.r, up along N
    xd.copy(P.U).multiplyScalar(Math.cos(t.r)).addScaledVector(P.V, Math.sin(t.r)); zd.crossVectors(xd, P.N);
    ps.copy(P.O).addScaledVector(P.U, t.u).addScaledVector(P.V, t.v).addScaledVector(P.N, h);
    m4.makeBasis(xd, P.N, zd).setPosition(ps); if (jit) { eu.set(jit[0], 0, jit[1]); tilt.makeRotationFromEuler(eu); m4.multiply(tilt); }
    m4.toArray(out, o * 16);
  }
  function killMesh(m) { if (!m) return; scene.remove(m); m.geometry.dispose(); m.dispose && m.dispose(); }

  function layoutVig(key, pat) {
    const W = VV[key], S = SURF[key], joint = S.joint * IN, order = [];
    W.panels.forEach((P, pi) => {
      [P.tmesh, P.gmesh, P.omesh, P.ogmesh].forEach(killMesh);
      const L = layout(pat, S.sizes[pat], P.box), sh = L.shape;
      const tiles = L.tiles.map(t => { const e = sh.hex ? [sh.hex / 2, sh.hex / Math.sqrt(3)] : [Math.abs(Math.cos(t.r)) * sh.l / 2 + Math.abs(Math.sin(t.r)) * sh.w / 2, Math.abs(Math.sin(t.r)) * sh.l / 2 + Math.abs(Math.cos(t.r)) * sh.w / 2];
        t.a = inside(t, e[0], e[1], P.region) * L.cell; t.m = P.m(t.u, t.v) + t.v * 1e-3; return t; }).filter(t => t.a > 0).sort((a, b) => a.m - b.m);
      const n = tiles.length, rr = rnd(97 + pi * 13 + pat.length * 7);
      const tg = tileGeo(poly(sh, -joint / 2), TH, Math.min(.012, joint * .9)), cg = flatGeo(poly(sh, 0), TH * .62);
      const aVar = new Float32Array(n); for (let i = 0; i < n; i++) aVar[i] = rr(); tg.setAttribute('aVar', new THREE.InstancedBufferAttribute(aVar, 1));
      P.tmesh = new THREE.InstancedMesh(tg, P.tileMat, n); P.gmesh = new THREE.InstancedMesh(cg, P.groutMat, n);
      P.tiles = tiles; P.base = new Float32Array(n * 16); P.cbase = new Float32Array(n * 16); P.t0 = new Float32Array(n).fill(-1); P.jit = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { const j = [(rr() - .5) * .008, (rr() - .5) * .008]; compose(P, tiles[i], P.base, i, 0, j); compose(P, tiles[i], P.cbase, i, 0, null); P.jit[i * 3] = (rr() - .5); P.jit[i * 3 + 1] = (rr() - .5); P.jit[i * 3 + 2] = rr(); }
      P.tmesh.instanceMatrix.array.set(P.base); P.gmesh.instanceMatrix.array.set(P.cbase);
      for (const m of [P.tmesh, P.gmesh]) { m.instanceMatrix.setUsage(THREE.DynamicDrawUsage); m.receiveShadow = true; m.frustumCulled = false; m.count = 0; scene.add(m); }
      P.count = 0; P.ms = tiles.map(t => t.m);
      // the old tile: square, set in a stacked grid, ordered from the far end so it can give way to the new tile
      const o = S.old * IN, OL = layout('stack', [S.old, S.old, 0], P.box), osh = { l: o, w: o };
      const olds = OL.tiles.filter(t => inside(t, o / 2, o / 2, P.region) > 0).map(t => (t.m = P.m(t.u, t.v), t)).sort((a, b) => b.m - a.m);
      const og = tileGeo(poly(osh, -.06 * IN), TH * .9, .006), ocg = flatGeo(poly(osh, 0), TH * .5);
      P.omesh = new THREE.InstancedMesh(og, P.oldMat, olds.length); P.ogmesh = new THREE.InstancedMesh(ocg, P.oldGroutMat, olds.length);
      const ro = rnd(5 + pi), oc = new THREE.Color();
      olds.forEach((t, i) => { compose(P, t, P.omesh.instanceMatrix.array, i, 0, [(ro() - .5) * .01, (ro() - .5) * .01]); compose(P, t, P.ogmesh.instanceMatrix.array, i, 0, null); oc.setHSL(.11, .26 + ro() * .05, .73 + (ro() - .5) * .05, THREE.SRGBColorSpace); P.omesh.setColorAt(i, oc); });
      for (const m of [P.omesh, P.ogmesh]) { m.receiveShadow = true; m.frustumCulled = false; m.count = 0; scene.add(m); }
      P.olds = olds;
      tiles.forEach((t, i) => order.push({ pi, i, m: t.m, a: t.a }));
    });
    order.sort((a, b) => a.m - b.m); W.order = order; W.total = W.panels.reduce((a, P) => a + P.total, 0); W.pat = pat;
  }
  const tc = new THREE.Color(), hsl = {};
  function colorVig(key, colKey) {
    tc.set(COLORS[colKey][0]); tc.getHSL(hsl, THREE.SRGBColorSpace); const dark = hsl.l < .3;
    for (const P of VV[key].panels) { const n = P.tiles.length;
      for (let i = 0; i < n; i++) { const j = P.jit.subarray(i * 3, i * 3 + 3), kiln = j[2] > .93 ? -.035 : 0;  // every so often a tile from a darker part of the kiln
        tc.setHSL(hsl.h + j[0] * .008, Math.min(1, hsl.s * (1 + j[1] * .12)), Math.max(0, Math.min(1, hsl.l + (j[1] * (dark ? .03 : .045)) + kiln)), THREE.SRGBColorSpace); P.tmesh.setColorAt(i, tc); }
      P.tmesh.instanceColor.needsUpdate = true; }
  }
  const active = new Set();  // tiles still dropping into place
  function selectVig(key, area, demo, animate, now) {
    const W = VV[key], target = Math.min(area, W.total - .01); let acc = 0, s = -Infinity;
    for (const o of W.order) { if (acc >= target) break; acc += o.a; s = o.m; }
    if (area >= SURF[key].max) s = Infinity;  // the top of the slider tiles the whole surface
    W.s = s;
    W.panels.forEach(P => {
      let n = 0; while (n < P.ms.length && P.ms[n] <= s) n++;
      if (n > P.count) { const add = n - P.count, gap = animate ? Math.min(.012, 1.1 / add) : 0;
        for (let i = P.count; i < n; i++) { if (animate) { P.t0[i] = now + (i - P.count) * gap; active.add(P); hide(P, i); } else { P.t0[i] = -1; place(P, i); } } }
      else for (let i = n; i < P.count; i++) { P.t0[i] = -1; place(P, i); }
      P.count = n; P.tmesh.count = n; P.gmesh.count = n; P.tmesh.instanceMatrix.needsUpdate = P.gmesh.instanceMatrix.needsUpdate = true;
      let o = 0; const lim = s + W.D.margin; if (demo) while (o < P.olds.length && P.olds[o].m > lim) o++;
      P.omesh.count = P.ogmesh.count = o;
    });
  }
  function place(P, i) { P.tmesh.instanceMatrix.array.set(P.base.subarray(i * 16, i * 16 + 16), i * 16); P.gmesh.instanceMatrix.array.set(P.cbase.subarray(i * 16, i * 16 + 16), i * 16); }
  function hide(P, i) { const a = P.tmesh.instanceMatrix.array, b = P.gmesh.instanceMatrix.array; for (let k = 0; k < 16; k++) { a[i * 16 + k] = 0; b[i * 16 + k] = 0; } }
  function stepTiles(now) {  // drop each new tile in: falls the last half foot, settles; its grout cell shows as it lands
    for (const P of active) { let busy = false; const a = P.tmesh.instanceMatrix.array, b = P.gmesh.instanceMatrix.array, n = P.count;
      for (let i = 0; i < n; i++) { const t0 = P.t0[i]; if (t0 < 0) continue; const k = (now - t0) / DUR;
        if (k < 0) { busy = true; continue; }
        if (k >= 1) { P.t0[i] = -1; place(P, i); continue; }
        busy = true; const e = 1 - Math.pow(1 - k, 3), lift = (1 - e) * LIFT, sc = .9 + .1 * e, o = i * 16;
        for (let c2 = 0; c2 < 12; c2++) a[o + c2] = P.base[o + c2] * (c2 % 4 === 3 ? 1 : sc);
        a[o + 12] = P.base[o + 12] + P.N.x * lift; a[o + 13] = P.base[o + 13] + P.N.y * lift; a[o + 14] = P.base[o + 14] + P.N.z * lift; a[o + 15] = 1;
        if (k > .55) b.set(P.cbase.subarray(o, o + 16), o); }
      P.tmesh.instanceMatrix.needsUpdate = P.gmesh.instanceMatrix.needsUpdate = true; if (!busy) active.delete(P); }
    return active.size > 0;
  }

  /* ---------- camera: glides between vignettes; leans with the pointer ---------- */
  const pose = (key, narrow) => { const D = VIG[key], q = narrow ? D.pose.n : D.pose.d; return { p: v3(q[0]).add(new V3(D.at, 0, 0)), t: v3(q[1]).add(new V3(D.at, 0, 0)), fov: q[2] }; };
  let cur = null, from = null, to = null, g0 = 0, key = null, narrow = false, W0 = 1, H0 = 1, shift = 0;
  const lean = { x: 0, y: 0, tx: 0, ty: 0 };
  const sunAt = new V3(), sunOff = new V3(), sunFrom = new V3(), sunTo = new V3(), offFrom = new V3(), offTo = new V3();
  function size() {
    const r = roomEl.getBoundingClientRect(); W0 = Math.max(1, r.width); H0 = Math.max(1, r.height); renderer.setSize(W0, H0, false); cam.aspect = W0 / H0;
    // phones stack the card under a band of 3D; wider screens float the card over it, so center the view in the space to its right
    const cr = card.getBoundingClientRect(), over = cr.top < r.bottom - 40 && cr.bottom > r.top + 40 && cr.left < r.left + W0 / 2;
    narrow = !over;
    shift = over ? Math.min(W0 * .22, (cr.right - r.left) / 2) : 0;
    cam.setViewOffset(W0, H0, -shift, 0, W0, H0); cam.updateProjectionMatrix();
    if (key) { const P = pose(key, narrow); if (!to) cur = P; else to = P; }
    dirty = true; kick();
  }
  function goTo(k, instant) {
    const P = pose(k, narrow), D = VIG[k], c0 = new V3(D.at + 8, 2, 6);
    if (!cur || instant || reduce) { cur = P; to = null; sunAt.copy(c0); sunOff.set(...D.sun); }
    else { from = { p: cur.p.clone(), t: cur.t.clone(), fov: cur.fov }; to = P; g0 = performance.now() / 1000; sunFrom.copy(sunAt); sunTo.copy(c0); offFrom.copy(sunOff); offTo.set(...D.sun); }
    key = k; under.forEach(L => L.visible = k === 'splash'); dirty = true; kick();
  }
  const ease = k => k < .5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
  const tmp = new V3(), right = new V3(), upv = new V3();
  function stepCam(now) {
    let busy = false;
    if (to) { const k = Math.min(1, (now - g0) / 1.6), e = ease(k), arc = Math.sin(Math.PI * k);
      cur = { p: from.p.clone().lerp(to.p, e), t: from.t.clone().lerp(to.t, e), fov: from.fov + (to.fov - from.fov) * e };
      cur.p.y += arc * 3.5; cur.p.z += arc * 6;  // rise and step back while passing along the aisle
      sunAt.lerpVectors(sunFrom, sunTo, e); sunOff.lerpVectors(offFrom, offTo, e);
      if (k >= 1) { cur = to; to = null; } busy = true; }
    lean.x += (lean.tx - lean.x) * .08; lean.y += (lean.ty - lean.y) * .08; if (Math.abs(lean.tx - lean.x) + Math.abs(lean.ty - lean.y) > .002) busy = true;
    tmp.subVectors(cur.t, cur.p).normalize(); right.crossVectors(tmp, cam.up).normalize(); upv.crossVectors(right, tmp);
    cam.position.copy(cur.p).addScaledVector(right, lean.x * .9).addScaledVector(upv, lean.y * .45); cam.lookAt(cur.t);
    if (cam.fov !== cur.fov) { cam.fov = cur.fov; cam.updateProjectionMatrix(); }
    // the sun follows the active vignette; its shadow camera snaps to whole texels so edges don't crawl
    const tx = 34 / 2048, sx = Math.round(sunAt.x / tx) * tx, sz = Math.round(sunAt.z / tx) * tx;
    sun.target.position.set(sx, sunAt.y, sz); sun.position.set(sx + sunOff.x, sunAt.y + sunOff.y, sz + sunOff.z); sun.target.updateMatrixWorld();
    return busy;
  }
  const fine = matchMedia('(pointer: fine)').matches && !reduce;
  const onMove = e => { if (!fine) return; const r = roomEl.getBoundingClientRect(); lean.tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - .5) * 2)); lean.ty = Math.max(-1, Math.min(1, -((e.clientY - r.top) / r.height - .5) * 2)); kick(); };
  const onLeave = () => { lean.tx = lean.ty = 0; kick(); };
  root.addEventListener('pointermove', onMove); root.addEventListener('pointerleave', onLeave);

  /* ---------- render on demand ---------- */
  let dirty = true, raf = 0, visible = true, dead = false;
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) kick(); }, { rootMargin: '80px' }); io.observe(roomEl);
  function kick() { if (!raf && !dead) raf = requestAnimationFrame(frame); }
  function frame() {
    raf = 0; if (dead || !cur) return; const now = performance.now() / 1000;
    const busy = stepTiles(now) | stepCam(now);
    if (visible) { renderer.render(scene, cam); dirty = false; }
    if (busy && visible) kick();
  }
  const ro = new ResizeObserver(size); ro.observe(roomEl); ro.observe(card);

  let built = {}, last = {};
  return {
    set(st, what) {
      const now = performance.now() / 1000, anim = !reduce;
      for (const k in VV) {
        if (built[k] !== st.pat) { layoutVig(k, st.pat); built[k] = st.pat; colorVig(k, st.col); VV[k].panels.forEach(P => { P.count = 0; }); selectVig(k, st.area[k], st.demo, anim && (k === st.surf), now); continue; }
        if (last.col !== st.col) colorVig(k, st.col);
        if (what === 'area' && k === st.surf) selectVig(k, st.area[k], st.demo, anim, now);
        if (what === 'demo') selectVig(k, st.area[k], st.demo, false, now);
      }
      if (last.grout !== st.grout) for (const k in VV) VV[k].panels.forEach(P => P.groutMat.color.set(GROUTS[st.grout][0]));
      if (key !== st.surf) goTo(st.surf, !key);
      last = { col: st.col, grout: st.grout };
      if (!cur) size();
      dirty = true; kick();
    },
    dispose() {
      dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); root.removeEventListener('pointermove', onMove); root.removeEventListener('pointerleave', onLeave);
      const seen = new Set();
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); const ms = o.material ? [].concat(o.material) : []; ms.forEach(m => { if (!seen.has(m)) { seen.add(m); m.map && m.map.dispose(); m.dispose(); } }); if (o.isInstancedMesh) o.dispose(); });
      for (const k in VV) VV[k].panels.forEach(P => [P.tileMat, P.groutMat, P.oldMat, P.oldGroutMat].forEach(m => m.dispose()));
      Object.values(mat).forEach(m => m.dispose()); texs.forEach(t => t.dispose()); scene.environment && scene.environment.dispose();
      renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
    }
  };
}

/* ---------- no WebGL: the same layout, drawn flat ---------- */
function plan2d(roomEl, st0) {
  const cv = document.createElement('canvas'); cv.className = 'fallback'; cv.setAttribute('aria-hidden', 'true'); roomEl.append(cv);
  const g = cv.getContext('2d'); let st = st0;
  function draw() {
    const r = roomEl.getBoundingClientRect(), dpr = Math.min(devicePixelRatio, 2); cv.width = Math.max(1, r.width * dpr); cv.height = Math.max(1, r.height * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const D = VIG[st.surf], P = D.panels[0], S = SURF[st.surf], b = { u0: P.region[0][0], u1: P.region[0][1], v0: P.region[0][2], v1: P.region[0][3] };
    const narrow = r.width < r.height * 1.3, left = narrow ? 0 : Math.min(r.width * .44, 470), sc = Math.min((r.width - left - 40) / (b.u1 - b.u0), (r.height - 100) / (b.v1 - b.v0));
    const ox = left + (r.width - left - (b.u1 - b.u0) * sc) / 2, oy = 70;
    const flip = st.surf !== 'floor';  // walls are drawn with up as up
    g.fillStyle = '#d9d6d0'; g.fillRect(0, 0, r.width, r.height); g.fillStyle = st.surf === 'floor' ? '#c6a274' : '#9a9b97'; g.fillRect(ox, oy, (b.u1 - b.u0) * sc, (b.v1 - b.v0) * sc);
    const L = layout(st.pat, S.sizes[st.pat], b), sh = L.shape, joint = S.joint * IN, pg = poly(sh, -joint / 2);
    const all = L.tiles.map(t => (t.m = P.m(t.u, t.v), t)).sort((a, c) => a.m - c.m); let acc = 0; const lim = st.area[st.surf];
    g.fillStyle = GROUTS[st.grout][0]; g.strokeStyle = GROUTS[st.grout][0];
    const shown = []; for (const t of all) { if (acc >= lim) break; acc += L.cell; shown.push(t); }
    g.save(); g.beginPath(); g.rect(ox, oy, (b.u1 - b.u0) * sc, (b.v1 - b.v0) * sc); g.clip();
    for (const t of shown) { const cs = Math.cos(t.r), sn = Math.sin(t.r); g.beginPath(); poly(sh, 0).forEach(([x, z], i) => { const X = ox + (t.u - b.u0 + x * cs - z * sn) * sc, Y = oy + (flip ? b.v1 - t.v - x * sn - z * cs : t.v - b.v0 + x * sn + z * cs) * sc; i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.fill(); }
    g.fillStyle = COLORS[st.col][0];
    for (const t of shown) { const cs = Math.cos(t.r), sn = Math.sin(t.r); g.beginPath(); pg.forEach(([x, z], i) => { const X = ox + (t.u - b.u0 + x * cs - z * sn) * sc, Y = oy + (flip ? b.v1 - t.v - x * sn - z * cs : t.v - b.v0 + x * sn + z * cs) * sc; i ? g.lineTo(X, Y) : g.moveTo(X, Y); }); g.fill(); }
    g.restore();
  }
  const ro = new ResizeObserver(draw); ro.observe(roomEl);
  return { set(s) { st = s; draw(); }, dispose() { ro.disconnect(); cv.remove(); } };
}
