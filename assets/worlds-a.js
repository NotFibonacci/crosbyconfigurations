// Draft world still in use: the millwork quote builder.
const $ = (r, s) => r.querySelector(s);
// each business's own header: its logo (inline SVG, outlined from the brand's own typeface) and a few nav words that drop away on phones
const hd = (logo, nav = '', cls = '') => `<header class="hd${cls ? ' ' + cls : ''}" data-hd><span class="lg" data-logo>${logo}</span>${nav ? `<nav aria-hidden="true">${nav}</nav>` : ''}</header>`;
const hdCss = (id, x = '') => `.w-${id}>.hd{position:relative;z-index:3;display:flex;align-items:center;gap:clamp(12px,2vw,26px);width:100%;padding:clamp(14px,1.8vw,22px) clamp(18px,3.4vw,52px) 0;${x}}.w-${id}>.hd .lg{display:block;margin-right:auto;line-height:0;min-width:0}.w-${id}>.hd .lg svg{display:block;height:var(--lg,40px);width:auto;max-width:100%}.w-${id}>.hd nav{display:flex;align-items:center;gap:clamp(14px,2vw,26px);white-space:nowrap}@media(max-width:700px){.w-${id}>.hd nav .x{display:none}.w-${id}>.hd .lg svg{height:var(--lgm,34px)}}`;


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

export const A = { millwork };
