// Worlds for: booking widget, product configurator, SEO foundations.
const $ = (r, s) => r.querySelector(s);
const days = n => { const out = [], d = new Date(); d.setHours(12); for (let i = 1; out.length < n; i++) { const x = new Date(d); x.setDate(d.getDate() + i); if (x.getDay() !== 0) out.push(x); } return out; };
const dname = d => d.toLocaleDateString('en-US', { weekday: 'short' }), dnum = d => d.getDate(), dlong = d => d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });

/* ================= BOOKING ================= */
const clean = {
  id: 'clean', biz: 'Spotless Co.', fonts: 'Plus Jakarta Sans:wght@400;600;800',
  css: `.w-clean{background:#eaf7f6;color:#0d3b3a;font-family:'Plus Jakarta Sans',sans-serif}
.w-clean .in{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(20px,3vw,48px);padding:clamp(24px,4vw,60px);align-items:center}
.w-clean h4{font:800 clamp(34px,4vw,62px)/1 'Plus Jakarta Sans';margin:0 0 12px;letter-spacing:-.03em}
.w-clean h4 em{font-style:normal;background:linear-gradient(90deg,#16b6a8,#5ad1ff);-webkit-background-clip:text;background-clip:text;color:transparent}
.w-clean .card{background:#fff;border-radius:24px;padding:22px;box-shadow:0 30px 60px rgba(13,59,58,.14)}
.w-clean .step{font:800 11px 'Plus Jakarta Sans';letter-spacing:.14em;text-transform:uppercase;color:#16b6a8;margin:0 0 10px}
.w-clean .svc{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:18px}
.w-clean .svc button{padding:14px 10px;border-radius:16px;border:2px solid #d4ecea;background:#fff;font:600 14px 'Plus Jakarta Sans';color:#0d3b3a;cursor:pointer;text-align:left}
.w-clean .svc button small{display:block;color:#5d7f7d;font-weight:400;margin-top:2px}
.w-clean .svc button[aria-pressed=true]{border-color:#16b6a8;background:#e3f8f6}
.w-clean .cal{display:grid;grid-template-columns:repeat(6,1fr);gap:6px;margin-bottom:18px}
.w-clean .cal button{padding:10px 0;border-radius:14px;border:0;background:#f1f8f8;font:600 13px 'Plus Jakarta Sans';color:#0d3b3a;cursor:pointer}
.w-clean .cal button b{display:block;font-size:20px;font-weight:800}
.w-clean .cal button[aria-pressed=true]{background:#0d3b3a;color:#fff}
.w-clean .times{display:flex;flex-wrap:wrap;gap:6px}
.w-clean .times button{padding:9px 14px;border-radius:999px;border:1px solid #cfe5e3;background:#fff;font:600 13px 'Plus Jakarta Sans';color:#0d3b3a;cursor:pointer}
.w-clean .times button[aria-pressed=true]{background:#16b6a8;color:#fff;border-color:#16b6a8}
.w-clean .times button:disabled{opacity:.35;text-decoration:line-through;cursor:default}
.w-clean .go{margin-top:18px;width:100%;padding:15px;border-radius:16px;border:0;background:#0d3b3a;color:#fff;font:800 15px 'Plus Jakarta Sans';cursor:pointer}
.w-clean .go:disabled{opacity:.4}
.w-clean .done{text-align:center;padding:26px 10px}.w-clean .done svg{width:84px;margin:0 auto 10px}.w-clean .done b{display:block;font:800 26px 'Plus Jakarta Sans'}
.w-clean .done path{stroke-dasharray:60;stroke-dashoffset:60;animation:clCk .6s .1s forwards}
@keyframes clCk{to{stroke-dashoffset:0}}
@media(max-width:800px){.w-clean .in{grid-template-columns:1fr}}`,
  mount(root, c) {
    const cv = c.canvas(root); const B = Array.from({ length: 34 }, () => ({ x: Math.random(), y: Math.random(), r: 8 + Math.random() * 38, s: .02 + Math.random() * .05, p: Math.random() * 6 }));
    c.loop((t, dt) => { const { g, w, h } = cv; g.clearRect(0, 0, w, h); B.forEach(b => { b.y -= b.s * dt * 2; if (b.y < -.1) b.y = 1.1; const x = (b.x + Math.sin(t * .6 + b.p) * .02) * w, y = b.y * h;
      const gr = g.createRadialGradient(x - b.r * .3, y - b.r * .3, b.r * .1, x, y, b.r); gr.addColorStop(0, 'rgba(255,255,255,.9)'); gr.addColorStop(.7, 'rgba(160,230,240,.18)'); gr.addColorStop(1, 'rgba(90,209,255,.35)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, b.r, 0, 7); g.fill(); }); });
    const D = days(6);
    root.insertAdjacentHTML('beforeend', `<div class="in"><div><h4>Come home to <em>clean.</em></h4><p>Pick a clean, a day and a time. No phone tag, no back-and-forth.</p></div><div class="card"><div class="flow"><p class="step">1 · What kind of clean</p><div class="svc" role="group" aria-label="Service"><button type="button" aria-pressed="true" data-v="Standard" data-p="129">Standard<small>2 to 3 hrs · $129</small></button><button type="button" aria-pressed="false" data-v="Deep" data-p="239">Deep<small>4 to 5 hrs · $239</small></button><button type="button" aria-pressed="false" data-v="Move-out" data-p="299">Move-out<small>5 hrs+ · $299</small></button></div><p class="step">2 · Pick a day</p><div class="cal" role="group" aria-label="Day">${D.map((d, i) => `<button type="button" aria-pressed="${i === 1}" data-i="${i}">${dname(d)}<b>${dnum(d)}</b></button>`).join('')}</div><p class="step">3 · Pick a time</p><div class="times" role="group" aria-label="Time"></div><button class="go" type="button">Book it</button></div></div></div>`);
    let svc = 'Standard', day = 1, time = null;
    const T = ['8:00', '9:30', '11:00', '12:30', '2:00', '3:30'];
    const times = () => { const el = $(root, '.times'); el.innerHTML = T.map((x, i) => `<button type="button" aria-pressed="${x === time}" ${(i + day) % 4 === 0 ? 'disabled' : ''}>${x}${i < 3 ? ' am' : ' pm'}</button>`).join(''); $(root, '.go').disabled = !time; };
    root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const g = b.parentElement;
      if (g.classList.contains('svc')) { svc = b.dataset.v; g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); }
      else if (g.classList.contains('cal')) { day = +b.dataset.i; time = null; g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); times(); }
      else if (g.classList.contains('times')) { time = b.textContent.split(' ')[0]; times(); }
      else if (b.classList.contains('go')) { $(root, '.flow').innerHTML = `<div class="done"><svg viewBox="0 0 60 60"><circle cx="30" cy="30" r="27" fill="#e3f8f6"/><path d="M18 31l8 8 16-17" fill="none" stroke="#16b6a8" stroke-width="5" stroke-linecap="round"/></svg><b>You're booked.</b><p>${svc} clean · ${dlong(D[day])} at ${b.dataset.t || time}.<br>A confirmation text is on its way.</p></div>`; c.tryIt('Booking widget'); }
    });
    times();
  }
};

const barber = {
  id: 'barber', biz: 'The Fade Room', fonts: 'Bebas Neue|Libre Franklin:wght@400;600',
  css: `.w-barber{background:#121110;color:#efe6d3;font-family:'Libre Franklin',sans-serif}
.w-barber .pole{position:absolute;top:0;bottom:0;width:22px;background:repeating-linear-gradient(-45deg,#c8202f 0 14px,#efe6d3 14px 28px,#1d3f8f 28px 42px,#efe6d3 42px 56px);background-size:80px 80px;animation:bpole 2.4s linear infinite;z-index:2}
.w-barber .pole.l{left:0}.w-barber .pole.r{right:0}
@keyframes bpole{to{background-position:0 80px}}
.w-barber .in{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:clamp(20px,3vw,48px);padding:clamp(24px,4vw,60px) clamp(46px,5vw,80px)}
.w-barber .board{border:2px solid #efe6d3;padding:22px 26px;background:#1a1816;box-shadow:inset 0 0 0 6px #121110,inset 0 0 0 7px rgba(239,230,211,.4)}
.w-barber h4{font:400 clamp(46px,5vw,84px)/.9 'Bebas Neue';margin:0;letter-spacing:.02em;text-align:center}
.w-barber .est{text-align:center;font-size:12px;letter-spacing:.3em;text-transform:uppercase;color:#c8a85a;margin:4px 0 16px}
.w-barber .menu button{display:flex;width:100%;align-items:baseline;gap:10px;padding:10px 4px;border:0;border-bottom:1px solid rgba(239,230,211,.15);background:transparent;color:#efe6d3;font:600 16px 'Libre Franklin';cursor:pointer;text-align:left}
.w-barber .menu button::after{content:"";order:2;flex:1;border-bottom:2px dotted rgba(239,230,211,.35)}
.w-barber .menu button b{order:3;font:400 24px 'Bebas Neue';color:#c8a85a}
.w-barber .menu button small{order:4;font-size:11px;color:#9b917f;width:52px;text-align:right}
.w-barber .menu button[aria-pressed=true]{color:#fff;background:rgba(200,32,47,.18)}
.w-barber .side h5{font:400 26px 'Bebas Neue';letter-spacing:.06em;margin:0 0 10px;color:#c8a85a}
.w-barber .barbers{display:flex;gap:12px;margin-bottom:22px}
.w-barber .barbers button{display:flex;flex-direction:column;align-items:center;gap:6px;border:0;background:none;color:#efe6d3;cursor:pointer;font:600 13px 'Libre Franklin'}
.w-barber .barbers i{width:64px;height:64px;border-radius:50%;display:grid;place-items:center;font:400 28px/1 'Bebas Neue';font-style:normal;background:#2a2622;border:2px solid #3a342e}
.w-barber .barbers button[aria-pressed=true] i{border-color:#c8202f;background:#c8202f;color:#fff}
.w-barber .stubs{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.w-barber .stubs button{position:relative;padding:12px 6px;border:0;background:#efe6d3;color:#121110;font:400 22px 'Bebas Neue';cursor:pointer;clip-path:polygon(0 0,100% 0,100% 40%,94% 50%,100% 60%,100% 100%,0 100%,0 60%,6% 50%,0 40%)}
.w-barber .stubs button[aria-pressed=true]{background:#c8202f;color:#fff}
.w-barber .stubs button:disabled{opacity:.25}
.w-barber .go{margin-top:18px;width:100%;padding:15px;border:2px solid #efe6d3;background:transparent;color:#efe6d3;font:400 24px 'Bebas Neue';letter-spacing:.08em;cursor:pointer}
.w-barber .go:hover{background:#efe6d3;color:#121110}
.w-barber .tix{margin-top:18px;padding:16px;border:2px dashed #c8a85a;text-align:center;font:400 22px/1.2 'Bebas Neue';letter-spacing:.04em}
@media(max-width:800px){.w-barber .in{grid-template-columns:1fr}}`,
  mount(root, c) {
    const S = [['Classic cut', 35, '30 min'], ['Skin fade', 42, '45 min'], ['Beard trim', 20, '15 min'], ['Cut + beard', 55, '60 min'], ['Hot towel shave', 38, '30 min'], ['Kids cut', 25, '25 min']];
    root.insertAdjacentHTML('beforeend', `<div class="pole l" aria-hidden="true"></div><div class="pole r" aria-hidden="true"></div><div class="in"><div class="board"><h4>The Fade Room</h4><p class="est">Walk-ins welcome · book to skip the wait</p><div class="menu" role="group" aria-label="Service">${S.map((s, i) => `<button type="button" aria-pressed="${i === 1}" data-i="${i}">${s[0]}<b>$${s[1]}</b><small>${s[2]}</small></button>`).join('')}</div></div><div class="side"><h5>Pick your barber</h5><div class="barbers" role="group" aria-label="Barber">${['Marcus', 'Dee', 'Lou'].map((n, i) => `<button type="button" aria-pressed="${i === 0}" data-n="${n}"><i>${n[0]}</i>${n}</button>`).join('')}</div><h5>Today's chairs</h5><div class="stubs" role="group" aria-label="Time"></div><div class="out"><button type="button" class="go">Hold my chair</button></div></div></div>`);
    let si = 1, who = 'Marcus', tm = null;
    const T = ['10:00', '10:45', '11:30', '1:00', '1:45', '2:30', '3:15', '4:00', '5:30'];
    const stubs = () => { const el = $(root, '.stubs'), off = who.length; el.innerHTML = T.map((x, i) => `<button type="button" aria-pressed="${x === tm}" ${(i * 3 + off) % 5 === 0 ? 'disabled' : ''}>${x}</button>`).join(''); };
    root.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; const g = b.parentElement;
      if (g.classList.contains('menu')) { si = +b.dataset.i; g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); }
      else if (g.classList.contains('barbers')) { who = b.dataset.n; tm = null; g.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); stubs(); }
      else if (g.classList.contains('stubs')) { tm = b.textContent; stubs(); }
      else if (b.classList.contains('go')) { if (!tm) { $(root, '.stubs button:not(:disabled)').focus(); return; } $(root, '.out').innerHTML = `<div class="tix">Chair held: ${S[si][0]} with ${who}<br>Today at ${tm} · $${S[si][1]}</div>`; c.tryIt('Booking widget'); } });
    stubs();
  }
};

const groom = {
  id: 'groom', biz: 'Pawsh Grooming', fonts: 'Fredoka:wght@400;500;600',
  css: `.w-groom{background:#efe6ff;color:#3b2a5c;font-family:Fredoka,sans-serif}
.w-groom .in{position:relative;z-index:1;width:100%;display:grid;place-items:center;padding:clamp(24px,4vw,60px)}
.w-groom .card{width:min(560px,100%);background:#fff;border-radius:32px;padding:clamp(22px,3vw,36px);box-shadow:0 24px 0 #d8c7ff,0 40px 70px rgba(59,42,92,.18)}
.w-groom .prog{display:flex;gap:8px;margin-bottom:18px}.w-groom .prog i{flex:1;height:10px;border-radius:99px;background:#efe6ff;transition:background .3s}.w-groom .prog i.on{background:#ff8fb1}
.w-groom h4{font:600 clamp(28px,3vw,40px)/1.05 Fredoka;margin:0 0 6px}
.w-groom .sub{margin:0 0 18px;color:#7a6a99}
.w-groom .opts{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}
.w-groom .opts button{display:flex;align-items:center;gap:12px;padding:14px;border-radius:20px;border:3px solid #efe6ff;background:#fff;font:500 17px Fredoka;color:#3b2a5c;cursor:pointer;text-align:left}
.w-groom .opts button svg{width:44px;height:44px;flex:none}
.w-groom .opts button small{display:block;font-size:13px;color:#7a6a99}
.w-groom .opts button[aria-pressed=true]{border-color:#ff8fb1;background:#fff3f7}
.w-groom .nav{display:flex;justify-content:space-between;align-items:center;margin-top:20px}
.w-groom .nav button{padding:13px 22px;border-radius:999px;border:0;font:600 16px Fredoka;cursor:pointer}
.w-groom .back{background:transparent;color:#7a6a99}.w-groom .next{background:#3b2a5c;color:#fff}
.w-groom .next:disabled{opacity:.35}
.w-groom .tot{font:600 15px Fredoka;color:#7a6a99}.w-groom .tot b{color:#3b2a5c;font-size:22px}
.w-groom .done{text-align:center}.w-groom .done .big{font-size:64px;line-height:1}`,
  mount(root, c) {
    const cv = c.canvas(root); const paw = (g, x, y, s, a) => { g.save(); g.translate(x, y); g.rotate(a); g.scale(s, s); g.beginPath(); g.ellipse(0, 6, 9, 7, 0, 0, 7); g.fill(); [[-9, -6], [-3, -11], [3, -11], [9, -6]].forEach(([px, py]) => { g.beginPath(); g.ellipse(px, py, 3.2, 4.2, 0, 0, 7); g.fill(); }); g.restore(); };
    c.loop(t => { const { g, w, h } = cv; g.clearRect(0, 0, w, h); for (let i = 0; i < 26; i++) { const k = (t * .06 + i / 26) % 1, x = w * (.1 + .8 * k), y = h * .5 + Math.sin(k * 9) * h * .32 + (i % 2 ? 16 : -16); g.fillStyle = `rgba(255,143,177,${.12 + .25 * (1 - Math.abs(k - .5) * 2)})`; paw(g, x, y, 1.3, Math.cos(k * 9) * .8 + 1.57); } });
    const dog = s => `<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="26" r="${10 + s * 3}" fill="#ffd6e3"/><ellipse cx="${14 - s}" cy="${18 - s}" rx="${4 + s}" ry="${7 + s}" fill="#ff8fb1"/><ellipse cx="${34 + s}" cy="${18 - s}" rx="${4 + s}" ry="${7 + s}" fill="#ff8fb1"/><circle cx="20" cy="24" r="1.8" fill="#3b2a5c"/><circle cx="28" cy="24" r="1.8" fill="#3b2a5c"/><ellipse cx="24" cy="29" rx="3" ry="2.2" fill="#3b2a5c"/></svg>`;
    const steps = [
      { k: 'size', h: 'Who\'s coming in?', sub: 'Size sets the time on the table.', o: [['Small', 'under 20 lb', 0, 55], ['Medium', '20 to 50 lb', 1, 70], ['Large', '50 to 90 lb', 2, 90], ['Giant', '90 lb+', 3, 115]] },
      { k: 'pkg', h: 'Pick the pamper', sub: 'Every visit ends with a bandana.', o: [['Bath & brush', 'the refresh', 0, 0], ['Full groom', 'bath, cut, nails', 1, 25], ['Spa day', 'blueberry facial', 2, 45], ['Nails only', 'in and out', 3, -30]] },
      { k: 'day', h: 'When works?', sub: 'We text you when they\'re ready.', o: days(4).map((d, i) => [dname(d) + ' ' + dnum(d), ['9:00 am', '11:30 am', '1:00 pm', '3:30 pm'][i], i, 0]) }
    ];
    const sel = {}; let st = 0;
    root.insertAdjacentHTML('beforeend', `<div class="in"><div class="card" aria-live="polite"></div></div>`);
    const card = $(root, '.card');
    const price = () => (sel.size ? sel.size[3] : 0) + (sel.pkg ? sel.pkg[3] : 0);
    function draw() {
      if (st === 3) { card.innerHTML = `<div class="done"><div class="big">${dog(1)}</div><h4>See you soon!</h4><p class="sub">${sel.size[0]} pup · ${sel.pkg[0]} · ${sel.day[0]} at ${sel.day[1]}<br>Total ${'$' + price()}</p></div>`; card.querySelector('svg').style.width = '120px'; c.tryIt('Booking widget'); return; }
      const S = steps[st];
      card.innerHTML = `<div class="prog">${steps.map((_, i) => `<i class="${i <= st ? 'on' : ''}"></i>`).join('')}</div><h4>${S.h}</h4><p class="sub">${S.sub}</p><div class="opts" role="group" aria-label="${S.h}">${S.o.map((o, i) => `<button type="button" aria-pressed="${sel[S.k] === o}" data-i="${i}">${st === 0 ? dog(o[2]) : ''}<span>${o[0]}<small>${o[1]}</small></span></button>`).join('')}</div><div class="nav"><button type="button" class="back" ${st ? '' : 'hidden'}>Back</button><span class="tot">${price() ? 'Total <b>$' + price() + '</b>' : ''}</span><button type="button" class="next" ${sel[S.k] ? '' : 'disabled'}>${st === 2 ? 'Book it' : 'Next'}</button></div>`;
    }
    card.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const S = steps[st];
      if (b.dataset.i != null) { sel[S.k] = S.o[+b.dataset.i]; draw(); card.querySelector('.next').focus({ preventScroll: true }); }
      else if (b.classList.contains('next')) { st++; draw(); } else if (b.classList.contains('back')) { st--; draw(); } });
    draw();
  }
};

/* ================= PRODUCT CONFIGURATOR ================= */
const bottle = {
  id: 'bottle', biz: 'Summit Bottle Co.', fonts: 'Outfit:wght@300;500;800',
  css: `.w-bottle{background:#0e1726;color:#fff;font-family:Outfit,sans-serif}
.w-bottle .in{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:minmax(0,1fr) minmax(300px,420px);gap:4vw;padding:clamp(24px,4vw,60px);align-items:center}
.w-bottle .stagep{display:grid;place-items:center;height:100%;min-height:420px;cursor:grab;touch-action:pan-y}
.w-bottle .stagep svg{height:min(520px,70vh);width:auto;filter:drop-shadow(0 40px 40px rgba(0,0,0,.45));transition:transform .5s cubic-bezier(.2,.8,.2,1)}
.w-bottle h4{font:800 clamp(34px,3.6vw,56px)/1 Outfit;margin:0 0 6px;letter-spacing:-.03em}
.w-bottle .sub{opacity:.75;margin:0 0 20px}
.w-bottle .ctl{margin-bottom:18px}.w-bottle .ctl-l{display:block;font:500 12px Outfit;letter-spacing:.16em;text-transform:uppercase;opacity:.7;margin-bottom:8px}
.w-bottle .opts{display:flex;flex-wrap:wrap;gap:8px}
.w-bottle .opts button{padding:9px 14px;border-radius:999px;border:1px solid rgba(255,255,255,.3);background:transparent;color:#fff;font:500 14px Outfit;cursor:pointer}
.w-bottle .opts button[aria-pressed=true]{background:#fff;color:#0e1726}
.w-bottle .cols .opts button{width:38px;height:38px;padding:0;font-size:0;border:3px solid #0e1726;box-shadow:0 0 0 1px rgba(255,255,255,.35)}
.w-bottle .cols .opts button[aria-pressed=true]{box-shadow:0 0 0 2px #fff}
.w-bottle input.eng{width:100%;padding:12px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.3);background:rgba(255,255,255,.06);color:#fff;font:500 16px Outfit}
.w-bottle .tot{display:flex;justify-content:space-between;align-items:end;margin-top:8px;padding-top:16px;border-top:1px solid rgba(255,255,255,.15)}
.w-bottle .tot b{font:800 44px/1 Outfit}
.w-bottle .go{padding:14px 22px;border-radius:999px;border:0;background:#fff;color:#0e1726;font:800 15px Outfit;cursor:pointer}
@media(max-width:800px){.w-bottle .in{grid-template-columns:1fr}.w-bottle .stagep{min-height:320px}}`,
  mount(root, c) {
    const cv = c.canvas(root);
    const paint = () => { const { g, w, h } = cv; const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#0e1726'); gr.addColorStop(1, '#22344f'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      [[.62, '#1b2a42'], [.72, '#15223a'], [.82, '#0f1a2e']].forEach(([y, col], k) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 30) g.lineTo(x, h * y - Math.abs(Math.sin(x * .004 + k * 2)) * h * .16 - Math.sin(x * .017) * 12); g.lineTo(w, h); g.fill(); }); };
    new ResizeObserver(paint).observe(cv.c); paint();
    const COL = { Glacier: '#cfe3ea', Summit: '#e2553d', Pine: '#2f5d4e', Night: '#1b1e26', Sand: '#d8c3a0', Lilac: '#b8a6dd' };
    root.insertAdjacentHTML('beforeend', `<div class="in"><div class="stagep" aria-hidden="true"><svg viewBox="0 0 200 520"><defs><linearGradient id="bsh" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".35"/><stop class="hl" offset=".3" stop-color="#fff" stop-opacity=".35"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient></defs><g class="bt"></g></svg></div><div><h4>Make it yours.</h4><p class="sub">Color, size and a name engraved on the side. Drag the bottle to turn it.</p><div class="ctrls"></div><label class="ctl" style="display:block"><span class="ctl-l">Engraving</span><input class="eng" maxlength="14" placeholder="Up to 14 letters" value="TRAIL MIX"></label><div class="tot"><div><small style="opacity:.7">Your bottle</small><br><b class="p">$0</b></div><button class="go" type="button">Add to cart</button></div></div></div>`);
    const ctr = $(root, '.ctrls');
    const col = c.chips({ label: 'Color', options: Object.keys(COL).map(k => [k, k]), value: 'Summit', cls: 'cols' });
    col.el.querySelectorAll('button').forEach(b => { b.style.background = COL[b.dataset.v]; b.setAttribute('aria-label', b.dataset.v); });
    const size = c.chips({ label: 'Size', options: [['20', '20 oz'], ['32', '32 oz'], ['40', '40 oz']], value: '32' });
    const lid = c.chips({ label: 'Lid', options: [['straw', 'Straw'], ['chug', 'Chug'], ['cap', 'Loop cap']], value: 'chug' });
    [col, size, lid].forEach(x => { ctr.append(x.el); x.on(calc); });
    const eng = $(root, '.eng'); eng.addEventListener('input', calc);
    $(root, '.go').addEventListener('click', () => c.tryIt('Product configurator'));
    const svg = $(root, '.stagep svg'), hl = $(root, '.hl'); let rot = .3;
    const sp = $(root, '.stagep'); let dragging = false, sx = 0;
    sp.addEventListener('pointerdown', e => { dragging = true; sx = e.clientX; sp.setPointerCapture(e.pointerId); });
    sp.addEventListener('pointermove', e => { if (!dragging) return; rot = Math.max(.08, Math.min(.6, rot + (e.clientX - sx) / 600)); sx = e.clientX; hl.setAttribute('offset', rot); });
    sp.addEventListener('pointerup', () => dragging = false);
    function calc() { const s = +size.get(), H = { 20: 300, 32: 380, 40: 440 }[s], top = 500 - H, fill = COL[col.get()], txt = c.esc(eng.value.toUpperCase());
      const cap = lid.get() === 'straw' ? `<rect x="92" y="${top - 70}" width="16" height="60" rx="6" fill="#222"/><rect x="62" y="${top - 26}" width="76" height="30" rx="10" fill="#222"/>` : lid.get() === 'cap' ? `<rect x="66" y="${top - 30}" width="68" height="34" rx="12" fill="#222"/><path d="M80 ${top - 30}q20 -34 40 0" fill="none" stroke="#222" stroke-width="8"/>` : `<rect x="64" y="${top - 30}" width="72" height="34" rx="8" fill="#222"/><rect x="88" y="${top - 46}" width="24" height="18" rx="4" fill="#222"/>`;
      $(root, '.bt').innerHTML = `${cap}<path d="M60 ${top + 4}h80c8 0 14 10 14 24v${H - 34}c0 12-8 18-20 18H66c-12 0-20-6-20-18V${top + 28}c0-14 6-24 14-24z" fill="${fill}"/><path d="M60 ${top + 4}h80c8 0 14 10 14 24v${H - 34}c0 12-8 18-20 18H66c-12 0-20-6-20-18V${top + 28}c0-14 6-24 14-24z" fill="url(#bsh)"/><text x="100" y="${top + H * .55}" text-anchor="middle" font-family="Outfit" font-weight="800" font-size="${txt.length > 9 ? 13 : 17}" letter-spacing="2" fill="rgba(255,255,255,.75)" transform="rotate(-90 100 ${top + H * .55})">${txt}</text>`;
      const p = { 20: 34, 32: 42, 40: 48 }[s] + (eng.value.trim() ? 8 : 0) + (lid.get() === 'straw' ? 4 : 0); c.tween($(root, '.p'), p, v => '$' + Math.round(v)); }
    calc();
  }
};

const candle = {
  id: 'candle', biz: 'Wick & Ember', fonts: 'Cormorant:ital,wght@0,500;1,500;1,600|Inter:wght@400;500',
  css: `.w-candle{background:#141110;color:#f1e7d8;font-family:Inter,sans-serif}
.w-candle .in{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:minmax(300px,420px) minmax(0,1fr);gap:4vw;padding:clamp(24px,4vw,60px);align-items:center}
.w-candle .jarw{position:relative;display:grid;place-items:center;min-height:440px}
.w-candle .jarw svg{width:min(320px,70vw);height:auto;position:relative;z-index:1}
.w-candle h4{font:italic 500 clamp(40px,4.6vw,74px)/.95 Cormorant,serif;margin:0 0 10px}
.w-candle .sub{color:#b9ab97;margin:0 0 22px}
.w-candle .ctl{margin-bottom:18px}.w-candle .ctl-l{display:block;font:500 11px Inter;letter-spacing:.24em;text-transform:uppercase;color:#c99a5b;margin-bottom:10px}
.w-candle .opts{display:flex;flex-wrap:wrap;gap:8px}
.w-candle .opts button{padding:9px 15px;border:1px solid rgba(241,231,216,.25);background:transparent;color:#f1e7d8;font:italic 500 18px Cormorant;cursor:pointer;border-radius:999px}
.w-candle .opts button[aria-pressed=true]{background:#f1e7d8;color:#141110}
.w-candle .wax .opts button{width:36px;height:36px;padding:0;font-size:0;border:2px solid #141110;box-shadow:0 0 0 1px rgba(241,231,216,.3)}
.w-candle .wax .opts button[aria-pressed=true]{box-shadow:0 0 0 2px #c99a5b}
.w-candle .tot{display:flex;align-items:end;justify-content:space-between;border-top:1px solid rgba(241,231,216,.15);padding-top:16px}
.w-candle .tot b{font:500 48px/1 Cormorant}
.w-candle .go{padding:14px 22px;border:1px solid #c99a5b;background:transparent;color:#c99a5b;font:500 12px Inter;letter-spacing:.24em;text-transform:uppercase;cursor:pointer}
.w-candle .go:hover{background:#c99a5b;color:#141110}
@media(max-width:800px){.w-candle .in{grid-template-columns:1fr}}`,
  mount(root, c) {
    const cv = c.canvas(root);
    const WAX = { Bone: '#efe4d0', Blush: '#e8c3b9', Sage: '#b9c4a8', Smoke: '#8e8a86', Amber: '#d49a52' };
    root.insertAdjacentHTML('beforeend', `<div class="in"><div class="jarw" aria-hidden="true"><svg viewBox="0 0 200 260"><g class="jar"></g></svg></div><div><h4>Pour your own<br>evening.</h4><p class="sub">Choose the wax, the vessel and up to three notes. The label writes itself.</p><div class="ctrls"></div><div class="tot"><div><small style="color:#b9ab97">Hand poured</small><br><b class="p">$0</b></div><button class="go" type="button">Reserve this pour</button></div></div></div>`);
    const ctr = $(root, '.ctrls');
    const wax = c.chips({ label: 'Wax', options: Object.keys(WAX).map(k => [k, k]), value: 'Bone', cls: 'wax' });
    wax.el.querySelectorAll('button').forEach(b => { b.style.background = WAX[b.dataset.v]; b.setAttribute('aria-label', b.dataset.v); });
    const vessel = c.chips({ label: 'Vessel', options: [['tumbler', 'Amber tumbler'], ['stone', 'Stoneware'], ['tin', 'Travel tin']], value: 'tumbler' });
    const notes = c.chips({ label: 'Notes (pick up to 3)', options: [['Cedar', 'Cedar'], ['Fig', 'Fig'], ['Smoke', 'Smoke'], ['Neroli', 'Neroli'], ['Tobacco', 'Tobacco'], ['Sea salt', 'Sea salt']], value: ['Fig', 'Cedar'], multi: true });
    [wax, vessel, notes].forEach(x => { ctr.append(x.el); x.on(calc); });
    $(root, '.go').addEventListener('click', () => c.tryIt('Product configurator'));
    let flameY = 70;
    function calc() { let n = notes.get(); if (n.length > 3) { const last = n[n.length - 1]; notes.el.querySelectorAll('button[aria-pressed=true]').forEach(b => { if (b.dataset.v !== last && notes.get().length > 3) b.click(); }); n = notes.get(); }
      const v = vessel.get(), wc = WAX[wax.get()];
      const body = v === 'tin' ? `<rect x="40" y="150" width="120" height="70" rx="10" fill="#9aa0a6"/><rect x="46" y="150" width="108" height="16" fill="${wc}"/><rect x="40" y="185" width="120" height="26" fill="#f1e7d8"/>` :
        v === 'stone' ? `<path d="M48 90h104l-6 140q-2 12-14 12H68q-12 0-14-12z" fill="#d6cfc4"/><ellipse cx="100" cy="92" rx="52" ry="8" fill="${wc}"/><rect x="58" y="160" width="84" height="40" fill="#f1e7d8"/>` :
        `<path d="M52 80h96v150q0 12-12 12H64q-12 0-12-12z" fill="#7a3f12" fill-opacity=".85"/><rect x="56" y="100" width="88" height="128" fill="${wc}" fill-opacity=".8"/><rect x="58" y="150" width="84" height="44" fill="#f1e7d8"/>`;
      flameY = v === 'tin' ? 130 : v === 'stone' ? 70 : 82;
      const label = v === 'tin' ? 205 : v === 'stone' ? 178 : 170;
      $(root, '.jar').innerHTML = `${body}<line x1="100" y1="${flameY + 22}" x2="100" y2="${flameY + 8}" stroke="#2a201a" stroke-width="2"/><text x="100" y="${label - 6}" text-anchor="middle" font-family="Cormorant" font-style="italic" font-size="13" fill="#3a2a1c">Wick &amp; Ember</text><text x="100" y="${label + 9}" text-anchor="middle" font-family="Inter" font-size="7.5" letter-spacing="1.5" fill="#6a5a48">${c.esc(n.join(' · ').toUpperCase() || 'UNSCENTED')}</text>`;
      c.tween($(root, '.p'), { tumbler: 38, stone: 46, tin: 22 }[v] + n.length * 3, v2 => '$' + Math.round(v2)); }
    c.loop(t => { const { g, w, h } = cv; g.clearRect(0, 0, w, h); const svgEl = $(root, '.jarw svg'); const r = svgEl.getBoundingClientRect(), rr = cv.c.getBoundingClientRect(); const sc = r.width / 200;
      const x = r.left - rr.left + 100 * sc, y = r.top - rr.top + (flameY + 6) * sc, fl = 1 + Math.sin(t * 13) * .05 + Math.sin(t * 7.3) * .07;
      const glow = g.createRadialGradient(x, y, 0, x, y, 260 * fl); glow.addColorStop(0, 'rgba(255,170,80,.38)'); glow.addColorStop(.4, 'rgba(255,130,50,.12)'); glow.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = glow; g.fillRect(0, 0, w, h);
      g.save(); g.translate(x + Math.sin(t * 5) * 1.2, y); g.scale(sc, sc * fl); const fg = g.createRadialGradient(0, -10, 1, 0, -8, 18); fg.addColorStop(0, '#fffbe6'); fg.addColorStop(.4, '#ffd27a'); fg.addColorStop(1, 'rgba(255,120,40,0)');
      g.fillStyle = fg; g.beginPath(); g.moveTo(0, -34); g.bezierCurveTo(9, -18, 9, -2, 0, 4); g.bezierCurveTo(-9, -2, -9, -18, 0, -34); g.fill(); g.restore(); });
    calc();
  }
};

const planter = {
  id: 'planter', biz: 'Terra Pots', fonts: 'Young Serif|Figtree:wght@400;600;800',
  css: `.w-planter{background:#e7cdb4;color:#3d2416;font-family:Figtree,sans-serif}
.w-planter .in{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:minmax(0,1fr) minmax(300px,420px);gap:4vw;padding:clamp(24px,4vw,60px);align-items:end}
.w-planter .potw{display:grid;place-items:end center;min-height:440px}
.w-planter .potw svg{width:min(380px,80vw);height:auto}
.w-planter h4{font:400 clamp(40px,4.6vw,72px)/.95 'Young Serif',serif;margin:0 0 10px}
.w-planter .sub{margin:0 0 20px}
.w-planter .card{background:#f6ebdf;border-radius:200px 200px 18px 18px;padding:70px 26px 26px;box-shadow:0 20px 40px rgba(61,36,22,.15)}
.w-planter .ctl{margin-bottom:16px}.w-planter .ctl-l{display:block;font:800 11px Figtree;letter-spacing:.16em;text-transform:uppercase;color:#a0522d;margin-bottom:8px}
.w-planter .opts{display:flex;flex-wrap:wrap;gap:6px}
.w-planter .opts button{padding:8px 13px;border-radius:999px;border:1.5px solid #c9a789;background:transparent;color:#3d2416;font:600 14px Figtree;cursor:pointer}
.w-planter .opts button[aria-pressed=true]{background:#3d2416;color:#f6ebdf;border-color:#3d2416}
.w-planter .gl .opts button{width:34px;height:34px;padding:0;font-size:0}
.w-planter .gl .opts button[aria-pressed=true]{box-shadow:0 0 0 3px #f6ebdf,0 0 0 5px #3d2416}
.w-planter .tot{display:flex;justify-content:space-between;align-items:end;border-top:1.5px dashed #c9a789;padding-top:14px}
.w-planter .tot b{font:400 44px/1 'Young Serif'}
.w-planter .go{padding:13px 20px;border-radius:999px;border:0;background:#a0522d;color:#fff;font:800 14px Figtree;cursor:pointer}
@media(max-width:800px){.w-planter .in{grid-template-columns:1fr}.w-planter .potw{min-height:300px}}`,
  mount(root, c) {
    const GL = { Raw: '#c46a3c', Cream: '#efe4d2', Sage: '#9fae8e', Ink: '#2e3440', Rust: '#9a3d1c', Sky: '#a7c4d4' };
    root.insertAdjacentHTML('beforeend', `<div class="in"><div class="potw" aria-hidden="true"><svg viewBox="0 0 300 400"><g class="pl"></g><g class="pot"></g></svg></div><div class="card"><h4>Grow something.</h4><p class="sub">Pick a pot, a glaze and what lives in it.</p><div class="ctrls"></div><div class="tot"><div><small>Pot and plant</small><br><b class="p">$0</b></div><button class="go" type="button">Add to basket</button></div></div></div>`);
    const ctr = $(root, '.ctrls');
    const size = c.chips({ label: 'Size', options: [['s', '6 inch'], ['m', '10 inch'], ['l', '14 inch']], value: 'm' });
    const gl = c.chips({ label: 'Glaze', options: Object.keys(GL).map(k => [k, k]), value: 'Raw', cls: 'gl' });
    gl.el.querySelectorAll('button').forEach(b => { b.style.background = GL[b.dataset.v]; b.setAttribute('aria-label', b.dataset.v); });
    const plant = c.chips({ label: 'Plant', options: [['snake', 'Snake plant'], ['monstera', 'Monstera'], ['olive', 'Olive tree'], ['none', 'Just the pot']], value: 'monstera' });
    [size, gl, plant].forEach(x => { ctr.append(x.el); x.on(calc); });
    $(root, '.go').addEventListener('click', () => c.tryIt('Product configurator'));
    function calc() { const s = size.get(), k = { s: .62, m: .82, l: 1 }[s], w = 200 * k, h = 160 * k, x = 150 - w / 2, y = 390 - h, col = GL[gl.get()], p = plant.get();
      $(root, '.pot').innerHTML = `<path d="M${x} ${y}h${w}l-${w * .1} ${h}h-${w * .8}z" fill="${col}"/><rect x="${x - 8}" y="${y - 16 * k}" width="${w + 16}" height="${22 * k}" rx="4" fill="${col}"/><rect x="${x - 8}" y="${y - 16 * k}" width="${w + 16}" height="${22 * k}" rx="4" fill="#000" fill-opacity=".08"/><path d="M${x + w * .2} ${y + 10}l${w * .06} ${h - 20}" stroke="#fff" stroke-opacity=".18" stroke-width="10"/>`;
      let leaves = ''; const top = y - 16 * k;
      if (p === 'snake') for (let i = 0; i < 7; i++) { const lx = 150 + (i - 3) * 14 * k, lh = (140 + (i * 37 % 60)) * k; leaves += `<path d="M${lx - 8} ${top}q${(i - 3) * 4} -${lh / 2} ${(i - 3) * 6 + 8} -${lh}q${6 - (i - 3) * 2} ${lh / 2} 8 ${lh}z" fill="${i % 2 ? '#3f6b3a' : '#5c8a4c'}" style="transform-origin:${lx}px ${top}px;animation:plG .6s ${i * .05}s both"/>`; }
      else if (p === 'monstera') for (let i = 0; i < 6; i++) { const a = -150 + i * 24, r = (120 + i % 2 * 30) * k, ex = 150 + Math.cos(a * Math.PI / 180) * r, ey = top + Math.sin(a * Math.PI / 180) * r; leaves += `<g style="animation:plG .6s ${i * .06}s both;transform-origin:150px ${top}px"><path d="M150 ${top}Q${(150 + ex) / 2} ${ey + 30} ${ex} ${ey}" stroke="#3f6b3a" stroke-width="4" fill="none"/><ellipse cx="${ex}" cy="${ey}" rx="${42 * k}" ry="${30 * k}" fill="#3f7a45" transform="rotate(${a + 90} ${ex} ${ey})"/><path d="M${ex - 20 * k} ${ey}h${40 * k}" stroke="#e7cdb4" stroke-width="3" transform="rotate(${a + 90} ${ex} ${ey})"/></g>`; }
      else if (p === 'olive') { leaves += `<path d="M150 ${top}v-${170 * k}" stroke="#6b4f3a" stroke-width="${8 * k}"/>`; for (let i = 0; i < 26; i++) { const lx = 150 + Math.sin(i * 2.4) * 70 * k, ly = top - 150 * k - Math.cos(i * 1.7) * 50 * k; leaves += `<ellipse cx="${lx}" cy="${ly}" rx="${14 * k}" ry="${5 * k}" fill="${i % 3 ? '#8a9a6a' : '#a3b386'}" transform="rotate(${i * 37} ${lx} ${ly})" style="animation:plG .5s ${i * .02}s both;transform-origin:${lx}px ${ly}px"/>`; } }
      $(root, '.pl').innerHTML = leaves;
      c.tween($(root, '.p'), { s: 28, m: 48, l: 78 }[s] + { snake: 24, monstera: 38, olive: 64, none: 0 }[p] + (gl.get() === 'Raw' ? 0 : 8), v => '$' + Math.round(v)); }
    if (!document.getElementById('plk')) document.head.insertAdjacentHTML('beforeend', '<style id="plk">@keyframes plG{from{transform:scale(.2);opacity:0}}</style>');
    calc();
  }
};

/* ================= SEO FOUNDATIONS ================= */
const FIX = [['titles', 'Page titles and descriptions written for real searches'], ['schema', 'Business details marked up for Google and AI answers'], ['speed', 'Pages load in under 2 seconds on a phone'], ['reviews', 'Reviews and service area shown on every page'], ['content', 'A page for each service people search for']];
function seoBase(c, root, onChange) { const box = c.el('div', 'fixes'); box.innerHTML = FIX.map(([k, t], i) => `<label class="fx"><input type="checkbox" data-k="${k}" ${i < 1 ? 'checked' : ''}><i aria-hidden="true"></i><span>${t}</span></label>`).join(''); box.addEventListener('change', () => onChange([...box.querySelectorAll('input:checked')].length)); return box; }

const coffee = {
  id: 'coffee', biz: 'Third Wave Roasters', fonts: 'IBM Plex Sans:wght@400;600|Fraunces:opsz,wght@9..144,700',
  css: `.w-coffee{background:#2a1a12;color:#f5ebe0;font-family:'IBM Plex Sans',sans-serif}
.w-coffee .in{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:minmax(0,.9fr) minmax(0,1.1fr);gap:4vw;padding:clamp(24px,4vw,60px);align-items:center}
.w-coffee h4{font:700 clamp(36px,4.2vw,66px)/.98 Fraunces,serif;margin:0 0 14px}
.w-coffee .fx{display:flex;gap:12px;align-items:flex-start;padding:10px 0;border-bottom:1px solid rgba(245,235,224,.14);cursor:pointer;font-size:15px}
.w-coffee .fx input{width:20px;height:20px;accent-color:#d99a5b;margin-top:2px;flex:none}.w-coffee .fx i{display:none}
.w-coffee .serp{background:#fff;color:#202124;border-radius:16px;padding:18px 20px;box-shadow:0 40px 80px rgba(0,0,0,.45);font-family:Arial,sans-serif}
.w-coffee .q{display:flex;align-items:center;gap:10px;border:1px solid #dfe1e5;border-radius:24px;padding:10px 16px;margin-bottom:14px;font-size:15px}
.w-coffee .q::before{content:"";width:14px;height:14px;border:2px solid #9aa0a6;border-radius:50%}
.w-coffee .res{position:relative;height:392px}
.w-coffee .r{position:absolute;left:0;right:0;padding:8px 10px;border-radius:10px;transition:transform .7s cubic-bezier(.2,.8,.2,1),background .4s}
.w-coffee .r small{color:#4d5156;font-size:12px}.w-coffee .r b{display:block;color:#1a0dab;font-weight:400;font-size:17px;margin:2px 0}.w-coffee .r p{margin:0;font-size:13px;color:#4d5156}
.w-coffee .r.me{background:#fff4e5;box-shadow:inset 3px 0 0 #d99a5b}
.w-coffee .rank{display:flex;align-items:baseline;gap:10px;margin-top:18px}.w-coffee .rank b{font:700 56px/1 Fraunces;color:#d99a5b}
.w-coffee .go{margin-top:14px;padding:13px 20px;border-radius:999px;border:0;background:#d99a5b;color:#2a1a12;font:600 15px 'IBM Plex Sans';cursor:pointer}
@media(max-width:800px){.w-coffee .in{grid-template-columns:1fr}}`,
  mount(root, c) {
    const cv = c.canvas(root);
    c.loop(t => { const { g, w, h } = cv; g.clearRect(0, 0, w, h); g.strokeStyle = 'rgba(245,235,224,.08)'; g.lineWidth = 18; g.lineCap = 'round'; for (let i = 0; i < 6; i++) { g.beginPath(); const x0 = w * (.1 + i * .16); for (let y = h; y > 0; y -= 12) g.lineTo(x0 + Math.sin(y * .012 + t * .8 + i) * 30, y); g.stroke(); } });
    const others = [['beanandbarrel.com', 'Bean & Barrel Coffee | Cafe', 'Espresso drinks and pastries downtown.'], ['localgrounds.co', 'Local Grounds - Coffee Shop', 'Order online for pickup.'], ['yelp.com', 'Top 10 Best Coffee Roasters Near Me', 'Updated December 2026.'], ['maplecup.com', 'Maple Cup Cafe', 'Breakfast, lunch and coffee.'], ['brewhaus.com', 'Brew Haus Coffee Co.', 'Single origin beans shipped weekly.']];
    root.insertAdjacentHTML('beforeend', `<div class="in"><div><h4>Be the first roaster they find.</h4><p>Tick off the fixes and watch where you land for <b>"coffee roaster near me"</b>.</p><div class="fxw"></div><div class="rank"><b class="pos">#6</b><span class="mute">on page one</span></div><button class="go" type="button">Audit my site free</button></div><div class="serp" aria-live="polite"><div class="q">coffee roaster near me</div><div class="res">${others.map(o => `<div class="r"><small>${o[0]}</small><b>${o[1]}</b><p>${o[2]}</p></div>`).join('')}<div class="r me"><small>thirdwaveroasters.com</small><b>Third Wave Roasters | Fresh-Roasted Coffee, Shipped or Picked Up</b><p>★★★★★ 4.9 (212) · Roasted Tuesday and Friday · Order beans online.</p></div></div></div></div>`);
    $(root, '.fxw').append(seoBase(c, root, place));
    $(root, '.go').addEventListener('click', () => c.tryIt('SEO foundations'));
    function place(n) { const pos = 5 - Math.min(5, n) + (n ? 0 : 0); const rs = [...root.querySelectorAll('.r')], me = rs.pop(); let k = 0;
      rs.forEach((r, i) => { const slot = i < pos ? i : i + 1; r.style.transform = `translateY(${slot * 64}px)`; }); me.style.transform = `translateY(${pos * 64}px)`; $(root, '.pos').textContent = '#' + (pos + 1); }
    place(1);
  }
};

const dental = {
  id: 'dental', biz: 'Brightside Dental', fonts: 'Nunito:wght@400;700;900',
  css: `.w-dental{background:#eefaf8;color:#0b3b3a;font-family:Nunito,sans-serif}
.w-dental .in{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,.9fr);gap:3vw;padding:clamp(24px,4vw,60px);align-items:center}
.w-dental .map{position:relative;aspect-ratio:4/3;border-radius:22px;overflow:hidden;background:#e6efe9;box-shadow:0 30px 60px rgba(11,59,58,.16)}
.w-dental .map svg{position:absolute;inset:0;width:100%;height:100%}
.w-dental .pin{transition:transform .6s cubic-bezier(.2,.8,.2,1)}
.w-dental .pack{position:absolute;left:12px;right:12px;bottom:12px;background:#fff;border-radius:16px;padding:10px 14px;box-shadow:0 8px 20px rgba(0,0,0,.1)}
.w-dental .pack div{display:flex;justify-content:space-between;padding:6px 0;font-size:14px;border-bottom:1px solid #eef2f1}.w-dental .pack div:last-child{border:0}
.w-dental .pack .me{font-weight:900;color:#0d7f78}
.w-dental h4{font:900 clamp(32px,3.6vw,54px)/1 Nunito;margin:0 0 12px;letter-spacing:-.02em}
.w-dental .fx{display:flex;gap:12px;align-items:flex-start;padding:11px 14px;margin-bottom:8px;background:#fff;border-radius:14px;cursor:pointer;font-size:14.5px;box-shadow:0 2px 0 #d6ecea}
.w-dental .fx input{width:20px;height:20px;accent-color:#0d7f78;flex:none;margin-top:1px}.w-dental .fx i{display:none}
.w-dental .stars{font:900 22px Nunito;color:#f5a623;margin-top:10px}
.w-dental .go{margin-top:14px;padding:14px 22px;border-radius:14px;border:0;background:#0d7f78;color:#fff;font:900 15px Nunito;cursor:pointer}
@media(max-width:800px){.w-dental .in{grid-template-columns:1fr}}`,
  mount(root, c) {
    const pins = [[22, 30], [64, 22], [78, 54], [40, 60], [55, 40]];
    root.insertAdjacentHTML('beforeend', `<div class="in"><div class="map" aria-hidden="true"><svg viewBox="0 0 100 75" preserveAspectRatio="none"><path d="M0 20 Q30 26 50 18 T100 24" stroke="#fff" stroke-width="3" fill="none"/><path d="M30 0 Q34 40 26 75" stroke="#fff" stroke-width="2.5" fill="none"/><path d="M70 0 Q64 30 76 75" stroke="#fff" stroke-width="2" fill="none"/><path d="M0 52 Q40 46 100 58" stroke="#fde9b0" stroke-width="3" fill="none"/><rect x="5" y="36" width="14" height="10" rx="2" fill="#cfe8d6"/><rect x="82" y="8" width="12" height="9" rx="2" fill="#cfe8d6"/>${pins.map(([x, y], i) => `<g class="pin" data-i="${i}" style="transform-origin:${x}px ${y}px"><path d="M${x} ${y}c-3-4-5-6-5-9a5 5 0 0 1 10 0c0 3-2 5-5 9z" fill="${i === 4 ? '#0d7f78' : '#b9c6c4'}"/><circle cx="${x}" cy="${y - 9}" r="2" fill="#fff"/></g>`).join('')}</svg><div class="pack"></div></div><div><h4>Top of the map, top of mind.</h4><p>Patients pick from the first three. Each fix moves Brightside up the local pack.</p><div class="fxw"></div><div class="stars">★★★★★ <span style="color:#0b3b3a;font-size:15px">4.9 · 318 reviews</span></div><button class="go" type="button">Get my local audit</button></div></div>`);
    $(root, '.fxw').append(seoBase(c, root, place));
    $(root, '.go').addEventListener('click', () => c.tryIt('SEO foundations'));
    function place(n) { const rank = Math.max(1, 6 - n), list = ['Smile Studio', 'Downtown Dental Group', 'Family Dental Care', 'Parkview Dentistry', 'Gentle Touch Dental'];
      const rows = list.slice(0, 2); rows.splice(Math.min(rank - 1, 2), 0, 'Brightside Dental');
      $(root, '.pack').innerHTML = rows.slice(0, 3).map((r, i) => `<div class="${r === 'Brightside Dental' ? 'me' : ''}"><span>${i + 1}. ${r}</span><span>${r === 'Brightside Dental' ? '4.9 ★' : (4.1 + i * .2).toFixed(1) + ' ★'}</span></div>`).join('') + (rank > 3 ? `<div><span style="color:#888">Brightside Dental is #${rank}, below the fold</span></div>` : '');
      const me = root.querySelector('.pin[data-i="4"]'); me.style.transform = `scale(${1 + (5 - rank) * .22})`; }
    place(1);
  }
};

const auto = {
  id: 'auto', biz: 'Torque Auto Repair', fonts: 'Chakra Petch:wght@500;700|Inter:wght@400;600',
  css: `.w-auto{background:#121314;color:#e8e6e1;font-family:Inter,sans-serif}
.w-auto .in{position:relative;z-index:1;width:100%;display:grid;grid-template-columns:minmax(300px,440px) minmax(0,1fr);gap:4vw;padding:clamp(24px,4vw,60px);align-items:center}
.w-auto .gauge{position:relative}.w-auto .gauge svg{width:100%;height:auto}
.w-auto .gauge .rd{position:absolute;left:0;right:0;bottom:12%;text-align:center}.w-auto .gauge .rd b{font:700 64px/1 'Chakra Petch';color:#ffcf33}.w-auto .gauge .rd small{display:block;font:500 12px 'Chakra Petch';letter-spacing:.24em;color:#9a978f}
.w-auto h4{font:700 clamp(34px,3.8vw,58px)/1 'Chakra Petch';margin:0 0 14px;text-transform:uppercase}
.w-auto h4 em{font-style:normal;color:#ffcf33}
.w-auto .fx{display:grid;grid-template-columns:auto auto 1fr;gap:12px;align-items:center;padding:10px 12px;margin-bottom:6px;border:1px solid #2c2e30;background:#18191b;cursor:pointer;font-size:14.5px}
.w-auto .fx input{width:18px;height:18px;accent-color:#ffcf33}
.w-auto .fx i{font:700 12px 'Chakra Petch';font-style:normal;padding:3px 7px;background:#c43c2c;color:#fff}
.w-auto .fx:has(input:checked) i{background:#2f8f4e}
.w-auto .go{margin-top:12px;padding:14px 22px;border:0;background:#ffcf33;color:#121314;font:700 15px 'Chakra Petch';letter-spacing:.06em;text-transform:uppercase;cursor:pointer}
@media(max-width:800px){.w-auto .in{grid-template-columns:1fr}}`,
  mount(root, c) {
    const cv = c.canvas(root);
    const paint = () => { const { g, w, h } = cv; g.fillStyle = '#121314'; g.fillRect(0, 0, w, h); g.strokeStyle = 'rgba(255,255,255,.035)'; for (let x = -h; x < w; x += 26) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + h, h); g.stroke(); } const gr = g.createRadialGradient(w * .25, h * .5, 0, w * .25, h * .5, w * .5); gr.addColorStop(0, 'rgba(255,207,51,.1)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); };
    new ResizeObserver(paint).observe(cv.c); paint();
    root.insertAdjacentHTML('beforeend', `<div class="in"><div class="gauge" aria-hidden="true"><svg viewBox="0 0 300 210"><path d="M30 190A120 120 0 0 1 270 190" fill="none" stroke="#2c2e30" stroke-width="22"/><path class="arc" d="M30 190A120 120 0 0 1 270 190" fill="none" stroke="url(#ag)" stroke-width="22" stroke-dasharray="0 400"/><defs><linearGradient id="ag"><stop offset="0" stop-color="#c43c2c"/><stop offset=".5" stop-color="#ffcf33"/><stop offset="1" stop-color="#2f8f4e"/></linearGradient></defs>${Array.from({ length: 11 }, (_, i) => { const a = Math.PI * (1 - i / 10); return `<line x1="${150 + Math.cos(a) * 100}" y1="${190 - Math.sin(a) * 100}" x2="${150 + Math.cos(a) * 88}" y2="${190 - Math.sin(a) * 88}" stroke="#555" stroke-width="2"/>`; }).join('')}<g class="nd" style="transform-origin:150px 190px;transition:transform .9s cubic-bezier(.3,1.6,.5,1)"><line x1="150" y1="190" x2="150" y2="92" stroke="#ffcf33" stroke-width="5" stroke-linecap="round"/><circle cx="150" cy="190" r="12" fill="#ffcf33"/></g></svg><div class="rd"><b class="sc">0</b><small>SEARCH VISIBILITY</small></div></div><div><h4>Run a <em>diagnostic</em> on your website.</h4><p>Five codes are dragging Torque down in "auto repair near me". Clear them.</p><div class="fxw"></div><button class="go" type="button">Scan my site</button></div></div>`);
    const box = seoBase(c, root, read); box.querySelectorAll('.fx').forEach((l, i) => l.querySelector('i').textContent = 'P0' + (420 + i * 7)); $(root, '.fxw').append(box);
    $(root, '.go').addEventListener('click', () => c.tryIt('SEO foundations'));
    function read(n) { const s = 22 + n * 15 + (n === 5 ? 3 : 0); $(root, '.nd').style.transform = `rotate(${-90 + s * 1.8}deg)`; $(root, '.arc').setAttribute('stroke-dasharray', `${s / 100 * 377} 400`); c.tween($(root, '.sc'), s, v => Math.round(v)); }
    read(1);
  }
};

export const B = { clean, barber, groom, bottle, candle, planter, coffee, dental, auto };
