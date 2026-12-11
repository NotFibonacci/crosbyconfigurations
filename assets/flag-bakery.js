// Flagship: Website reskin × Rise & Crumb Bakery. The 2011 site-builder page (script logo, linen texture,
// slideshow dots, a "Like us on Facebook" box) against its rebuild: a warm editorial site with a turning 3D sourdough
// on a floured board, today's bake board and an order-ahead ticket that holds a pickup time.
import { reskin, hasGL, stage3d, rnd } from './reskin-rig.js';
const $ = (r, s) => r.querySelector(s), $$ = (r, s) => [...r.querySelectorAll(s)];
const LG_bakery = /*logo:bakery*/'<svg viewBox="0 0 220.4 44" role="img" aria-label="Rise and Crumb Bakery"><ellipse cx="19" cy="24" rx="17.5" ry="13.5" fill="#b5532b"/><path d="M7.5 27.5C12 18.5 22 14.5 31.5 17.5" fill="none" stroke="#f4e9d8" stroke-width="2.6" stroke-linecap="round"/><path d="M10 31.5C15 27 21 25 27 25.5" fill="none" stroke="#f4e9d8" stroke-opacity=".45" stroke-width="1.4" stroke-linecap="round"/><path d="M58.9 19.4l1 3.4q.2.4.3.7q.2.3.4.5q.2.1.5.1q.2 0 .5-.2q.3-.1.5-.4q.2-.1.3-.2q.2 0 .4.1q.3 0 .3.3q.1.3-.1.7q-.5 1.4-1.8 2.2q-1.3.8-2.8.8q-.7 0-1.3-.3q-.5-.2-.9-.7q-.3-.5-.5-1.4l-1.3-5q-1.3 0-2.1-.2q-.2.7-.4 1.3q-.3 1.1-.5 2q-.2.8-.3 1.2q-.1.5 0 .6q.1.2.4.3l.6.2q.3.1.4.3q.2.2.2.5q0 .3-.3.6q-.2.2-.8.2h-6.6q-.5 0-.7-.2q-.2-.2-.2-.5q0-.4.2-.6q.2-.2.5-.3l.7-.2q.3 0 .5-.3q.1-.2.3-.6q.1-.3.3-1.1q.2-.8.5-1.9q.3-1.1.6-2.3q.4-1.3.7-2.6q.3-1.2.6-2.3q.3-1.1.5-1.9q.2-.8.3-1.2q.1-.6.1-.8q0-.2-.4-.4l-.7-.1q-.2-.2-.4-.3q-.1-.2-.1-.4q0-.4.3-.7q.2-.2.7-.2h7.8q2.4 0 4.1.8q1.7.7 2.4 2.1q.7 1.5.3 3.4q-.4 1.7-1.6 2.9q-1.2 1.3-3.1 2q-.1 0-.3.1m-5.7-3l-.6 2q.1 0 .3 0q.7.2 1.5.2q1.3 0 2.3-.6q1-.6 1.6-1.7q.6-1.1.8-2.5q.3-1.5 0-2.4q-.3-.9-1-1.4q-.7-.4-1.6-.4q-.9 0-1.3.3q-.4.4-.6 1.1q-.1.4-.3 1.2q-.3.8-.5 1.9q-.3 1-.6 2.3m18.7 1.7l-1.6 4.5q-.3 1-.2 1.4q0 .3.3.3q.2 0 .4-.1q.2-.1.5-.3q.3-.2.4-.3q.2 0 .4.1q.2.1.2.4q.1.3-.2.8q-.6 1.1-1.8 1.8q-1.2.7-2.8.7q-1.1 0-1.7-.5q-.6-.5-.6-1.4q0-.8.4-2l1.7-4.7q.4-.9.3-1.3q-.1-.4-.4-.4q-.2 0-.4.1q-.2.1-.5.4q-.3.2-.4.2q-.2.1-.4 0q-.2-.1-.2-.4q0-.3.2-.8q.6-1.1 1.8-1.8q1.2-.7 2.7-.7q1.1 0 1.6.4q.6.5.7 1.4q.1.9-.4 2.2m-1-5.8q-1.2 0-1.9-.6q-.6-.6-.6-1.4q0-.7.4-1.4q.5-.6 1.3-1q.7-.4 1.8-.4q1.3 0 1.9.7q.6.6.6 1.4q0 .8-.5 1.4q-.4.6-1.2 1q-.8.3-1.8.3m8.1 13.6q.7 0 1.1-.4q.4-.3.4-.9q0-.4-.2-.8q-.2-.3-.7-.7q-.5-.4-1.4-.9q-1.1-.7-1.8-1.2q-.6-.6-.9-1.2q-.3-.6-.3-1.4q0-1.2.7-2.2q.8-.9 2.2-1.5q1.4-.6 3.5-.6q1.6 0 2.6.4q1.1.4 1.6 1.1q.5.6.5 1.5q.1.9-.3 1.3q-.3.5-.9.5q-.6 0-1-.4q-.5-.4-.9-1.3q-.4-.9-1-1.3q-.5-.4-1.2-.4q-.6 0-1 .3q-.4.4-.4 1q0 .4.2.8q.1.3.6.8q.5.4 1.5 1q1.2.8 1.9 1.4q.6.6.9 1.2q.2.6.2 1.3q0 1.2-.8 2.1q-.7.9-2.1 1.4q-1.5.6-3.4.6q-1.8 0-2.9-.5q-1.1-.4-1.7-1.2q-.5-.7-.5-1.6q0-.7.3-1.2q.4-.4 1-.4q.7 0 1.1.4q.5.5.9 1.3q.5 1 1 1.3q.6.4 1.2.4m12.6-3.9q.1 1 .5 1.6q.7 1 2.1 1q.7 0 1.3-.2q.7-.3 1.2-.8q.6-.4 1-1.1q.4-.4.6-.5q.2-.2.5-.2q.3 0 .5.3q.2.3.1.9q-.3 1.2-1.2 2.1q-.9 1-2.4 1.7q-1.4.6-3.6.6q-1.9 0-3.2-.7q-1.2-.7-1.8-1.9q-.5-1.2-.3-2.9q.1-1.7.8-3.1q.7-1.4 1.8-2.5q1.1-1 2.6-1.6q1.5-.6 3.2-.6q1.3 0 2.2.4q.9.5 1.3 1.3q.5.8.6 1.8q0 .2.1.4q.1.3.3.3q.2.1.3.2q.1.1.1.3q0 .3-.2.6q-.2.2-.9.4q-.6.2-1.5.4q-1 .3-2.1.6q-1.1.4-2.2.7q-.9.3-1.7.5m0-1.4q.4-.1.9-.3q.8-.2 1.7-.5q.6-.2 1-.3q.1-.3.2-.7q0-.6.1-1.5q0-.7-.3-1.2q-.3-.4-.8-.4q-.4 0-.9.3q-.5.4-.9 1.1q-.4.6-.6 1.5q-.3.9-.4 2M144.1 20.9q.3.1.4.4q.1.4-.3 1.1q-.8 1.6-2 2.7q-1.2 1.1-2.7 1.7q-1.6.5-3.4.5q-2.4 0-4.1-1q-1.8-1.1-2.5-3.2q-.8-2.1-.2-5.2q.4-2.2 1.4-4.1q1-1.8 2.5-3.2q1.4-1.4 3.2-2.1q1.8-.8 3.7-.8q.9 0 1.5.2q.6.2 1 .4q.4.2.7.4q.3.2.5.2q.2 0 .5-.2q.2-.2.5-.4q.2-.2.5-.4q.2-.1.5-.1q.4 0 .6.2q.2.2.2.6l-.1 5.1q0 .4-.3.6q-.2.2-.6.2q-.7 0-1-.8l-.2-.9q-.5-1.8-1.4-2.5q-.8-.8-2.1-.8q-1 0-2 .6q-.9.5-1.7 1.5q-.8 1.1-1.4 2.5q-.6 1.4-.9 3.2q-.5 2.7-.2 4.4q.3 1.6 1.1 2.3q.9.8 2.2.8q.8 0 1.6-.4q.8-.3 1.6-1q.8-.7 1.5-1.9q.4-.4.7-.6q.4-.2.7 0m2.8-3.1q-.2-.1-.2-.4q0-.3.2-.8q.4-.8 1.1-1.3q.7-.6 1.6-.9q.8-.3 1.8-.3q1 0 1.4.4q.5.4.5 1.2q0 .5-.2 1.1q-.1.3-.2.6q.6-1.1 1.3-1.8q.8-.8 1.6-1.1q.9-.4 1.6-.4q1.2 0 1.9.7q.6.8.6 2q-.1 1-.5 1.7q-.4.8-1 1.2q-.6.4-1.4.4q-.8 0-1.1-.4q-.4-.4-.4-.8q0-.4.1-.7q.1-.3.1-.6q0-.3-.1-.5q-.2-.2-.4-.2q-.4 0-.9.5q-.5.4-1 1.4q-.5 1-1.1 2.6q-.3 1-.4 1.5q-.1.6-.1 1.1q0 .4.1.7q.2.2.4.4q.2.2.2.6q0 .5-.5.9q-.4.3-1.3.5q-1 .3-2.4.3q-.9 0-1.3-.4q-.4-.4-.4-1.1q0-.7.3-1.7l1.9-5.4q.4-.9.3-1.3q-.1-.4-.4-.4q-.2 0-.4.1q-.2.1-.5.4q-.2.2-.4.2q-.2.1-.4 0m28.6 5.8q.3.2.3.5q0 .3-.3.7q-.6 1.2-1.8 1.9q-1.2.7-2.8.7q-1 0-1.5-.4q-.6-.4-.6-1.2q0-.5.2-1.1q.2-.5.5-1q-.1.1-.2.2q-.9 1.3-2 2q-1 .8-2 1.1q-1 .4-1.9.4q-1.2 0-1.8-.6q-.6-.5-.6-1.5q0-.9.4-2.2l1.5-4.3q.3-1 .2-1.3q-.1-.4-.4-.4q-.1 0-.3.1q-.2.1-.5.3q-.3.3-.5.3q-.1.1-.3 0q-.2-.1-.2-.4q-.1-.3.2-.8q.6-1.1 1.8-1.8q1.2-.7 2.7-.7q1.2 0 1.8.4q.6.5.6 1.4q0 .8-.4 2l-1.5 4.3q-.4 1-.3 1.5q.1.5.7.5q.4 0 .9-.3q.5-.3 1-.8q.6-.5 1-1.3q.5-.8.9-1.7q.2-.8.4-1.3q.2-.5.2-.8q.1-.4.1-.7q0-.4-.1-.7q-.1-.3-.1-.8q0-.8.9-1.2q1-.5 2.8-.5q1.2 0 1.5.8q.2.8-.3 2.3l-2 5.4q-.3 1-.2 1.3q.1.4.4.4q.1 0 .3-.1q.2-.1.5-.3q.3-.2.5-.3q.2-.1.3 0m10.5.6l1.7-5q.4-1 .3-1.5q-.1-.5-.7-.5q-.5 0-1.2.5q-.7.5-1.3 1.4q-.7 1-1.2 2.3q-.2.7-.4 1.2q-.2.5-.3.9q-.1.3-.1.6q0 .4.2.7q.1.4.1.8q0 .8-1 1.3q-.9.5-2.7.5q-1.2 0-1.5-.9q-.3-.8.3-2.3l1.9-5.4q.4-.9.3-1.3q-.1-.4-.4-.4q-.2 0-.4.1q-.2.1-.4.4q-.3.2-.5.2q-.2.1-.4 0q-.2-.1-.2-.4q0-.3.2-.8q.6-1.1 1.9-1.8q1.2-.7 2.8-.7q1 0 1.5.4q.5.4.5 1.2q0 .4-.2 1q-.1.5-.4 1q.4-.5.8-1q1.3-1.4 2.7-2q1.3-.6 2.5-.6q1.2 0 1.8.4q.6.4.6 1.3q0 .4-.2 1q-.1.3-.3.8q0 0 0 0q.9-1.3 2-2.1q1-.8 2-1.1q1-.3 1.9-.3q1.2 0 1.8.5q.5.6.6 1.5q0 1-.5 2.2l-1.4 4.3q-.4 1-.3 1.4q.1.3.4.3q.2 0 .4-.1q.2 0 .5-.3q.3-.2.4-.3q.2 0 .4.1q.2.1.2.4q0 .3-.2.8q-.6 1.1-1.8 1.8q-1.2.7-2.8.7q-1.1 0-1.7-.5q-.6-.5-.6-1.3q0-.9.4-2.1l1.5-4.3q.3-1 .2-1.5q-.1-.5-.6-.5q-.6 0-1.2.5q-.7.5-1.4 1.4q-.6 1-1.1 2.3q-.3.7-.4 1.2q-.2.5-.3.9q-.1.3-.1.6q0 .4.2.7q.1.4.1.8q0 .8-1 1.3q-.9.5-2.7.5q-.8 0-1.2-.4q-.4-.4-.4-1.1q0-.7.4-1.7m24-12.2l-1.3 4.4q1-1.2 2.2-1.8q1.3-.5 2.5-.5q1.8 0 2.7 1q.9 1.1.9 2.9q0 1.9-.6 3.6q-.7 1.7-1.8 3q-1.2 1.3-2.6 2q-1.4.8-2.9.8q-1.7 0-2.7-.9q-.6-.5-.8-1.2l-1.2 1q-.5.5-.9.6q-.5.2-.8.2q-.6 0-.8-.5q-.2-.5.1-1.8l2.9-10.3q.7-2.2 1.9-3.7q1.2-1.6 3-2.4q1.9-.8 4.6-.8q2.1 0 3.3.7q1.1.6 1.1 1.7q0 .9-.6 1.5q-.5.7-1.5.7q-.7 0-1.3-.4q-.6-.4-1.1-1q-.6-.5-1.1-.9q-.5-.4-1-.4q-.8 0-1.3.6q-.5.6-.9 1.9m1.2 4.3q-.5 0-1.1.5q-.5.5-1 1.3q-.5.8-1 1.8q-.4 1-.6 2q-.3 1.1-.3 2q0 .8.3 1.3q.3.4.8.4q.5 0 1.1-.5q.6-.4 1.1-1.2q.5-.8.9-1.8q.4-.9.7-2q.2-1.1.2-2.2q0-.6-.1-1q-.2-.3-.4-.5q-.3-.1-.6-.1" fill="#3b2416"/><path d="M124.2 29.6q0 .4-.4.5q-.5.2-1.1.1q-.7 0-1.4-.2q-.7-.2-1.1-.5q-.6-.1-1.5-1.1q-.8-1-2-2.3q-1.2.6-2 1q-.7.4-1.3.7q-.6.2-1.5.5q-2 .2-3.6-.4q-.3-.1-.7-.4q-.5-.2-.9-.5q-.4-.3-.6-.5q-.1-.1-.2-.6q-.1-.4-.1-.9q0-.5 0-.6q.1-.2.5-.9q.5-.7 1.2-1.6q.6-.9 1.4-1.8q.8-.9 1.6-1.7q-.7-1.1-1-2.1q-.3-1 0-2.2q.3-1.2 1.2-2.7q.3-.5.7-1q.5-.6 1.1-1.1q.5-.6.9-.9q.3-.3.4-.2q0 0 0 0q.1.2.2.2q.2-.1.3-.1q.1-.1.5-.1q.4.1.9.1q.5.1.9.2q1.1.2 1.5.3q.5.1.8.5q.5.3.9.8q.4.5.6 1q.3.4.3.7q0 .4-.6 1.2q-.7.8-1.7 1.7q-.4.5-.8.9l-.4.3q0 .2-.1.4q-.2.2-.4.3q-.3.3-.9.8q-.6.6-1.1 1q-.5.5-.5.5q-.1.1.2.5q.2.4.6 1q.4.5.8 1q.4.5.7.9q.4.3.5.3q1-.9 2-1.8q1.1-1 2.2-2q.8-.8 1.2-1q.3-.2.6-.1q.2.1.4.3q.4 0 .5.5q0 .5-.1.9q-.2.4-.2.5q-.4.5-1 1.1q-.7.6-1.4 1.3q-.7.6-1.4 1.2q-.7.6-1.1 1.1l.4.4q.3.5.7.8q1 1 1.5 1.4q.6.4 1.3.7q.9.3 1.2.7q.4.4.4 1m-14.4-3.9q.9.3 1.5.2q.6-.1 1.4-.5q.7-.4 1.9-1.2l.6-.4l-.8-.9q-.2-.2-.5-.7q-.2-.4-.7-.9q-.4-.4-.5-.6l-.2-.3q-.1 0-.4.3q-.3.3-.7.7q-.3.4-.5.7q-.7.6-1 1.1q-.4.5-.8 1.2q-.2.5-.2.7q.1.2.3.3q.3.1.6.3m2.8-9q.3-.4.9-.8q.6-.5 1.3-1q.7-.5 1.3-1.1q.6-.6.9-1.1q.4-.6.2-1.1q0-.1-.3-.2q-.3-.2-.6-.3q-.4-.1-.8-.1q-.6-.1-1.1.4q-.5.5-1.2 1.5q-.7 1.1-1 2q-.2.9.4 1.8" fill="#b5532b"/><path d="M48.7 40.5h-2v-4.9h1.9q.9 0 1.3.4q.4.3.4 1q0 .3-.2.6q-.2.3-.6.4q.4.1.7.4q.3.3.3.7q0 .7-.5 1q-.4.4-1.3.4m-1.2-2.1v1.4h1.2q.5 0 .7-.2q.2-.1.2-.5q0-.3-.2-.5q-.2-.2-.7-.2h-1.2m0-2.1v1.4h1.1q.9 0 .9-.7q0-.7-.9-.7h-1.1m10.9-.7l1.9 4.9h-.9l-.4-1.3h-2.1l-.5 1.3h-.8l1.9-4.9h.9m-.5.7l-.8 2.3h1.6l-.8-2.3m10.9-.7h.9l-1.8 2l1.9 2.9h-1l-1.5-2.4l-.8.9v1.5h-.8v-4.9h.8v2.5l2.3-2.5m10.1 4.9h-3.7v-4.9h3.6v.7h-2.8v1.4h2.2v.7h-2.2v1.4h2.9v.7m5.6-4.9h2q.8 0 1.3.4q.4.4.4 1.1q0 .7-.4 1q-.3.2-.6.3l1.3 2.1h-.9l-1.2-2h-1.1v2h-.8v-4.9m.8 2.3h1.2q.5 0 .7-.2q.2-.2.2-.6q0-.4-.2-.6q-.2-.2-.7-.2h-1.2v1.6m11.5-2.3h.9l-1.7 3v1.9h-.8v-1.9l-1.8-3h.9l.9 1.6l.4.7l.4-.7l.8-1.6" fill="#3b2416" fill-opacity=".7"/></svg>'/*/logo*/;
const LG_light = LG_bakery.replace(/#3b2416/g, '#f4e9d8');
const PHONE = '(555) 017-4413';
const money = n => '$' + n.toFixed(2);

/* today's bake: sample items, statuses and prices */
const ITEMS = [
  { id: 'sour', name: 'Country sourdough', note: '48-hour ferment, stone-milled wheat', st: 'warm', stt: 'Warm now', p: 9 },
  { id: 'bag', name: 'Baguette', note: 'Thin crust, open crumb', st: 'warm', stt: 'Warm now', p: 4 },
  { id: 'rye', name: 'Seeded rye', note: 'Sunflower, flax, a little molasses', st: 'at', stt: 'Out at 8:30', p: 10 },
  { id: 'card', name: 'Cardamom knot', note: 'Swedish-style, pearl sugar', st: 'at', stt: 'Out at 8:00', p: 4.5 },
  { id: 'foc', name: 'Rosemary focaccia', note: 'Olive oil, flaky salt, by the slab', st: 'at', stt: 'Out at 10:30', p: 6 },
  { id: 'cro', name: 'Butter croissant', note: 'Three-day lamination', st: 'out', stt: 'Sold out', p: 4 },
  { id: 'cook', name: 'Brown butter cookie', note: 'Dark chocolate, sea salt', st: 'warm', stt: 'Warm now', p: 3 }
];

/* ---------- the old site: 2011 ---------- */
const THUMB = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 7h3v7H2zM6 7l3-5c1.2 0 1.8.8 1.5 2L10 6.5h3.6c.9 0 1.5.8 1.3 1.6l-1.2 4.8c-.2.7-.8 1.1-1.5 1.1H6z" fill="#5b74a8"/></svg>';
const BEFORE = `<div class="o11"><div class="o11-hd"><canvas class="o11-ic" width="84" height="84"></canvas><div><h1>Rise and Crumb Bakery</h1><p>~ Fresh baked goodness every day! ~</p></div><div class="o11-call">Call Us Today!<b>${PHONE}</b></div></div>
<ul class="o11-nav"><li class="on">Home</li><li>About Us</li><li>Our Menu</li><li>Gallery</li><li>Cakes</li><li>Contact Us</li></ul>
<div class="o11-show"><canvas class="o11-sl" width="940" height="250"></canvas><div class="o11-cap"><b>Try our NEW Red Velvet Cupcakes!!</b><span>Available every Friday &amp; Saturday while supplies last</span></div><i class="o11-pv">&lsaquo;</i><i class="o11-nx">&rsaquo;</i><div class="o11-dots"><i class="on"></i><i></i><i></i><i></i><i></i></div></div>
<div class="o11-cols"><div class="o11-main"><h2>Welcome to Our Bakery!</h2><p>Rise and Crumb Bakery is a family bakery that has been baking fresh breads, pastries, cookies and cakes for our neighbors. We use only the finest ingredients and bake everything from scratch every single day. Stop by and say hello!!</p>
<h3>Our Specialties</h3><ul><li>Artisan Breads &amp; Rolls</li><li>Custom Cakes for All Occasions</li><li>Cookies, Brownies &amp; Bars</li><li>Cupcakes (call for flavors)</li></ul>
<p class="o11-note">Custom cakes require 2 weeks notice. Please call to order. Prices subject to change.</p>
<div class="o11-gal"><figure><canvas class="o11-g" data-k="0" width="180" height="130"></canvas><figcaption>Fresh bread!</figcaption></figure><figure><canvas class="o11-g" data-k="1" width="180" height="130"></canvas><figcaption>Wedding cakes</figcaption></figure><figure><canvas class="o11-g" data-k="2" width="180" height="130"></canvas><figcaption>Cookies</figcaption></figure></div></div>
<div class="o11-side"><div class="o11-fb"><div class="o11-fbh">Like us on Facebook</div><div class="o11-fbb"><div class="o11-fbp"><canvas class="o11-av" width="50" height="50"></canvas><div><b>Rise and Crumb Bakery</b><span class="o11-like">${THUMB} Like</span></div></div><p>1,204 people like <b>Rise and Crumb Bakery</b>.</p><div class="o11-faces">${'<i></i>'.repeat(10)}</div><small>Facebook social plugin</small></div></div>
<div class="o11-box"><h4>Store Hours</h4><p>Mon - Fri: 7am - 6pm<br>Saturday: 8am - 4pm<br>Sunday: CLOSED</p></div>
<div class="o11-box"><h4>Join Our Mailing List!</h4><span class="o11-in">Enter your email...</span><span class="o11-sub">Subscribe</span></div></div></div>
<div class="o11-ft">Home &nbsp;|&nbsp; About Us &nbsp;|&nbsp; Our Menu &nbsp;|&nbsp; Gallery &nbsp;|&nbsp; Contact Us<br>Copyright &copy; 2011 Rise and Crumb Bakery Inc. All Rights Reserved.<div class="o11-ad">This site was made with a free website builder. <u>Create your own free website!</u></div></div></div>`;

function paintBefore(old) {
  const draw = () => {
    const sl = $(old, '.o11-sl');
    if (sl) { const g = sl.getContext('2d'), w = 940, h = 250, R = rnd(4);
      // a warm, over-filtered "photo" of a cupcake stand
      let gr = g.createLinearGradient(0, 0, w, h); gr.addColorStop(0, '#6b3a22'); gr.addColorStop(.5, '#c98a5a'); gr.addColorStop(1, '#4a2614'); g.fillStyle = gr; g.fillRect(0, 0, w, h);
      for (let i = 0; i < 26; i++) { const x = R() * w, y = R() * h * .6, r = 16 + R() * 40; const b = g.createRadialGradient(x, y, 0, x, y, r); b.addColorStop(0, 'rgba(255,230,180,.45)'); b.addColorStop(1, 'rgba(255,230,180,0)'); g.fillStyle = b; g.fillRect(x - r, y - r, r * 2, r * 2); }
      gr = g.createLinearGradient(0, 180, 0, h); gr.addColorStop(0, '#8a5a36'); gr.addColorStop(1, '#5a3520'); g.fillStyle = gr; g.fillRect(0, 186, w, h);
      const cup = (x, y, s) => { g.save(); g.translate(x, y); g.scale(s, s);
        g.fillStyle = '#f4f0ea'; g.beginPath(); g.moveTo(-40, 0); g.lineTo(40, 0); g.lineTo(30, 52); g.lineTo(-30, 52); g.fill();
        g.strokeStyle = 'rgba(160,140,120,.5)'; g.lineWidth = 2; for (let k = -30; k <= 30; k += 8) { g.beginPath(); g.moveTo(k, 2); g.lineTo(k * .78, 50); g.stroke(); }
        g.fillStyle = '#9c1f2c'; g.beginPath(); g.ellipse(0, -4, 46, 14, 0, 0, 7); g.fill();
        g.fillStyle = '#fff6f0'; [[0, -16, 40, 14], [0, -30, 30, 12], [0, -42, 19, 10], [2, -52, 8, 7]].forEach(([a, b, c, d]) => { g.beginPath(); g.ellipse(a, b, c, d, 0, 0, 7); g.fill(); });
        g.fillStyle = 'rgba(255,255,255,.6)'; g.beginPath(); g.ellipse(-12, -36, 8, 3, -.3, 0, 7); g.fill(); g.restore(); };
      cup(470, 160, 1.35); cup(300, 178, 1.05); cup(640, 178, 1.05); cup(170, 192, .8); cup(770, 192, .8);
      gr = g.createRadialGradient(w / 2, h / 2, h * .3, w / 2, h / 2, w * .62); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(30,10,0,.55)'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }
    $$(old, '.o11-g').forEach(cv => { const g = cv.getContext('2d'), k = +cv.dataset.k, w = 180, h = 130, R = rnd(9 + k);
      g.fillStyle = ['#c9a27a', '#d8cfc8', '#a87452'][k]; g.fillRect(0, 0, w, h);
      if (k === 0) { const gr = g.createRadialGradient(90, 70, 10, 90, 78, 70); gr.addColorStop(0, '#d79a52'); gr.addColorStop(1, '#7a4214'); g.fillStyle = gr; g.beginPath(); g.ellipse(90, 78, 64, 40, 0, 0, 7); g.fill(); g.strokeStyle = '#f0d6a8'; g.lineWidth = 4; g.beginPath(); g.moveTo(52, 70); g.quadraticCurveTo(90, 52, 128, 70); g.stroke(); }
      if (k === 1) { g.fillStyle = '#fbf8f4'; g.fillRect(56, 76, 68, 40); g.fillRect(66, 46, 48, 32); g.fillRect(76, 24, 28, 24); g.fillStyle = '#e8b7c0'; [40, 70, 98].forEach(y => g.fillRect(56 + (y < 50 ? 20 : y < 80 ? 10 : 0), y + 4, 68 - (y < 50 ? 40 : y < 80 ? 20 : 0), 4)); }
      if (k === 2) for (let i = 0; i < 7; i++) { const x = 30 + R() * 120, y = 30 + R() * 70; g.fillStyle = '#c8873e'; g.beginPath(); g.arc(x, y, 18, 0, 7); g.fill(); g.fillStyle = '#3a1c0c'; for (let j = 0; j < 4; j++) { g.beginPath(); g.arc(x + (R() - .5) * 20, y + (R() - .5) * 20, 2.5, 0, 7); g.fill(); } }
      g.fillStyle = 'rgba(255,240,200,.18)'; g.fillRect(0, 0, w, h); });
    const ic = $(old, '.o11-ic'); if (ic) { const g = ic.getContext('2d'); g.clearRect(0, 0, 84, 84); g.fillStyle = '#fff6ea'; g.beginPath(); g.arc(42, 42, 40, 0, 7); g.fill(); g.strokeStyle = '#a0522d'; g.lineWidth = 3; g.stroke();
      g.fillStyle = '#c9772e'; g.beginPath(); g.ellipse(42, 48, 26, 17, 0, 0, 7); g.fill(); g.strokeStyle = '#ffe2b0'; g.lineWidth = 3; g.beginPath(); g.moveTo(26, 46); g.quadraticCurveTo(42, 36, 58, 46); g.stroke(); }
    const av = $(old, '.o11-av'); if (av) { const g = av.getContext('2d'); g.fillStyle = '#f6e7d0'; g.fillRect(0, 0, 50, 50); g.fillStyle = '#c9772e'; g.beginPath(); g.ellipse(25, 28, 17, 11, 0, 0, 7); g.fill(); }
  };
  draw(); document.fonts && document.fonts.ready.then(draw);
}

/* ---------- the new site ---------- */
const STEP = (id, q) => `<div class="rc-step"><button type="button" data-q="-1" data-id="${id}" aria-label="One less">&minus;</button><b>${q}</b><button type="button" data-q="1" data-id="${id}" aria-label="One more">+</button></div>`;
const SITE = `<header class="rc-nav" data-blk><button type="button" class="rc-lg" data-go="home" aria-label="Rise and Crumb home">${LG_bakery}</button>
<nav aria-label="Rise and Crumb pages"><button type="button" data-go="home">Home</button><button type="button" data-go="menu">Menu</button><button type="button" data-go="about">About</button><button type="button" data-go="visit">Contact</button></nav>
<button type="button" class="rc-order" data-go="home" data-at=".rc-ticket">Order ahead</button></header>
<main>
<section class="pg" data-pg="home" data-title="Home">
<div class="rc-hero" data-blk><div class="rc-hc"><p class="rc-open"><i aria-hidden="true"></i>Open today &middot; 7:00 to 3:00</p><h1>Baked before you woke up<span>.</span></h1>
<p class="rc-lede">Sourdough, rye and cardamom knots from one stone oven on Mill Street. Order by 9 pm and it's waiting, still warm, when you get here.</p>
<div class="rc-cta"><button type="button" class="rc-b1" data-go="home" data-at=".rc-ticket">Order for tomorrow</button><button type="button" class="rc-b2" data-go="home" data-at=".rc-board">See today's bake</button></div></div>
<figure class="rc-loaf"><div class="rc-loaf-c" data-media></div><p class="rc-hand" aria-hidden="true">48 hours,<br>start to crust<svg viewBox="0 0 60 40"><path d="M4 6C20 4 40 10 50 30" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M42 27l8 4 1-9" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg></p>
<figcaption class="rc-cap"><span>Country sourdough &middot; $9 sample</span><span class="rc-drag">Drag to turn the board</span></figcaption></figure></div>
<div class="rc-today" data-blk><div class="rc-board"><div class="rc-bh"><h2>Today's bake</h2><span>Updated 6:52 am &middot; sample</span></div>
<ul>${ITEMS.map(it => `<li class="rc-row"><div><b>${it.name}</b><small>${it.note}</small></div><span class="rc-st ${it.st}">${it.stt}</span><span class="rc-pr">${'$' + (it.p % 1 ? it.p.toFixed(2) : it.p)}</span><button type="button" class="rc-add" data-add="${it.id}"${it.st === 'out' ? ' disabled' : ''} aria-label="Add ${it.name}">${it.st === 'out' ? 'Gone' : 'Add'}</button></li>`).join('')}</ul>
<p class="rc-fine">Sample menu and prices for this demo.</p></div>
<form class="rc-ticket" data-blk novalidate><div class="rc-tkh"><b>Order ahead</b><span>Pick up warm tomorrow. Order by 9 pm.</span></div>
<h3><em>1</em>Your bake</h3><ul class="rc-lines"></ul><p class="rc-empty">Add something from today's bake.</p><div class="rc-sub"><span>Subtotal</span><b class="rc-tot">$0.00</b></div>
<h3><em>2</em>Pickup</h3><fieldset class="rc-chips"><legend class="vh">Pickup day</legend>${['Tomorrow', 'Saturday'].map((d, i) => `<label><input type="radio" name="rc-d" value="${d}"${i ? '' : ' checked'}><span>${d}</span></label>`).join('')}</fieldset>
<fieldset class="rc-chips rc-times"><legend class="vh">Pickup time</legend>${['7:30', '8:00', '8:30', '9:00', '9:30', '10:00', '10:30', '11:00'].map((t, i) => `<label><input type="radio" name="rc-t" value="${t}"${i === 2 ? ' checked' : ''}><span>${t}</span></label>`).join('')}</fieldset>
<h3><em>3</em>Your name</h3><div class="rc-two"><label class="rc-f"><span>Name</span><input type="text" autocomplete="off" placeholder="For the bag"></label><label class="rc-f"><span>Phone</span><input type="tel" autocomplete="off" placeholder="For a text"></label></div>
<button type="submit" class="rc-b1 rc-hold">Hold my order</button><p class="rk-sent" role="status"></p></form></div>
<div class="rc-day" data-blk><div class="rc-dh"><span class="rc-k">A bake day</span><h2>Flour, water, salt, <em>time.</em></h2></div>
<ol class="rc-tl"><li><b>3:00</b><p><strong>Mix.</strong> The levain was fed at nine last night.</p></li><li><b>4:30</b><p><strong>Shape.</strong> Every loaf by hand, into linen-lined baskets.</p></li><li><b>6:00</b><p><strong>Bake.</strong> Steam, then forty minutes on a hot stone deck.</p></li><li><b>7:00</b><p><strong>Open.</strong> The first loaves still crackle as they cool.</p></li></ol></div>
<div class="rc-more" data-blk><article><span class="rc-k">Cakes to order</span><h3>Birthdays, small weddings, ordinary Tuesdays.</h3><p>Three days' notice. Layer cakes from $48 (sample).</p><button type="button" class="rc-link" data-go="menu">See the cakes</button></article>
<article><span class="rc-k">For cafés</span><h3>Wholesale bread, at your door by six.</h3><p>Standing orders for local cafés and restaurants.</p><button type="button" class="rc-link" data-go="visit">Ask about wholesale</button></article></div>
</section>
<section class="pg" data-pg="menu" data-title="Menu" hidden>
<div class="rc-ph rc-mh" data-blk><div><span class="rc-k">The menu</span><h1>Everything we bake, <em>most days.</em></h1><p>Bread from 7, pastry from 8. Prices are samples for this demo.</p></div><aside class="rc-oa"><p class="rc-hand2">tomorrow's bag,<br>held warm</p><p>Order from today's bake by 9 pm and pick it up from 7:30.</p><button type="button" class="rc-b1" data-go="home" data-at=".rc-ticket">Order ahead</button></aside></div>
<div class="rc-menu" data-blk>${[
  ['Breads', [['Country sourdough', '48-hour ferment, wheat', '9'], ['Seeded rye', 'Sunflower, flax, molasses', '10'], ['Baguette', 'Thin crust, open crumb', '4'], ['Whole wheat sandwich loaf', 'Honey, buttermilk', '8'], ['Rosemary focaccia', 'By the slab', '6']]],
  ['Pastry', [['Butter croissant', 'Three-day lamination', '4'], ['Cardamom knot', 'Pearl sugar', '4.50'], ['Morning bun', 'Orange zest, cinnamon sugar', '4.50'], ['Brown butter cookie', 'Dark chocolate, sea salt', '3'], ['Fruit galette', 'Whatever the market has', '5.50']]],
  ['Cakes to order', [['Layer cake, 6 in', 'Serves 8 to 10', 'from 48'], ['Layer cake, 9 in', 'Serves 16 to 20', 'from 78'], ['Sheet cake', 'Serves 30', 'from 110'], ['Tart, 10 in', 'Lemon, chocolate or seasonal fruit', 'from 38']]],
  ['To drink', [['Drip coffee', 'Roasted across town', '3'], ['Cortado', '', '4'], ['Chai', 'Our own spice mix', '4.50']]]
].map(([h, rows]) => `<section><h2>${h}</h2><ul>${rows.map(r => `<li><b>${r[0]}</b><i aria-hidden="true"></i><span>${r[2].startsWith('from') ? 'from $' + r[2].slice(5) : '$' + r[2]}</span>${r[1] ? `<small>${r[1]}</small>` : ''}</li>`).join('')}</ul></section>`).join('')}</div>
<p class="rc-allergy" data-blk>Everything here can contain wheat, dairy, eggs, nuts and sesame. Ask at the counter; we'll tell you exactly what's in it.</p>
</section>
<section class="pg" data-pg="about" data-title="About" hidden>
<div class="rc-ph" data-blk><span class="rc-k">About</span><h1>A small oven on <em>Mill Street.</em></h1></div>
<div class="rc-story" data-blk><div class="rc-cols"><p class="rc-drop">We're a bakery of five. The first of us arrives at three, the last leaves after the floors are mopped at four, and in between we make about four hundred loaves and a few trays of whatever pastry the season allows.</p><p>The flour is stone-milled a county over. The starter is older than the shop. Bread that doesn't sell by close goes to the food pantry on Third the same evening, so nothing here is ever a day old.</p></div>
<blockquote>"If it isn't good by seven, it doesn't go out."</blockquote></div>
<ol class="rc-vals" data-blk><li><em>i.</em><b>Long ferments</b><p>Slow dough tastes better and is easier on the stomach.</p></li><li><em>ii.</em><b>Local flour</b><p>Wheat and rye from growers within a few hours' drive.</p></li><li><em>iii.</em><b>Nothing wasted</b><p>Leftovers go to the pantry every night.</p></li></ol>
</section>
<section class="pg" data-pg="visit" data-title="Contact" hidden>
<div class="rc-vi" data-blk><div><span class="rc-k">Visit &amp; contact</span><h1>214 Mill Street</h1><p>Corner of Mill and Third. Bike rack out front, street parking after eight.</p>
<dl class="rc-hours"><div><dt>Tue &ndash; Fri</dt><dd>7:00 &ndash; 3:00</dd></div><div><dt>Sat &ndash; Sun</dt><dd>7:30 &ndash; 2:00</dd></div><div><dt>Monday</dt><dd>Closed for milling</dd></div></dl>
<p class="rc-ph2"><button type="button" class="rc-link" data-demo="Demo: this would call ${PHONE}">${PHONE}</button> &middot; hello@riseandcrumb.example</p></div>
<svg class="rc-map" viewBox="0 0 300 240" data-media role="img" aria-label="Map: the bakery at Mill and Third"><rect width="300" height="240" fill="#efe4d2"/><g stroke="#fbf7f0" stroke-width="14"><path d="M0 70H300M0 170H300M80 0V240M210 0V240"/></g><g stroke="#fbf7f0" stroke-width="6"><path d="M0 120H300M145 0V240"/></g><path d="M0 214C80 196 160 232 300 200" fill="none" stroke="#c9d6cf" stroke-width="10"/><g font-family="Work Sans, sans-serif" font-size="10" fill="#7b6450" letter-spacing=".08em"><text x="8" y="66">MILL ST</text><text x="8" y="166">SECOND ST</text><text x="86" y="14" transform="rotate(90 86 14)">THIRD AVE</text></g><circle cx="80" cy="70" r="13" fill="#b5532b"/><circle cx="80" cy="70" r="5" fill="#fbf7f0"/></svg></div>
<form class="rc-form" data-blk novalidate><h2>Cakes, catering, or a question</h2><fieldset class="rc-chips"><legend>What's it about?</legend>${['A cake', 'Catering', 'Wholesale', 'Something else'].map((t, i) => `<label><input type="radio" name="rc-a" value="${i}"${i ? '' : ' checked'}><span>${t}</span></label>`).join('')}</fieldset>
<div class="rc-two"><label class="rc-f"><span>Name</span><input type="text" autocomplete="off"></label><label class="rc-f"><span>Email</span><input type="email" autocomplete="off"></label></div>
<label class="rc-f"><span>Date you need it</span><input type="text" autocomplete="off" placeholder="At least three days out for cakes"></label>
<label class="rc-f"><span>Tell us more</span><textarea rows="3" placeholder="Flavors, servings, anything we should know"></textarea></label>
<button type="submit" class="rc-b1">Send</button><p class="rk-sent" role="status">Demo form: nothing was sent. On your real site this lands in your inbox.</p></form>
</section>
</main>
<footer class="rc-ft" data-blk><div>${LG_light}<p>Bread, pastry and cakes, baked overnight on Mill Street.</p></div><nav aria-label="Footer"><button type="button" data-go="home">Home</button><button type="button" data-go="menu">Menu</button><button type="button" data-go="about">About</button><button type="button" data-go="visit">Contact</button></nav><p>214 Mill Street<br>${PHONE}<br>Tue&ndash;Sun from 7</p></footer>`;

const S = '.w-bakery .s-bakery', O = '.w-bakery .o-bakery';
const CSS = `.w-bakery{--rk-scan:#b5532b;--rk-bg:#efe5d4;--rk-fg:#3b2416;--rk-mute:#7b6450;--rk-line:rgba(59,36,22,.17);--rk-acc:#3b2416;--rk-acc-fg:#f6efe3;--rk-acc2:#b5532b;--rk-hov:rgba(181,83,43,.08);--rk-chrome:#e2d5bf;--rk-chrome-fg:#6b5440;--rk-edge:rgba(59,36,22,.14);--rk-font:'Work Sans',sans-serif;--rk-kf:600 10.5px/1.45 'Work Sans',sans-serif;--rk-hf:italic 400 22px/1.1 'Fraunces',serif;--rk-mf:italic 600 18px/1.1 'Fraunces',serif;--rk-bf:500 13.5px 'Work Sans',sans-serif;--rk-r:999px;--rk-site:#f5eee2;--rk-note-bg:#f6efe3;--lg:38px;
background-image:radial-gradient(rgba(120,80,40,.07) 1px,transparent 1.2px);background-size:7px 7px}
.w-bakery .rk-tg,.w-bakery .rk-seg{border-radius:999px}.w-bakery .rk-np{border-radius:4px}.w-bakery .rk-nl button{border-radius:4px}
/* --- 2011 --- */
${O}{background:#e4d5b8;background-image:repeating-linear-gradient(0deg,rgba(110,80,40,.06) 0 1px,transparent 1px 3px),repeating-linear-gradient(90deg,rgba(110,80,40,.06) 0 1px,transparent 1px 3px);padding:22px 0 30px;font:14px/1.55 Georgia,'Gelasio',serif;color:#4a3426}
${O} .o11{width:960px;margin:0 auto;background:#fffaf0;border-radius:10px;box-shadow:0 0 16px rgba(80,50,20,.35);padding:0 10px 10px;overflow:hidden}
${O} .o11-hd{display:flex;align-items:center;gap:14px;padding:14px 14px 10px}
${O} .o11-ic{width:68px;height:68px}
${O} h1{margin:0;font:400 40px/1.05 'Lobster',cursive;color:#7a3e1d;text-shadow:1px 1px 0 #fff,2px 2px 3px rgba(0,0,0,.25)}
${O} .o11-hd p{margin:2px 0 0;font:italic 16px Georgia,serif;color:#a0522d}
${O} .o11-call{margin-left:auto;text-align:right;font:bold 13px Arial,sans-serif;color:#7a3e1d}${O} .o11-call b{display:block;font:400 26px 'Lobster',cursive;color:#c0392b}
${O} .o11-nav{display:flex;margin:0;padding:0;list-style:none;border-radius:8px;overflow:hidden;background:linear-gradient(#a0623a,#6e3a1c);box-shadow:inset 0 1px 0 rgba(255,255,255,.35)}
${O} .o11-nav li{flex:1;text-align:center;padding:12px 0;font:bold 14px Arial,sans-serif;color:#fff3e0;text-shadow:0 -1px 0 rgba(0,0,0,.5);border-right:1px solid rgba(0,0,0,.2);box-shadow:1px 0 0 rgba(255,255,255,.15)}
${O} .o11-nav li.on{background:linear-gradient(#c98a4b,#a0623a)}
${O} .o11-show{position:relative;margin:10px 0;border:5px solid #fff;box-shadow:0 2px 8px rgba(0,0,0,.35);line-height:0}
${O} .o11-sl{width:930px;height:247px}
${O} .o11-cap{position:absolute;left:20px;bottom:20px;padding:12px 18px;background:rgba(0,0,0,.6);border-radius:6px;color:#fff;line-height:1.3}${O} .o11-cap b{display:block;font:400 26px 'Lobster',cursive}${O} .o11-cap span{font:13px Arial,sans-serif}
${O} .o11-pv,${O} .o11-nx{position:absolute;top:50%;margin-top:-22px;width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.75);color:#6e3a1c;font:bold 34px/40px Arial;text-align:center;font-style:normal}${O} .o11-pv{left:12px}${O} .o11-nx{right:12px}
${O} .o11-dots{position:absolute;right:20px;bottom:14px;display:flex;gap:7px;line-height:0}${O} .o11-dots i{width:12px;height:12px;border-radius:50%;background:rgba(255,255,255,.5);box-shadow:0 1px 2px rgba(0,0,0,.5)}${O} .o11-dots i.on{background:#fff}
${O} .o11-cols{display:flex;gap:18px;padding:0 6px}
${O} .o11-main{flex:1}${O} h2{font:400 30px 'Lobster',cursive;color:#7a3e1d;margin:6px 0 8px}${O} h3{font:bold italic 17px Georgia,serif;color:#a0522d;margin:12px 0 4px;border-bottom:1px dotted #c9a47a}
${O} p{margin:0 0 10px}${O} ul{margin:0 0 10px;padding-left:22px;list-style:disc}${O} .o11-note{font-size:12px;color:#8a6a50;font-style:italic}
${O} .o11-gal{display:flex;gap:16px;margin:12px 0 0}${O} figure{margin:0;padding:6px 6px 4px;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.3);transform:rotate(-2deg);text-align:center;font:12px Arial,sans-serif}${O} figure:nth-child(2){transform:rotate(1.5deg)}${O} .o11-g{display:block;width:170px;height:123px}
${O} .o11-side{width:290px}
${O} .o11-fb{border:1px solid #aab4cc;background:#fff;margin:0 0 14px;font:11px Tahoma,'DejaVu Sans',sans-serif;color:#333}
${O} .o11-fbh{background:#4b67a1;color:#fff;font:bold 13px Tahoma,'DejaVu Sans',sans-serif;padding:6px 8px}
${O} .o11-fbb{padding:8px}${O} .o11-fbp{display:flex;gap:8px;align-items:flex-start;padding-bottom:8px;border-bottom:1px solid #e5e5e5;margin-bottom:6px}${O} .o11-av{width:50px;height:50px}
${O} .o11-fbp b{display:block;color:#3b5a98;font-size:12px}${O} .o11-like{display:inline-flex;align-items:center;gap:3px;margin-top:4px;padding:2px 6px;border:1px solid #cad4e7;background:#eceef5;border-radius:2px;color:#3b5a98;font-weight:bold}${O} .o11-like svg{width:11px;height:11px}
${O} .o11-fb p{margin:0 0 6px}${O} .o11-faces{display:grid;grid-template-columns:repeat(5,1fr);gap:4px;margin-bottom:6px}
${O} .o11-faces i{aspect-ratio:1;background:radial-gradient(circle at 50% 38%,#c9ced8 0 20%,transparent 21%),radial-gradient(ellipse at 50% 100%,#c9ced8 0 38%,transparent 39%),#eef0f4}
${O} .o11-fb small{color:#888;font-size:10px}
${O} .o11-box{border:1px solid #d8c3a0;border-radius:8px;background:#fff4e0;padding:10px 12px;margin:0 0 14px}${O} h4{margin:0 0 6px;font:400 20px 'Lobster',cursive;color:#7a3e1d}
${O} .o11-in{display:block;padding:5px 6px;border:1px solid #bbb;background:#fff;color:#999;font:12px Arial;margin-bottom:6px;box-shadow:inset 1px 1px 2px rgba(0,0,0,.15)}${O} .o11-sub{display:inline-block;padding:4px 12px;border-radius:12px;background:linear-gradient(#e08a4b,#b5532b);color:#fff;font:bold 12px Arial}
${O} .o11-ft{margin-top:10px;padding:14px;border-top:3px double #c9a47a;text-align:center;font:12px Arial,sans-serif;color:#8a6a50}${O} .o11-ad{margin-top:10px;padding:8px;background:#f1f1f1;border:1px solid #ddd;color:#555;font-size:11px}${O} u{color:#2a5db0}
/* --- the new site --- */
${S}{--flour:#f5eee2;--paper:#fbf7f0;--ink:#3b2416;--terra:#b5532b;--mute:#7b6450;--rule:rgba(59,36,22,.16);--walnut:#2a1b12;--cream:#f3e7d3;--px:clamp(18px,4.4cqi,64px);background:var(--flour);color:var(--ink);font:400 16px/1.6 'Work Sans',sans-serif}
${S} h1,${S} h2,${S} h3{font-family:'Fraunces',serif;font-weight:400;margin:0}
${S} h1{font-style:italic;font-size:clamp(44px,6.2cqi,92px);line-height:.92;letter-spacing:-.025em}
${S} h1 em,${S} h2 em{color:var(--terra)}
${S} h2{font-size:clamp(30px,4cqi,52px);line-height:1;letter-spacing:-.015em}
${S} p{margin:0}
${S} .vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
${S} .rc-k{display:block;font:600 11px/1.3 'Work Sans',sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--mute);margin:0 0 14px}
${S} .rc-b1{min-height:48px;padding:0 24px;border:0;border-radius:999px;background:var(--ink);color:var(--flour);font:600 15px 'Work Sans',sans-serif;transition:background .2s}${S} .rc-b1:hover{background:var(--terra)}
${S} .rc-b2,${S} .rc-link{min-height:44px;padding:0;border:0;background:none;font:500 15px 'Work Sans',sans-serif;text-decoration:underline;text-decoration-color:var(--terra);text-decoration-thickness:1.5px;text-underline-offset:6px}
${S} .rc-nav{display:flex;align-items:center;gap:clamp(10px,2.6cqi,36px);padding:16px var(--px);border-bottom:1px solid var(--rule)}
${S} .rc-lg{padding:0;border:0;background:none;line-height:0;margin-right:auto}${S} .rc-lg svg{display:block;height:40px;width:auto}
${S} .rc-nav nav{display:flex;gap:clamp(2px,1.4cqi,18px)}
${S} .rc-nav nav button{min-height:40px;padding:0 8px;border:0;background:none;font:500 15px 'Work Sans',sans-serif;color:var(--mute)}
${S} .rc-nav nav button[aria-current]{color:var(--ink);text-decoration:underline;text-decoration-color:var(--terra);text-decoration-thickness:2px;text-underline-offset:9px}
${S} .rc-order{min-height:44px;padding:0 20px;border:0;border-radius:999px;background:var(--terra);color:#fff;font:600 14.5px 'Work Sans',sans-serif}
${S} .pg.in{animation:rcIn .6s cubic-bezier(.2,.7,.2,1) both}
@keyframes rcIn{from{opacity:0;transform:translateY(16px)}}
${S} .rc-hero{display:grid;grid-template-columns:minmax(0,5fr) minmax(0,6.4fr);gap:clamp(20px,4cqi,64px);align-items:center;padding:clamp(28px,4.4cqi,64px) var(--px) clamp(34px,5cqi,72px)}
${S} .rc-open{display:inline-flex;align-items:center;gap:10px;font:600 11.5px 'Work Sans',sans-serif;letter-spacing:.14em;text-transform:uppercase;color:var(--mute)}
${S} .rc-open i{width:8px;height:8px;border-radius:50%;background:#5f8a4e;box-shadow:0 0 0 4px rgba(95,138,78,.18)}
${S} .rc-hero h1{margin:20px 0 24px}${S} .rc-hero h1 span{color:var(--terra);font-style:normal}
${S} .rc-lede{max-width:27em;font-size:clamp(16px,1.6cqi,18px);color:#5d4433}
${S} .rc-cta{display:flex;align-items:center;gap:14px 26px;flex-wrap:wrap;margin-top:30px}
${S} .rc-loaf{position:relative;margin:0}
${S} .rc-loaf-c{position:relative;aspect-ratio:1.16;border-radius:3px;background:#e9dcc6}
${S} .rc-loaf-c canvas{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab;touch-action:pan-y;border-radius:3px}
${S} .rc-loaf-c canvas:active{cursor:grabbing}
${S} .rc-nogl{position:absolute;inset:0;display:grid;place-items:center;color:var(--mute);font-size:14px}
${S} .rc-hand{position:absolute;left:clamp(10px,2.4cqi,28px);top:clamp(10px,2.4cqi,26px);margin:0;font:600 clamp(20px,2.4cqi,27px)/.98 'Caveat',cursive;color:var(--terra);transform:rotate(-5deg);pointer-events:none}
${S} .rc-hand svg{display:block;width:48px;height:32px;margin:2px 0 0 54px}
${S} .rc-cap{display:flex;justify-content:space-between;gap:12px;margin-top:12px;font:500 13px 'Work Sans',sans-serif;color:var(--mute)}${S} .rc-drag{font-style:italic}
${S} .rc-today{display:grid;grid-template-columns:minmax(0,7fr) minmax(0,5fr);gap:clamp(20px,3.4cqi,48px);align-items:start;padding:clamp(34px,5.4cqi,76px) var(--px);background:var(--walnut);color:var(--cream)}
${S} .rc-bh{display:flex;justify-content:space-between;align-items:baseline;gap:14px;flex-wrap:wrap;padding-bottom:16px;border-bottom:1px solid rgba(243,231,211,.28)}
${S} .rc-bh h2{font-style:italic}${S} .rc-bh span{font:600 11px 'Work Sans',sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#bda68a}
${S} .rc-board ul{list-style:none;margin:0;padding:0}
${S} .rc-row{display:grid;grid-template-columns:minmax(0,1fr) auto 4.2em auto;gap:6px 16px;align-items:center;padding:13px 0;border-bottom:1px dashed rgba(243,231,211,.2)}
${S} .rc-row b{display:block;font:italic 400 clamp(19px,2cqi,24px)/1.15 'Fraunces',serif}${S} .rc-row small{display:block;font-size:13px;color:#bda68a}
${S} .rc-st{font:600 10.5px/1 'Work Sans',sans-serif;letter-spacing:.1em;text-transform:uppercase;padding:6px 9px;border-radius:999px;border:1px solid;white-space:nowrap}
${S} .rc-st.warm{color:#ffd9bd;border-color:rgba(255,190,150,.45);background:rgba(181,83,43,.42)}${S} .rc-st.at{color:#d7c6ab;border-color:rgba(215,198,171,.32)}${S} .rc-st.out{color:#8f7d68;border-color:transparent;text-decoration:line-through}
${S} .rc-pr{font:400 20px 'Fraunces',serif;text-align:right}
${S} .rc-add{min-height:40px;min-width:62px;padding:0 14px;border:1px solid rgba(243,231,211,.42);border-radius:999px;background:none;color:var(--cream);font:600 13px 'Work Sans',sans-serif;transition:background .2s,color .2s}
${S} .rc-add:hover{background:var(--cream);color:var(--walnut)}${S} .rc-add:disabled{opacity:.35;cursor:default;background:none;color:var(--cream)}
${S} .rc-add.ok{background:var(--terra);border-color:var(--terra);color:#fff}
${S} .rc-fine{margin-top:14px;font-size:12.5px;color:#9c876d}
${S} .rc-ticket{position:relative;margin-top:8px;padding:26px clamp(18px,2.4cqi,28px) 24px;background:var(--paper);color:var(--ink);border-radius:0 0 3px 3px;box-shadow:0 34px 60px -24px rgba(0,0,0,.6)}
${S} .rc-ticket::before{content:"";position:absolute;left:0;right:0;top:-9px;height:9px;background:radial-gradient(circle at 9px 0,transparent 6px,var(--paper) 6.6px) 0 0/18px 9px repeat-x}
${S} .rc-tkh b{display:block;font:italic 400 30px/1.05 'Fraunces',serif}${S} .rc-tkh span{font-size:14px;color:var(--mute)}
${S} .rc-ticket h3{display:flex;align-items:center;gap:10px;margin:22px 0 8px;font:600 11px 'Work Sans',sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--mute)}
${S} .rc-ticket h3 em{font:italic 400 20px/1 'Fraunces',serif;color:var(--terra);letter-spacing:0}
${S} .rc-lines{list-style:none;margin:0;padding:0}
${S} .rc-lines li{display:grid;grid-template-columns:minmax(0,1fr) auto 4.4em;gap:10px;align-items:center;padding:5px 0;border-bottom:1px solid var(--rule);font-size:15px}
${S} .rc-lines i{font-style:normal;text-align:right;font-family:'Fraunces',serif}
${S} .rc-step{display:inline-flex;align-items:center;border:1px solid var(--rule);border-radius:999px}
${S} .rc-step button{width:40px;height:40px;border:0;background:none;border-radius:50%;font:500 18px/1 'Work Sans',sans-serif}${S} .rc-step button:hover{background:var(--flour)}
${S} .rc-step b{min-width:1.4em;text-align:center;font-weight:600}
${S} .rc-empty{padding:10px 0;color:var(--mute);font-style:italic}${S} .rc-ticket.has .rc-empty{display:none}
${S} .rc-sub{display:flex;justify-content:space-between;align-items:baseline;padding-top:10px;font:400 22px 'Fraunces',serif}${S} .rc-sub span{font:600 11px 'Work Sans',sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--mute)}
${S} .rc-chips{border:0;margin:0 0 8px;padding:0;display:flex;flex-wrap:wrap;gap:6px}
${S} .rc-chips legend:not(.vh){width:100%;padding:0;margin-bottom:8px;font:600 11px 'Work Sans',sans-serif;letter-spacing:.16em;text-transform:uppercase;color:var(--mute)}
${S} .rc-chips label{position:relative;display:inline-flex;cursor:pointer}
${S} .rc-chips input{position:absolute;opacity:0;width:1px;height:1px;pointer-events:none}
${S} .rc-chips span{display:inline-flex;align-items:center;min-height:40px;padding:0 14px;border:1px solid var(--rule);border-radius:999px;font-size:14px;background:#fff}
${S} .rc-chips input:checked+span{background:var(--ink);border-color:var(--ink);color:var(--flour)}${S} .rc-chips input:focus-visible+span{outline:2px solid var(--terra);outline-offset:2px}
${S} .rc-times span{min-width:58px;justify-content:center;padding:0 10px}
${S} .rc-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}
${S} .rc-f{display:grid;gap:5px}${S} .rc-f>span{font:600 11px 'Work Sans',sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--mute)}
${S} .rc-f input,${S} .rc-f textarea{width:100%;min-height:44px;padding:10px 14px;border:1px solid var(--rule);border-radius:8px;background:#fff;font:400 15px 'Work Sans',sans-serif;color:var(--ink)}
${S} .rc-f textarea{resize:none}${S} .rc-f :focus{outline:2px solid var(--terra);outline-offset:1px}
${S} .rc-hold{width:100%;margin-top:18px;background:var(--terra)}${S} .rc-hold:hover{background:var(--ink)}
${S} .rk-sent{margin-top:14px;padding:14px 16px;border:1px dashed var(--terra);border-radius:8px;background:#fff;font-size:14.5px;line-height:1.5}
${S} .rk-sent b{display:block;font:italic 400 22px/1.15 'Fraunces',serif;margin-bottom:4px}
${S} .rc-day{padding:clamp(40px,6cqi,90px) var(--px) clamp(30px,4cqi,56px)}
${S} .rc-dh{display:flex;justify-content:space-between;align-items:flex-end;gap:20px;flex-wrap:wrap;margin-bottom:34px}${S} .rc-dh .rc-k{margin:0}
${S} .rc-tl{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:24px;position:relative}
${S} .rc-tl::before{content:"";position:absolute;left:0;right:0;top:62px;border-top:1px solid var(--rule)}
${S} .rc-tl li{position:relative;padding-top:0}
${S} .rc-tl b{display:block;font:italic 400 clamp(40px,5cqi,64px)/1 'Fraunces',serif;color:var(--terra);margin-bottom:22px}
${S} .rc-tl li::after{content:"";position:absolute;left:0;top:57px;width:11px;height:11px;border-radius:50%;background:var(--flour);border:1.5px solid var(--terra)}
${S} .rc-tl p{color:#5d4433;font-size:15px}${S} .rc-tl strong{font-weight:600;color:var(--ink)}
${S} .rc-more{display:grid;grid-template-columns:1fr 1fr;gap:clamp(18px,3cqi,40px);padding:clamp(20px,3cqi,40px) var(--px) clamp(44px,6cqi,90px)}
${S} .rc-more article{padding-top:22px;border-top:2px solid var(--ink)}${S} .rc-more h3{font:italic 400 clamp(24px,2.8cqi,34px)/1.08 'Fraunces',serif;margin:0 0 10px;max-width:15em}${S} .rc-more p{color:var(--mute);margin-bottom:6px}
${S} .rc-ph{padding:clamp(36px,5.6cqi,80px) var(--px) clamp(20px,3cqi,40px)}${S} .rc-ph h1{max-width:12em}${S} .rc-ph>p{margin-top:18px;color:var(--mute);font-size:17px}
${S} .rc-mh{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,300px);gap:30px;align-items:end}
${S} .rc-oa{padding:20px 22px 22px;background:var(--paper);border-radius:4px;transform:rotate(1.2deg);box-shadow:0 18px 30px -18px rgba(59,36,22,.4)}${S} .rc-oa p{color:#5d4433;font-size:15px;margin-bottom:14px}
${S} .rc-hand2{font:600 26px/1 'Caveat',cursive!important;color:var(--terra)!important;margin-bottom:8px!important;transform:rotate(-3deg)}
${S} .rc-menu{display:grid;grid-template-columns:1fr 1fr;gap:10px clamp(24px,5cqi,80px);padding:10px var(--px) 20px}
${S} .rc-menu section{padding:14px 0 18px}${S} .rc-menu h2{font-style:italic;font-size:clamp(26px,3cqi,36px);padding-bottom:10px;margin-bottom:6px;border-bottom:2px solid var(--ink)}
${S} .rc-menu ul{list-style:none;margin:0;padding:0}
${S} .rc-menu li{display:grid;grid-template-columns:auto minmax(12px,1fr) auto;gap:0 8px;align-items:baseline;padding:10px 0 8px;border-bottom:1px solid var(--rule)}
${S} .rc-menu li b{font-weight:600}${S} .rc-menu li i{border-bottom:2px dotted rgba(59,36,22,.3);transform:translateY(-4px)}${S} .rc-menu li span{font:400 18px 'Fraunces',serif;white-space:nowrap}
${S} .rc-menu li small{grid-column:1/-1;font-size:13.5px;color:var(--mute)}
${S} .rc-allergy{margin:0 var(--px) clamp(40px,6cqi,80px);padding:16px 20px;border-left:3px solid var(--terra);background:var(--paper);color:#5d4433;max-width:46em}
${S} .rc-story{padding:0 var(--px) 20px}
${S} .rc-cols{columns:2;column-gap:clamp(24px,4cqi,60px);font-size:17px;color:#4e3828}${S} .rc-cols p{margin-bottom:16px;break-inside:avoid}
${S} .rc-drop::first-letter{float:left;font:italic 400 84px/.8 'Fraunces',serif;color:var(--terra);margin:8px 10px 0 0}
${S} .rc-story blockquote{margin:30px 0 0;padding:28px 0;border-top:1px solid var(--rule);border-bottom:1px solid var(--rule);font:italic 400 clamp(28px,3.8cqi,48px)/1.1 'Fraunces',serif;color:var(--ink);max-width:18em}
${S} .rc-vals{list-style:none;margin:0;padding:clamp(30px,4cqi,56px) var(--px) clamp(44px,6cqi,90px);display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(18px,3cqi,40px)}
${S} .rc-vals em{display:block;font:italic 400 34px 'Fraunces',serif;color:var(--terra)}${S} .rc-vals b{display:block;font:600 18px 'Work Sans',sans-serif;margin:8px 0 6px}${S} .rc-vals p{color:var(--mute)}
${S} .rc-vi{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(20px,4cqi,60px);align-items:center;padding:clamp(36px,5.6cqi,80px) var(--px) clamp(26px,3cqi,40px)}
${S} .rc-vi h1{margin-bottom:16px}${S} .rc-vi>div>p{color:var(--mute);font-size:17px}
${S} .rc-hours{margin:24px 0 10px;display:grid;border-top:2px solid var(--ink)}${S} .rc-hours div{display:flex;justify-content:space-between;gap:12px;padding:11px 0;border-bottom:1px solid var(--rule)}${S} .rc-hours dt{font-weight:600}${S} .rc-hours dd{margin:0;font-family:'Fraunces',serif;font-size:18px;text-align:right}
${S} .rc-ph2{overflow-wrap:anywhere;color:var(--mute)}
${S} .rc-map{width:100%;height:auto;display:block;border-radius:3px}
${S} .rc-form{display:grid;gap:14px;margin:10px var(--px) clamp(44px,6cqi,90px);padding:clamp(20px,3cqi,36px);background:var(--paper);border-radius:4px;max-width:760px}
${S} .rc-form h2{font-style:italic;font-size:clamp(26px,3cqi,36px)}${S} .rc-form .rc-b1{justify-self:start}
${S} .rc-ft{display:grid;grid-template-columns:minmax(0,1.3fr) auto minmax(0,1fr);gap:20px 40px;padding:36px var(--px) 40px;background:#3b2416;color:#d8c6ab;font-size:14px}
${S} .rc-ft svg{display:block;height:36px;width:auto;margin-bottom:12px}${S} .rc-ft nav{display:grid;grid-template-columns:auto auto;gap:0 20px}
${S} .rc-ft nav button{min-height:40px;padding:0;border:0;background:none;color:#f3e7d3;text-align:left;font:500 15px 'Work Sans',sans-serif}${S} .rc-ft>p{text-align:right}
@container site (max-width:720px){
${S} .rc-nav{flex-wrap:wrap;row-gap:6px}${S} .rc-lg svg{height:34px}
${S} .rc-nav nav{order:3;width:calc(100% + var(--px) * 2);margin:0 calc(var(--px) * -1);padding:4px calc(var(--px) - 8px) 0;display:grid;grid-template-columns:repeat(4,minmax(0,1fr));border-top:1px solid var(--rule)}
${S} .rc-nav nav button{min-height:44px;padding:0 2px;font-size:14px}
${S} .rc-order{min-height:42px;padding:0 16px;font-size:13.5px}
${S} .rc-hero,${S} .rc-today,${S} .rc-more,${S} .rc-menu,${S} .rc-vi,${S} .rc-mh{grid-template-columns:minmax(0,1fr)}${S} .rc-oa{transform:none}
${S} .rc-loaf{order:-1}${S} .rc-hero{padding-top:14px}
${S} .rc-row{grid-template-columns:minmax(0,1fr) auto auto;gap:8px 12px}${S} .rc-row>div{grid-column:1/3;grid-row:1}${S} .rc-row .rc-st{grid-column:1;grid-row:2;justify-self:start}${S} .rc-row .rc-pr{grid-column:2;grid-row:2}${S} .rc-row .rc-add{grid-column:3;grid-row:1/3}
${S} .rc-lines li{grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;padding:8px 0}${S} .rc-lines li>span{grid-column:1/-1}${S} .rc-lines li>i{grid-column:2}
${S} .rc-tl{grid-template-columns:minmax(0,1fr) minmax(0,1fr);row-gap:30px}${S} .rc-tl::before{display:none}${S} .rc-tl li::after{display:none}${S} .rc-tl b{margin-bottom:8px}
${S} .rc-cols{columns:1}${S} .rc-vals{grid-template-columns:minmax(0,1fr)}${S} .rc-two{grid-template-columns:minmax(0,1fr)}
${S} .rc-ft{grid-template-columns:minmax(0,1fr)}${S} .rc-ft>p{text-align:left}
}`;

/* ---------- signature: the turning loaf, and the order ticket that today's board fills ---------- */
function signature(site, c) {
  // the order ticket
  const tk = $(site, '.rc-ticket'), lines = $(site, '.rc-lines'), tot = $(site, '.rc-tot'), sent = $(tk, '.rk-sent');
  const q = { sour: 1, card: 2 };
  function draw() {
    const ids = Object.keys(q).filter(k => q[k] > 0); let sum = 0;
    lines.innerHTML = ids.map(id => { const it = ITEMS.find(i => i.id === id); sum += it.p * q[id]; return `<li><span>${it.name}</span>${STEP(id, q[id])}<i>${money(it.p * q[id])}</i></li>`; }).join('');
    tot.textContent = money(sum); tk.classList.toggle('has', ids.length > 0); tk.classList.remove('sent');
  }
  draw();
  const onClick = e => {
    const a = e.target.closest('[data-add]'); if (a && !a.disabled) { const id = a.dataset.add; q[id] = (q[id] || 0) + 1; draw(); a.classList.add('ok'); a.textContent = 'Added'; clearTimeout(a._t); a._t = setTimeout(() => { a.classList.remove('ok'); a.textContent = 'Add'; }, 1200); return; }
    const s = e.target.closest('.rc-step button'); if (s) { const id = s.dataset.id; q[id] = Math.max(0, (q[id] || 0) + +s.dataset.q); draw(); }
  };
  site.addEventListener('click', onClick);
  tk.addEventListener('submit', () => { const n = Object.values(q).reduce((a, b) => a + b, 0), d = $(tk, 'input[name=rc-d]:checked').value, t = $(tk, 'input[name=rc-t]:checked').value;
    sent.innerHTML = n ? `<b>Held for ${d.toLowerCase() === 'tomorrow' ? 'tomorrow' : d}, ${t}</b>${n} item${n > 1 ? 's' : ''} &middot; ${tot.textContent}, paid at the counter. Demo: nothing was sent.` : '<b>Your bag is empty</b>Add something from today\'s bake first. Demo: nothing was sent.'; });

  // the loaf
  const host = $(site, '.rc-loaf-c'); let L = null, dead = false;
  const nogl = () => host.insertAdjacentHTML('beforeend', '<div class="rc-nogl">3D view unavailable on this device</div>');
  if (!hasGL()) nogl();
  else import('/vendor/three.module.min.js').then(THREE => { if (dead) return; try { L = bakeScene(THREE, host, c); } catch (e) { L = null; nogl(); } }).catch(nogl);
  return { pause() { L && L.S.pause(); }, resume() { L && L.S.resume(); }, wake() { L && L.spin(); },
    destroy() { dead = true; site.removeEventListener('click', onClick); L && L.dispose(); L = null; } };
}

/* a loaf is a sphere pushed into shape: domed top, flat base, a score that opens into an "ear".
   The same field drives the geometry and the painted crust, so the colors sit exactly in the cut. */
function field(sx, sy, sz, P) {
  const r = 1 + .028 * Math.sin(sx * 5.1 + P.seed) * Math.sin(sz * 4.3 + P.seed * .7) + .014 * Math.sin(sy * 7 + sx * 3);
  const X = sx * r * P.len, Z = sz * r, Y = sy > 0 ? sy * P.h * r : sy * .2 * r;
  const top = Math.max(0, Math.min(1, (sy - .12) / .38));
  let groove = 0, ear = 0;
  if (P.cut === 'ear') {
    // one long curved slash, slightly off-centre; the inside of the curve lifts into a lip
    const d = Math.hypot(X - .1, Z + 1.7) - 1.78, fade = top * Math.max(0, 1 - Math.pow(Math.abs(X) / .95, 3));
    groove = Math.exp(-(d * d) / (.12 * .12)) * fade; ear = Math.exp(-((d + .17) ** 2) / (.075 * .075)) * fade;
  } else {
    // three diagonal slashes along a batard
    for (let k = -1; k <= 1; k++) {
      const cx = k * .58 * P.len * .62, ux = .9, uz = .44, l = Math.hypot(ux, uz), dx = X - cx, dz = Z;
      const t = Math.max(-.42, Math.min(.42, (dx * ux + dz * uz) / l)), px = cx + t * ux / l, pz = t * uz / l, d = Math.hypot(X - px, Z - pz);
      const end = 1 - Math.pow(Math.abs(t) / .42, 4), side = ((dx * uz - dz * ux) / l);
      groove = Math.max(groove, Math.exp(-(d * d) / (.075 * .075)) * top * end); ear = Math.max(ear, Math.exp(-((side + .1) ** 2) / (.05 * .05)) * Math.exp(-(d * d) / (.16 * .16)) * top * end);
    }
  }
  return { X, Y, Z, groove, ear, r };
}
function makeLoaf(THREE, S, P) {
  const g = new THREE.SphereGeometry(1, 180, 120), pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const sx = pos.getX(i), sy = pos.getY(i), sz = pos.getZ(i), f = field(sx, sy, sz, P), nl = Math.hypot(f.X, f.Y, f.Z) || 1, disp = -.12 * f.groove + .075 * f.ear;
    pos.setXYZ(i, f.X + f.X / nl * disp, f.Y + f.Y / nl * disp, f.Z + f.Z / nl * disp);
  }
  g.computeVertexNormals();
  // paint the crust texel by texel from the same field: bloom of color, banneton flour rings, a pale cut, a dark lip
  const W = P.tw || 768, H = W / 2, R = rnd(P.seed * 13 + 3);
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H; const ctx = cv.getContext('2d'), img = ctx.createImageData(W, H), d = img.data;
  const bcv = document.createElement('canvas'); bcv.width = W; bcv.height = H; const bctx = bcv.getContext('2d'), bimg = bctx.createImageData(W, H), bd = bimg.data;
  const mix = (a, b, t) => a + (b - a) * t, C = { pale: [218, 170, 108], gold: [196, 124, 56], deep: [132, 70, 28], crumb: [236, 202, 146], lip: [70, 34, 14], flour: [240, 232, 218] };
  for (let y = 0; y < H; y++) { const th = (y + .5) / H * Math.PI, sy = Math.cos(th), st = Math.sin(th);
    for (let x = 0; x < W; x++) { const ph = (x + .5) / W * Math.PI * 2, sx = -Math.cos(ph) * st, sz = Math.sin(ph) * st, f = field(sx, sy, sz, P), i = (y * W + x) * 4;
      const n = Math.sin(x * .21 + y * .13) * Math.sin(x * .07 - y * .19) * .5 + .5;
      const t1 = Math.max(0, Math.min(1, (sy + .25) / .55)), t2 = Math.max(0, Math.min(1, (sy - .3) / .6)) * (.75 + .25 * n);
      let c = C.pale.map((v, k) => mix(mix(v, C.gold[k], t1), C.deep[k], t2));
      // flour rings left by the proofing basket: concentric lines on the dome, broken up, kept out of the cut
      if (sy > -.1) { const lat = Math.acos(Math.min(1, sy)), fr = (lat * P.rings + .12 * Math.sin(ph * 3 + P.seed)) % 1, w = Math.abs(fr - .5);
        const a = (w > .41 ? (w - .41) / .09 : 0) * (.35 + .5 * n) * Math.max(0, 1 - f.groove * 2.5) * Math.max(0, 1 - f.ear * 2.5) * Math.min(1, (sy + .1) * 3) * P.flour; c = c.map((v, k) => mix(v, C.flour[k], a)); }
      c = c.map((v, k) => mix(v, C.crumb[k], Math.min(1, f.groove * 1.1)));
      c = c.map((v, k) => mix(v, C.lip[k], Math.min(.9, f.ear * .95)));
      const sp = R() < .012 * (1 + t2 * 2) ? .5 : 0; c = c.map(v => v * (1 - sp * .4));
      d[i] = c[0]; d[i + 1] = c[1]; d[i + 2] = c[2]; d[i + 3] = 255;
      const b = 150 + n * 40 - f.groove * 90 + f.ear * 40 - sp * 60; bd[i] = bd[i + 1] = bd[i + 2] = Math.max(0, Math.min(255, b)); bd[i + 3] = 255; } }
  ctx.putImageData(img, 0, 0); bctx.putImageData(bimg, 0, 0);
  // little blisters on the top of the crust
  for (let k = 0; k < 900; k++) { const x = R() * W, y = R() * H * .45; ctx.fillStyle = `rgba(60,25,8,${.12 + R() * .2})`; ctx.beginPath(); ctx.arc(x, y, .6 + R() * 1.6, 0, 7); ctx.fill(); bctx.fillStyle = 'rgba(255,255,255,.5)'; bctx.beginPath(); bctx.arc(x, y, 1 + R() * 1.4, 0, 7); bctx.fill(); }
  const map = S.own(new THREE.CanvasTexture(cv)); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 4;
  const bump = S.own(new THREE.CanvasTexture(bcv));
  const m = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ map, bumpMap: bump, bumpScale: 1.6, roughness: .82, metalness: 0 }));
  m.castShadow = true; m.receiveShadow = true; return m;
}
function bakeScene(THREE, host, c) {
  const S = stage3d(THREE, host, { fov: 28, shadows: true, exposure: 1.02 }), { scene, cam, renderer } = S, reduce = c.reduce;
  const BG = 0xe9dcc6; scene.background = new THREE.Color(BG); scene.fog = new THREE.Fog(BG, 16, 34);
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  scene.add(new THREE.HemisphereLight(0xfff4e4, 0x8a6a4a, .95));
  const sun = new THREE.DirectionalLight(0xffe2bd, 2.6); sun.position.set(-6, 9, 4); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.radius = 6; sun.shadow.bias = -.0004;
  Object.assign(sun.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 30 }); scene.add(sun);
  const fill = new THREE.DirectionalLight(0xffffff, .45); fill.position.set(5, 3, 6); scene.add(fill);
  // the counter: an oatmeal linen weave; the board: end-grain walnut, dusted with flour
  const linen = S.tex(512, 512, (g, w, h) => { g.fillStyle = '#e6d9c4'; g.fillRect(0, 0, w, h); const R = rnd(21); for (let i = 0; i < w; i += 2) { g.fillStyle = `rgba(120,90,60,${.04 + R() * .05})`; g.fillRect(i, 0, 1, h); g.fillRect(0, i, w, 1); } });
  linen.wrapS = linen.wrapT = THREE.RepeatWrapping; linen.repeat.set(6, 6);
  const table = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), new THREE.MeshStandardMaterial({ map: linen, roughness: .95 })); table.rotation.x = -Math.PI / 2; table.receiveShadow = true; scene.add(table);
  const wood = S.tex(1024, 1024, (g, w, h) => { const R = rnd(8); g.fillStyle = '#8a5a34'; g.fillRect(0, 0, w, h);
    for (let y = 0; y < h; y += 3) { const v = Math.sin(y * .05) * 10 + Math.sin(y * .013) * 22; g.fillStyle = `rgba(${R() > .5 ? '60,34,16' : '170,120,74'},${.08 + R() * .12})`; g.fillRect(0, y + v * .1, w, 1 + R() * 2); }
    for (let i = 0; i < 40; i++) { g.strokeStyle = `rgba(50,28,12,${.06 + R() * .1})`; g.lineWidth = 1 + R() * 2; g.beginPath(); const y = R() * h; g.moveTo(0, y); for (let x = 0; x <= w; x += 32) g.lineTo(x, y + Math.sin(x * .01 + i) * 14); g.stroke(); }
    // flour: a soft drift and specks
    for (let i = 0; i < 2600; i++) { const a = R() * 7, rr = Math.pow(R(), .6) * 330, x = 560 + Math.cos(a) * rr * 1.2, y = 470 + Math.sin(a) * rr; g.fillStyle = `rgba(245,238,226,${.08 + R() * .3 * (1 - rr / 330)})`; g.beginPath(); g.arc(x, y, .8 + R() * 2.4, 0, 7); g.fill(); } });
  const edge = new THREE.MeshStandardMaterial({ color: 0x6e4526, roughness: .7 });
  const boardTop = new THREE.MeshStandardMaterial({ map: wood, roughness: .72 });
  const board = new THREE.Mesh(new THREE.CylinderGeometry(3.15, 3.2, .2, 96), [edge, boardTop, edge]); board.position.y = .1; board.castShadow = board.receiveShadow = true;
  const turn = new THREE.Group(); turn.add(board); scene.add(turn);
  const boule = makeLoaf(THREE, S, { len: 1, h: .7, cut: 'ear', seed: 1, rings: 9, flour: 1 }); boule.scale.setScalar(1.45); boule.position.set(.55, .2 + .2 * 1.45, .2); boule.rotation.y = .4; turn.add(boule);
  const bat = makeLoaf(THREE, S, { len: 1.75, h: .62, cut: 'slash', seed: 3, rings: 0, flour: 0, tw: 512 }); bat.scale.setScalar(.88); bat.position.set(-1.5, .2 + .2 * .88, -1.1); bat.rotation.y = .5; turn.add(bat);
  // a few loose knots of cardamom bun: twisted tubes
  const knotG = new THREE.TorusKnotGeometry(.32, .13, 90, 14, 2, 3);
  const bunM = new THREE.MeshStandardMaterial({ color: 0xc98a45, roughness: .62 });
  [[1.55, 1.55, .3], [2.35, .55, 1.9]].forEach(([x, z, r]) => { const k = new THREE.Mesh(knotG, bunM); k.scale.set(1, 1, .5); k.rotation.set(Math.PI / 2, 0, r); k.position.set(x, .2 + .16, z); k.castShadow = k.receiveShadow = true; turn.add(k); });
  // camera: a shopkeeper's three-quarter view; drag turns the board, and it settles to a slow stop
  const T = new THREE.Vector3(.1, .9, 0); let rot = -.5, vel = reduce ? 0 : .5, drag = false, px = 0, last = 0;
  S.onSize = (w, h) => { const a = w / h, d = a < 1 ? 14.5 : 11.6; cam.fov = a < 1 ? 34 : 28; cam.position.set(T.x + .3 * d, T.y + .52 * d, T.z + .84 * d); cam.lookAt(T); };
  const cv = S.canvas;
  const pd = e => { drag = true; px = e.clientX; last = performance.now(); vel = 0; try { cv.setPointerCapture(e.pointerId); } catch (_) {} S.kick(); };
  const pm = e => { if (!drag) return; const dx = e.clientX - px, now = performance.now(); px = e.clientX; rot += dx * .008; vel = dx * .008 / Math.max(.008, (now - last) / 1000); last = now; S.kick(); };
  const pu = () => { drag = false; S.kick(); };
  cv.addEventListener('pointerdown', pd); cv.addEventListener('pointermove', pm); cv.addEventListener('pointerup', pu); cv.addEventListener('pointercancel', pu);
  S.frame = (t, dt) => {
    if (!drag && !reduce) { rot += vel * dt; vel *= Math.exp(-dt * .55); }
    turn.rotation.y = rot;
    return drag || Math.abs(vel) > .004;
  };
  S.size();
  return { S, spin() { if (!reduce && Math.abs(vel) < .1) { vel = .5; S.kick(); } },
    dispose() { cv.removeEventListener('pointerdown', pd); cv.removeEventListener('pointermove', pm); cv.removeEventListener('pointerup', pu); cv.removeEventListener('pointercancel', pu); knotG.dispose(); S.dispose(); } };
}

export const bakery = reskin({
  id: 'bakery', biz: 'Rise & Crumb Bakery',
  fonts: 'Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,400;1,9..144,600|Work Sans:wght@400;500;600|Caveat:wght@600|Lobster',
  logo: LG_bakery, years: ['2011', '2026'], domain: 'riseandcrumb.example',
  kicker: 'Website reskin &middot; sample project<b>2011 site builder, rebuilt</b>',
  pages: { home: '/', menu: '/menu', about: '/about', visit: '/visit' },
  before: BEFORE, beforeW: 1000, paintBefore,
  site: SITE, signature,
  wire: { bg: '#f4ead8', grid: 'rgba(120,80,40,.09)', line: 'rgba(90,50,24,.7)', text: 'rgba(90,50,24,.22)', media: 'rgba(90,50,24,.45)' },
  metrics: [['Load time', '5.1 s', '1.4 s'], ['Orders without a call', '0', '31/mo'], ['Visitors who leave', '71%', '38%']],
  notes: [
    { t: "Today's bake, every morning", now: '"Visit during business hours" became a live board: what\'s warm, what\'s gone.', pg: 'home', sel: '.rc-board' },
    { t: 'Order ahead, no phone call', now: 'Was "order cakes by phone only". Now pick, choose a pickup time, done.', pg: 'home', sel: '.rc-ticket' },
    { t: 'Prices on the menu', now: 'Was "prices subject to change". Now every item has a (sample) price.', pg: 'menu', sel: '.rc-menu' },
    { t: 'Hours and address up front', now: 'Were in a sidebar box under a social widget. Now the first thing on Contact.', pg: 'visit', sel: '.rc-vi' },
    { t: 'Made for phones', now: 'Was a 960px slideshow page. Now one column that loads in about a second.', pg: 'home', sel: '.rc-hero' }
  ],
  foot: "Same bakery, same bread. Now the site shows what's warm and takes the order.",
  cta: 'Make my site this warm',
  css: CSS
});
