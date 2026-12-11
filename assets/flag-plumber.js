// Flagship: Website reskin × Flowline Plumbing. The 2004 table-layout site (clip art drawn in code, a hit counter,
// a phone number you need glasses for) against its rebuild: a navy-and-paper technical sheet with a pinned call bar,
// sample price ranges, a one-minute booking form, and an x-ray house where each service lights up its own pipes.
import { reskin, hasGL, stage3d } from './reskin-rig.js';
const $ = (r, s) => r.querySelector(s), $$ = (r, s) => [...r.querySelectorAll(s)];
const LG_plumber = /*logo:plumber*/'<svg viewBox="0 0 165.1 44" role="img" aria-label="Flowline Plumbing"><path d="M8 41V20Q8 11 17 11H27" fill="none" stroke="#35d0ff" stroke-width="7"/><path d="M3.5 33H12.5M27 6.5V15.5" stroke="#35d0ff" stroke-width="3.2"/><path d="M30.5 21.5Q33.5 26.5 33.5 28.5A3 3 0 0 1 27.5 28.5Q27.5 26.5 30.5 21.5Z" fill="#fff"/><path d="M50 8.6q.6 0 1.6.2q.9.1 1.5.3v3.4h-1.3q-1 0-1.3.4q-.4.3-.4 1.2v.6h3v3.9h-3v11.4h-5.7v-11.4h-2.2v-3.9h2.2v-.6q0-3 1.4-4.2q1.5-1.3 4.2-1.3m10.4 21.4h-5.8v-21h5.8v21m11-15.7q4.1 0 6.4 2.1q2.3 2 2.3 5.9q0 4-2.3 6q-2.3 2-6.4 2q-4 0-6.3-2q-2.3-2-2.3-6q0-3.9 2.3-5.9q2.3-2.1 6.3-2.1m0 4q-2.8 0-2.8 3.2v1.7q0 3.2 2.8 3.2q2.9 0 2.9-3.2v-1.7q0-3.2-2.9-3.2m30.4 11.7h-5.7l-2.3-8.5h-.2l-2.4 8.5h-5.6l-5.6-15.3h6.2l2.3 9h.2l2.5-9h5.7l2.3 9h.2l2.4-9h5.6l-5.6 15.3m12.7 0h-5.7v-21h5.7v21m9.1-17.1h-5.8v-3.9h5.8v3.9m0 17.1h-5.8v-15.3h5.8v15.3m13.7-15.7q2.6 0 4 1.5q1.3 1.5 1.3 4.3v9.9h-5.8v-9.2q0-1-.5-1.6q-.5-.6-1.4-.6q-1.1 0-1.8.7q-.6.7-.6 1.7v9h-5.8v-15.3h4.7l.4 2.3q.9-1.2 2.4-1.9q1.4-.8 3.1-.8m16.1 0q4.2 0 6.4 2q2.2 2 2.2 6v1h-11.5q0 1.7.8 2.5q.7.9 2.3.9q1.5 0 2.2-.6q.6-.7.6-1.7h5.6q0 2.8-2.1 4.4q-2.1 1.5-6.2 1.5q-4.2 0-6.6-1.9q-2.3-2-2.3-6.1q0-3.9 2.3-5.9q2.3-2.1 6.3-2.1m.2 3.7q-2.7 0-3 2.6h5.6q0-1.2-.7-1.9q-.7-.7-1.9-.7" fill="#fff"/></svg>'/*/logo*/;
const PHONE = '(555) 014-2290';

/* ---------- the services, the pipes they light up, and a sample price ---------- */
const SYS = {
  leak: { n: '01', name: 'Leak or burst pipe', where: 'supply lines inside the walls', price: '$180–$650', on: ['cold', 'hot', 'leak'], col: '#4d8dff' },
  drain: { n: '02', name: 'Clogged drain', where: 'sink, tub and toilet drains', price: '$149–$320', on: ['drain'], col: '#e9e9e2' },
  heater: { n: '03', name: 'No hot water', where: 'the water heater and hot lines', price: '$160–$480', on: ['heater', 'hot'], col: '#ef5a3c' },
  sewer: { n: '04', name: 'Sewer line', where: 'from the house to the street', price: 'from $225', on: ['sewer'], col: '#4fb276' },
  fixture: { n: '05', name: 'Faucets, toilets, disposals', where: 'every fixture in the house', price: '$140–$420', on: ['fix'], col: '#ffffff' },
  repipe: { n: '06', name: 'Whole-home repipe', where: 'every supply line, start to finish', price: 'from $4,800', on: ['cold', 'hot'], col: '#3fd0ff' }
};
const ORDER = ['leak', 'heater', 'drain', 'sewer', 'fixture'];

/* ---------- the old site: 2004 ---------- */
const BEFORE = `<table class="o4t" cellpadding="0" cellspacing="0"><tr><td colspan="2" class="o4-ban"><canvas class="o4-cv" width="780" height="150"></canvas></td></tr>
<tr><td colspan="2" class="o4-mq"><span>*** NOW SERVING THE TRI-COUNTY AREA *** CALL FOR A FREE ESTIMATE *** NO JOB TOO BIG OR TOO SMALL *** </span></td></tr>
<tr><td class="o4-nav"><span>Home</span><span>About Us</span><span>Services</span><span>Water Heaters</span><span>Drain Cleaning</span><span>Coupons!! <em class="o4-new">NEW</em></span><span>Contact Us</span><span>Links</span>
<div class="o4-uc"><i></i><b>UNDER<br>CONSTRUCTION</b><small>Coupons page coming soon!</small></div><p class="o4-pay">We accept:<br>Cash · Checks<br>Most Major Credit Cards</p></td>
<td class="o4-main"><h1>Welcome to Flowline Plumbing!!</h1><canvas class="o4-art" width="170" height="140"></canvas>
<p>We are a family owned plumbing company serving the tri-county area. We do it all: <b>drains, water heaters, toilets, faucets, garbage disposals, sump pumps</b> and much much more! No job is too big or too small!!</p>
<p class="o4-blue">Our Services:</p><ul><li>Drain Cleaning</li><li>Water Heater Repair &amp; Installation</li><li>Leak Detection</li><li>Sewer Line Repair</li><li>Fixtures &amp; Remodels</li><li>24 Hour Emergency Service*</li></ul>
<div class="o4-cp"><b>$10 OFF</b><span>ANY DRAIN CLEANING</span><small>Must mention this web site. Not valid with other offers. Expires 12/31/04</small></div>
<p>Please browse our web site to learn more about us. If you have any questions please <u>click here</u> to email us!! <canvas class="o4-env" width="34" height="24"></canvas></p>
<p class="o4-sm">*Emergency service available at additional charge. Call for details.</p><p><u>Sign our Guestbook!</u> &nbsp;|&nbsp; <u>View our Guestbook</u></p></td></tr>
<tr><td colspan="2" class="o4-ft"><div class="o4-ct">You are visitor number <span><i>0</i><i>0</i><i>4</i><i>7</i><i>1</i><i>2</i></span></div>
<p>Best viewed at 800x600 resolution &middot; Last updated: March 2004</p><p>&copy; 2004 Flowline Plumbing. All rights reserved. | <u>Webmaster</u></p><p class="o4-ph">Call us: ${PHONE}</p></td></tr></table>`;

function paintBefore(old) {
  const ban = $(old, '.o4-cv'), art = $(old, '.o4-art'), env = $(old, '.o4-env');
  const draw = () => {
    if (ban) { const g = ban.getContext('2d'), w = 780, h = 150; g.clearRect(0, 0, w, h);
      let gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#6c9de4'); gr.addColorStop(.62, '#2a56b4'); gr.addColorStop(1, '#16337a'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      // clip-art waves
      g.fillStyle = 'rgba(160,210,255,.55)'; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 10) g.lineTo(x, 128 + Math.sin(x / 26) * 6); g.lineTo(w, h); g.fill();
      g.fillStyle = 'rgba(255,255,255,.35)'; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 10) g.lineTo(x, 138 + Math.sin(x / 19 + 1) * 4); g.lineTo(w, h); g.fill();
      // a chrome faucet with a drip, thick black outlines like 90s clip art
      g.save(); g.translate(26, 20); g.lineWidth = 3; g.strokeStyle = '#000'; g.lineJoin = 'round';
      gr = g.createLinearGradient(0, 0, 0, 60); gr.addColorStop(0, '#fff'); gr.addColorStop(.45, '#b9c2cc'); gr.addColorStop(.5, '#7d8794'); gr.addColorStop(1, '#dfe5ea'); g.fillStyle = gr;
      g.beginPath(); g.moveTo(10, 30); g.lineTo(70, 30); g.quadraticCurveTo(104, 30, 104, 62); g.lineTo(104, 74); g.lineTo(88, 74); g.lineTo(88, 62); g.quadraticCurveTo(88, 46, 70, 46); g.lineTo(10, 46); g.closePath(); g.fill(); g.stroke();
      g.fillRect(0, 22, 14, 32); g.strokeRect(0, 22, 14, 32);
      g.beginPath(); g.ellipse(46, 18, 18, 7, 0, 0, 7); g.fill(); g.stroke(); g.fillRect(42, 18, 8, 13); g.strokeRect(42, 18, 8, 13);
      gr = g.createRadialGradient(92, 92, 2, 96, 98, 16); gr.addColorStop(0, '#e8f6ff'); gr.addColorStop(.4, '#4aa8ff'); gr.addColorStop(1, '#0b4cc4'); g.fillStyle = gr;
      g.beginPath(); g.moveTo(96, 80); g.bezierCurveTo(108, 96, 110, 104, 96, 112); g.bezierCurveTo(82, 104, 84, 96, 96, 80); g.fill(); g.stroke();
      g.fillStyle = '#fff'; g.beginPath(); g.ellipse(92, 100, 2.5, 5, -.4, 0, 7); g.fill(); g.restore();
      // WordArt title: a dark extrusion, then a chrome-blue fill with a black outline
      const T = 'Flowline Plumbing'; g.font = 'italic bold 54px "Times New Roman", "Liberation Serif", serif'; g.textBaseline = 'alphabetic';
      for (let i = 7; i > 0; i--) { g.fillStyle = i > 1 ? '#0a1a44' : '#000'; g.fillText(T, 168 + i, 80 + i); }
      gr = g.createLinearGradient(0, 36, 0, 84); gr.addColorStop(0, '#ffffff'); gr.addColorStop(.48, '#bfe3ff'); gr.addColorStop(.52, '#2f78e6'); gr.addColorStop(1, '#d6efff'); g.fillStyle = gr; g.fillText(T, 168, 80);
      g.lineWidth = 1.6; g.strokeStyle = '#000'; g.strokeText(T, 168, 80);
      g.font = 'bold 19px "Comic Sans MS", "Comic Relief", cursive'; g.fillStyle = '#000'; g.fillText('Family Owned & Operated ~ Free Estimates!', 178, 113); g.fillStyle = '#fff'; g.fillText('Family Owned & Operated ~ Free Estimates!', 176, 111);
      // sparkles
      g.fillStyle = '#fff'; [[720, 30, 9], [745, 62, 6], [700, 76, 5], [640, 24, 5]].forEach(([x, y, r]) => { g.beginPath(); for (let k = 0; k < 8; k++) { const a = k * Math.PI / 4, q = k % 2 ? r * .3 : r; g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q); } g.fill(); }); }
    if (art) { const g = art.getContext('2d'); g.clearRect(0, 0, 170, 140); g.lineWidth = 3; g.strokeStyle = '#000'; g.lineJoin = 'round';
      // a cartoon pipe elbow, a red pipe wrench, three drops
      let gr = g.createLinearGradient(0, 40, 0, 74); gr.addColorStop(0, '#e9eef2'); gr.addColorStop(.5, '#8a96a3'); gr.addColorStop(1, '#c9d1d8'); g.fillStyle = gr;
      g.beginPath(); g.moveTo(6, 44); g.lineTo(96, 44); g.quadraticCurveTo(126, 44, 126, 74); g.lineTo(126, 132); g.lineTo(98, 132); g.lineTo(98, 78); g.quadraticCurveTo(98, 72, 92, 72); g.lineTo(6, 72); g.closePath(); g.fill(); g.stroke();
      g.save(); g.translate(64, 64); g.rotate(-.62); g.fillStyle = '#d42b1e'; g.fillRect(-8, -6, 86, 16); g.strokeRect(-8, -6, 86, 16); g.fillStyle = '#9aa4ae'; g.fillRect(-30, -14, 24, 32); g.strokeRect(-30, -14, 24, 32); g.fillRect(-40, -14, 10, 12); g.strokeRect(-40, -14, 10, 12); g.restore();
      [[40, 96], [58, 116], [30, 124]].forEach(([x, y]) => { const r = g.createRadialGradient(x - 2, y, 1, x, y + 2, 9); r.addColorStop(0, '#dff3ff'); r.addColorStop(1, '#1366e0'); g.fillStyle = r; g.beginPath(); g.moveTo(x, y - 10); g.bezierCurveTo(x + 8, y, x + 8, y + 6, x, y + 8); g.bezierCurveTo(x - 8, y + 6, x - 8, y, x, y - 10); g.fill(); g.stroke(); }); }
    if (env) { const g = env.getContext('2d'); g.clearRect(0, 0, 34, 24); g.fillStyle = '#fff8d8'; g.strokeStyle = '#000'; g.lineWidth = 1.5; g.fillRect(2, 3, 30, 19); g.strokeRect(2, 3, 30, 19); g.beginPath(); g.moveTo(2, 3); g.lineTo(17, 15); g.lineTo(32, 3); g.stroke(); }
  };
  draw(); document.fonts && document.fonts.ready.then(draw);
}

/* ---------- the new site ---------- */
const SITE = `<div class="fx-e rk-sticky" data-blk><i class="fx-dot" aria-hidden="true"></i><p><b class="lg-t">Water where it shouldn't be?</b><b class="sm-t">24/7 emergency line</b><span> A licensed plumber answers 24/7.</span></p><button type="button" data-demo="Demo: this would call ${PHONE}">Call ${PHONE}</button></div>
<header class="fx-nav" data-blk><button type="button" class="fx-lg" data-go="home" aria-label="Flowline Plumbing home">${LG_plumber}</button>
<nav class="fx-links" aria-label="Flowline Plumbing pages"><button type="button" data-go="home">Home</button><button type="button" data-go="services">Services</button><button type="button" data-go="about">About</button><button type="button" data-go="contact">Contact</button></nav>
<button type="button" class="fx-book" data-go="contact">Book a visit</button></header>
<main>
<section class="pg" data-pg="home" data-title="Home">
<div class="fx-hero" data-blk><div class="fx-hc"><p class="fx-lab"><i aria-hidden="true"></i>2 plumbers on call near you &middot; sample</p>
<h1>A plumber at your door, usually within the hour.</h1><p class="fx-lede">Tell us what's going on. You see a price range before we drive over, and get a text when the truck is on its way.</p>
<div class="fx-cta"><button type="button" class="fx-b1" data-go="contact">Book a visit</button><button type="button" class="fx-b2" data-go="services">See sample prices</button></div></div>
<figure class="fx-xr"><div class="fx-xr-c" data-media></div><figcaption class="fx-cap"><span>X-ray view</span><b class="fx-sys">Pick a problem to see where we'd work</b></figcaption></figure>
<div class="fx-pick"><p class="fx-q">What's going on?</p><ul>${Object.entries(SYS).map(([k, s]) => `<li><button type="button" data-sys="${k}" style="--sys:${s.col}"><span class="n">${s.n}</span><span class="t">${s.name}</span><span class="p">${s.price}</span></button></li>`).join('')}</ul><p class="fx-fine">Sample price ranges for this demo.</p></div></div>
<div class="fx-how" data-blk><div class="fx-sh"><span class="fx-k">01 &mdash; How a visit works</span><h2>No call center. No surprise invoice.</h2></div>
<div class="fx-dim" aria-hidden="true"><i></i><span>about an hour from request to door &middot; sample</span><i></i></div>
<ol class="fx-steps"><li><em>01</em><b>Tell us what's wrong</b><p>Two minutes online, or call. A photo helps us bring the right parts.</p></li><li><em>02</em><b>See the price range first</b><p>A flat range before we drive over. You approve the final price before any work starts.</p></li><li><em>03</em><b>Track the truck</b><p>A text with your plumber's name, a photo and a live arrival window.</p></li></ol></div>
<div class="fx-area" data-blk><svg class="fx-map" viewBox="0 0 320 250" data-media role="img" aria-label="Service area map: about 25 miles around the shop"><path d="M-10 196C60 170 92 206 150 178S250 120 330 132" fill="none" stroke="#9fc4d8" stroke-width="9" stroke-linecap="round"/><g fill="none" stroke="#c3ccd1" stroke-width="2"><path d="M20 20L300 230M10 120H310M160 0V250M40 240L290 10"/></g><circle cx="160" cy="122" r="98" fill="rgba(63,208,255,.08)" stroke="#0a1624" stroke-width="1.4" stroke-dasharray="5 5"/><circle cx="160" cy="122" r="6" fill="#ff4a36"/><circle cx="160" cy="122" r="12" fill="none" stroke="#ff4a36" stroke-width="1.5"/><g fill="#0a1624" font-family="IBM Plex Mono, monospace" font-size="10.5"><circle cx="92" cy="74" r="3"/><text x="99" y="78">Millbrook</text><circle cx="222" cy="86" r="3"/><text x="229" y="90">Ashford</text><circle cx="110" cy="168" r="3"/><text x="54" y="160">Riverton</text><circle cx="214" cy="170" r="3"/><text x="221" y="174">Cedar Falls</text><circle cx="168" cy="40" r="3"/><text x="175" y="44">Granby</text><circle cx="64" cy="122" r="3"/><text x="18" y="114">Oak Hollow</text></g><text x="173" y="134" font-family="IBM Plex Mono, monospace" font-size="10" fill="#ff4a36">shop</text><text x="194" y="226" font-family="IBM Plex Mono, monospace" font-size="10" fill="#5f6e7a">25 mi</text></svg>
<div class="fx-ai"><span class="fx-k">02 &mdash; Where and when</span><h2>About 25 miles around the shop.</h2><p>Outside the ring? Ask. We often can, with a small travel charge (sample).</p>
<dl class="fx-hrs"><div><dt>Office</dt><dd>Mon&ndash;Sat &middot; 7 am &ndash; 7 pm</dd></div><div><dt>Emergency line</dt><dd>24 hours, holidays too</dd></div><div><dt>Text us</dt><dd>${PHONE}</dd></div></dl></div></div>
<div class="fx-band" data-blk><h2>Leaking right now?</h2><p>Find your main shutoff first (usually where the water line enters the house), then call.</p><button type="button" class="fx-b1" data-demo="Demo: this would call ${PHONE}">Call ${PHONE}</button></div>
</section>
<section class="pg" data-pg="services" data-title="Services" hidden>
<div class="fx-ph fx-pt" data-blk><dl class="fx-tb" aria-hidden="true"><div><dt>Flowline Plumbing</dt><dd>Price guide</dd></div><div><dt>Sheet</dt><dd>02 / 04</dd></div><div class="w"><dt>Rev. 2026.1</dt><dd>All prices are samples</dd></div></dl><span class="fx-k">Services &amp; sample prices</span><h1>A flat range before we drive over.</h1><p>Every visit starts with a range. Your plumber confirms the final price on site before any work begins. The figures below are samples for this demo.</p></div>
<div class="fx-svc">${[
  ['A', 'Leaks &amp; pipes', [['Leak find &amp; fix', 'Locate, open up, repair, close up. Drywall patch quoted separately.', '1&ndash;3 hrs', '$180&ndash;$650'], ['Burst pipe, after hours', 'Water off, pipe repaired, area dried out enough to use.', 'Same night', '$320&ndash;$900'], ['Whole-home repipe', 'Old galvanized or polybutylene out, PEX or copper in.', '2&ndash;4 days', 'from $4,800']]],
  ['B', 'Drains &amp; sewer', [['Sink, tub or shower drain', 'Cleared by cable, with a camera look if it keeps coming back.', '~1 hr', '$149&ndash;$260'], ['Main line clearing', 'From the cleanout to the street.', '1&ndash;2 hrs', '$240&ndash;$480'], ['Sewer camera inspection', 'Video of your line, sent to your phone.', '~1 hr', '$225 flat'], ['Sewer line repair', 'Spot repair or trenchless liner.', '1&ndash;2 days', 'from $1,800']]],
  ['C', 'Water heaters', [['Repair', 'Thermostat, element, gas valve or anode.', '1&ndash;2 hrs', '$160&ndash;$480'], ['Tank replacement, 40&ndash;50 gal', 'Haul-away and permit included.', 'Half day', '$1,450&ndash;$2,900'], ['Tankless install', 'Sizing, venting and a gas line check.', '1 day', '$3,200&ndash;$5,400']]],
  ['D', 'Fixtures', [['Faucet or toilet install', 'Your fixture or ours.', '1&ndash;2 hrs', '$140&ndash;$320'], ['Garbage disposal', 'Swap or new install.', '~1 hr', '$220&ndash;$420'], ['Sump pump', 'Replace or add a battery backup.', '2&ndash;3 hrs', '$480&ndash;$1,200']]]
].map(([k, h, rows]) => `<section class="fx-g" data-blk><h2><span>${k}</span>${h}</h2><div class="fx-rows">${rows.map(r => `<div class="fx-row"><b>${r[0]}</b><p>${r[1]}</p><span class="fx-t">${r[2]}</span><span class="fx-pr">${r[3]}</span></div>`).join('')}</div></section>`).join('')}</div>
<aside class="fx-em" data-blk><b>Not sure what it is?</b><p>Describe it or send a photo. We'll tell you which visit to book, free.</p><button type="button" class="fx-b2" data-go="contact">Describe the problem</button></aside>
</section>
<section class="pg" data-pg="about" data-title="About" hidden>
<div class="fx-ph fx-pt" data-blk><dl class="fx-tb" aria-hidden="true"><div><dt>Flowline Plumbing</dt><dd>Crew &amp; standards</dd></div><div><dt>Sheet</dt><dd>03 / 04</dd></div><div class="w"><dt>Rev. 2026.1</dt><dd>All prices are samples</dd></div></dl><span class="fx-k">About Flowline</span><h1>Small crew. Clean work. Straight answers.</h1><p>We're a handful of licensed plumbers with two trucks and one rule: you know the price before we touch anything.</p></div>
<div class="fx-nums" data-blk><div><b>~45<small>min</small></b><span>typical arrival in the service area</span></div><div><b>1<small>yr</small></b><span>guarantee on our labor</span></div><div><b>$0</b><span>extra for evenings and weekends</span></div><p class="fx-fine">All figures are samples for this demo.</p></div>
<div class="fx-ab"><div class="fx-pro" data-blk><h2>Every visit, every time</h2><ul><li><b>Shoe covers and drop cloths</b>We leave the floor the way we found it.</li><li><b>Price approved first</b>Written on your phone before work starts.</li><li><b>Old parts shown to you</b>So you see what failed and why.</li><li><b>Photos of the finished job</b>Texted to you, kept on file for next time.</li></ul></div>
<div class="fx-kit" data-blk><h2>On every truck</h2><ul><li>Sewer camera</li><li>Thermal camera for hidden leaks</li><li>PEX and copper fittings</li><li>Common water heater parts</li><li>Drain machine, 100 ft</li><li>Shutoff keys for every meter type</li></ul></div></div>
</section>
<section class="pg" data-pg="contact" data-title="Contact" hidden>
<div class="fx-ct"><div class="fx-ph fx-ci" data-blk><span class="fx-k">Book a visit</span><h1>Tell us what's going on.</h1><p>We text back a price range and an arrival window. If water is coming through a ceiling, call instead.</p>
<button type="button" class="fx-big" data-demo="Demo: this would call ${PHONE}"><small>24/7 line</small>${PHONE}</button>
<dl class="fx-hrs"><div><dt>Office</dt><dd>Mon&ndash;Sat &middot; 7 am &ndash; 7 pm</dd></div><div><dt>Emergency</dt><dd>24 hours</dd></div><div><dt>Email</dt><dd>hello@flowline-plumbing.example</dd></div></dl></div>
<form class="fx-form" data-blk novalidate><fieldset class="fx-chips"><legend>What's the problem?</legend>${['Leak', 'Drain', 'Water heater', 'Sewer', 'Fixture', 'Something else'].map((t, i) => `<label><input type="radio" name="fx-p" value="${i}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</fieldset>
<div class="fx-two"><label class="fx-f"><span>Name</span><input type="text" autocomplete="off" placeholder="First and last name"></label><label class="fx-f"><span>Mobile</span><input type="tel" autocomplete="off" placeholder="(555) 000-0000"></label></div>
<label class="fx-f"><span>Street address or ZIP</span><input type="text" autocomplete="off" placeholder="Where should we come?"></label>
<fieldset class="fx-chips"><legend>When?</legend>${['As soon as possible', 'Today', 'This week'].map((t, i) => `<label><input type="radio" name="fx-w" value="${i}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</fieldset>
<label class="fx-f"><span>Anything else?</span><textarea rows="3" placeholder="Where is it, and how long has it been going on?"></textarea></label>
<button type="submit" class="fx-b1">Request a visit</button><p class="rk-sent" role="status">Demo form: nothing was sent. On your real site this lands in your inbox and on your phone right away.</p></form></div>
</section>
</main>
<footer class="fx-ft" data-blk><div class="fx-fl">${LG_plumber}<p>Licensed &amp; insured &middot; License PL-000000 (sample)</p></div><nav aria-label="Footer"><button type="button" data-go="home">Home</button><button type="button" data-go="services">Services</button><button type="button" data-go="about">About</button><button type="button" data-go="contact">Contact</button></nav><p>${PHONE}<br>hello@flowline-plumbing.example</p></footer>`;

const S = '.w-plumber .s-plumber', O = '.w-plumber .o-plumber';
const CSS = `.w-plumber{--rk-scan:#7fe3ff;--rk-bg:#0c1b2c;--rk-fg:#e6eef4;--rk-mute:#8ea3b4;--rk-line:rgba(140,190,230,.22);--rk-acc:#3fd0ff;--rk-acc-fg:#07131f;--rk-hov:rgba(63,208,255,.09);--rk-chrome:#16293f;--rk-chrome-fg:#a9bccb;--rk-edge:rgba(120,180,230,.18);--rk-font:'IBM Plex Sans',sans-serif;--rk-kf:500 11px/1.4 'IBM Plex Mono',monospace;--rk-hf:400 18px/1.15 'Archivo Black',sans-serif;--rk-mf:600 16px/1.1 'IBM Plex Mono',monospace;--rk-r:4px;--rk-site:#f2f4f1;--lg:34px;
background-image:linear-gradient(rgba(120,180,230,.06) 1px,transparent 1px),linear-gradient(90deg,rgba(120,180,230,.06) 1px,transparent 1px);background-size:28px 28px}
/* --- 2004 --- */
${O}{background:#3a6aa8 repeating-linear-gradient(45deg,rgba(255,255,255,.07) 0 2px,transparent 2px 9px);padding:14px 0 30px;font:13px/1.35 'Times New Roman','Liberation Serif',serif;color:#000}
${O} .o4t{width:780px;margin:0 auto;background:#fff;border:3px ridge #9cc4ff;border-collapse:collapse}
${O} .o4-ban{line-height:0;border-bottom:2px solid #000}${O} .o4-cv{display:block;width:780px;height:150px}
${O} .o4-mq{background:#000;color:#ffef3a;font:bold 13px Arial,sans-serif;white-space:nowrap;overflow:hidden;padding:3px 0}
${O} .o4-mq span{display:inline-block;padding-left:20px;animation:o4m 16s linear infinite}
@keyframes o4m{to{transform:translateX(-50%)}}
${O} .o4-nav{width:150px;vertical-align:top;background:#003366;padding:10px 8px}
${O} .o4-nav>span{display:block;margin:0 0 5px;padding:4px 2px;background:#c0c0c0;border:2px outset #f2f2f2;font:bold 11px Verdana,'DejaVu Sans',sans-serif;text-align:center;color:#000}
${O} .o4-new{font:bold 9px Arial;color:#fff;background:#e00;padding:0 2px;font-style:normal;animation:o4b 1s steps(1) infinite}
@keyframes o4b{50%{opacity:0}}
${O} .o4-uc{margin:14px 0 8px;padding:6px;background:#fff;border:2px solid #000;text-align:center;font:bold 10px Arial,sans-serif}
${O} .o4-uc i{display:block;height:12px;margin:0 0 4px;background:repeating-linear-gradient(45deg,#f08c00 0 7px,#000 7px 14px)}
${O} .o4-uc small{display:block;font:9px Arial;margin-top:3px;color:#c00}
${O} .o4-pay{color:#fff;font:10px Verdana,sans-serif;text-align:center;margin:10px 0 0}
${O} .o4-main{vertical-align:top;padding:12px 16px 14px}
${O} h1{font:bold 25px 'Comic Sans MS','Comic Relief',cursive;color:#003399;margin:2px 0 10px;text-shadow:2px 2px 0 #b8d4ff}
${O} .o4-art{float:right;width:170px;height:140px;margin:0 0 6px 10px}
${O} p{margin:0 0 10px}${O} ul{margin:0 0 12px;padding-left:22px;list-style:square;color:#003399}${O} li{margin:0 0 2px;color:#000}
${O} .o4-blue{color:#003399;font:bold 16px 'Comic Sans MS','Comic Relief',cursive;margin:0 0 4px}
${O} u{color:#00e;cursor:default}
${O} .o4-cp{clear:both;display:block;width:300px;margin:6px 0 14px;padding:8px 10px;border:2px dashed #c00;background:#fffbe0;text-align:center}
${O} .o4-cp b{display:block;font:bold 30px Impact,'Anton',sans-serif;color:#c00;letter-spacing:.02em}${O} .o4-cp span{display:block;font:bold 13px Arial}${O} .o4-cp small{display:block;font:10px Arial;color:#555;margin-top:3px}
${O} .o4-env{width:34px;height:24px;vertical-align:middle}
${O} .o4-sm{font-size:10px;color:#666}
${O} .o4-ft{background:#dfe8f5;border-top:2px solid #003366;text-align:center;padding:10px 0 12px;font:11px Arial,sans-serif;color:#333}
${O} .o4-ft p{margin:3px 0}
${O} .o4-ct span{display:inline-flex;gap:1px;margin-left:4px;vertical-align:middle}${O} .o4-ct i{display:inline-block;width:13px;padding:1px 0;background:#000;color:#3f3;font:bold 13px 'Courier New','Liberation Mono',monospace;font-style:normal}
${O} .o4-ph{font-size:9px;color:#888}
@media (prefers-reduced-motion:reduce){${O} .o4-mq span,${O} .o4-new{animation:none}}
/* --- the new site --- */
${S}{--ink:#0a1624;--ink2:#12263c;--paper:#f2f4f1;--paper2:#e7ebe8;--rule:#cdd5d8;--cyan:#3fd0ff;--red:#e8402d;--mute:#5d6c78;--px:clamp(16px,3.6cqi,44px);background:var(--paper);color:var(--ink);font:400 15px/1.55 'IBM Plex Sans',sans-serif}
${S} h1,${S} h2{font-family:'Archivo Black',sans-serif;font-weight:400;letter-spacing:-.015em;margin:0}
${S} h1{font-size:clamp(34px,4.6cqi,60px);line-height:.98}
${S} h2{font-size:clamp(24px,3.1cqi,38px);line-height:1.04}
${S} p{margin:0}
${S} .fx-k{display:block;font:500 11.5px/1.3 'IBM Plex Mono',monospace;letter-spacing:.1em;text-transform:uppercase;color:var(--mute);margin:0 0 12px}
${S} .fx-fine{font:400 11.5px/1.4 'IBM Plex Mono',monospace;color:#7f8e99;margin-top:10px}
${S} .fx-b1,${S} .fx-b2{display:inline-flex;align-items:center;min-height:46px;padding:0 20px;border-radius:3px;font:600 15px 'IBM Plex Sans',sans-serif}
${S} .fx-b1{border:0;background:var(--cyan);color:var(--ink)}${S} .fx-b1:hover{background:#7fe0ff}
${S} .fx-b2{border:1px solid currentColor;background:none}
${S} .fx-e{display:flex;align-items:center;gap:12px;padding:7px var(--px);background:var(--red);color:#fff;font:400 13.5px/1.3 'IBM Plex Sans',sans-serif}
${S} .fx-e b{font-weight:600}${S} .fx-e .sm-t{display:none}
${S} .fx-dot{flex:none;width:8px;height:8px;border-radius:50%;background:#fff;animation:fxPing 1.8s ease-out infinite}
@keyframes fxPing{0%{box-shadow:0 0 0 0 rgba(255,255,255,.7)}100%{box-shadow:0 0 0 9px rgba(255,255,255,0)}}
${S} .fx-e button{margin-left:auto;flex:none;min-height:34px;padding:0 14px;border:0;border-radius:2px;background:#fff;color:var(--red);font:600 13px 'IBM Plex Mono',monospace}
${S} .fx-nav{display:flex;align-items:center;gap:clamp(10px,2.6cqi,32px);padding:12px var(--px);background:var(--ink);color:#e8f1f6;border-bottom:1px solid rgba(255,255,255,.09)}
${S} .fx-lg{padding:0;border:0;background:none;line-height:0;margin-right:auto}${S} .fx-lg svg{display:block;height:34px;width:auto}
${S} .fx-links{display:flex;gap:2px}
${S} .fx-links button{min-height:40px;padding:0 13px;border:0;background:none;color:#a9bccb;font:500 14px 'IBM Plex Sans',sans-serif;border-radius:2px}
${S} .fx-links button:hover{color:#fff}${S} .fx-links button[aria-current]{color:#fff;box-shadow:inset 0 -2px 0 var(--cyan)}
${S} .fx-book{min-height:40px;padding:0 16px;border:0;border-radius:3px;background:var(--cyan);color:var(--ink);font:600 14px 'IBM Plex Sans',sans-serif}
${S} .pg.in{animation:fxIn .34s cubic-bezier(.2,.8,.2,1) both}
@keyframes fxIn{from{opacity:0;transform:translateY(10px)}}
/* hero */
${S} .fx-hero{display:grid;grid-template-columns:minmax(0,4.7fr) minmax(0,6.3fr);grid-template-rows:auto auto;gap:0 clamp(22px,4.4cqi,64px);padding:clamp(28px,4.6cqi,60px) var(--px) clamp(26px,3.6cqi,44px);background:var(--ink);color:#e8f1f6;background-image:linear-gradient(rgba(120,190,240,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(120,190,240,.05) 1px,transparent 1px);background-size:32px 32px}
${S} .fx-hc{grid-column:1;grid-row:1}
${S} .fx-lab{display:flex;align-items:center;gap:8px;margin:0 0 18px;font:500 12px 'IBM Plex Mono',monospace;letter-spacing:.04em;color:#9fb3c2}
${S} .fx-lab i{width:8px;height:8px;border-radius:50%;background:#3ed17f;box-shadow:0 0 0 3px rgba(62,209,127,.2)}
${S} .fx-hero h1{color:#fff;margin:0 0 18px;max-width:12em}
${S} .fx-lede{max-width:31em;color:#b6c6d2;font-size:clamp(15px,1.55cqi,17px);margin:0 0 24px}
${S} .fx-cta{display:flex;gap:10px;flex-wrap:wrap}${S} .fx-hero .fx-b2{color:#fff;border-color:rgba(255,255,255,.32)}
${S} .fx-xr{grid-column:2;grid-row:1/3;margin:0;display:flex;flex-direction:column;align-self:stretch}
${S} .fx-xr-c{position:relative;flex:1 1 auto;min-height:420px;width:100%}
${S} .fx-xr-c canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
${S} .fx-nogl{position:absolute;inset:0;display:grid;place-items:center;font:500 12px 'IBM Plex Mono',monospace;color:#8fa5b6;border:1px dashed rgba(255,255,255,.2)}
${S} .fx-cap{display:flex;justify-content:space-between;align-items:baseline;gap:14px;padding-top:10px;border-top:1px solid rgba(255,255,255,.13);font:500 12px/1.4 'IBM Plex Mono',monospace;color:#7f97a9}
${S} .fx-cap b{font-weight:500;color:#fff;text-align:right}${S} .fx-cap em{font-style:normal;color:#9fb3c2}
${S} .fx-pick{grid-column:1;grid-row:2;align-self:end;margin-top:34px}
${S} .fx-q{font:500 11.5px 'IBM Plex Mono',monospace;letter-spacing:.1em;text-transform:uppercase;color:#7f97a9;margin:0 0 8px}
${S} .fx-pick ul{list-style:none;margin:0;padding:0;border-top:1px solid rgba(255,255,255,.14)}
${S} .fx-pick button{position:relative;display:grid;grid-template-columns:30px minmax(0,1fr) auto;align-items:center;gap:10px;width:100%;min-height:44px;padding:6px 6px;border:0;border-bottom:1px solid rgba(255,255,255,.12);background:none;color:#d6e2ea;text-align:left;font:500 15px/1.25 'IBM Plex Sans',sans-serif;transition:background .2s,color .2s}
${S} .fx-pick .n{font:500 11px 'IBM Plex Mono',monospace;color:#5f7789}
${S} .fx-pick .p{font:500 12.5px 'IBM Plex Mono',monospace;color:#8fa5b6;white-space:nowrap}
${S} .fx-pick button::before{content:"";position:absolute;left:0;top:-1px;bottom:-1px;width:2px;background:var(--sys);transform:scaleY(0);transition:transform .2s}
${S} .fx-pick button:hover,${S} .fx-pick button.on{color:#fff;background:linear-gradient(90deg,rgba(120,200,255,.1),transparent 80%)}
${S} .fx-pick button.on::before{transform:none}${S} .fx-pick button.on .n,${S} .fx-pick button.on .p{color:#fff}
${S} .fx-hero .fx-fine{color:#5f7789}
/* how */
${S} .fx-how{padding:clamp(40px,6cqi,80px) var(--px) clamp(36px,5cqi,64px)}
${S} .fx-sh{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.4fr);gap:20px;align-items:end;margin-bottom:30px}${S} .fx-sh .fx-k{margin:0 0 6px}
${S} .fx-dim{display:flex;align-items:center;gap:12px;margin:0 0 -1px;font:500 11.5px 'IBM Plex Mono',monospace;color:var(--mute)}
${S} .fx-dim i{flex:1;height:9px;border-left:1px solid var(--ink);border-right:1px solid var(--ink);background:linear-gradient(var(--ink),var(--ink)) center/100% 1px no-repeat}
${S} .fx-steps{list-style:none;margin:14px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));border-top:1px solid var(--ink)}
${S} .fx-steps li{padding:22px clamp(14px,2.4cqi,28px) 4px 0;border-right:1px solid var(--rule);margin-right:clamp(14px,2.4cqi,28px)}
${S} .fx-steps li:last-child{border-right:0;margin-right:0}
${S} .fx-steps em{display:block;font:400 40px/1 'Archivo Black',sans-serif;font-style:normal;color:transparent;-webkit-text-stroke:1.2px var(--ink);margin-bottom:14px}
${S} .fx-steps b{display:block;font:600 17px/1.3 'IBM Plex Sans',sans-serif;margin-bottom:6px}${S} .fx-steps p{color:var(--mute)}
/* area */
${S} .fx-area{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:clamp(24px,5cqi,70px);align-items:center;margin:0 var(--px);padding:clamp(30px,4.6cqi,56px) 0;border-top:1px solid var(--rule)}
${S} .fx-map{width:100%;height:auto;display:block;background:var(--paper2);border-radius:2px}
${S} .fx-ai h2{margin-bottom:12px}${S} .fx-ai>p{color:var(--mute);max-width:30em}
${S} .fx-hrs{margin:22px 0 0;display:grid;border-top:1px solid var(--ink)}
${S} .fx-hrs div{display:grid;grid-template-columns:minmax(0,10em) minmax(0,1fr);gap:12px;padding:10px 0;border-bottom:1px solid var(--rule)}
${S} .fx-hrs dt{font:500 11.5px/1.6 'IBM Plex Mono',monospace;text-transform:uppercase;letter-spacing:.08em;color:var(--mute)}${S} .fx-hrs dd{margin:0;font-weight:500;overflow-wrap:anywhere}
${S} .fx-band{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr) auto;gap:14px 30px;align-items:center;padding:clamp(26px,3.6cqi,40px) var(--px);background:var(--red);color:#fff}
${S} .fx-band p{color:#ffe1dc}${S} .fx-band .fx-b1{background:#fff;color:var(--red)}
/* inner pages */
${S} .fx-ph{padding:clamp(34px,5.4cqi,72px) var(--px) clamp(24px,3.4cqi,40px)}
${S} .fx-ph h1{max-width:13em;margin-bottom:14px}${S} .fx-ph>p{max-width:38em;color:var(--mute);font-size:clamp(15px,1.5cqi,17px)}
${S} .fx-pt{position:relative;padding-right:calc(var(--px) + 250px)}
${S} .fx-tb{position:absolute;right:var(--px);top:clamp(34px,5.4cqi,72px);width:230px;margin:0;display:grid;grid-template-columns:1fr auto;border:1.5px solid var(--ink);font:500 11px/1.3 'IBM Plex Mono',monospace;text-transform:uppercase;letter-spacing:.06em}
${S} .fx-tb div{padding:8px 10px;border-right:1px solid var(--ink)}${S} .fx-tb div:nth-child(2){border-right:0}${S} .fx-tb .w{grid-column:1/-1;border-right:0;border-top:1px solid var(--ink)}
${S} .fx-tb dt{color:var(--mute);font-size:9.5px}${S} .fx-tb dd{margin:3px 0 0;color:var(--ink);font-weight:600}
${S} .fx-svc{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:0 clamp(20px,4cqi,56px);padding:0 var(--px)}
${S} .fx-g{padding:6px 0 26px}
${S} .fx-g h2{display:flex;align-items:baseline;gap:12px;font-size:clamp(20px,2.3cqi,26px);padding:12px 0;border-bottom:2px solid var(--ink)}
${S} .fx-g h2 span{font:500 12px 'IBM Plex Mono',monospace;color:var(--mute)}
${S} .fx-row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 16px;padding:12px 0;border-bottom:1px solid var(--rule)}
${S} .fx-row b{font-weight:600}${S} .fx-row p{grid-column:1;color:var(--mute);font-size:14px}
${S} .fx-pr{grid-column:2;grid-row:1;font:600 14px 'IBM Plex Mono',monospace;text-align:right;white-space:nowrap}
${S} .fx-t{grid-column:2;grid-row:2;font:400 12px 'IBM Plex Mono',monospace;color:var(--mute);text-align:right;white-space:nowrap}
${S} .fx-em{display:flex;flex-wrap:wrap;align-items:center;gap:10px 24px;margin:10px var(--px) clamp(34px,5cqi,60px);padding:20px 22px;background:var(--ink);color:#e8f1f6;border-radius:3px}
${S} .fx-em b{font:400 20px 'Archivo Black',sans-serif}${S} .fx-em p{flex:1 1 18em;color:#a9bccb}
${S} .fx-nums{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));margin:0 var(--px);border-top:2px solid var(--ink)}
${S} .fx-nums div{padding:20px 18px 22px 0;border-right:1px solid var(--rule);margin-right:18px}${S} .fx-nums div:nth-child(3){border-right:0;margin-right:0}
${S} .fx-nums b{display:block;font:400 clamp(40px,6cqi,72px)/1 'Archivo Black',sans-serif;letter-spacing:-.03em}${S} .fx-nums small{font:500 .3em 'IBM Plex Mono',monospace;letter-spacing:0;margin-left:4px}
${S} .fx-nums span{display:block;margin-top:8px;color:var(--mute)}${S} .fx-nums .fx-fine{grid-column:1/-1;margin:0 0 6px}
${S} .fx-ab{display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,1fr);gap:clamp(20px,4cqi,56px);padding:clamp(30px,4.6cqi,56px) var(--px) clamp(36px,5cqi,64px)}
${S} .fx-ab h2{font-size:clamp(22px,2.6cqi,30px);margin-bottom:16px}
${S} .fx-pro ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:18px 22px}
${S} .fx-pro li{padding-top:12px;border-top:1px solid var(--ink);color:var(--mute)}${S} .fx-pro li b{display:block;color:var(--ink);font-weight:600;margin-bottom:4px}
${S} .fx-kit{padding:22px;background:var(--ink);color:#e8f1f6;border-radius:3px}
${S} .fx-kit ul{list-style:none;margin:0;padding:0;font:500 13.5px/1.4 'IBM Plex Mono',monospace;color:#b6c6d2}
${S} .fx-kit li{display:flex;gap:10px;padding:8px 0;border-bottom:1px dashed rgba(255,255,255,.16)}${S} .fx-kit li::before{content:"+";color:var(--cyan)}
${S} .fx-ct{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.25fr);gap:clamp(20px,4cqi,56px);padding:0 var(--px) clamp(36px,5cqi,64px)}
${S} .fx-ci{padding-left:0;padding-right:0}
${S} .fx-big{display:grid;margin:24px 0 6px;padding:14px 18px;min-height:46px;border:0;border-radius:3px;background:var(--red);color:#fff;font:400 clamp(22px,3cqi,32px)/1.1 'Archivo Black',sans-serif;text-align:left}
${S} .fx-big small{font:500 11px 'IBM Plex Mono',monospace;letter-spacing:.1em;text-transform:uppercase;opacity:.85;margin-bottom:4px}
${S} .fx-form{align-self:start;margin-top:clamp(34px,5.4cqi,72px);padding:clamp(18px,2.6cqi,28px);background:#fff;border:1px solid var(--rule);border-top:3px solid var(--ink);border-radius:2px;display:grid;gap:16px}
${S} .fx-chips{border:0;margin:0;padding:0;display:flex;flex-wrap:wrap;gap:6px}
${S} .fx-chips legend{width:100%;padding:0;margin-bottom:8px;font:500 11.5px 'IBM Plex Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:var(--mute)}
${S} .fx-chips label{position:relative;display:inline-flex;cursor:pointer}
${S} .fx-chips input{position:absolute;opacity:0;width:1px;height:1px;pointer-events:none}
${S} .fx-chips span{display:inline-flex;align-items:center;min-height:40px;padding:0 13px;border:1px solid var(--rule);border-radius:2px;font-size:14px;background:var(--paper)}
${S} .fx-chips input:checked+span{background:var(--ink);border-color:var(--ink);color:#fff}
${S} .fx-chips input:focus-visible+span{outline:2px solid var(--cyan);outline-offset:2px}
${S} .fx-two{display:grid;grid-template-columns:1fr 1fr;gap:12px}
${S} .fx-f{display:grid;gap:6px}${S} .fx-f>span{font:500 11.5px 'IBM Plex Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:var(--mute)}
${S} .fx-f input,${S} .fx-f textarea{width:100%;min-height:44px;padding:10px 12px;border:1px solid var(--rule);border-radius:2px;background:var(--paper);font:400 15px 'IBM Plex Sans',sans-serif;color:var(--ink)}
${S} .fx-f textarea{resize:none}${S} .fx-f :focus{outline:2px solid var(--cyan);outline-offset:1px;background:#fff}
${S} .fx-form .fx-b1{justify-self:start}
${S} .rk-sent{padding:12px 14px;background:#e3f7ea;border-left:3px solid #2e9e5b;font-size:14px}
${S} .fx-ft{display:grid;grid-template-columns:minmax(0,1.2fr) auto minmax(0,1fr);gap:20px 40px;align-items:start;padding:30px var(--px) 34px;background:var(--ink);color:#a9bccb;font-size:13.5px}
${S} .fx-fl svg{display:block;height:30px;width:auto;margin-bottom:10px}
${S} .fx-ft nav{display:grid;grid-template-columns:repeat(2,auto);gap:0 18px}${S} .fx-ft nav button{min-height:40px;padding:0;border:0;background:none;color:#d6e2ea;text-align:left;font:500 14px 'IBM Plex Sans',sans-serif}
${S} .fx-ft>p{text-align:right;font-family:'IBM Plex Mono',monospace;font-size:13px;overflow-wrap:anywhere}
@container site (max-width:720px){
${S} .fx-pt{padding-right:var(--px)}${S} .fx-tb{display:none}${S} .fx-e button{min-height:40px}${S} .fx-e p span,${S} .fx-e .lg-t{display:none}${S} .fx-e .sm-t{display:inline}${S} .fx-dim{display:none}${S} .fx-hrs div{grid-template-columns:minmax(0,7.5em) minmax(0,1fr)}${S} .fx-xr-c{min-height:0;aspect-ratio:1}
${S} .fx-nav{flex-wrap:wrap;row-gap:8px}
${S} .fx-lg svg{height:30px}
${S} .fx-links{order:3;width:100%;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:0;border-top:1px solid rgba(255,255,255,.1);margin:0 calc(var(--px) * -1);width:calc(100% + var(--px) * 2);padding:0 calc(var(--px) - 6px)}
${S} .fx-links button{min-height:44px;padding:0 4px;font-size:13.5px}
${S} .fx-hero{grid-template-columns:minmax(0,1fr);grid-template-rows:none}
${S} .fx-hc,${S} .fx-xr,${S} .fx-pick{grid-column:1;grid-row:auto}
${S} .fx-xr{margin-top:26px}${S} .fx-pick{margin-top:22px}
${S} .fx-cap{flex-direction:column;gap:2px}${S} .fx-cap b{text-align:left}
${S} .fx-sh,${S} .fx-area,${S} .fx-svc,${S} .fx-ab,${S} .fx-ct,${S} .fx-band{grid-template-columns:minmax(0,1fr)}
${S} .fx-steps{grid-template-columns:minmax(0,1fr)}${S} .fx-steps li{border-right:0;margin-right:0;padding-right:0;border-bottom:1px solid var(--rule);padding-bottom:18px}
${S} .fx-nums{grid-template-columns:minmax(0,1fr)}${S} .fx-nums div{border-right:0;margin-right:0;border-bottom:1px solid var(--rule)}
${S} .fx-pro ul,${S} .fx-two{grid-template-columns:minmax(0,1fr)}
${S} .fx-form{margin-top:0}
${S} .fx-ft{grid-template-columns:minmax(0,1fr)}${S} .fx-ft>p{text-align:left}
}
@media (prefers-reduced-motion:reduce){${S} .fx-dot{animation:none}}`;

/* ---------- signature: the x-ray house ---------- */
function signature(site, c) {
  const host = $(site, '.fx-xr-c'), pick = $(site, '.fx-pick'), cap = $(site, '.fx-sys'), btns = $$(pick, 'button[data-sys]');
  let H = null, dead = false, active = null, auto = !c.reduce, ai = 0, at = 0;
  function set(k, user) {
    if (user) { auto = false; clearTimeout(at); }
    active = k; btns.forEach(b => b.classList.toggle('on', b.dataset.sys === k));
    const s = SYS[k]; cap.innerHTML = s ? `${s.name} &middot; <em>${s.where}</em>` : "Pick a problem to see where we'd work";
    H && H.set(k);
  }
  btns.forEach(b => { const k = b.dataset.sys; b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') set(k, true); }); b.addEventListener('focus', () => set(k, true)); b.addEventListener('click', () => set(k, true)); });
  function cycle() { if (!auto || dead) return; if (H && H.S.visible()) set(ORDER[ai++ % ORDER.length]); at = setTimeout(cycle, 3400); }
  const nogl = () => host.insertAdjacentHTML('beforeend', '<div class="fx-nogl">3D view unavailable on this device</div>');
  if (!hasGL()) nogl();
  else import('/vendor/three.module.min.js').then(THREE => { if (dead) return; try { H = house(THREE, host, c); H.set(active); at = setTimeout(cycle, 1400); } catch (e) { H = null; nogl(); } }).catch(nogl);
  return {
    pause() { H && H.S.pause(); }, resume() { H && H.S.resume(); }, wake() {},
    destroy() { dead = true; clearTimeout(at); H && H.dispose(); H = null; }
  };
}

function house(THREE, host, c) {
  const S = stage3d(THREE, host, { fov: 24, alpha: true, shadows: false, exposure: 1.05 }), { scene, cam } = S, V = (x, y, z) => new THREE.Vector3(x, y, z), reduce = c.reduce;
  scene.add(new THREE.HemisphereLight(0xdcefff, 0x16263a, 1.5));
  const key = new THREE.DirectionalLight(0xffffff, 2.1); key.position.set(10, 16, 12); scene.add(key);
  const rim = new THREE.DirectionalLight(0x8fdcff, .8); rim.position.set(-12, 5, -9); scene.add(rim);
  const mats = [];  // every material whose opacity eases toward a target
  const M = m => { m.userData.to = m.opacity; m.userData.e = 0; mats.push(m); return m; };

  /* the shell: line drawing on a near-invisible skin, like an x-ray plate */
  const lineM = M(new THREE.LineBasicMaterial({ color: 0x63d7ff, transparent: true, opacity: .5 }));
  const faintM = M(new THREE.LineBasicMaterial({ color: 0x63d7ff, transparent: true, opacity: .18 }));
  const skinM = new THREE.MeshBasicMaterial({ color: 0x47bfff, transparent: true, opacity: .05, depthWrite: false, side: THREE.DoubleSide });
  const edgesOf = (geo, m = lineM, at) => { const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo), m); geo.dispose(); if (at) e.position.copy(at); scene.add(e); return e; };
  const seg = (pts, m = faintM) => { const g = new THREE.BufferGeometry().setFromPoints(pts); const l = new THREE.LineSegments(g, m); scene.add(l); return l; };
  const W2 = 5, D2 = 3.5;
  [[-2.6, 0, faintM], [0, 3, lineM], [3, 6, lineM]].forEach(([y0, y1, m]) => edgesOf(new THREE.BoxGeometry(W2 * 2, y1 - y0, D2 * 2), m, V(0, (y0 + y1) / 2, 0)));
  // floors and the back wall get a faint skin so the volume reads
  [0, 3, 6].forEach(y => { const p = new THREE.Mesh(new THREE.PlaneGeometry(W2 * 2, D2 * 2), skinM); p.rotation.x = -Math.PI / 2; p.position.y = y; scene.add(p); });
  const back = new THREE.Mesh(new THREE.PlaneGeometry(W2 * 2, 8.6), skinM); back.position.set(0, 1.7, -D2); scene.add(back);
  // gable roof
  const RY = 8.5, E = 3.9, X = 5.4;
  seg([V(-X, RY, 0), V(X, RY, 0), V(-X, RY, 0), V(-X, 6, E), V(-X, RY, 0), V(-X, 6, -E), V(X, RY, 0), V(X, 6, E), V(X, RY, 0), V(X, 6, -E), V(-X, 6, E), V(X, 6, E), V(-X, 6, -E), V(X, 6, -E)], lineM);
  const roofG = new THREE.BufferGeometry().setFromPoints([V(-X, 6, E), V(X, 6, E), V(X, RY, 0), V(-X, 6, E), V(X, RY, 0), V(-X, RY, 0), V(-X, 6, -E), V(-X, RY, 0), V(X, RY, 0), V(-X, 6, -E), V(X, RY, 0), V(X, 6, -E)]);
  scene.add(new THREE.Mesh(roofG, skinM));
  // windows and the door on the street side
  const rect = (x, y, w, h, z = D2) => [V(x - w / 2, y, z), V(x + w / 2, y, z), V(x + w / 2, y, z), V(x + w / 2, y + h, z), V(x + w / 2, y + h, z), V(x - w / 2, y + h, z), V(x - w / 2, y + h, z), V(x - w / 2, y, z)];
  seg([...rect(-3.2, 1, 1.6, 1.4), ...rect(.6, 0, 1.1, 2.3), ...rect(3.2, 1, 1.6, 1.4), ...rect(-3.2, 4, 1.6, 1.4), ...rect(-.4, 4, 1.2, 1.4), ...rect(3.2, 4, 1.6, 1.4)]);
  // stairs, as a zigzag
  const st = []; for (let i = 0; i < 10; i++) { const y = i * .3, x = -1.6 + i * .32; st.push(V(x, y, -1.2), V(x, y + .3, -1.2), V(x, y + .3, -1.2), V(x + .32, y + .3, -1.2)); } seg(st);
  // ground and soil: a cut-away block from the street to the back yard
  const GX0 = -8.4, GX1 = 6.6;
  const gl = []; for (let x = GX0; x <= GX1 + .01; x += 1.2) { if (x > -W2 && x < W2) continue; gl.push(V(x, 0, -4.6), V(x, 0, 4.6)); } for (let z = -4.6; z <= 4.61; z += 1.15) { gl.push(V(GX0, 0, z), V(-W2, 0, z), V(W2, 0, z), V(GX1, 0, z)); } seg(gl);
  edgesOf(new THREE.BoxGeometry(GX1 - GX0, 3.6, 9.2), faintM, V((GX0 + GX1) / 2, -1.8, 0));
  const soil = new THREE.Mesh(new THREE.PlaneGeometry(GX1 - GX0, 3.6), new THREE.MeshBasicMaterial({ color: 0x2a5a7a, transparent: true, opacity: .1, depthWrite: false })); soil.position.set((GX0 + GX1) / 2, -1.8, 4.6); scene.add(soil);

  /* pipes: real colors (blue and red PEX, white PVC drains, green sewer pipe), rounded elbows, a moving water texture when lit */
  const flow = S.tex(128, 8, (g, w, h) => { g.fillStyle = '#4a4a4a'; g.fillRect(0, 0, w, h); const gr = g.createLinearGradient(0, 0, w, 0); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.7, 'rgba(255,255,255,.75)'); gr.addColorStop(.78, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); });
  flow.wrapS = flow.wrapT = THREE.RepeatWrapping; flow.colorSpace = THREE.NoColorSpace;
  const groups = {};
  const sysMat = (k, col, opts = {}) => { const m = M(new THREE.MeshStandardMaterial({ color: col, roughness: opts.r ?? .42, metalness: opts.m ?? 0, transparent: true, opacity: 1, emissive: new THREE.Color(opts.glow || col), emissiveIntensity: 0, emissiveMap: opts.flat ? null : flow })); m.userData.sys = k; (groups[k] = groups[k] || []).push(m); return m; };
  const PM = { cold: sysMat('cold', 0x2f6fe0, { glow: 0x4d8dff }), hot: sysMat('hot', 0xd2412c, { glow: 0xff5a3a }), drain: sysMat('drain', 0xe6e6df, { r: .55, glow: 0x9aa3a8 }), sewer: sysMat('sewer', 0x3e8f5c, { r: .5, glow: 0x4fd58a }) };
  function path(pts, r) {
    const cp = new THREE.CurvePath();
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const s = i === 0 ? a : a.clone().add(b.clone().sub(a).setLength(Math.min(r, a.distanceTo(b) / 2)));
      const e = i === pts.length - 2 ? b : b.clone().add(a.clone().sub(b).setLength(Math.min(r, a.distanceTo(b) / 2)));
      if (i > 0) { const prevEnd = cp.curves.length ? cp.curves[cp.curves.length - 1].v2 : a; cp.add(new THREE.QuadraticBezierCurve3(prevEnd.clone(), a.clone(), s.clone())); }
      cp.add(new THREE.LineCurve3(s.clone(), e.clone()));
    }
    return cp;
  }
  function pipe(sys, pts, rad = .1) {
    const cp = path(pts.map(p => V(...p)), .34), len = cp.getLength();
    const g = new THREE.TubeGeometry(cp, Math.max(8, Math.ceil(len * 7)), rad, 10, false);
    const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, uv.getX(i) * len / 1.4);  // the water texture repeats every 1.4 units, whatever the pipe's length
    const m = new THREE.Mesh(g, PM[sys]); scene.add(m); return m;
  }
  const ZC = -3.05, ZH = -2.78;
  // cold: from the street main, through the meter, along the back wall, to the heater and up two floors
  pipe('cold', [[-8, -1.5, -1.2], [-4.5, -1.5, -1.2], [-4.5, -1.5, ZC], [3.4, -1.5, ZC], [3.4, -.75, ZC], [3.4, -.75, -2.4], [3.4, -1, -2.4]]);
  pipe('cold', [[-1.3, -1.5, ZC], [-1.3, 3.45, ZC], [2.7, 3.45, ZC], [2.7, 3.45, -2.7]]);
  pipe('cold', [[-1.3, .95, ZC], [-3.4, .95, ZC], [-3.4, .95, -2.9]]);
  pipe('cold', [[.9, 3.45, ZC], [.9, 3.75, ZC]]); pipe('cold', [[-.2, 3.45, ZC], [-.2, 3.85, ZC]]);
  // hot: out of the heater, along the wall beside the cold, up to the kitchen and the bath
  pipe('hot', [[3.4, -1, -2.4], [3.4, -.55, -2.4], [3.4, -.55, ZH], [-1.0, -.55, ZH], [-1.0, 3.6, ZH], [2.45, 3.6, ZH], [2.45, 3.6, -2.6]]);
  pipe('hot', [[-1.0, 1.15, ZH], [-3.0, 1.15, ZH], [-3.0, 1.15, -2.8]]); pipe('hot', [[-.45, 3.6, ZH], [-.45, 3.85, ZH]]);
  // drains: fixtures to the stack, the stack down to the building drain, and a vent out through the roof
  pipe('drain', [[1.7, 7.1, ZC], [1.7, -2.25, ZC], [1.7, -2.25, .5], [-4.6, -2.35, .5]], .18);
  pipe('drain', [[2.75, 3.1, -2.65], [2.75, 3.1, ZC], [1.7, 3.0, ZC]], .12); pipe('drain', [[.9, 3.25, -2.95], [.9, 3.0, ZC], [1.7, 2.95, ZC]], .14);
  pipe('drain', [[-.2, 3.55, -3.0], [-.2, 3.15, -3.0], [1.7, 3.05, -3.0]], .11);
  pipe('drain', [[-3.2, .62, -2.9], [-3.2, .45, ZC], [1.7, .3, ZC]], .12);
  pipe('drain', [[-2.4, -1.75, -2.75], [-2.4, -2.25, -2.75], [-2.4, -2.25, .5]], .11);
  // the sewer lateral: through the foundation, down to the main in the street
  pipe('sewer', [[-4.6, -2.35, .5], [-8, -2.95, .5]], .24);
  const main = new THREE.Mesh(new THREE.CylinderGeometry(.34, .34, 9.2, 20), PM.sewer); main.rotation.x = Math.PI / 2; main.position.set(-8, -3.1, 0); scene.add(main);
  const wmain = new THREE.Mesh(new THREE.CylinderGeometry(.16, .16, 9.2, 16), PM.cold); wmain.rotation.x = Math.PI / 2; wmain.position.set(-8, -1.5, 0); scene.add(wmain);

  /* fixtures: ghosted porcelain that turns solid when they're the job */
  const fixM = M(new THREE.MeshStandardMaterial({ color: 0xf4f6f6, roughness: .28, transparent: true, opacity: .32 })); (groups.fix = []).push(fixM);
  const fixL = M(new THREE.LineBasicMaterial({ color: 0xbfeeff, transparent: true, opacity: .55 })); groups.fix.push(fixL);
  const heatM = M(new THREE.MeshStandardMaterial({ color: 0xe9ecef, roughness: .35, metalness: .25, transparent: true, opacity: .45, emissive: new THREE.Color(0xff6a3d), emissiveIntensity: 0 })); (groups.heater = []).push(heatM);
  const fx = (geo, at, m = fixM, lm = fixL) => { const mesh = new THREE.Mesh(geo, m); mesh.position.copy(at); scene.add(mesh); const e = new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), lm); e.position.copy(at); scene.add(e); return mesh; };
  fx(new THREE.BoxGeometry(2.6, .9, .7), V(-3.2, .45, -3.1));                 // kitchen counter
  fx(new THREE.BoxGeometry(1.5, .55, .75), V(2.7, 3.28, -2.98));              // tub
  fx(new THREE.BoxGeometry(.55, .5, .22), V(.9, 3.65, -3.32));                // toilet tank
  fx(new THREE.CylinderGeometry(.24, .18, .42, 18), V(.9, 3.21, -3.0));       // toilet bowl
  fx(new THREE.BoxGeometry(.9, .85, .5), V(-.2, 3.43, -3.15));                // vanity
  fx(new THREE.BoxGeometry(.8, .9, .75), V(-2.4, -2.15, -2.95));              // washer
  fx(new THREE.CylinderGeometry(.44, .44, 1.6, 24), V(3.4, -1.8, -2.4), heatM, M(new THREE.LineBasicMaterial({ color: 0xffb59c, transparent: true, opacity: .55 })));  // water heater
  groups.heater.push(mats[mats.length - 1]);
  // the leak: a small burst on the cold riser inside the wall
  const leakM = M(new THREE.MeshBasicMaterial({ color: 0x8fc4ff, transparent: true, opacity: 0, depthWrite: false })); (groups.leak = []).push(leakM);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(.3, .035, 8, 32), leakM); ring.position.set(-1.3, 2.2, ZC + .02); scene.add(ring);
  const drops = []; for (let i = 0; i < 4; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(.06, 10, 8), leakM); d.position.set(-1.3 + (i - 1.5) * .12, 2.1, ZC + .15); scene.add(d); drops.push(d); }

  /* state */
  let act = null;
  function set(k) {
    act = k || null; const on = act ? SYS[act].on : null;
    for (const m of mats) {
      const sys = Object.keys(groups).find(g => groups[g].includes(m)), lit = on && sys && on.includes(sys);
      let to, e = 0;
      if (m === lineM) to = act ? .34 : .5; else if (m === faintM) to = act ? .12 : .18;
      else if (sys === 'leak') to = lit ? .9 : 0;
      else if (sys === 'fix') to = lit ? (m.isLineBasicMaterial ? .9 : .92) : act ? (m.isLineBasicMaterial ? .25 : .14) : (m.isLineBasicMaterial ? .55 : .32);
      else if (sys === 'heater') { to = lit ? 1 : act ? .16 : .45; e = lit ? .35 : 0; }
      else { to = lit ? 1 : act ? .13 : .82; e = lit ? .85 : 0; }
      m.userData.to = to; m.userData.e = e;
      if (reduce) { m.opacity = to; if ('emissiveIntensity' in m) m.emissiveIntensity = e; }
    }
    S.kick();
  }
  // camera: three-quarter view from the street side; leans a little toward the pointer
  const T = V(-.9, 2.5, 0), A0 = .74, E0 = .42; let az = 0, taz = 0, el = 0, tel = 0, dist = 44;
  const corners = []; for (const x of [-6.6, 5.9]) for (const y of [-3.4, 8.6]) for (const z of [-4, 4]) corners.push(V(x, y, z));
  const place = (d, a, e) => { cam.position.set(T.x + Math.sin(a) * Math.cos(e) * d, T.y + Math.sin(e) * d, T.z + Math.cos(a) * Math.cos(e) * d); cam.lookAt(T); cam.updateMatrixWorld(); };
  // fit the whole cut-away (street to back yard, footings to roof) to whatever shape the canvas is, then centre it
  S.onSize = (w, h) => {
    cam.fov = w / h < .9 ? 30 : 26; cam.aspect = w / h; cam.clearViewOffset(); cam.updateProjectionMatrix();
    const p = V(0, 0, 0); let lo = 8, hi = 160, box = null;
    const ext = d => { place(d, A0, E0); let x0 = 9, x1 = -9, y0 = 9, y1 = -9; for (const c of corners) { p.copy(c).project(cam); x0 = Math.min(x0, p.x); x1 = Math.max(x1, p.x); y0 = Math.min(y0, p.y); y1 = Math.max(y1, p.y); } return [x0, x1, y0, y1]; };
    for (let i = 0; i < 20; i++) { const mid = (lo + hi) / 2, b = ext(mid); if (Math.max(b[1] - b[0], b[3] - b[2]) / 2 > .9) lo = mid; else { hi = mid; box = b; } }
    dist = hi; box = box || ext(hi); cam.setViewOffset(w, h, (box[0] + box[1]) / 2 * w / 2, -(box[2] + box[3]) / 2 * h / 2, w, h);
  };
  const pm = e => { const r = host.getBoundingClientRect(); taz = ((e.clientX - r.left) / r.width - .5) * .22; tel = ((e.clientY - r.top) / r.height - .5) * .08; S.kick(); };
  host.addEventListener('pointermove', pm);
  let pulse = 0;
  S.frame = (t, dt) => {
    let busy = false; const k = reduce ? 1 : 1 - Math.exp(-dt * 7);
    for (const m of mats) { const d = m.userData.to - m.opacity; if (Math.abs(d) > .004) { m.opacity += d * k; busy = true; } if ('emissiveIntensity' in m) { const de = m.userData.e - m.emissiveIntensity; if (Math.abs(de) > .004) { m.emissiveIntensity += de * k; busy = true; } } }
    if (act && !reduce) { flow.offset.x -= dt * .9; busy = true; }
    if (act === 'leak' && !reduce) { pulse = (pulse + dt * .8) % 1; ring.scale.setScalar(.6 + pulse * 1.4); leakM.opacity = Math.min(leakM.opacity, .95 * (1 - pulse) + .05); drops.forEach((d, i) => { const q = (pulse + i * .25) % 1; d.position.y = 2.1 - q * 1.6; }); }
    const kc = reduce ? 1 : 1 - Math.exp(-dt * 3); az += (taz - az) * kc; el += (tel - el) * kc; if (Math.abs(taz - az) + Math.abs(tel - el) > .0005) busy = true;
    place(dist, A0 + az, E0 + el);
    return busy;
  };
  S.size();
  return { S, set, dispose() { host.removeEventListener('pointermove', pm); S.dispose(); } };
}

export const plumber = reskin({
  id: 'plumber', biz: 'Flowline Plumbing',
  fonts: 'Archivo Black|IBM Plex Sans:wght@400;500;600|IBM Plex Mono:wght@400;500;600',
  logo: LG_plumber, years: ['2004', '2026'], domain: 'flowline-plumbing.example',
  kicker: 'Website reskin &middot; sample project<b>2004 table layout, rebuilt</b>',
  pages: { home: '/', services: '/services', about: '/about', contact: '/book' },
  before: BEFORE, beforeW: 800, paintBefore,
  site: SITE, signature,
  wire: { bg: '#0f2a47', grid: 'rgba(120,190,255,.1)', line: 'rgba(140,220,255,.9)', text: 'rgba(140,220,255,.32)', media: 'rgba(140,220,255,.6)' },
  metrics: [['Load time', '6.8 s', '1.1 s'], ['To book a visit', 'Call only', '2 taps'], ['Mobile score', '38', '96']],
  notes: [
    { t: 'The phone number is always on screen', now: 'Was 9px type at the very bottom. Now a call bar on every page.', pg: 'home', sel: '.fx-e' },
    { t: 'Shows where the work happens', now: 'The x-ray house explains each service in a second.', pg: 'home', sel: '.fx-xr' },
    { t: 'Prices before the visit', now: '"Call for a free estimate" became sample ranges for every common job.', pg: 'services', sel: '.fx-svc' },
    { t: 'Booking without a phone call', now: 'A one-minute request form with time options.', pg: 'contact', sel: '.fx-form' },
    { t: 'Built for phones first', now: 'Was a fixed 780px table, zoomed out on phones. Now one column with 44px tap targets.', pg: 'home', sel: '.fx-pick' }
  ],
  foot: 'Same plumber, same phone number. Now the site shows prices, books the visit and works on a phone.',
  cta: 'Rebuild my site like this',
  css: CSS
});
