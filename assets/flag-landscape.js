// Flagship: Website reskin × Greenline Landscapes. The 2016 stock Bootstrap template (hero carousel, stock-photo
// tiles, generic circle icons) against its rebuild: a calm, architectural site where a 3D garden plot, cut out of the
// ground like a soil sample, grows through spring, summer, fall and winter as you scroll or scrub.
import { reskin, hasGL, stage3d, rnd } from './reskin-rig.js';
const $ = (r, s) => r.querySelector(s), $$ = (r, s) => [...r.querySelectorAll(s)];
const LG_landscape = /*logo:landscape*/'<svg viewBox="0 0 178.8 42" role="img" aria-label="Greenline Landscapes"><g fill="none" stroke="#b6e36b" stroke-width="2.4" stroke-linecap="round"><path d="M2 38A16 16 0 0 1 34 38"/><path d="M8.5 38A9.5 9.5 0 0 1 27.5 38"/><path d="M14.5 38A3.5 3.5 0 0 1 21.5 38"/></g><path d="M50.5 35.7q-2.7 0-4.5-.4q-1.7-.4-2.5-1.2q-.8-.8-.8-2q0-1.4 1.1-2.3q1.1-.9 3.3-1.1v-.6q-1.7 0-2.6-.4q-.9-.3-.9-1.2q0-.9.9-1.6q.9-.7 3-1.1v-.7q-1.9-.1-3-1.2q-1.1-1.1-1.1-2.9q0-1.6.8-2.8q.9-1.3 2.6-2q1.8-.8 4.4-.8h8.5v3.8l-5.2-.7v.7q2 .3 2.9 1q.8.6.8 1.8q0 1.2-.8 2.2q-.9.9-2.4 1.5q-1.6.5-3.7.5q-.4 0-.8 0q-.5 0-1.7-.2q-.5.5-.8.8q-.2.3-.2.5q0 .2.1.3q.2.2.5.2q.3 0 .6 0h5q.6 0 1.6.1q1 .1 2 .5q1 .4 1.7 1.3q.7.9.7 2.6q0 1.8-1 3q-1 1.3-3.1 1.8q-2.1.6-5.4.6m.7-3.9q1.8 0 2.8-.2q1-.2 1.3-.6q.4-.4.4-1q0-.6-.2-.9q-.2-.3-.5-.4q-.4-.2-.7-.2q-.4 0-.6 0h-4q-1.2 0-1.7.5q-.6.6-.6 1.3q0 .6.4.9q.4.3 1.2.4q.8.2 2.2.2m-.2-10q1.3 0 2-.8q.6-.7.6-1.8q0-1.1-.7-1.9q-.6-.8-1.9-.8q-1.3 0-2 .8q-.7.8-.7 1.9q0 .8.3 1.3q.3.6.9.9q.6.4 1.5.4m15.5 8.2h-5v-16.4h4.1l.1 5.6h.6q.2-2.2.8-3.5q.6-1.3 1.8-1.9q1.1-.5 2.8-.5q.2 0 .5 0q.3 0 .7.1l-.1 5.3q-.5-.3-1.1-.3q-.6-.1-1-.1q-1.2 0-2.1.4q-.9.5-1.4 1.5q-.5.9-.7 2.4v7.4m15.4.4q-2.1 0-3.7-.5q-1.6-.6-2.7-1.6q-1.2-1.1-1.8-2.6q-.5-1.6-.5-3.6q0-1.9.5-3.6q.6-1.6 1.7-2.8q1-1.2 2.6-1.9q1.6-.6 3.5-.6q2 0 3.5.6q1.5.7 2.5 1.9q1 1.2 1.4 3q.5 1.8.3 4.1l-11.2.1q.1 1.9 1 2.8q1.1 1.2 2.8 1.2q.9 0 1.4-.3q.6-.2.9-.6q.4-.3.6-.7q.2-.5.3-.9l4.4 1q-.3 1.1-.8 2q-.6 1-1.5 1.6q-.9.7-2.2 1.1q-1.3.3-3 .3m-3.8-10.1l6.6-.1q0-.7-.3-1.3q-.4-1-1.1-1.4q-.8-.5-1.7-.5q-1.1 0-1.9.6q-.8.6-1.3 1.7q-.2.4-.3 1m20.7 10.1q-2 0-3.6-.5q-1.6-.6-2.8-1.6q-1.1-1.1-1.7-2.6q-.6-1.6-.6-3.6q0-1.9.6-3.6q.6-1.6 1.6-2.8q1.1-1.2 2.7-1.9q1.5-.6 3.5-.6q2 0 3.5.6q1.5.7 2.4 1.9q1 1.2 1.5 3q.5 1.8.3 4.1l-11.3.1q.2 1.9 1.1 2.8q1.1 1.2 2.8 1.2q.8 0 1.4-.3q.5-.2.9-.6q.4-.3.6-.7q.2-.5.3-.9l4.3 1q-.2 1.1-.8 2q-.5 1-1.4 1.6q-.9.7-2.2 1.1q-1.3.3-3.1.3m-3.8-10.1l6.6-.1q0-.7-.2-1.3q-.4-1-1.2-1.4q-.8-.5-1.7-.5q-1 0-1.9.6q-.8.6-1.2 1.7q-.2.4-.4 1m18 9.7h-5v-16.4h4l.1 4.8h.6q.4-1.7 1.2-2.9q.7-1.2 1.8-1.7q1.2-.6 2.7-.6q2.9 0 4.4 2q1.5 2 1.5 6.4v8.4h-5v-7.8q0-2.6-.7-3.7q-.7-1.2-2.2-1.2q-1.1 0-1.9.7q-.8.7-1.1 1.9q-.4 1.2-.4 2.7v7.4m18.6 0h-4.9v-22.3h4.9v22.3m7.6 0h-5v-16.4h5v16.4m7.6 0h-4.9v-16.4h4v4.8h.7q.4-1.7 1.1-2.9q.8-1.2 1.9-1.7q1.1-.6 2.7-.6q2.9 0 4.4 2q1.5 2 1.5 6.4v8.4h-5v-7.8q0-2.6-.8-3.7q-.7-1.2-2.1-1.2q-1.2 0-2 .7q-.7.7-1.1 1.9q-.4 1.2-.4 2.7v7.4m21.5.4q-2 0-3.6-.5q-1.6-.6-2.8-1.6q-1.1-1.1-1.7-2.6q-.6-1.6-.6-3.6q0-1.9.6-3.6q.6-1.6 1.6-2.8q1.1-1.2 2.7-1.9q1.5-.6 3.5-.6q2 0 3.5.6q1.5.7 2.5 1.9q.9 1.2 1.4 3q.5 1.8.3 4.1l-11.3.1q.2 1.9 1.1 2.8q1.1 1.2 2.8 1.2q.8 0 1.4-.3q.5-.2.9-.6q.4-.3.6-.7q.2-.5.3-.9l4.3 1q-.2 1.1-.8 2q-.5 1-1.4 1.6q-.9.7-2.2 1.1q-1.3.3-3.1.3m-3.8-10.1l6.6-.1q0-.7-.2-1.3q-.4-1-1.2-1.4q-.8-.5-1.7-.5q-1 0-1.9.6q-.8.6-1.2 1.7q-.2.4-.4 1" fill="#eef6e8"/><path d="M132.1 9.2Q133.7 2 141.7 2.6Q140.1 9.8 132.1 9.2Z" fill="#b6e36b"/></svg>'/*/logo*/;
const LG_dark = LG_landscape.replace(/#eef6e8/g, '#17301f').replace(/#b6e36b/g, '#3f7a35');
const PHONE = '(555) 013-8870';

const SEASONS = [
  { n: 'Spring', cap: 'Late spring', line: 'Bulbs up, blossom out, beds freshly mulched.' },
  { n: 'Summer', cap: 'Midsummer', line: 'Full, green, and mowed high to stay that way.' },
  { n: 'Fall', cap: 'October', line: 'Color in the tree, seed heads in the beds.' },
  { n: 'Winter', cap: 'January, at dusk', line: 'Evergreens, stone and path lights carry it.' }
];

/* ---------- the old site: 2016 ---------- */
const IC = {
  leaf: '<svg viewBox="0 0 24 24"><path d="M5 19C5 9 11 5 20 4c0 9-4 15-13 15M5 19l8-8" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"/></svg>',
  tree: '<svg viewBox="0 0 24 24"><path d="M12 3l6 8h-3l4 6H5l4-6H6zM12 17v4" fill="none" stroke="#fff" stroke-width="2.2" stroke-linejoin="round"/></svg>',
  snow: '<svg viewBox="0 0 24 24"><path d="M12 2v20M3.3 7l17.4 10M3.3 17L20.7 7M9 4l3 2 3-2M9 20l3-2 3 2" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"/></svg>'
};
const BEFORE = `<div class="o16"><nav class="o16-nav"><div class="o16-c"><span class="o16-brand">GreenLine Lawn &amp; Landscape</span><ul><li class="on">HOME</li><li>ABOUT US</li><li>SERVICES</li><li>GALLERY</li><li>TESTIMONIALS</li><li>CONTACT</li></ul><span class="o16-burger"><i></i><i></i><i></i></span></div></nav>
<div class="o16-hero"><canvas class="o16-ph" width="1400" height="520"></canvas><div class="o16-ov"><h1>QUALITY LANDSCAPING<br>YOU CAN TRUST</h1><p>Residential &amp; Commercial &bull; Fully Licensed &amp; Insured &bull; Free Estimates</p><span class="o16-btn">GET A FREE QUOTE</span></div><i class="o16-l">&lsaquo;</i><i class="o16-r">&rsaquo;</i><ol class="o16-ind"><li class="on"></li><li></li><li></li></ol></div>
<div class="o16-c o16-feat"><h2>OUR SERVICES</h2><hr><div class="o16-row">${[['leaf', 'Lawn Care', 'We offer professional lawn care services including mowing, edging, fertilization and weed control to keep your lawn looking its best all year long.'], ['tree', 'Landscaping', 'From design to installation, our experienced team can transform your outdoor space into something you can be proud of. Call today for details!'], ['snow', 'Snow Removal', 'Reliable residential and commercial snow plowing and salting services. We will keep your driveway and walkways clear all winter.']].map(([i, h, p]) => `<div class="o16-col"><span class="o16-ic">${IC[i]}</span><h3>${h}</h3><p>${p}</p><span class="o16-bd">Learn More &raquo;</span></div>`).join('')}</div></div>
<div class="o16-why"><div class="o16-c"><h2>WHY CHOOSE US?</h2><hr><div class="o16-tiles">${['Experienced Team', 'Quality Work', 'Affordable Prices', '100% Satisfaction'].map((t, i) => `<figure><canvas class="o16-t" data-k="${i}" width="270" height="180"></canvas><figcaption>${t}</figcaption></figure>`).join('')}</div></div></div>
<div class="o16-c o16-test"><h2>WHAT OUR CUSTOMERS SAY</h2><hr><div class="o16-row"><blockquote><span>&#9733;&#9733;&#9733;&#9733;&#9733;</span>"Great service, very professional. Would recommend to anyone!!"<cite>&mdash; Customer, Ashford</cite></blockquote><blockquote><span>&#9733;&#9733;&#9733;&#9733;&#9733;</span>"They did an awesome job on our yard. Thanks guys!"<cite>&mdash; Customer, Millbrook</cite></blockquote></div></div>
<footer class="o16-ft"><div class="o16-c"><div class="o16-row"><div><h4>GREENLINE</h4><p>Serving residential and commercial customers. Fully insured.</p></div><div><h4>CONTACT US</h4><p>Phone: ${PHONE}<br>Email: info@greenline-landscapes.example</p></div><div><h4>FOLLOW US</h4><p><i class="o16-so"></i><i class="o16-so"></i><i class="o16-so"></i></p></div></div><p class="o16-cp">&copy; 2016 GreenLine Lawn &amp; Landscape LLC. All Rights Reserved.</p></div></footer></div>`;

function paintBefore(old) {
  const ph = $(old, '.o16-ph');
  if (ph) { const g = ph.getContext('2d'), w = 1400, h = 520, R = rnd(5);
    // generic suburban "stock photo": sky, soft tree line, a striped lawn in perspective, a hedge
    let gr = g.createLinearGradient(0, 0, 0, h * .5); gr.addColorStop(0, '#6aa3d8'); gr.addColorStop(1, '#cfe3ef'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
    g.filter = 'blur(6px)'; for (let i = 0; i < 46; i++) { const x = R() * w, r = 50 + R() * 90; g.fillStyle = `rgb(${40 + R() * 30},${80 + R() * 40},${40 + R() * 20})`; g.beginPath(); g.arc(x, 230 - R() * 40, r, 0, 7); g.fill(); } g.filter = 'none';
    g.fillStyle = '#e9e2d6'; g.fillRect(860, 150, 360, 140); g.fillStyle = '#7d4f3a'; g.beginPath(); g.moveTo(840, 160); g.lineTo(1040, 70); g.lineTo(1240, 160); g.fill(); g.fillStyle = '#5b7fa0'; [[900, 190], [990, 190], [1130, 190]].forEach(([x, y]) => g.fillRect(x, y, 50, 46));
    for (let i = 0; i < 12; i++) { const y0 = 270 + i * 22, y1 = y0 + 22; g.fillStyle = i % 2 ? '#5f9a3c' : '#6faa46'; g.beginPath(); g.moveTo(0, y0 + i * i * .6); g.lineTo(w, y0 + i * i * .6); g.lineTo(w, y1 + (i + 1) * (i + 1) * .6 + 40); g.lineTo(0, y1 + (i + 1) * (i + 1) * .6 + 40); g.fill(); }
    g.fillStyle = '#2f5a24'; g.beginPath(); g.moveTo(0, 300); for (let x = 0; x <= 760; x += 20) g.lineTo(x, 262 + Math.sin(x * .05) * 6 - R() * 6); g.lineTo(760, 320); g.lineTo(0, 330); g.fill();
    g.fillStyle = 'rgba(255,240,210,.12)'; g.fillRect(0, 0, w, h); }
  $$(old, '.o16-t').forEach(cv => { const g = cv.getContext('2d'), k = +cv.dataset.k, w = 270, h = 180, R = rnd(30 + k);
    if (k === 0) { g.fillStyle = '#4f8a35'; g.fillRect(0, 0, w, h); g.filter = 'blur(1.4px)'; for (let i = 0; i < 520; i++) { const x = R() * w; g.strokeStyle = `rgba(${R() > .5 ? '120,180,70' : '40,90,30'},.8)`; g.lineWidth = 1.5; g.beginPath(); g.moveTo(x, h); g.quadraticCurveTo(x + 4, h - 40, x + (R() - .5) * 20, h - 40 - R() * 110); g.stroke(); } g.filter = 'none'; }
    if (k === 1) { g.fillStyle = '#8e8a82'; g.fillRect(0, 0, w, h); for (let y = 0; y < h; y += 30) for (let x = -(y / 30 % 2) * 30; x < w; x += 60) { g.fillStyle = `rgb(${170 + R() * 30},${160 + R() * 25},${140 + R() * 25})`; g.fillRect(x + 2, y + 2, 56, 26); } }
    if (k === 2) { g.fillStyle = '#e8eef2'; g.fillRect(0, 0, w, h); g.fillStyle = '#2f7a3c'; g.font = 'bold 58px Montserrat, Arial, sans-serif'; g.fillText('$', 30, 120); g.fillStyle = '#5a3a28'; g.fillRect(0, 130, w, 50); for (let i = 0; i < 5; i++) { g.fillStyle = '#3f7a2f'; g.beginPath(); g.arc(110 + i * 34, 128, 22, 0, 7); g.fill(); } }
    if (k === 3) { g.fillStyle = '#c9dde8'; g.fillRect(0, 0, w, h); g.filter = 'blur(2px)'; for (let i = 0; i < 18; i++) { g.fillStyle = ['#e2557a', '#f2a03d', '#fff', '#c94a8a'][i % 4]; g.beginPath(); g.arc(R() * w, 60 + R() * 120, 12 + R() * 16, 0, 7); g.fill(); } g.filter = 'none'; g.fillStyle = '#3f7a2f'; g.fillRect(0, 150, w, 30); }
    g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(0, 0, w, h); });
}

/* ---------- the new site ---------- */
const SITE = `<header class="gl-nav" data-blk><button type="button" class="gl-lg" data-go="home" aria-label="Greenline Landscapes home">${LG_landscape}</button>
<nav aria-label="Greenline pages"><button type="button" data-go="home">Home</button><button type="button" data-go="services">Services</button><button type="button" data-go="about">About</button><button type="button" data-go="contact">Contact</button></nav>
<button type="button" class="gl-est" data-go="contact">Free estimate</button></header>
<main>
<section class="pg" data-pg="home" data-title="Home">
<div class="gl-yr"><div class="gl-hc" data-blk><p class="gl-lab">Design &middot; Build &middot; Upkeep</p><h1>Yards people slow down for.</h1>
<p class="gl-lede">We design, build and look after gardens that get better every season, not just on install day.</p>
<div class="gl-cta"><button type="button" class="gl-b1" data-go="contact">Get a free estimate</button><button type="button" class="gl-b2" data-go="home" data-at=".gl-seasons">Watch a year go by &darr;</button></div>
<dl class="gl-facts"><div><dt>Where</dt><dd>About 30 miles around Ashford</dd></div><div><dt>When</dt><dd>Spring installs fill by March</dd></div></dl></div>
<div class="gl-pc"><div class="gl-plot" data-blk><div class="gl-plot-c" data-media></div>
<div class="gl-scrub"><div class="gl-sn" role="group" aria-label="Season">${SEASONS.map((s, i) => `<button type="button" data-s="${i}"${i ? '' : ' aria-pressed="true"'}>${s.n}</button>`).join('')}</div><label class="vh" for="gl-r">Season, from spring to winter</label><input id="gl-r" type="range" min="0" max="300" value="0"></div>
<p class="gl-cap" aria-live="polite"><b>${SEASONS[0].cap}</b> ${SEASONS[0].line}</p></div></div>
<ol class="gl-seasons">${[
  ['Spring', 'Wake it up.', 'Cleanup, edging, a fresh layer of mulch, and the irrigation turned back on. The bulbs planted last fall come up on their own.', ['Cleanup and edging', 'Mulch, 2 inches', 'Irrigation start-up']],
  ['Summer', 'Let it fill in.', 'Mow high, water deep and early, deadhead and prune after bloom. A good summer is mostly restraint.', ['Weekly mowing', 'Deep watering checks', 'Pruning after bloom']],
  ['Fall', 'Plant next year.', 'The best season to plant trees and shrubs. Aerate, overseed, cut back what needs it and leave seed heads for the birds.', ['Aeration and overseeding', 'Tree and bulb planting', 'Leaf cleanup']],
  ['Winter', 'Structure shows.', 'Evergreens, stone and light carry the yard. We keep the patio and walks clear and plan the spring with you.', ['Snow clearing', 'Lighting checks', 'Next year’s plan']]
].map(([n, h, p, l], i) => `<li class="gl-sz" data-blk data-i="${i}"><span class="gl-k">0${i + 1} &middot; ${n}</span><h2>${h}</h2><p>${p}</p><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul></li>`).join('')}</ol></div>
<div class="gl-svc" data-blk><div class="gl-sh"><span class="gl-k">What we do</span><h2>Four things, done properly.</h2></div>
<ol class="gl-sl">${[['Design &amp; planning', 'A walk of the site, a measured plan and a 3D view before anything is dug.', 'from $250'], ['Patios &amp; walls', 'Stone, pavers and seat walls built on a proper base, so they stay flat.', '$28–$45 / sq ft'], ['Planting', 'Trees, shrubs and perennials chosen for your soil, your sun and year five.', 'beds from $1,800'], ['Seasonal upkeep', 'One crew that knows your yard, on a plan that follows the seasons.', 'from $180 / mo']].map(([b, p, pr], i) => `<li><em>0${i + 1}</em><div><b>${b}</b><p>${p}</p></div><span>${pr}</span></li>`).join('')}</ol>
<p class="gl-fine">Sample prices for this demo.</p><button type="button" class="gl-b2 gl-dark" data-go="services">All services and sample prices &rarr;</button></div>
<div class="gl-proc" data-blk><span class="gl-k">How a project runs</span><ol>${[['Walk', 'We walk the yard with you: sun, soil, drainage, how you use it.'], ['Plan', 'A measured plan and a 3D view, with a fixed price.'], ['Build', 'One crew, start to finish, usually in one to three weeks.'], ['Keep', 'An upkeep plan so year two looks better than day one.']].map(([b, p], i) => `<li><i>${i + 1}</i><b>${b}</b><p>${p}</p></li>`).join('')}</ol></div>
<div class="gl-band" data-blk><h2>Spring installs fill by March.</h2><p>Walk-throughs are free and take about an hour.</p><button type="button" class="gl-b1" data-go="contact">Book a walk-through</button></div>
</section>
<section class="pg" data-pg="services" data-title="Services" hidden>
<div class="gl-ph" data-blk><span class="gl-k">Services &amp; sample prices</span><h1>What it costs, roughly, before we visit.</h1><p>Every yard is different, so the walk-through sets the real number. These ranges are samples for this demo.</p></div>
<div class="gl-price" data-blk>${[
  ['Design', [['Design consult, on site', '$250'], ['Full plan with 3D view', '$1,200–$3,500']], 'Credited back if we build it.'],
  ['Patios &amp; walls', [['Paver or flagstone patio', '$28–$45 / sq ft'], ['Seat wall', '$95–$160 / linear ft'], ['Steps', '$450–$900 each']], 'Compacted base, edge restraint, 5-year workmanship warranty (sample terms).'],
  ['Planting', [['New bed, designed and planted', 'from $1,800'], ['Trees, installed', '$350–$1,200'], ['Lawn renovation', '$0.40–$0.90 / sq ft']], 'One-year plant guarantee when we maintain it (sample terms).'],
  ['Lighting &amp; water', [['Low-voltage path lights', '$180–$260 each'], ['Drip irrigation zone', '$650–$1,100'], ['Seasonal start-up or shut-down', '$95']], 'Warm white, on a timer, wired to last.']
].map(([h, rows, note]) => `<section><h2>${h}</h2><ul>${rows.map(r => `<li><span>${r[0]}</span><b>${r[1]}</b></li>`).join('')}</ul><p>${note}</p></section>`).join('')}</div>
<div class="gl-plans" data-blk><div class="gl-sh"><span class="gl-k">Upkeep plans</span><h2>Monthly, by the season.</h2></div><div class="gl-tiers">${[['Tidy', '$180', ['Mowing and edging, Apr–Nov', 'Spring and fall cleanup']], ['Seasonal', '$290', ['Everything in Tidy', 'Pruning, mulch, bed weeding', 'Irrigation start-up and shut-down'], 1], ['Full care', '$420', ['Everything in Seasonal', 'Fertility and lawn renovation', 'Snow clearing on walks and patio']]].map(([n, p, l, hi]) => `<div class="gl-tier${hi ? ' hi' : ''}"><b>${n}</b><p><strong>${p}</strong> / month</p><ul>${l.map(x => `<li>${x}</li>`).join('')}</ul></div>`).join('')}</div><p class="gl-fine">Sample prices for an average quarter-acre yard.</p></div>
</section>
<section class="pg" data-pg="about" data-title="About" hidden>
<div class="gl-ph" data-blk><span class="gl-k">About Greenline</span><h1>We plant for year five.</h1><p>Most yards look their best the day the crew leaves. Ours are meant to look better every year after, so we choose plants for your soil and light, build on proper bases, and stay on to look after them.</p></div>
<div class="gl-ab" data-blk><div class="gl-nums"><div><b>3</b><span>crews, each led by the same person every visit</span></div><div><b>1 yr</b><span>plant guarantee with an upkeep plan</span></div><div><b>5 yr</b><span>workmanship warranty on stone</span></div><p class="gl-fine">Sample figures for this demo.</p></div>
<ul class="gl-pr"><li><b>Right plant, right place.</b> Natives and tough cultivars that suit the site, so the garden doesn't need rescuing every August.</li><li><b>Built on a proper base.</b> Excavated, compacted and edged, so the patio is still flat in ten winters.</li><li><b>Water where it counts.</b> Drip lines in beds and smart timers, not sprinklers on the sidewalk.</li></ul></div>
</section>
<section class="pg" data-pg="contact" data-title="Contact" hidden>
<div class="gl-ct"><div class="gl-ci" data-blk><span class="gl-k">Free estimate</span><h1>Tell us about the yard.</h1><p>We'll reply within a business day to book a walk-through. It's free and takes about an hour.</p>
<ol class="gl-next"><li>We call to set a time</li><li>We walk the yard with you</li><li>You get a plan and a fixed price</li></ol>
<dl class="gl-hrs"><div><dt>Office</dt><dd>Mon&ndash;Fri, 8 am &ndash; 5 pm</dd></div><div><dt>Phone</dt><dd>${PHONE}</dd></div><div><dt>Area</dt><dd>Ashford, Millbrook, Granby, Cedar Falls and nearby</dd></div></dl></div>
<form class="gl-form" data-blk novalidate><fieldset class="gl-chips"><legend>What are you thinking about?</legend>${['Design', 'Patio or walls', 'Planting', 'Upkeep', 'Not sure yet'].map((t, i) => `<label><input type="checkbox" name="gl-p" value="${i}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</fieldset>
<fieldset class="gl-chips"><legend>Rough budget</legend>${['Under $5k', '$5k–$15k', '$15k–$40k', '$40k+'].map((t, i) => `<label><input type="radio" name="gl-b" value="${i}"${i === 1 ? ' checked' : ''}><span>${t}</span></label>`).join('')}</fieldset>
<div class="gl-two"><label class="gl-f"><span>Name</span><input type="text" autocomplete="off"></label><label class="gl-f"><span>Phone or email</span><input type="text" autocomplete="off"></label></div>
<label class="gl-f"><span>Address</span><input type="text" autocomplete="off" placeholder="Street and town"></label>
<label class="gl-f"><span>Anything we should know?</span><textarea rows="3" placeholder="Slopes, dogs, a tree you love, a deadline"></textarea></label>
<button type="submit" class="gl-b1">Request my estimate</button><p class="rk-sent" role="status">Demo form: nothing was sent. On your real site this goes straight to your inbox and calendar.</p></form></div>
</section>
</main>
<footer class="gl-ft" data-blk><div>${LG_landscape}<p>Design, build and upkeep for gardens that get better every season.</p></div><nav aria-label="Footer"><button type="button" data-go="home">Home</button><button type="button" data-go="services">Services</button><button type="button" data-go="about">About</button><button type="button" data-go="contact">Contact</button></nav><p>${PHONE}<br>hello@greenline-landscapes.example</p></footer>`;

const S = '.w-landscape .s-landscape', O = '.w-landscape .o-landscape';
const CSS = `.w-landscape{--rk-scan:#b6e36b;--rk-bg:#e9e7dd;--rk-fg:#17301f;--rk-mute:#5d6b5f;--rk-line:rgba(23,48,31,.18);--rk-acc:#17301f;--rk-acc-fg:#e9f3d8;--rk-acc2:#3f7a35;--rk-hov:rgba(23,48,31,.06);--rk-chrome:#d8d7cb;--rk-chrome-fg:#4a574c;--rk-edge:rgba(23,48,31,.14);--rk-font:'Bricolage Grotesque',sans-serif;--rk-kf:600 10.5px/1.45 'Bricolage Grotesque',sans-serif;--rk-hf:800 19px/1.1 'Bricolage Grotesque',sans-serif;--rk-mf:800 17px/1.1 'Bricolage Grotesque',sans-serif;--rk-r:3px;--rk-site:#f6f5ef;--rk-note-bg:#f3f2ea;--lg:36px;
background-image:repeating-radial-gradient(circle at 18% 22%,transparent 0 26px,rgba(23,48,31,.045) 26px 27px),repeating-radial-gradient(circle at 86% 88%,transparent 0 30px,rgba(23,48,31,.035) 30px 31px)}
/* --- 2016 --- */
${O}{container:old/inline-size;background:#fff;font:14px/1.6 'Open Sans','Helvetica Neue',Arial,sans-serif;color:#555}
${O} .o16-c{max-width:1170px;margin:0 auto;padding:0 15px}
${O} .o16-nav{background:#222;border-bottom:1px solid #080808}${O} .o16-nav .o16-c{display:flex;align-items:center;min-height:52px}
${O} .o16-brand{font:700 18px Montserrat,Arial,sans-serif;color:#fff;margin-right:auto;white-space:nowrap}
${O} .o16-nav ul{display:flex;list-style:none;margin:0;padding:0}${O} .o16-nav li{padding:16px 13px;font:400 12px Montserrat,Arial,sans-serif;letter-spacing:.06em;color:#9d9d9d}${O} .o16-nav li.on{color:#fff;background:#080808}
${O} .o16-burger{display:none;flex-direction:column;gap:4px;padding:9px 10px;border:1px solid #333;border-radius:4px}${O} .o16-burger i{width:22px;height:2px;background:#fff;border-radius:1px}
${O} .o16-hero{position:relative;height:420px;overflow:hidden;background:#333}${O} .o16-ph{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
${O} .o16-ov{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;background:rgba(0,0,0,.45);color:#fff;padding:0 60px}
${O} h1{margin:0 0 12px;font:700 46px/1.15 Montserrat,Arial,sans-serif;text-shadow:0 2px 4px rgba(0,0,0,.5)}${O} .o16-ov p{margin:0 0 22px;font-size:16px}
${O} .o16-btn{display:inline-block;padding:12px 28px;background:#5cb85c;border:1px solid #4cae4c;border-radius:4px;font:700 14px Montserrat,Arial,sans-serif;color:#fff}
${O} .o16-l,${O} .o16-r{position:absolute;top:0;bottom:0;width:12%;display:flex;align-items:center;justify-content:center;font:300 70px/1 Arial;color:#fff;font-style:normal;opacity:.6}${O} .o16-l{left:0;background:linear-gradient(90deg,rgba(0,0,0,.5),rgba(0,0,0,0))}${O} .o16-r{right:0;background:linear-gradient(270deg,rgba(0,0,0,.5),rgba(0,0,0,0))}
${O} .o16-ind{position:absolute;left:0;right:0;bottom:16px;display:flex;justify-content:center;gap:6px;list-style:none;margin:0;padding:0}${O} .o16-ind li{width:11px;height:11px;border:1px solid #fff;border-radius:50%}${O} .o16-ind li.on{background:#fff;width:13px;height:13px}
${O} h2{margin:0;text-align:center;font:700 28px Montserrat,Arial,sans-serif;color:#333}${O} hr{width:60px;margin:14px auto 30px;border:0;border-top:3px solid #5cb85c}
${O} .o16-feat{padding:50px 15px 40px}${O} .o16-row{display:flex;gap:30px}${O} .o16-row>*{flex:1}
${O} .o16-col{text-align:center}${O} .o16-ic{display:inline-grid;place-items:center;width:84px;height:84px;border-radius:50%;background:#5cb85c}${O} .o16-ic svg{width:38px;height:38px}
${O} h3{font:700 20px Montserrat,Arial,sans-serif;color:#333;margin:16px 0 8px}${O} .o16-col p{margin:0 0 14px}
${O} .o16-bd{display:inline-block;padding:6px 12px;border:1px solid #ccc;border-radius:4px;color:#333;background:#fff}
${O} .o16-why{background:#f5f5f5;padding:46px 0}${O} .o16-tiles{display:flex;gap:20px}${O} figure{flex:1;margin:0;position:relative;line-height:0}${O} .o16-t{width:100%;height:auto}
${O} figcaption{position:absolute;left:0;right:0;bottom:0;padding:10px;background:rgba(0,0,0,.55);color:#fff;font:700 14px/1.2 Montserrat,Arial,sans-serif;text-align:center}
${O} .o16-test{padding:46px 15px}${O} blockquote{margin:0;padding:10px 20px;border-left:5px solid #eee;font-size:16px;font-style:italic}${O} blockquote span{display:block;color:#f0ad4e;font-style:normal;letter-spacing:2px}${O} cite{display:block;margin-top:8px;font-size:13px;color:#777}
${O} .o16-ft{background:#222;color:#999;padding:36px 0 20px}${O} h4{font:700 14px Montserrat,Arial,sans-serif;color:#fff;letter-spacing:.06em}${O} .o16-so{display:inline-block;width:32px;height:32px;border-radius:50%;background:#444;margin-right:6px}${O} .o16-cp{border-top:1px solid #333;padding-top:16px;margin-top:20px;text-align:center;font-size:12px}
@container old (max-width:767px){${O} .o16-nav ul{display:none}${O} .o16-burger{display:flex}${O} .o16-brand{font-size:15px}${O} .o16-hero{height:300px}${O} h1{font-size:26px}${O} .o16-ov{padding:0 30px}${O} .o16-ov p{font-size:13px}${O} .o16-row,${O} .o16-tiles{flex-direction:column}${O} .o16-l,${O} .o16-r{font-size:44px}}
/* --- the new site --- */
${S}{--moss:#17301f;--fern:#2f5a38;--sage:#8fa98a;--lime:#b6e36b;--stone:#ecebe3;--chalk:#f6f5ef;--ink:#17241b;--mute:#5d6b5f;--rule:rgba(23,48,31,.16);--px:clamp(18px,4.6cqi,68px);background:var(--chalk);color:var(--ink);font:400 17px/1.55 'Newsreader',Georgia,serif}
${S} h1,${S} h2,${S} h3{font-family:'Bricolage Grotesque',sans-serif;font-weight:800;letter-spacing:-.035em;margin:0}
${S} h1{font-size:clamp(42px,6.6cqi,96px);line-height:.92}
${S} h2{font-size:clamp(28px,3.6cqi,48px);line-height:1}
${S} p{margin:0}
${S} .vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
${S} .gl-k{display:block;font:600 11.5px/1.3 'Bricolage Grotesque',sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--mute);margin:0 0 14px}
${S} .gl-fine{font:400 13px 'Bricolage Grotesque',sans-serif;color:var(--mute);margin-top:12px}
${S} .gl-b1{min-height:48px;padding:0 22px;border:0;border-radius:3px;background:var(--lime);color:var(--moss);font:700 15px 'Bricolage Grotesque',sans-serif}${S} .gl-b1:hover{background:#c9ef8a}
${S} .gl-b2{min-height:44px;padding:0;border:0;background:none;color:inherit;font:600 15px 'Bricolage Grotesque',sans-serif;border-bottom:1.5px solid currentColor}
${S} .gl-nav{display:flex;align-items:center;gap:clamp(10px,2.6cqi,36px);padding:16px var(--px);background:var(--moss);color:#e4eedc;border-bottom:1px solid rgba(255,255,255,.08)}
${S} .gl-lg{padding:0;border:0;background:none;line-height:0;margin-right:auto}${S} .gl-lg svg{display:block;height:36px;width:auto}
${S} .gl-nav nav{display:flex;gap:clamp(2px,1.2cqi,16px)}
${S} .gl-nav nav button{min-height:40px;padding:0 10px;border:0;background:none;color:#aebfaa;font:500 15px 'Bricolage Grotesque',sans-serif}${S} .gl-nav nav button:hover{color:#fff}
${S} .gl-nav nav button[aria-current]{color:#fff;box-shadow:inset 0 -2px 0 var(--lime)}
${S} .gl-est{min-height:42px;padding:0 18px;border:1px solid rgba(182,227,107,.6);border-radius:3px;background:none;color:var(--lime);font:700 14px 'Bricolage Grotesque',sans-serif}${S} .gl-est:hover{background:var(--lime);color:var(--moss)}
${S} .pg.in{animation:glIn .5s cubic-bezier(.3,.6,.2,1) both}
@keyframes glIn{from{opacity:0}}
${S} .gl-yr{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6.2fr);grid-template-rows:auto auto;gap:0 clamp(24px,4.4cqi,72px);padding:clamp(30px,4.6cqi,66px) var(--px) clamp(20px,3cqi,40px);background:var(--moss);color:#e8efe2}
${S} .gl-hc{grid-column:1;grid-row:1;padding-bottom:clamp(30px,5cqi,70px)}
${S} .gl-lab{font:600 12px 'Bricolage Grotesque',sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--lime);margin-bottom:20px}
${S} .gl-hc h1{color:#f4f7ef;margin-bottom:22px;max-width:9em}
${S} .gl-lede{font-size:clamp(18px,1.8cqi,21px);line-height:1.5;color:#c6d3c0;max-width:24em}
${S} .gl-cta{display:flex;align-items:center;gap:14px 28px;flex-wrap:wrap;margin-top:30px}${S} .gl-yr .gl-b2{color:#e8efe2}
${S} .gl-facts{margin:40px 0 0;display:grid;grid-template-columns:1fr 1fr;gap:18px;border-top:1px solid rgba(232,239,226,.18);padding-top:18px}
${S} .gl-facts dt{font:600 11px 'Bricolage Grotesque',sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--sage)}${S} .gl-facts dd{margin:4px 0 0;font-size:16px;color:#e8efe2}
${S} .gl-pc{grid-column:2;grid-row:1/3;position:relative}
${S} .gl-plot{position:relative;will-change:transform}
${S} .gl-plot-c{position:relative;aspect-ratio:1.04;border-radius:4px;background:#1b3524;box-shadow:0 0 0 1px rgba(232,239,226,.07)}
${S} .gl-plot-c canvas{position:absolute;inset:0;width:100%;height:100%;display:block;border-radius:4px}
${S} .gl-nogl{position:absolute;inset:0;display:grid;place-items:center;color:var(--sage);font:500 14px 'Bricolage Grotesque',sans-serif}
${S} .gl-scrub{margin-top:14px}
${S} .gl-sn{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:4px}
${S} .gl-sn button{min-height:40px;border:0;border-top:2px solid rgba(232,239,226,.2);background:none;color:#9fb29b;font:600 14px 'Bricolage Grotesque',sans-serif;text-align:left;padding:8px 0 0}
${S} .gl-sn button[aria-pressed=true]{color:#fff;border-top-color:var(--lime)}
${S} .gl-scrub input{width:100%;margin:4px 0 0;accent-color:var(--lime);min-height:40px}
${S} .gl-cap{margin-top:6px;font-size:16px;color:#c6d3c0}${S} .gl-cap b{font:700 15px 'Bricolage Grotesque',sans-serif;color:#fff;margin-right:6px}
${S} .gl-seasons{grid-column:1;grid-row:2;list-style:none;margin:0;padding:0}
${S} .gl-sz{min-height:clamp(340px,50vh,470px);padding:34px 0 40px;border-top:1px solid rgba(232,239,226,.16)}
${S} .gl-sz .gl-k{color:var(--lime)}${S} .gl-sz h2{color:#f4f7ef;margin-bottom:16px}${S} .gl-sz p{color:#c6d3c0;max-width:26em}
${S} .gl-sz ul{list-style:none;margin:22px 0 0;padding:0;display:grid;gap:8px;font:500 15px 'Bricolage Grotesque',sans-serif;color:#e8efe2}${S} .gl-sz ul li{display:flex;gap:10px;align-items:center}${S} .gl-sz ul li::before{content:"";width:16px;height:1.5px;background:var(--lime)}
${S} .gl-svc{padding:clamp(44px,6cqi,96px) var(--px) clamp(30px,4cqi,56px)}
${S} .gl-sh{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap;margin-bottom:30px}${S} .gl-sh .gl-k{margin:0}
${S} .gl-sl{list-style:none;margin:0;padding:0;border-top:2px solid var(--ink)}
${S} .gl-sl li{display:grid;grid-template-columns:70px minmax(0,1fr) auto;gap:18px;align-items:baseline;padding:22px 0;border-bottom:1px solid var(--rule)}
${S} .gl-sl em{font:800 15px 'Bricolage Grotesque',sans-serif;font-style:normal;color:var(--fern)}${S} .gl-sl b{display:block;font:800 clamp(22px,2.6cqi,32px)/1.05 'Bricolage Grotesque',sans-serif;letter-spacing:-.025em;margin-bottom:6px}${S} .gl-sl p{color:var(--mute);max-width:32em}
${S} .gl-sl span{font:700 15px 'Bricolage Grotesque',sans-serif;white-space:nowrap}
${S} .gl-dark{color:var(--ink);margin-top:20px}
${S} .gl-proc{padding:clamp(20px,3cqi,40px) var(--px) clamp(44px,6cqi,90px)}
${S} .gl-proc ol{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:clamp(14px,2.4cqi,32px)}
${S} .gl-proc li{padding:20px 0 0;border-top:1px solid var(--ink)}${S} .gl-proc i{display:grid;place-items:center;width:30px;height:30px;border-radius:50%;background:var(--moss);color:var(--lime);font:800 13px 'Bricolage Grotesque',sans-serif;font-style:normal;margin-bottom:14px}
${S} .gl-proc b{display:block;font:800 22px 'Bricolage Grotesque',sans-serif;letter-spacing:-.02em;margin-bottom:6px}${S} .gl-proc p{color:var(--mute);font-size:16px}
${S} .gl-band{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr) auto;gap:14px 30px;align-items:center;padding:clamp(30px,4cqi,52px) var(--px);background:var(--fern);color:#eef4e8}${S} .gl-band p{color:#cfdcc9}
${S} .gl-ph{padding:clamp(40px,6cqi,90px) var(--px) clamp(24px,3cqi,44px)}${S} .gl-ph h1{max-width:12em;margin-bottom:18px}${S} .gl-ph>p{max-width:34em;color:var(--mute);font-size:19px}
${S} .gl-price{display:grid;grid-template-columns:1fr 1fr;gap:clamp(16px,2.6cqi,36px);padding:0 var(--px) clamp(30px,4cqi,56px)}
${S} .gl-price section{padding:22px 24px 20px;background:#fff;border-radius:4px;border:1px solid var(--rule)}${S} .gl-price h2{font-size:clamp(22px,2.4cqi,28px);margin-bottom:10px}
${S} .gl-price ul{list-style:none;margin:0 0 12px;padding:0}${S} .gl-price li{display:flex;justify-content:space-between;gap:14px;padding:10px 0;border-bottom:1px solid var(--rule);font-size:16px}${S} .gl-price li b{font:700 15px 'Bricolage Grotesque',sans-serif;white-space:nowrap}
${S} .gl-price section>p{font-size:14.5px;color:var(--mute)}
${S} .gl-plans{padding:0 var(--px) clamp(44px,6cqi,90px)}
${S} .gl-tiers{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(12px,2cqi,24px)}
${S} .gl-tier{padding:22px;border:1px solid var(--rule);border-radius:4px}${S} .gl-tier.hi{background:var(--moss);color:#e8efe2;border-color:var(--moss)}
${S} .gl-tier b{display:block;font:800 24px 'Bricolage Grotesque',sans-serif;letter-spacing:-.02em}${S} .gl-tier p{margin:4px 0 14px;color:var(--mute)}${S} .gl-tier.hi p{color:#b7c7b2}${S} .gl-tier strong{font:800 30px 'Bricolage Grotesque',sans-serif;color:var(--ink)}${S} .gl-tier.hi strong{color:var(--lime)}
${S} .gl-tier ul{list-style:none;margin:0;padding:0;font-size:15.5px}${S} .gl-tier li{padding:7px 0;border-top:1px solid var(--rule)}${S} .gl-tier.hi li{border-top-color:rgba(232,239,226,.15)}
${S} .gl-ab{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:clamp(24px,5cqi,80px);padding:10px var(--px) clamp(44px,6cqi,90px)}
${S} .gl-nums{display:grid;gap:0;border-top:2px solid var(--ink)}${S} .gl-nums div{display:grid;grid-template-columns:minmax(0,7.5rem) minmax(0,1fr);gap:16px;align-items:baseline;padding:18px 0;border-bottom:1px solid var(--rule)}
${S} .gl-nums b{font:800 clamp(34px,4cqi,52px)/1 'Bricolage Grotesque',sans-serif;letter-spacing:-.04em;color:var(--fern)}${S} .gl-nums span{color:var(--mute)}
${S} .gl-pr{list-style:none;margin:0;padding:0;display:grid;gap:20px;font-size:18px}${S} .gl-pr li{padding-left:20px;border-left:3px solid var(--lime);color:#3b4a3f}${S} .gl-pr b{font-family:'Bricolage Grotesque',sans-serif;color:var(--ink)}
${S} .gl-ct{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);gap:clamp(24px,4.4cqi,72px);padding:clamp(40px,6cqi,90px) var(--px) clamp(44px,6cqi,90px)}
${S} .gl-ci h1{margin-bottom:16px}${S} .gl-ci>p{color:var(--mute);font-size:18px}
${S} .gl-next{margin:24px 0;padding:0;list-style:none;counter-reset:n;display:grid;gap:8px}${S} .gl-next li{counter-increment:n;display:flex;gap:12px;align-items:center;font:600 15px 'Bricolage Grotesque',sans-serif}${S} .gl-next li::before{content:counter(n);display:grid;place-items:center;width:26px;height:26px;border-radius:50%;background:var(--moss);color:var(--lime);font-size:12px}
${S} .gl-hrs{margin:0;display:grid;border-top:1px solid var(--ink)}${S} .gl-hrs div{display:grid;grid-template-columns:minmax(0,6em) minmax(0,1fr);gap:12px;padding:10px 0;border-bottom:1px solid var(--rule)}${S} .gl-hrs dt{font:600 11.5px/1.7 'Bricolage Grotesque',sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--mute)}${S} .gl-hrs dd{margin:0}
${S} .gl-form{align-self:start;display:grid;gap:16px;padding:clamp(20px,3cqi,34px);background:#fff;border:1px solid var(--rule);border-radius:4px}
${S} .gl-chips{border:0;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px}
${S} .gl-chips legend{width:100%;padding:0;margin-bottom:8px;font:600 11.5px 'Bricolage Grotesque',sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--mute)}
${S} .gl-chips label{position:relative;display:inline-flex;cursor:pointer}${S} .gl-chips input{position:absolute;opacity:0;width:1px;height:1px;pointer-events:none}
${S} .gl-chips span{display:inline-flex;align-items:center;min-height:40px;padding:0 14px;border:1px solid var(--rule);border-radius:3px;font:500 14.5px 'Bricolage Grotesque',sans-serif;background:var(--chalk)}
${S} .gl-chips input:checked+span{background:var(--moss);border-color:var(--moss);color:var(--lime)}${S} .gl-chips input:focus-visible+span{outline:2px solid var(--fern);outline-offset:2px}
${S} .gl-two{display:grid;grid-template-columns:1fr 1fr;gap:12px}
${S} .gl-f{display:grid;gap:6px}${S} .gl-f>span{font:600 11.5px 'Bricolage Grotesque',sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--mute)}
${S} .gl-f input,${S} .gl-f textarea{width:100%;min-height:44px;padding:10px 12px;border:1px solid var(--rule);border-radius:3px;background:var(--chalk);font:400 16px 'Newsreader',Georgia,serif;color:var(--ink)}${S} .gl-f textarea{resize:none}${S} .gl-f :focus{outline:2px solid var(--fern);outline-offset:1px;background:#fff}
${S} .gl-form .gl-b1{justify-self:start;background:var(--moss);color:var(--lime)}
${S} .rk-sent{padding:12px 14px;background:#eef6e2;border-left:3px solid var(--fern);font-size:15px}
${S} .gl-ft{display:grid;grid-template-columns:minmax(0,1.3fr) auto minmax(0,1fr);gap:20px 40px;padding:36px var(--px) 40px;background:var(--moss);color:#aebfaa;font-size:15px}
${S} .gl-ft svg{display:block;height:32px;width:auto;margin-bottom:12px}${S} .gl-ft nav{display:grid;grid-template-columns:auto auto;gap:0 20px}${S} .gl-ft nav button{min-height:40px;padding:0;border:0;background:none;color:#e8efe2;text-align:left;font:500 15px 'Bricolage Grotesque',sans-serif}${S} .gl-ft>p{text-align:right;overflow-wrap:anywhere}
@container site (max-width:720px){
${S} .gl-nav{flex-wrap:wrap;row-gap:6px}${S} .gl-lg svg{height:30px}
${S} .gl-nav nav{order:3;width:calc(100% + var(--px) * 2);margin:0 calc(var(--px) * -1);padding:4px calc(var(--px) - 8px) 0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1px solid rgba(255,255,255,.1)}
${S} .gl-nav nav button{min-height:44px;padding:0 2px;font-size:14px}${S} .gl-est{min-height:42px;padding:0 14px}
${S} .gl-yr{display:flex;flex-direction:column;padding-top:18px}${S} .gl-pc{order:0;margin-bottom:28px}${S} .gl-hc{order:1}${S} .gl-seasons{order:2}
${S} .gl-sz{min-height:0;padding:26px 0 30px}
${S} .gl-sl li{grid-template-columns:40px minmax(0,1fr);}${S} .gl-sl span{grid-column:2}
${S} .gl-proc ol,${S} .gl-tiers{grid-template-columns:minmax(0,1fr)}${S} .gl-proc ol{grid-template-columns:1fr 1fr}
${S} .gl-band,${S} .gl-price,${S} .gl-ab,${S} .gl-ct,${S} .gl-two,${S} .gl-facts{grid-template-columns:minmax(0,1fr)}
${S} .gl-ft{grid-template-columns:minmax(0,1fr)}${S} .gl-ft>p{text-align:left}
}`;

/* ---------- signature: the garden plot through the seasons ---------- */
function signature(site, c) {
  const host = $(site, '.gl-plot-c'), plot = $(site, '.gl-plot'), pc = $(site, '.gl-pc'), range = $(site, '#gl-r'), sn = $(site, '.gl-sn'), cap = $(site, '.gl-cap'), panels = $$(site, '.gl-sz');
  let G = null, dead = false, manual = false, shown = -1, target = 0, raf = 0;
  const narrow = () => site.getBoundingClientRect().width <= 720;
  function label(s) { const i = Math.round(s * 3); if (i === shown) return; shown = i; const S0 = SEASONS[i]; cap.innerHTML = `<b>${S0.cap}</b> ${S0.line}`; $$(sn, 'button').forEach((b, k) => b.setAttribute('aria-pressed', k === i)); }
  function set(s, from) { target = Math.max(0, Math.min(1, s)); if (from !== 'range') range.value = Math.round(target * 300); label(target); G && G.to(target); }
  range.addEventListener('input', () => { manual = true; set(range.value / 300, 'range'); });
  sn.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; manual = true; set(+b.dataset.s / 3); });
  // scroll: the season follows the panel at the middle of the screen, and the plot rides along beside the panels
  const scroller = () => { const st = site.closest('.stage'); return st && st.classList.contains('is-fs') ? st : null; };
  function onScroll() {
    raf = 0; if (dead || !site.isConnected) return;
    const st = scroller(), top = st ? (parseFloat(getComputedStyle(st).getPropertyValue('--fsbar')) || 60) + 14 : 86, vh = st ? st.clientHeight : innerHeight;
    const view = site.closest('.rk-view'), cropped = view && view.classList.contains('crop');
    if (narrow() || cropped || !site.querySelector('[data-pg="home"]:not([hidden])')) { plot.style.transform = ''; return; }
    const r = pc.getBoundingClientRect(), ph = plot.offsetHeight, y = Math.max(0, Math.min(r.height - ph, top - r.top));
    plot.style.transform = y ? `translateY(${y}px)` : '';
    if (manual) return;
    const mid = top + (vh - top) * .5; let f = 0;
    panels.forEach((p, i) => { const pr = p.getBoundingClientRect(); if (mid >= pr.top) f = i + Math.min(1, (mid - pr.top) / pr.height) - .5; });
    set(Math.max(0, Math.min(3, f)) / 3);
  }
  const kick = () => { if (!raf) raf = requestAnimationFrame(onScroll); };
  document.addEventListener('scroll', kick, { capture: true, passive: true }); addEventListener('resize', kick);
  const nogl = () => host.insertAdjacentHTML('beforeend', '<div class="gl-nogl">3D view unavailable on this device</div>');
  if (!hasGL()) nogl();
  else import('/vendor/three.module.min.js').then(THREE => { if (dead) return; try { G = garden(THREE, host, c); G.to(target, true); } catch (e) { G = null; nogl(); } }).catch(nogl);
  return { pause() { G && G.S.pause(); }, resume() { G && G.S.resume(); kick(); }, wake() { kick(); },
    destroy() { dead = true; cancelAnimationFrame(raf); document.removeEventListener('scroll', kick, { capture: true }); removeEventListener('resize', kick); G && G.dispose(); G = null; } };
}

function garden(THREE, host, c) {
  const S = stage3d(THREE, host, { fov: 30, shadows: true, exposure: 1 }), { scene, cam } = S, V = (x, y, z) => new THREE.Vector3(x, y, z), reduce = c.reduce, R = rnd(17);
  const BG = new THREE.Color(0x1b3524); scene.background = BG; scene.fog = new THREE.Fog(0x1b3524, 30, 70);
  const hemi = new THREE.HemisphereLight(0xeaf2ff, 0x3a2a1c, 1); scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xffffff, 2.5); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 5; sun.shadow.bias = -.0005;
  Object.assign(sun.shadow.camera, { left: -8, right: 8, top: 8, bottom: -8, near: 1, far: 50 }); scene.add(sun, sun.target);
  const std = (col, r = .9, extra = {}) => new THREE.MeshStandardMaterial({ color: col, roughness: r, ...extra });
  const add = (geo, mat, x, y, z, cast = true) => { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = cast; m.receiveShadow = true; scene.add(m); return m; };

  /* the soil block: strata on the cut faces */
  const strata = S.tex(512, 256, (g, w, h) => { const r = rnd(4);
    g.fillStyle = '#7a6a58'; g.fillRect(0, 0, w, h); g.fillStyle = '#6b4c33'; g.fillRect(0, 0, w, h * .66); g.fillStyle = '#3a2a1e'; g.fillRect(0, 0, w, h * .26);
    for (let i = 0; i < 260; i++) { const y = h * (.7 + r() * .3); g.fillStyle = `rgba(${150 + r() * 60},${140 + r() * 50},${120 + r() * 40},.8)`; g.beginPath(); g.ellipse(r() * w, y, 2 + r() * 6, 1.5 + r() * 4, r() * 3, 0, 7); g.fill(); }
    for (let i = 0; i < 90; i++) { g.fillStyle = `rgba(${120 + r() * 50},${100 + r() * 40},${80 + r() * 30},.7)`; g.beginPath(); g.ellipse(r() * w, h * (.3 + r() * .34), 1.5 + r() * 4, 1 + r() * 3, r() * 3, 0, 7); g.fill(); }
    g.strokeStyle = 'rgba(200,170,130,.35)'; g.lineWidth = 1; for (let i = 0; i < 26; i++) { let x = r() * w, y = 4; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (r() - .5) * 18; y += 6 + r() * 10; g.lineTo(x, y); } g.stroke(); }
    for (let i = 0; i < 2600; i++) { g.fillStyle = `rgba(0,0,0,${r() * .12})`; g.fillRect(r() * w, r() * h, 1.5, 1.5); } });
  const block = add(new THREE.BoxGeometry(8, 2.2, 8), [std(0xffffff, .95, { map: strata }), std(0xffffff, .95, { map: strata }), std(0x3b2a1e, 1), std(0x2a1e15, 1), std(0xffffff, .95, { map: strata }), std(0xffffff, .95, { map: strata })], 0, -1.1, 0, false);
  /* ground covers, each a tint over a grey texture so a season can recolour it (even to snow) */
  const grey = (seed, draw) => { const t = S.tex(256, 256, (g, w, h) => { g.fillStyle = '#c8c8c8'; g.fillRect(0, 0, w, h); draw(g, w, h, rnd(seed)); }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; return t; };
  const lawnT = grey(2, (g, w, h, r) => { for (let i = 0; i < 4; i++) { g.fillStyle = i % 2 ? 'rgba(255,255,255,.18)' : 'rgba(0,0,0,.1)'; g.fillRect(0, i * h / 4, w, h / 4); } for (let i = 0; i < 4000; i++) { g.fillStyle = `rgba(${r() > .5 ? 255 : 0},${r() > .5 ? 255 : 0},${r() > .5 ? 255 : 0},.07)`; g.fillRect(r() * w, r() * h, 1, 2 + r() * 2); } });
  const mulchT = grey(3, (g, w, h, r) => { for (let i = 0; i < 1600; i++) { g.fillStyle = `rgba(${r() > .5 ? '0,0,0' : '255,255,255'},${.08 + r() * .14})`; g.save(); g.translate(r() * w, r() * h); g.rotate(r() * 3); g.fillRect(-4, -1, 8 + r() * 6, 2); g.restore(); } });
  const gravT = grey(5, (g, w, h, r) => { for (let i = 0; i < 2200; i++) { g.fillStyle = `rgba(${r() > .5 ? '0,0,0' : '255,255,255'},${.1 + r() * .18})`; g.beginPath(); g.arc(r() * w, r() * h, .8 + r() * 2.2, 0, 7); g.fill(); } });
  lawnT.repeat.set(1, 2);
  const M = { lawn: std(0x5a9a40, .95, { map: lawnT }), mulch: std(0x4f3622, 1, { map: mulchT }), grav: std(0xc4bba8, .95, { map: gravT }), paver: std(0xbdb5a6, .8), stone: std(0x9c968a, .85), wood: std(0x8a5f3c, .7), trunk: std(0x5a4232, .9), canopy: std(0x3f7a35, .85), shrub: std(0x3f7434, .85), stem: std(0x4d7a35, .8), bloom: std(0x8b6fc9, .7), leaf: std(0xc9652a, .8, { transparent: true, opacity: 0 }), snow: std(0xf2f5f6, .7, { transparent: true, opacity: 0 }), lamp: std(0x2a2a26, .5, { emissive: new THREE.Color(0xffd9a0), emissiveIntensity: 0 }) };
  const plane = (w, d, mat, x, z, y = .012) => { const p = add(new THREE.PlaneGeometry(w, d), mat, x, y, z, false); p.rotation.x = -Math.PI / 2; return p; };
  plane(5.2, 4.9, M.lawn, -1.4, 1.55);                 // lawn, front left
  plane(5.2, 3.1, M.mulch, -1.4, -2.45, .016);         // planting bed, back left
  plane(2.8, 3.4, M.grav, 2.6, 2.3, .014);             // gravel walk, front right
  // the patio: pavers with joints, back right
  for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) { const w = 1.18 + R() * .06; add(new THREE.BoxGeometry(w, .08, .92), M.paver, 1.82 + i * 1.03 - (1.18 - w) / 2, .04, -3.42 + j * .98); }
  // stepping stones across the gravel
  [[2.5, 3.6], [2.85, 2.6], [2.45, 1.6]].forEach(([x, z], i) => { const st = add(new THREE.CylinderGeometry(.42 + R() * .06, .44, .07, 9), M.stone, x, .05, z); st.rotation.y = R() * 3; });
  // a seat wall between bed and patio, stacked stone
  for (let k = 0; k < 2; k++) for (let i = 0; i < 6; i++) { const l = .5 + R() * .12; add(new THREE.BoxGeometry(.42, .26, l), M.stone, 1.25, .13 + k * .27, -3.75 + i * .5 + k * .24); }
  const cap = add(new THREE.BoxGeometry(.5, .05, 3.2), M.snow, 1.25, .58, -2.25, false);
  // a bench on the patio
  const bench = new THREE.Group(); [[-.55], [.55]].forEach(([x]) => { const l = new THREE.Mesh(new THREE.BoxGeometry(.08, .42, .38), M.stone); l.position.set(x, .21, 0); l.castShadow = true; bench.add(l); });
  for (let i = 0; i < 3; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(1.4, .05, .11), M.wood); s.position.set(0, .45, -.13 + i * .13); s.castShadow = true; bench.add(s); }
  const bsnow = new THREE.Mesh(new THREE.BoxGeometry(1.42, .06, .4), M.snow); bsnow.position.y = .5; bench.add(bsnow);
  bench.position.set(2.9, .08, -2.5); bench.rotation.y = -Math.PI / 2; scene.add(bench);
  // path lights along the walk
  const lamps = []; [[3.55, 3.4], [3.55, 1.8], [1.65, 2.6]].forEach(([x, z]) => { add(new THREE.CylinderGeometry(.035, .035, .5, 8), M.lamp, x, .25, z); lamps.push(add(new THREE.CylinderGeometry(.09, .07, .1, 12), M.lamp, x, .53, z)); });
  const glow = new THREE.PointLight(0xffc988, 0, 4.5, 2); glow.position.set(3, .7, 2.6); scene.add(glow);
  // the tree: trunk, a few limbs, and a canopy of soft lumps that blossoms, greens, turns and drops
  const tree = new THREE.Group(); tree.position.set(-2.7, 0, -2.6); scene.add(tree);
  const limb = (a, b, r0, r1) => { const d = b.clone().sub(a), m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r0, d.length(), 8), M.trunk); m.position.copy(a).add(b).multiplyScalar(.5); m.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); m.castShadow = true; tree.add(m); };
  limb(V(0, 0, 0), V(0, 1.9, 0), .2, .13);
  [[V(0, 1.6, 0), V(.9, 2.9, .3)], [V(0, 1.75, 0), V(-.8, 3.0, .2)], [V(0, 1.9, 0), V(.1, 3.4, -.6)], [V(0, 1.9, 0), V(-.2, 3.3, .8)], [V(.5, 2.4, .15), V(1.3, 3.2, -.4)]].forEach(([a, b]) => limb(a, b, .09, .035));
  const canopy = new THREE.Group(); canopy.position.y = 0; tree.add(canopy);
  const lump = (r, seed) => { const g = new THREE.SphereGeometry(r, 30, 22), p = g.attributes.position; const rr = rnd(seed); const k1 = rr() * 6, k2 = rr() * 6; for (let i = 0; i < p.count; i++) { const v = V(p.getX(i), p.getY(i), p.getZ(i)), n = 1 + .12 * Math.sin(v.x * 4 + k1) * Math.sin(v.y * 3.5 + k2) * Math.sin(v.z * 4.2); v.multiplyScalar(n); if (v.y < -r * .3) v.y = -r * .3 + (v.y + r * .3) * .4; p.setXYZ(i, v.x, v.y, v.z); } g.computeVertexNormals(); return g; };
  [[0, 3.2, 0, 1.15], [.9, 3.0, .3, .85], [-.85, 3.05, .2, .85], [.1, 3.5, -.7, .8], [-.2, 3.35, .85, .8], [1.2, 3.25, -.45, .6], [0, 3.9, .1, .7]].forEach(([x, y, z, r], i) => { const m = new THREE.Mesh(lump(r, i + 3), M.canopy); m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; canopy.add(m); });
  // boxwood shrubs along the front of the bed, evergreen
  const shrubs = []; [[-3.4, -1.3, .48], [-2.2, -1.25, .42], [-1, -1.32, .5], [.25, -1.28, .4]].forEach(([x, z, r], i) => { const m = add(lump(r, 20 + i), M.shrub, x, r * .62, z); m.scale.set(1, .85, 1); shrubs.push(m); });
  // perennials in the bed: one instanced stem and one instanced flower head per plant
  const N = 46, stemG = new THREE.CylinderGeometry(.018, .025, 1, 5), headG = new THREE.SphereGeometry(.07, 8, 6);
  stemG.translate(0, .5, 0);
  const stems = new THREE.InstancedMesh(stemG, M.stem, N), heads = new THREE.InstancedMesh(headG, M.bloom, N); stems.castShadow = heads.castShadow = true; scene.add(stems, heads);
  const P = []; for (let i = 0; i < N; i++) { let x, z; do { x = -3.8 + R() * 4.6; z = -3.85 + R() * 2.1; } while (Math.hypot(x + 2.7, z + 2.6) < .55); P.push({ x, z, h: .45 + R() * .4, lean: (R() - .5) * .25, ry: R() * 6 }); }
  // fallen leaves for October, scattered on lawn and patio
  const NL = 70, leafG = new THREE.PlaneGeometry(.12, .08), leaves = new THREE.InstancedMesh(leafG, M.leaf, NL); const dm = new THREE.Object3D();
  for (let i = 0; i < NL; i++) { const a = R() * 6.28, rr = Math.sqrt(R()) * 3.4; dm.position.set(-2.4 + Math.cos(a) * rr * 1.1, .03, -1.2 + Math.sin(a) * rr); if (Math.abs(dm.position.x) > 3.9 || Math.abs(dm.position.z) > 3.9) dm.position.set(-1 + R(), .03, R() * 2); dm.rotation.set(-Math.PI / 2, 0, R() * 6); dm.updateMatrix(); leaves.setMatrixAt(i, dm.matrix); } leaves.receiveShadow = true; scene.add(leaves);

  /* the seasons: key values at spring, summer, fall, winter; everything in between is interpolated */
  const K = {
    lawn: [0x6aa84a, 0x4b8a36, 0x8a9748, 0xe8eef0], mulch: [0x4f3622, 0x47311f, 0x523822, 0xe2e8ea], grav: [0xc4bba8, 0xc8bfac, 0xbcb19a, 0xecf0f1], paver: [0xbdb5a6, 0xc4bcad, 0xb6ab98, 0xdde3e5],
    canopy: [0xf0b9c9, 0x3c7833, 0xd0682b, 0x3c7833], canopyS: [.9, 1, .96, 0], shrub: [0x4c8a3c, 0x3d7232, 0x46703a, 0xa9bcb6], stemS: [.55, 1, .85, .12], bloom: [0xe0455e, 0x8b6fc9, 0xc9a24a, 0xe9eef0], bloomS: [1, 1, .75, 0],
    leaf: [0, 0, 1, 0], snow: [0, 0, 0, 1], lamp: [0, 0, .25, 2.4], glow: [0, 0, .3, 2.2],
    sun: [0xfff3e2, 0xfff0d2, 0xffc98c, 0xc9d8ff], sunI: [2.5, 2.9, 2.2, 1.25], sunEl: [.95, 1.15, .55, .45], hemiI: [1.05, 1.1, .9, .8], bg: [0x1b3524, 0x1a3323, 0x26301e, 0x16232c]
  };
  const ca = new THREE.Color(), cb = new THREE.Color();
  const at = (arr, s) => { const f = Math.max(0, Math.min(3, s * 3)), i = Math.min(2, Math.floor(f)), t = f - i; return [arr[i], arr[i + 1], t]; };
  const num = (arr, s) => { const [a, b, t] = at(arr, s); return a + (b - a) * t; };
  const col = (arr, s, out) => { const [a, b, t] = at(arr, s); ca.setHex(a); cb.setHex(b); return out.lerpColors(ca, cb, t); };
  function apply(s) {
    col(K.lawn, s, M.lawn.color); col(K.mulch, s, M.mulch.color); col(K.grav, s, M.grav.color); col(K.paver, s, M.paver.color);
    col(K.canopy, s, M.canopy.color); canopy.scale.setScalar(Math.max(.001, num(K.canopyS, s))); canopy.visible = num(K.canopyS, s) > .01;
    col(K.shrub, s, M.shrub.color); col(K.bloom, s, M.bloom.color);
    const ss = num(K.stemS, s), bs = num(K.bloomS, s);
    for (let i = 0; i < N; i++) { const p = P[i], h = p.h * ss; dm.position.set(p.x, 0, p.z); dm.rotation.set(p.lean, p.ry, 0); dm.scale.set(1, Math.max(.001, h), 1); dm.updateMatrix(); stems.setMatrixAt(i, dm.matrix);
      dm.position.set(p.x, h * Math.cos(p.lean), p.z + h * Math.sin(p.lean)); dm.rotation.set(0, p.ry, 0); dm.scale.setScalar(Math.max(.001, bs)); dm.updateMatrix(); heads.setMatrixAt(i, dm.matrix); }
    stems.instanceMatrix.needsUpdate = heads.instanceMatrix.needsUpdate = true;
    M.leaf.opacity = num(K.leaf, s); leaves.visible = M.leaf.opacity > .01; M.snow.opacity = num(K.snow, s); cap.visible = bsnow.visible = M.snow.opacity > .01;
    M.lamp.emissiveIntensity = num(K.lamp, s); glow.intensity = num(K.glow, s);
    col(K.sun, s, sun.color); sun.intensity = num(K.sunI, s); hemi.intensity = num(K.hemiI, s); col(K.bg, s, BG); scene.fog.color.copy(BG);
    const el = num(K.sunEl, s), az = -.9 + s * .9; sun.position.set(Math.cos(az) * Math.cos(el) * 18, Math.sin(el) * 18, Math.sin(az) * Math.cos(el) * 18 + 4); sun.target.position.set(0, 0, 0); sun.target.updateMatrixWorld();
  }
  // camera: a three-quarter view of the block, fitted to the canvas, with a little lean toward the pointer
  const T = V(.1, .6, 0), A0 = .62, E0 = .5; let dist = 18, az = 0, taz = 0;
  const corners = []; for (const x of [-4.05, 4.05]) for (const y of [-2.2, 4.45]) for (const z of [-4.05, 4.05]) corners.push(V(x, y, z));
  const place = (d, a, e) => { cam.position.set(T.x + Math.sin(a) * Math.cos(e) * d, T.y + Math.sin(e) * d, T.z + Math.cos(a) * Math.cos(e) * d); cam.lookAt(T); cam.updateMatrixWorld(); };
  S.onSize = (w, h) => { cam.aspect = w / h; cam.clearViewOffset(); cam.updateProjectionMatrix(); const p = V(0, 0, 0); let lo = 6, hi = 120, box = null;
    const ext = d => { place(d, A0, E0); let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const q of corners) { p.copy(q).project(cam); x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); } return [x0, x1, y0, y1]; };
    for (let i = 0; i < 20; i++) { const mid = (lo + hi) / 2, b = ext(mid); if (Math.max(b[1] - b[0], b[3] - b[2]) / 2 > .92) lo = mid; else { hi = mid; box = b; } }
    dist = hi; box = box || ext(hi); cam.setViewOffset(w, h, (box[0] + box[1]) / 2 * w / 2, -(box[2] + box[3]) / 2 * h / 2, w, h); };
  const pm = e => { const r = host.getBoundingClientRect(); taz = ((e.clientX - r.left) / r.width - .5) * .2; S.kick(); };
  host.addEventListener('pointermove', pm);
  let s = 0, goal = 0;
  S.frame = (t, dt) => {
    const k = reduce ? 1 : 1 - Math.exp(-dt * 4); let busy = false;
    if (Math.abs(goal - s) > .0005) { s += (goal - s) * k; if (Math.abs(goal - s) < .0005) s = goal; apply(s); busy = true; }
    az += (taz - az) * (reduce ? 1 : 1 - Math.exp(-dt * 3)); if (Math.abs(taz - az) > .0005) busy = true;
    place(dist, A0 + az, E0); return busy;
  };
  apply(0); S.size();
  return { S, to(v, now) { goal = v; if (now) { s = v; apply(s); } S.kick(); },
    dispose() { host.removeEventListener('pointermove', pm); stemG.dispose(); headG.dispose(); leafG.dispose(); Object.values(M).forEach(m => m.dispose()); S.dispose(); } };
}

export const landscape = reskin({
  id: 'landscape', biz: 'Greenline Landscapes',
  fonts: 'Bricolage Grotesque:opsz,wght@12..96,500;12..96,600;12..96,700;12..96,800|Newsreader:ital,opsz,wght@0,6..72,400;1,6..72,400|Montserrat:wght@400;700|Open Sans:wght@400',
  logo: LG_dark, years: ['2016', '2026'], domain: 'greenline-landscapes.example',
  kicker: 'Website reskin &middot; sample project<b>2016 template, rebuilt</b>',
  pages: { home: '/', services: '/services', about: '/about', contact: '/estimate' },
  before: BEFORE, beforeW: 0, paintBefore,
  site: SITE, signature,
  wire: { bg: '#18301f', grid: 'rgba(182,227,107,.08)', line: 'rgba(182,227,107,.8)', text: 'rgba(182,227,107,.26)', media: 'rgba(182,227,107,.5)' },
  metrics: [['Estimate requests', '6/mo', '27/mo'], ['Load time', '7.3 s', '1.3 s'], ['Time on site', '0:41', '3:12']],
  notes: [
    { t: 'The work, in every season', now: 'One stock-photo carousel became a garden that grows as you scroll.', pg: 'home', sel: '.gl-plot' },
    { t: 'Upkeep explained by season', now: 'What happens in spring, summer, fall and winter, in plain words.', pg: 'home', sel: '.gl-seasons' },
    { t: 'Prices before the visit', now: 'Was "FREE ESTIMATES!!! CALL TODAY!!!". Now sample ranges for every service.', pg: 'services', sel: '.gl-price' },
    { t: 'An estimate form that asks the right things', now: 'Project, budget and address up front, so the first call is useful.', pg: 'contact', sel: '.gl-form' },
    { t: 'Phone-first', now: 'The carousel pushed everything below the fold on phones. Now the work leads.', pg: 'home', sel: '.gl-nav' }
  ],
  foot: 'Same crew, same yards. Now the site shows the work in every season and books the estimate.',
  cta: 'Grow my bookings',
  css: CSS
});
