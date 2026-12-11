// Flagship: Savings calculator × Clearview Windows. The corner sample a window rep brings to the kitchen table,
// in 3D on the page: a cut vinyl frame with one, two or three panes, spacer and seals, low-E film and gas fill.
// A copper band (heat leaving) narrows at every pane; a wave (street noise) loses height on its way in.
const $ = (r, s) => r.querySelector(s);
const hasGL = () => { try { const t = document.createElement('canvas'); return !!(t.getContext('webgl2') || t.getContext('webgl')); } catch (e) { return false; } };
const reduceQ = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- the glass, by the numbers (typical whole-window values; sample rates) ---------- */
const PANES = { 1: ['Single', 1.10, 26], 2: ['Double', .49, 28], 3: ['Triple', .33, 31] };
const GAS = { air: ['Air', 1, 0], argon: ['Argon', .88, .5], krypton: ['Krypton', .8, 1] };
const NOW = { single: ['Single pane', 1.10], old: ['Old double pane', .55] };
const WINTER = { mild: ['Mild', 3000], cold: ['Cold', 5500], vcold: ['Very cold', 7500] };
const HEAT_COST = 22, AREA = 15, T_IN = 70, DEW = 44.6;  // $ per million Btu delivered, sq ft per window, °F inside, dew point at 40% RH
function spec(st) {
  const n = +st.panes, [, u0, stc0] = PANES[n], one = n === 1;
  const lowE = !one && st.lowE, gas = one ? 'air' : st.gas;
  let U = u0 * (lowE ? (n === 3 ? .62 : .72) : 1) * (n === 3 ? Math.pow(GAS[gas][1], 1.15) : GAS[gas][1]);
  U = Math.round(U * 100) / 100;
  const stc = Math.round(stc0 + GAS[gas][2]);
  const glass = T_IN - U * 70 / 1.46;  // inside glass surface at 0°F outside
  const per = Math.max(0, NOW[st.now][1] - U) * AREA * WINTER[st.winter][1] * 24 / 1e6 * HEAT_COST;
  const price = one ? 0 : (n === 3 ? 900 : 650) + (lowE ? 40 : 0) + (gas === 'argon' ? 25 : gas === 'krypton' ? 90 : 0);
  return { n, U, stc, glass, lowE, gas, save: Math.round(per * st.count / 10) * 10, price,
    energy: Math.max(0, Math.min(100, (1.1 - U) / (1.1 - .15) * 100)), quiet: Math.max(0, Math.min(100, (stc - 23) / 10 * 100)), dry: Math.max(0, Math.min(100, (glass - 17) / (64 - 17) * 100)) };
}

const LG_windows = /*logo:windows*/'<svg viewBox="0 0 177.6 44" role="img" aria-label="Clearview Windows"><rect x="2.5" y="3.5" width="29" height="36" rx="2" fill="none" stroke="#1b2a3a" stroke-width="2.6"/><path d="M17 4V39M3 21.5H31" stroke="#1b2a3a" stroke-width="2"/><path d="M21.5 15L26.5 9.5M21.5 18.5L28 11.5" stroke="#b9622a" stroke-width="1.5" stroke-linecap="round"/><path d="M53 27.5q-2.9 0-5.3-1.1q-2.3-1.2-3.7-3.6q-1.4-2.3-1.4-5.7q0-2.6.8-4.5q.9-2 2.3-3.3q1.5-1.3 3.4-2q1.9-.6 4-.6q1.7 0 3.2.4q1.4.3 2.7 1l.1 3.7h-.3l-1.5-2.4q-.3-.5-.7-1q-.3-.5-.9-.7q-.4-.2-.8-.3q-.5-.1-1.1-.1q-1.8 0-3.2.9q-1.4.9-2.3 3.1q-.8 2.1-.8 5.8q0 3.7.8 5.9q.8 2.1 2.2 3q1.4.9 3.1.9q1 0 1.5-.1q.6-.1 1.2-.4q.6-.2.9-.7q.3-.5.5-1l1.3-2.9h.3l-.1 4.2q-1.2.7-2.8 1.1q-1.6.4-3.4.4m15-.5h-7.2v-.3l.3-.1q1.1-.4 1.1-1.5v-16.1q0-.6-.2-.9q-.3-.3-.9-.4l-.3-.1v-.3l5.4-1.3l.4.2l-.1 4.2v10.3q0 1.1 0 2.2q0 1.1 0 2.2q0 .6.3 1q.2.3.8.5l.4.1v.3m8.8-14.9q2 0 3.3.8q1.4.8 2.1 2.2q.8 1.3.8 3.1q0 .3 0 .7q-.1.3-.2.6h-8.9q0 3.2 1.1 4.6q1.2 1.5 3.4 1.5q1.5 0 2.4-.5q1-.5 1.8-1.4l.3.2q-1 1.7-2.5 2.6q-1.6 1-3.7 1q-2.1 0-3.8-1q-1.6-.9-2.6-2.6q-.9-1.7-.9-4.1q0-2.4 1.1-4.2q1.1-1.7 2.7-2.6q1.7-.9 3.6-.9m-.1.6q-.9 0-1.5.5q-.6.6-.9 1.9q-.4 1.3-.4 3.8h5.1q.3-3.3-.2-4.7q-.6-1.5-2.1-1.5m12.2 14.8q-1.8 0-3-1q-1.1-1-1.1-2.9q0-1.4 1.4-2.6q1.4-1.2 4.5-1.8q.5-.1 1.1-.2q.6-.1 1.3-.2v-2.4q0-2-.5-2.8q-.5-.8-1.6-.8q-.7 0-1.1.4q-.4.5-.6 1.6v.4q-.1 1.2-.7 1.8q-.5.6-1.4.6q-.7 0-1.3-.4q-.5-.5-.5-1.3q0-1.3.9-2.1q.8-.8 2.3-1.3q1.4-.4 3-.4q2.7 0 4.1 1.3q1.5 1.3 1.5 4.3v6.6q0 1.4 1.3 1.4h.6l.3.2q-.6.7-1.3 1.1q-.6.4-1.9.4q-1.3 0-2-.6q-.8-.6-1.1-1.7q-.8 1-1.8 1.7q-.9.7-2.4.7m1.8-1.9q.6 0 1.1-.3q.5-.2 1.3-.8v-5.1q-.3.1-.6.1q-.3.1-.7.2q-1.4.3-2.2 1.2q-.9.8-.9 2.3q0 1.2.6 1.8q.6.6 1.4.6m17.1 1.4h-7.8v-.3l.5-.1q.6-.2.8-.6q.2-.3.2-.9v-9.4q0-.6-.2-1q-.2-.3-.8-.4l-.5-.1v-.3l5.2-1.7l.3.3l.3 2.5v.3q.4-.9 1-1.6q.7-.7 1.5-1.1q.9-.5 1.7-.5q1.1 0 1.7.7q.6.6.6 1.5q0 1.1-.6 1.6q-.5.6-1.4.6q-1.2 0-2.2-1.3q-.3-.5-.7-.5q-.4-.1-.7.4q-.3.2-.5.6q-.2.4-.4.9v8.3q0 1.2 1 1.5l1 .3v.3m13.9.1h-1.7l-5.3-12.8q-.5-1-1.5-1.3l-.4-.1v-.3h7.8v.3l-.6.1q-1.1.3-.7 1.6l3.2 8.3l2.9-8.3q.2-.6.1-1q-.1-.4-.7-.5l-.7-.2v-.3h4.3v.3l-.9.2q-.5.1-.9.4q-.3.3-.5.9l-4.4 12.7m11.1-16.5q-1.1 0-1.8-.7q-.7-.6-.7-1.6q0-1 .7-1.7q.7-.6 1.8-.6q1 0 1.7.6q.7.7.7 1.7q0 1-.7 1.6q-.7.7-1.7.7m3.4 16.4h-7v-.3l.4-.1q.6-.2.9-.6q.2-.3.2-.9v-9.4q0-.6-.2-1q-.3-.3-.9-.4l-.4-.1v-.3l5.5-1.7l.3.3l-.1 4.2v8.4q0 .6.2 1q.3.3.8.5l.3.1v.3m8.9-14.9q1.9 0 3.3.8q1.4.8 2.1 2.2q.8 1.3.8 3.1q0 .3-.1.7q0 .3-.1.6h-8.9q0 3.2 1.1 4.6q1.2 1.5 3.4 1.5q1.5 0 2.4-.5q.9-.5 1.7-1.4l.3.2q-.9 1.7-2.4 2.6q-1.6 1-3.7 1q-2.2 0-3.8-1q-1.7-.9-2.6-2.6q-.9-1.7-.9-4.1q0-2.4 1.1-4.2q1-1.7 2.7-2.6q1.7-.9 3.6-.9m-.1.6q-.9 0-1.5.5q-.6.6-1 1.9q-.3 1.3-.3 3.8h5.1q.3-3.3-.2-4.7q-.6-1.5-2.1-1.5m15.7 14.4h-1.8l-4.6-12.7q-.3-1-1.3-1.3l-.5-.2v-.3h7.3v.3l-.4.1q-1.2.4-.8 1.4l2.8 8.5l2.5-6.6l-.6-1.7q-.2-.6-.4-1q-.3-.3-.6-.5l-.5-.2v-.3h6.2v.3l-.4.2q-.5.1-.6.4q-.1.3.1.9l2.8 8.4l2.8-8.3q.5-1.1-.4-1.4l-.7-.2v-.3h3.6v.3l-.7.2q-.5.1-.7.4q-.2.4-.4.9l-4.3 12.7h-1.6l-3.3-9.8l-3.5 9.8" fill="#1b2a3a"/><path d="M45.7 39.5h-1.1l-1.4-5.4h1l.7 2.9q.1.3.2.6q0 .4.1.7q0 .1 0 .3q0-.2.1-.3q0-.3.1-.7q.1-.3.1-.6l.8-2.9h1l.7 2.9q.1.3.2.6q0 .4.1.7q0 .1 0 .2q0-.1.1-.2q0-.3.1-.7q.1-.3.1-.6l.7-2.9h1.1l-1.5 5.4h-1.1l-.8-3q-.1-.4-.2-.9q0-.2 0-.3q-.1.1-.1.3q-.1.5-.2.9l-.8 3m8.8-5.4h1v5.4h-1v-5.4m6.4 5.4h-1v-5.4h1.1l1.9 3q.1.2.2.4q.2.2.3.5q.1.2.2.3q-.1-.1-.1-.3q0-.3 0-.6q0-.3 0-.5v-2.8h1v5.4h-1.1l-1.7-2.7q-.2-.2-.3-.5q-.1-.2-.3-.5q-.1-.2-.2-.5q0 .2 0 .4q0 .4 0 .7q0 .3 0 .4v2.7m9.9 0h-1.8v-5.4h1.8q.8 0 1.4.3q.6.4.9 1q.3.6.3 1.4q0 .8-.3 1.4q-.3.7-.9 1q-.6.3-1.4.3m-.9-4.5v3.7h.8q.6 0 1-.2q.4-.3.6-.7q.1-.4.1-1q0-.6-.1-1q-.2-.4-.6-.6q-.4-.2-.9-.2h-.9m10.1 4.6q-.7 0-1.2-.4q-.6-.3-.9-.9q-.4-.6-.4-1.5q0-.9.4-1.5q.3-.6.9-.9q.5-.4 1.2-.4q.7 0 1.3.4q.5.3.9.9q.3.6.3 1.5q0 .9-.3 1.5q-.4.6-.9.9q-.6.4-1.3.4m0-.9q.5 0 .8-.2q.3-.2.5-.7q.2-.4.2-1q0-.6-.2-1q-.2-.5-.5-.7q-.3-.2-.8-.2q-.4 0-.8.2q-.3.2-.5.7q-.2.4-.2 1q0 .6.2 1q.2.5.5.7q.4.2.8.2m9 .8h-1.1l-1.5-5.4h1.1l.7 2.9q.1.3.1.6q.1.4.1.7q.1.1.1.3q0-.2 0-.3q.1-.3.2-.7q0-.3.1-.6l.7-2.9h1.1l.7 2.9q.1.3.1.6q.1.4.2.7q0 .1 0 .2q0-.1 0-.2q.1-.3.2-.7q0-.3.1-.6l.7-2.9h1l-1.4 5.4h-1.1l-.8-3q-.1-.4-.2-.9q0-.2-.1-.3q0 .1 0 .3q-.1.5-.2.9l-.8 3m10.7.1q-.7 0-1.1-.2q-.5-.2-.8-.6q-.2-.4-.2-.9h.9q0 .3.2.5q.1.2.4.3q.2.1.5.1q.4 0 .6-.1q.2-.1.4-.3q.1-.2.1-.4q0-.2-.1-.4q-.1-.1-.3-.2q-.3-.1-.5-.2l-.7-.1q-.6-.2-1-.5q-.4-.4-.4-1q0-.4.3-.8q.2-.4.7-.6q.4-.2 1-.2q.6 0 1 .2q.4.2.7.6q.2.3.2.8h-.9q-.1-.4-.3-.5q-.3-.2-.7-.2q-.3 0-.6.1q-.2 0-.3.2q-.1.2-.1.4q0 .2.1.3q.2.2.4.3q.2.1.4.1l.5.1q.3.1.6.2q.3.2.5.3q.2.2.4.5q.1.2.1.6q0 .5-.3.8q-.2.4-.7.6q-.4.2-1 .2" fill="#b9622a"/></svg>'/*/logo*/;
const PANE_ICON = n => `<svg viewBox="0 0 30 22" aria-hidden="true">${Array.from({ length: n }, (_, i) => `<path d="M${15 + (i - (n - 1) / 2) * 6} 2V20" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`).join('')}<path d="M3 20H27" stroke="currentColor" stroke-width="1.4" opacity=".45"/></svg>`;

export const windows = {
  id: 'windows', biz: 'Clearview Windows', fonts: 'DM Serif Display:ital@0;1|Inter:wght@400;500;600',
  css: `.w-windows{--paper:#f3eee5;--ink:#1b2a3a;--cu:#b9622a;--mute:#5f6b78;--rule:rgba(27,42,58,.16);background:var(--paper);color:var(--ink);font-family:Inter,sans-serif;font-variant-numeric:tabular-nums}
.stage>.world.w-windows{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto auto minmax(420px,1fr) auto;padding:0 clamp(18px,3vw,44px)}
.w-windows>.hd{grid-column:1/-1;display:flex;align-items:center;gap:26px;padding:clamp(16px,1.8vw,22px) 0 clamp(10px,1.2vw,14px);border-bottom:1px solid var(--rule)}
.w-windows>.hd .lg{margin-right:auto;line-height:0}.w-windows>.hd .lg svg{display:block;height:42px;width:auto}
.w-windows>.hd nav{display:flex;align-items:center;gap:24px;font:500 13px Inter}.w-windows>.hd nav b{font-weight:600;padding:9px 14px;border:1.5px solid var(--ink)}
.w-windows .mast{grid-column:1;grid-row:2;align-self:end;padding:clamp(14px,1.8vw,22px) 0 0}
.w-windows h4{font:400 clamp(34px,3.6vw,52px)/1 'DM Serif Display',serif;letter-spacing:-.01em;margin:0}
.w-windows h4 em{color:var(--cu)}
.w-windows .cap{grid-column:1;grid-row:3;align-self:end;position:relative;z-index:1;max-width:26em;margin:0 0 16px;font-size:13px;line-height:1.45;color:var(--mute);pointer-events:none}
.w-windows .tot{grid-column:2;grid-row:2;align-self:end;text-align:right;padding:clamp(14px,1.8vw,22px) 0 0 24px}
.w-windows .tot small{display:block;font:600 11px Inter;letter-spacing:.14em;text-transform:uppercase;color:var(--mute)}
.w-windows .tot b{display:block;font:400 clamp(44px,4.4vw,64px)/1 'DM Serif Display',serif;letter-spacing:-.01em;margin:4px 0 2px;white-space:nowrap}
.w-windows .tot span{font-size:13px;color:var(--mute)}
.w-windows .bench{grid-column:1/-1;grid-row:3;position:relative;min-height:420px;margin:0 calc(-1 * clamp(18px,3vw,44px));touch-action:pan-y}
.w-windows .bench canvas,.w-windows .bench .fallback{position:absolute;inset:0;display:block;width:100%;height:100%}
.w-windows .note{position:absolute;left:0;top:0;z-index:1;display:flex;align-items:center;gap:8px;white-space:nowrap;font:500 12px Inter;color:var(--ink);pointer-events:none;opacity:0;transition:opacity .35s}
.w-windows .note i{flex:none;width:24px;height:1px;background:var(--ink)}
.w-windows .note.l{flex-direction:row-reverse}.w-windows .note.dn i{display:none}
.w-windows .note b{font-weight:600}
.w-windows .side{position:absolute;z-index:1;top:0;left:0;font:400 italic 22px/1.1 'DM Serif Display',serif;white-space:nowrap;pointer-events:none;opacity:0;transition:opacity .35s}
.w-windows .side small{display:block;font:600 11px Inter;font-style:normal;letter-spacing:.14em;text-transform:uppercase;color:var(--mute);margin-top:4px}
.w-windows .side.out{color:#3f6f96}.w-windows .side.in{color:var(--cu);text-align:right}
.w-windows .spec{grid-column:1/-1;grid-row:4;border-top:1px solid var(--ink);padding:14px 0 18px}
.w-windows .ctrls{display:grid;grid-template-columns:minmax(200px,1.15fr) minmax(190px,1fr) minmax(170px,.9fr) minmax(190px,1fr) minmax(200px,1fr);gap:14px 22px;align-items:start}
.w-windows .ctl{margin:0}
.w-windows .ctl-l,.w-windows .rng label{display:flex;justify-content:space-between;align-items:baseline;font:600 11px Inter;letter-spacing:.12em;text-transform:uppercase;color:var(--mute);margin-bottom:8px}
.w-windows .rng output{font:600 15px Inter;letter-spacing:0;text-transform:none;color:var(--ink)}
.w-windows input[type=range]{width:100%;margin:6px 0 0;accent-color:var(--cu)}
.w-windows .opts{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;border:1px solid var(--ink)}
.w-windows .opts button{padding:9px 6px;border:0;border-right:1px solid var(--rule);background:transparent;color:var(--ink);font:500 13px Inter;cursor:pointer;white-space:nowrap}
.w-windows .opts button:last-child{border-right:0}
.w-windows .opts button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
.w-windows .opts button:disabled{color:rgba(27,42,58,.35);cursor:not-allowed}
.w-windows .pn .opts button{display:flex;flex-direction:column;align-items:center;gap:3px;padding:7px 4px 6px}
.w-windows .pn svg{width:30px;height:20px}
.w-windows .tgl{display:flex;align-items:center;gap:10px;margin-bottom:12px;font:500 13.5px Inter;cursor:pointer}
.w-windows .tgl input{width:18px;height:18px;margin:0;accent-color:var(--ink)}.w-windows .tgl i{display:none}
.w-windows .tgl.off{color:rgba(27,42,58,.4);cursor:not-allowed}
.w-windows .scores{display:grid;grid-template-columns:repeat(3,minmax(0,1fr)) minmax(220px,auto);gap:14px 26px;align-items:end;margin-top:18px;padding-top:14px;border-top:1px solid var(--rule)}
.w-windows .sc .k{display:flex;justify-content:space-between;align-items:baseline;gap:10px;font-size:13px}
.w-windows .sc .k b{font:400 22px/1 'DM Serif Display',serif}
.w-windows .sc .m{height:6px;margin:8px 0 6px;background:rgba(27,42,58,.1)}
.w-windows .sc .m i{display:block;height:100%;width:0;background:var(--ink);transition:width .8s cubic-bezier(.2,.7,.2,1)}
.w-windows .sc small{display:block;font-size:12px;color:var(--mute);line-height:1.35}
.w-windows .go{padding:15px 22px;border:0;background:var(--cu);color:#fff;font:600 15px Inter;cursor:pointer;white-space:nowrap}
.w-windows .go:hover{background:#a65522}
.w-windows button:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
.w-windows .fine{grid-column:1/-1;margin:0;max-width:calc(100% - 220px);font-size:11.5px;color:var(--mute)}
@media(max-width:1100px){.w-windows .ctrls{grid-template-columns:repeat(3,minmax(0,1fr))}.w-windows .scores{grid-template-columns:repeat(3,minmax(0,1fr))}.w-windows .scores .go{grid-column:1/-1}}
@media(max-width:860px){
 .stage>.world.w-windows{display:flex;flex-direction:column;padding:0}
 .w-windows>.hd{order:-3;padding:14px 18px 12px}.w-windows>.hd .lg svg{height:34px}.w-windows>.hd nav{display:none}
 .w-windows .bench{order:-2;flex:none;height:clamp(300px,62vw,420px);min-height:0;margin:0;border-bottom:1px solid var(--rule)}
 .w-windows .mast{align-self:stretch;padding:20px 18px 0}.w-windows .tot{align-self:stretch;text-align:left;padding:16px 18px 0}.w-windows .cap{order:-1;max-width:none;margin:0;padding:10px 18px 0;font-size:12.5px}.w-windows .fine{max-width:none}
 .w-windows .spec{padding:16px 18px 22px;margin-top:18px}
 .w-windows .ctrls{grid-template-columns:1fr 1fr}
 .w-windows .side{font-size:17px}.w-windows .side small{font-size:10px}
 .w-windows .note.x{display:none}
}
@media(max-width:600px){.stage .world.w-windows{padding-bottom:38px}.w-windows h4{font-size:36px}.w-windows .ctrls{grid-template-columns:1fr}.w-windows .scores{grid-template-columns:1fr;gap:16px}}`,
  mount(root, c) {
    const reduce = c.reduce || reduceQ();
    root.insertAdjacentHTML('beforeend', `<header class="hd" data-hd><span class="lg" data-logo>${LG_windows}</span><nav aria-hidden="true"><span>Replacement</span><span>Doors</span><b>Free window check</b></nav></header>` +
      `<div class="mast"><h4>See what's <em>between</em> the panes.</h4></div>` +
      `<div class="tot"><small>Saved each year</small><b class="p">$0</b><span class="tl"></span></div>` +
      `<p class="cap" data-on-visual>The copper band is heat leaving your home. The wave is street noise coming in. Both get smaller as the glass gets better.</p><div class="bench" aria-hidden="true"><span class="side out">Outside<small>20°F, windy</small></span><span class="side in">Inside<small>70°F</small></span>` +
      `<span class="note n0"><i></i><span></span></span><span class="note n1"><i></i><span></span></span><span class="note n2 x"><i></i><span></span></span><span class="note n3 x"><i></i><span></span></span></div>` +
      `<div class="spec"><div class="ctrls"></div><div class="scores">` +
      `<div class="sc"><div class="k"><span>Energy</span><b class="u">U-0.00</b></div><div class="m"><i class="m0"></i></div><small>Lower U-factor, less heat lost</small></div>` +
      `<div class="sc"><div class="k"><span>Quiet</span><b class="stc">STC 0</b></div><div class="m"><i class="m1"></i></div><small>Higher STC, less street noise</small></div>` +
      `<div class="sc"><div class="k"><span>Dry glass</span><b class="gt">0°F</b></div><div class="m"><i class="m2"></i></div><small class="dry"></small></div>` +
      `<button class="go" type="button">Book a free window check</button>` +
      `<p class="fine">Sample rates: heat at $22 per million Btu, 15 sq ft per window. Typical values for the glass shown; your quote comes from your windows.</p></div></div>`);
    const ctr = $(root, '.ctrls');
    const panes = c.chips({ label: 'Glass', options: Object.entries(PANES).map(([k, [n]]) => [k, PANE_ICON(+k) + n]), value: '3', cls: 'pn' });
    const lowE = c.toggle({ label: 'Low-E coating', checked: true });
    const gas = c.chips({ label: 'Gas between panes', options: Object.entries(GAS).map(([k, [n]]) => [k, n]), value: 'argon' });
    const count = c.range({ label: 'Windows', min: 1, max: 30, value: 12, out: v => v + (v === 1 ? ' window' : ' windows') });
    const now = c.chips({ label: 'What you have now', options: Object.entries(NOW).map(([k, [n]]) => [k, n.replace(' pane', '')]), value: 'old' });
    const winter = c.chips({ label: 'Winters', options: Object.entries(WINTER).map(([k, [n]]) => [k, n]), value: 'cold' });
    const g2 = c.el('div', 'grp'); g2.append(lowE.el, gas.el);
    [panes.el, g2, count.el, now.el, winter.el].forEach(e => ctr.append(e));
    $(root, '.go').addEventListener('click', () => c.tryIt('Window savings'));

    const st = { panes: '3', lowE: true, gas: 'argon', count: 12, now: 'old', winter: 'cold' };
    let view = null, dead = false;
    function money() {
      const S = spec(st), one = S.n === 1;
      c.tween($(root, '.p'), S.save);
      $(root, '.tl').textContent = one ? 'Single pane is shown for comparison' : `${st.count} ${PANES[S.n][0].toLowerCase()}-pane windows · ${WINTER[st.winter][0].toLowerCase()} winters · from $${S.price} each`;
      $(root, '.u').textContent = 'U-' + S.U.toFixed(2); $(root, '.stc').textContent = 'STC ' + S.stc; $(root, '.gt').textContent = Math.round(S.glass) + '°F';
      $(root, '.m0').style.width = S.energy + '%'; $(root, '.m1').style.width = S.quiet + '%'; $(root, '.m2').style.width = S.dry + '%';
      $(root, '.dry').textContent = S.glass < 32 ? 'Inside glass at 0°F out: frost forms' : S.glass < DEW ? 'Inside glass at 0°F out: fogs up' : 'Inside glass at 0°F out: stays clear';
      lowE.el.classList.toggle('off', one); lowE.el.querySelector('input').disabled = one;
      gas.el.querySelectorAll('button').forEach(b => { b.disabled = one; });
    }
    const push = () => view && view.set(st, spec(st));
    panes.on(() => { st.panes = panes.get(); money(); push(); });
    lowE.on(() => { st.lowE = lowE.get(); money(); push(); });
    gas.on(() => { st.gas = gas.get(); money(); push(); });
    count.on(() => { st.count = count.get(); money(); });
    now.on(() => { st.now = now.get(); money(); });
    winter.on(() => { st.winter = winter.get(); money(); });
    money();

    const bench = $(root, '.bench');
    const fallback = () => { if (dead || bench.querySelector('.fallback')) return; view = flat(bench); view.set(st, spec(st)); };
    if (!hasGL()) fallback(); else import('/vendor/three.module.min.js').then(THREE => {
      if (dead) return;
      try { view = build(THREE, root, bench, reduce); view.set(st, spec(st)); }
      catch (e) { view && view.dispose && view.dispose(); view = null; fallback(); }
    }).catch(fallback);
    return { destroy() { dead = true; view && view.dispose(); view = null; } };
  }
};

/* ---------- the sample, in units of 10 mm: length along x, outside at −z, inside at +z ---------- */
const L = 30, GTOP = 21, GBOT = 1.9, T1 = .4;
function layoutFor(n) {  // pane centers (z) and the glass unit's overall width
  const t = n === 1 ? .5 : T1, g = n === 3 ? 1.2 : 1.4, w = n * t + (n - 1) * g, z = [];
  for (let i = 0; i < n; i++) z.push(-w / 2 + t / 2 + i * (t + g));
  return { n, t, g, w, z };
}

function build(THREE, root, bench, reduce) {
  const V3 = THREE.Vector3;
  const canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  bench.prepend(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.VSMShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.NeutralToneMapping; renderer.toneMappingExposure = 1.05;
  const PAPER = new THREE.Color('#f3eee5');
  const scene = new THREE.Scene(); scene.background = PAPER.clone();
  const cam = new THREE.PerspectiveCamera(26, 1, 1, 600);
  const texs = [], geos = [];

  // a soft studio for reflections: warm gray room, two softboxes (glass shows their shapes, not a stock HDRI)
  { const env = new THREE.Scene(), bm = c => new THREE.MeshBasicMaterial({ color: c, side: THREE.BackSide });
    const room = new THREE.Mesh(new THREE.BoxGeometry(60, 30, 60), bm(new THREE.Color(.5, .48, .45))); env.add(room);
    const sb = (w, h, x, y, z, ry, k) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(k, k, k * .97), side: THREE.DoubleSide })); m.position.set(x, y, z); m.rotation.y = ry; env.add(m); };
    sb(16, 10, -29, 6, 6, Math.PI / 2, 6); sb(10, 14, 12, 4, 29, Math.PI, 3.2);
    const top = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), new THREE.MeshBasicMaterial({ color: new THREE.Color(1.4, 1.38, 1.34) })); top.position.y = 14.9; top.rotation.x = Math.PI / 2; env.add(top);
    const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromScene(env, .02).texture; scene.environmentIntensity = .9; pm.dispose();
    env.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); }
  scene.add(new THREE.HemisphereLight(0xfffaf2, 0xcfc3b0, .7));
  const key = new THREE.DirectionalLight(0xfff6ea, 2.8); key.position.set(26, 66, -38); key.castShadow = true; key.shadow.mapSize.set(2048, 2048);
  Object.assign(key.shadow.camera, { left: -40, right: 40, top: 40, bottom: -40, near: 20, far: 200 }); key.shadow.radius = 14; key.shadow.blurSamples = 20; key.shadow.bias = -.0005;
  scene.add(key);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), new THREE.ShadowMaterial({ color: 0x3a2a18, opacity: .24 })); ground.rotation.x = -Math.PI / 2; ground.position.y = -4.5; ground.receiveShadow = true; scene.add(ground);

  const dots = (() => { const cv = document.createElement('canvas'); cv.width = 256; cv.height = 32; const g = cv.getContext('2d'); g.fillStyle = '#2d3036'; g.fillRect(0, 0, 256, 32); g.fillStyle = '#16181b'; for (let x = 4; x < 256; x += 8) g.fillRect(x, 13, 3, 6); const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = THREE.RepeatWrapping; t.repeat.set(4, 1); texs.push(t); return t; })();
  const M = o => new THREE.MeshStandardMaterial(o);
  const mat = {
    vinyl: new THREE.MeshPhysicalMaterial({ color: 0xf4f1ec, roughness: .4, clearcoat: .35, clearcoatRoughness: .35 }),
    cut: M({ color: 0xe4ddd0, roughness: .8 }),
    seal: M({ color: 0x1d1f22, roughness: .85 }), butyl: M({ color: 0x0f1012, roughness: .6 }), sec: M({ color: 0x3b3e44, roughness: .7 }),
    spacer: M({ map: dots, roughness: .45, metalness: .25 }), block: M({ color: 0x2a2c30, roughness: .8 }),
    glass: new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: .02, metalness: 0, transparent: true, opacity: .1, envMapIntensity: .9, depthWrite: false }),
    edge: M({ color: 0x6fae98, roughness: .12, transparent: true, opacity: .92 }),
    lowE: new THREE.MeshPhysicalMaterial({ color: 0x9fb39a, roughness: .25, metalness: .5, transparent: true, opacity: 0, depthWrite: false }),
    gas: new THREE.MeshBasicMaterial({ color: 0xb8c4f2, transparent: true, opacity: 0, depthWrite: false }),
    heat: M({ color: 0xb9622a, roughness: .55, metalness: .1 }), back: M({ color: 0xdf9a62, roughness: .6 }),
    sound: M({ color: 0x3f6f96, roughness: .5 })
  };

  /* the frame profile (z–y), extruded along x; it widens with the glass unit */
  const sample = new THREE.Group(); scene.add(sample);
  const toShape = pts => { const s = new THREE.Shape(); pts.forEach(([z, y], i) => i ? s.lineTo(z, y) : s.moveTo(z, y)); s.closePath(); return s; };  // shape x is world z after the turn below
  const hole = (z0, y0, z1, y1) => { const p = new THREE.Path(); p.moveTo(z0, y0); p.lineTo(z1, y0); p.lineTo(z1, y1); p.lineTo(z0, y1); p.closePath(); return p; };
  function profileGeos(w) {
    const a = w / 2;
    // sash: a U that holds the glass unit; outer leg slopes to shed water, the inner leg is the glazing bead
    const sash = toShape([[-a - 2.6, 0], [a + 2.8, 0], [a + 2.8, 4.5], [a + 2.3, 5.1], [a + .25, 5.1], [a + .25, 1.6], [-a - .25, 1.6], [-a - .25, 5.4], [-a - 1.9, 5.4], [-a - 2.6, 4.6]]);
        sash.holes.push(hole(-a - 2.25, 1.9, -a - .6, 4.5), hole(a + .6, 1.9, a + 2.45, 4.2));
    const mid = [-a - 2.25, -a / 3, a / 3, a + 2.45]; for (let i = 0; i < 3; i++) sash.holes.push(hole(mid[i] + (i ? .1 : 0), .3, mid[i + 1] - (i < 2 ? .1 : 0), 1.3));
    // frame: sits on the sill below the sash, three chambers and a drip edge on the outside
    const fr = toShape([[-a - 4.2, -4.5], [a + 3.8, -4.5], [a + 3.8, -.25], [-a - 3.2, -.25], [-a - 3.2, -1.2], [-a - 4.2, -1.6]]);
    const fz = [-a - 3.8, -a - .9, a + .9, a + 3.4]; for (let i = 0; i < 3; i++) fr.holes.push(hole(fz[i] + (i ? .1 : 0), -4.1, fz[i + 1] - (i < 2 ? .1 : 0), -.7));
    const opt = { depth: L, bevelEnabled: true, bevelThickness: .08, bevelSize: .08, bevelSegments: 2, curveSegments: 4 };
    return [new THREE.ExtrudeGeometry(sash, opt), new THREE.ExtrudeGeometry(fr, opt)];
  }
  // the extrusion runs along the shape's z; turning it −90° about y lays it along x (and shape x becomes world z)
  const sashM = new THREE.Mesh(undefined, [mat.cut, mat.vinyl]), frameM = new THREE.Mesh(undefined, [mat.cut, mat.vinyl]);
  [sashM, frameM].forEach(m => { m.rotation.y = -Math.PI / 2; m.position.x = L / 2; m.castShadow = m.receiveShadow = true; sample.add(m); });
  const strips = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(L, .35, .5), mat.seal); m.castShadow = true; sample.add(m); geos.push(m.geometry); return m; });
  let curW = -1;
  function setFrame(w) {
    if (Math.abs(w - curW) < .002) return; curW = w;
    const [s, f] = profileGeos(w); sashM.geometry && sashM.geometry.dispose(); frameM.geometry && frameM.geometry.dispose(); sashM.geometry = s; frameM.geometry = f;
    strips[0].position.set(0, -.1, -w / 2 - 1.7); strips[1].position.set(0, -.1, w / 2 + 1.9);
  }

  /* glass unit: three pane slots, spacers and seals between them, low-E film and gas tint */
  const paneG = new THREE.BoxGeometry(L, GTOP - GBOT, 1); geos.push(paneG);
  const panesM = [0, 1, 2].map(() => { const m = new THREE.Mesh(paneG, [mat.glass, mat.edge, mat.edge, mat.edge, mat.glass, mat.glass]); m.renderOrder = 3; sample.add(m); return { m, z: 0, t: .4, on: 0, goal: 0 }; });
  const unitBits = new THREE.Group(); sample.add(unitBits);
  const film = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(L, GTOP - 3.4, .03), mat.lowE); m.renderOrder = 4; sample.add(m); geos.push(m.geometry); return m; });
  const gasM = [0, 1].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(L - .02, GTOP - 3.4, 1), mat.gas); m.renderOrder = 2; sample.add(m); geos.push(m.geometry); return m; });
  function setUnit(lay, k) {  // k: 0..1 progress of the panes settling (they drop in from above)
    unitBits.children.forEach(o => o.geometry.dispose()); unitBits.clear();
    const add = (m, w, h, d, x, y, z) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); o.position.set(x, y, z); o.castShadow = true; o.receiveShadow = true; unitBits.add(o); return o; };
    add(mat.block, L, .3, lay.w + .2, 0, 1.75, 0);  // setting blocks
    for (let i = 0; i < lay.n - 1; i++) { const z0 = lay.z[i] + lay.t / 2, z1 = lay.z[i + 1] - lay.t / 2, zc = (z0 + z1) / 2, g = z1 - z0;
      add(mat.sec, L, .35, g, 0, GBOT + .18, zc); add(mat.spacer, L, 1.0, g - .1, 0, GBOT + .85, zc);
      add(mat.butyl, L, .9, .05, 0, GBOT + .85, z0 + .03); add(mat.butyl, L, .9, .05, 0, GBOT + .85, z1 - .03); }
  }

  /* heat band and sound wave, rebuilt as the glass changes */
  const flow = new THREE.Group(); sample.add(flow);
  function band(pts, m) {  // a flat strip (z–y outline), 0.25 thick, just inside the cut face
    const s = new THREE.Shape(); pts.forEach(([z, y], i) => i ? s.lineTo(z, y) : s.moveTo(z, y)); s.closePath();
    const g = new THREE.ExtrudeGeometry(s, { depth: .25, bevelEnabled: false }); const o = new THREE.Mesh(g, m);
    o.rotation.y = Math.PI / 2; o.position.x = -L / 2 + 1.6; o.castShadow = true; flow.add(o); return o;  // shape x → world −z... set below
  }
  function setFlow(lay, S, k) {
    flow.children.forEach(o => o.geometry.dispose()); flow.clear();
    const H0 = 3, yc = 14.2, R = Math.max(.1, S.U / 1.1), f = Math.pow(R, 1 / lay.n), zin = lay.w / 2 + 7.5, zout = -lay.w / 2 - 8.5;
    const top = [], bot = []; let h = H0, z = zin;
    top.push([z, yc + h / 2]); bot.push([z, yc - h / 2]);
    for (let i = lay.n - 1; i >= 0; i--) { const zi = lay.z[i] + lay.t / 2, zo = lay.z[i] - lay.t / 2; top.push([zi, yc + h / 2]); bot.push([zi, yc - h / 2]); h *= f; top.push([zo, yc + h / 2]); bot.push([zo, yc - h / 2]); }
    const head = Math.max(1.4, h * 1.9); top.push([zout + 2.2, yc + h / 2], [zout + 2.2, yc + head / 2], [zout, yc]); bot.push([zout + 2.2, yc - h / 2], [zout + 2.2, yc - head / 2]);
    // shape x is world z after the turn (rotation.y = π/2 maps shape x → world −z), so mirror here
    const pts = [...top, ...bot.reverse()].map(([zz, y]) => [-zz, y]); band(pts, mat.heat);
    if (S.lowE) {  // low-E sends part of the heat back to the room
      const zs = lay.z[lay.n - 2] + lay.t / 2 + .02, hb = H0 * .22, yb = yc + H0 / 2 + 1.5;
      const p = [[zs, yb - hb / 2], [zin - 2, yb - hb / 2], [zin - 2, yb - hb * 1.4], [zin, yb], [zin - 2, yb + hb * 1.4], [zin - 2, yb + hb / 2], [zs, yb + hb / 2]].map(([zz, y]) => [-zz, y]); band(p, mat.back);
    }
    // the wave: loses height at each pane; STC sets how much
    const Rs = Math.max(.14, Math.min(.92, 1 - (S.stc - 22) / 13)), fs = Math.pow(Rs, 1 / lay.n), A0 = 1.3, ys = 8.6, P = [];
    for (let zz = zout + .5; zz <= zin - 1.4; zz += .1) { let A = A0; for (let i = 0; i < lay.n; i++) if (zz > lay.z[i]) A *= fs; P.push(new V3(-L / 2 + 1.7, ys + A * Math.sin((zz - zout) * 2 * Math.PI / 2.4), zz)); }
    const tube = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 360, .14, 8, false), mat.sound); tube.castShadow = true; flow.add(tube);
    const cone = new THREE.Mesh(new THREE.ConeGeometry(.55, 1.4, 16), mat.sound); cone.rotation.x = Math.PI / 2; cone.position.set(-L / 2 + 1.7, ys, zin - .7); flow.add(cone);
    anchors.heatOut = new V3(-L / 2 + 1.6, yc, zout + .8); anchors.heatLow = new V3(-L / 2 + 1.6, yc + Math.max(1.4, h * 1.9) / 2 + .2, zout + 1.6); anchors.sound = new V3(-L / 2 + 1.7, ys, zout + 1);
    lastFlow = { h, Rs };
  }

  /* notes on the sample follow their points */
  let anchors = {}, notes = [...bench.querySelectorAll('.note')], sides = [...bench.querySelectorAll('.side')], lastFlow = {}, items = [];
  const P = new V3();
  let W0 = 1, H0 = 1;
  function proj(p) { P.copy(p).project(cam); return [(P.x + 1) / 2 * W0, (1 - P.y) / 2 * H0]; }
  function placeNotes() {
    notes.forEach((el, i) => { const it = items[i]; if (!it || (W0 < 560 && it.wide)) { el.style.opacity = 0; return; }
      let [x, y] = proj(it.p); el.querySelector('span').innerHTML = W0 < 560 && it.s ? it.s : it.t;
      // no room on its side: the note moves off its point (above the heat arrow) instead of crossing the sample
      let left = it.dir < 0, under = false; const w = el.offsetWidth; if (left ? x - w < 6 : x + w > W0 - 6) { under = true; if (it.low) [x, y] = proj(it.low); }
      el.classList.toggle('l', left && !under); el.classList.toggle('dn', under); el.style.opacity = 1;
      el.style.transform = under ? `translate(${Math.max(4, Math.min(W0 - w - 4, x - w * .55))}px,${it.low ? y - el.offsetHeight - 4 : y + 10}px)` : `translate(${left ? x - w : x}px,${y - el.offsetHeight / 2}px)`; });
    const [ox, oy] = proj(anchors.outside), [ix, iy] = proj(anchors.inside);
    sides[0].style.opacity = sides[1].style.opacity = 1;
    const cy = y => Math.max(10, Math.min(H0 - 70, y - 30));
    sides[0].style.transform = `translate(${Math.max(12, ox - sides[0].offsetWidth / 2)}px,${cy(oy)}px)`; sides[1].style.transform = `translate(${Math.min(W0 - sides[1].offsetWidth - 12, ix - sides[1].offsetWidth / 2)}px,${cy(iy)}px)`;
  }

  /* camera: three-quarter view onto the cut face, outside on the left */
  const target = new V3(-4, 7.6, .5), dir = new V3(-.9, .3, .32).normalize(), lean = { x: 0, y: 0, tx: 0, ty: 0 };
  let dist = 90;
  function size() { const r = bench.getBoundingClientRect(); W0 = Math.max(1, r.width); H0 = Math.max(1, r.height); renderer.setSize(W0, H0, false); cam.aspect = W0 / H0; cam.updateProjectionMatrix();
    // fit: the band and wave reach ±14 in z; the glass stands 27 tall; narrow frames get a closer, taller view
    const tv = Math.tan(13 * Math.PI / 180), th = tv * cam.aspect; dist = Math.max(40 / th * .5 + 12, 30 / tv * .5 + 12); kick(); }
  function placeCam() {
    const d = dir.clone().applyAxisAngle(new V3(0, 1, 0), lean.x * .06); d.y += lean.y * .03;
    cam.position.copy(target).addScaledVector(d.normalize(), dist); cam.lookAt(target);
  }

  /* state and tweening */
  let st = null, S = null, from = null, to = null, t0 = 0, raf = 0, visible = true, dead = false, tw = false;
  let cur = { w: 3.6, lowE: 1, gas: .1 };
  function kick() { if (!raf && !dead) raf = requestAnimationFrame(frame); }
  const ease = k => 1 - Math.pow(1 - k, 3);
  function apply(k) {
    // panes travel to their new slots; new ones drop in from above, leaving ones lift out
    const e = ease(k), w = from.w + (to.w - from.w) * e;
    panesM.forEach((p, i) => { const a = from.z[i], b = to.z[i], on = to.n > i, was = from.n > i;
      const z = a === undefined ? b : b === undefined ? a : a + (b - a) * e, t = (on ? to.t : from.t);
      let y = (GBOT + GTOP) / 2, vis = on || was, op = 1;
      if (on && !was) y += (1 - e) * 16; if (!on && was) { y += e * 16; op = 1 - e; }
      p.m.visible = vis && op > .02; p.m.position.set(0, y, z); p.m.scale.set(1, 1, t); });
    setFrame(w);
    const lay = { ...to, w, z: to.z.map((z, i) => from.z[i] === undefined ? z : from.z[i] + (z - from.z[i]) * e) };
    if (k >= 1 || from.n === to.n) setUnit(lay); else if (!unitBits.children.length || k > .5) setUnit(lay);
    // low-E film on surface 2 (and 5 on triple), gas in the cavities
    film.forEach((m, i) => { const on = S.lowE && (i === 0 ? to.n > 1 : to.n === 3); m.visible = on; if (!on) return; const z = i === 0 ? lay.z[0] + to.t / 2 + .03 : lay.z[2] - to.t / 2 - .03; m.position.set(0, (GTOP + 3.4) / 2, z); });
    mat.lowE.opacity = .14 * (from.lowE + (to.lowE - from.lowE) * e);
    gasM.forEach((m, i) => { const on = i < to.n - 1; m.visible = on; if (!on) return; const z0 = lay.z[i] + to.t / 2, z1 = lay.z[i + 1] - to.t / 2; m.position.set(0, (GTOP + 3.4) / 2, (z0 + z1) / 2); m.scale.z = Math.max(.01, z1 - z0 - .04); });
    mat.gas.opacity = from.gas + (to.gas - from.gas) * e;
    mat.gas.color.set(S.gas === 'krypton' ? 0xc9b8f0 : 0xb8c8f2);
    setFlow(lay, S, k);
    anchors.outside = new V3(-L / 2, GTOP + 1, -w / 2 - 10); anchors.inside = new V3(-L / 2, GTOP + 1, w / 2 + 10);
    const gapZ = to.n > 1 ? (lay.z[0] + lay.z[1]) / 2 : 0;
    items = [];
    if (S.lowE) items.push({ p: new V3(-L / 2 + 6, GTOP - 2.5, lay.z[0] + to.t / 2), t: '<b>Low-E coating</b> sends heat back', s: '<b>Low-E</b>', dir: -1 });
    if (to.n === 1) items.push({ p: new V3(-L / 2, 14, 0), t: '<b>One pane</b>, nothing between', wide: true, dir: 1 });
    items.push({ p: anchors.heatOut, t: `Heat out: <b>${Math.round(S.U / 1.1 * 100)}%</b> of single pane`, s: `Heat out <b>${Math.round(S.U / 1.1 * 100)}%</b>`, low: anchors.heatLow, dir: -1 });
    if (to.n > 1 && S.gas !== 'air') items.push({ p: new V3(-L / 2 + 8, 11.2, gapZ), t: `<b>${GAS[S.gas][0]}</b> fill`, dir: -1 });
    if (to.n > 1) items.push({ p: new V3(-L / 2, GBOT + .9, gapZ), t: '<b>Warm-edge spacer</b>', dir: 1 });
    if (!S.lowE && to.n > 1 && items.length < 4) items.splice(1, 0, null);
    cur = { w, lowE: S.lowE ? 1 : 0, gas: to.gas };
  }
  function frame(now) {
    raf = 0; if (dead || !st) return; let busy = false;
    if (tw) { const k = reduce ? 1 : Math.min(1, (now - t0) / 750); apply(k); if (k < 1) busy = true; else tw = false; }
    lean.x += (lean.tx - lean.x) * .08; lean.y += (lean.ty - lean.y) * .08; if (Math.abs(lean.tx - lean.x) + Math.abs(lean.ty - lean.y) > .002) busy = true;
    placeCam();
    if (visible) { renderer.render(scene, cam); placeNotes(); }
    if (busy && visible) kick();
  }
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) kick(); }, { rootMargin: '80px' }); io.observe(bench);
  const ro = new ResizeObserver(size); ro.observe(bench);
  const fine = matchMedia('(pointer: fine)').matches && !reduce;
  const onMove = e => { if (!fine) return; const r = bench.getBoundingClientRect(); lean.tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - .5) * 2)); lean.ty = Math.max(-1, Math.min(1, -((e.clientY - r.top) / r.height - .5) * 2)); kick(); };
  const onLeave = () => { lean.tx = lean.ty = 0; kick(); };
  bench.addEventListener('pointermove', onMove); bench.addEventListener('pointerleave', onLeave);
  let state = null;
  const snap = (s, lay) => ({ ...lay, lowE: s.lowE ? 1 : 0, gas: s.n > 1 ? (s.gas === 'krypton' ? .2 : s.gas === 'argon' ? .13 : 0) : 0 });

  return {
    set(s, sp) {
      const first = !st; st = s; S = sp;
      const next = snap(sp, layoutFor(sp.n));
      if (first) { from = next; to = next; t0 = -1e9; }
      else { from = state ? { ...state, z: panesM.map(p => p.m.visible ? p.m.position.z : undefined).slice(0, Math.max(state.n, 0)), w: cur.w, lowE: cur.lowE, gas: cur.gas } : next; to = next; t0 = performance.now(); }
      if (from.z.length < from.n) from.z = state.z;
      state = next; tw = true;
      if (first) size();
      kick();
    },
    dispose() {
      dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); bench.removeEventListener('pointermove', onMove); bench.removeEventListener('pointerleave', onLeave);
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); });
      geos.forEach(g => g.dispose()); Object.values(mat).forEach(m => m.dispose()); texs.forEach(t => t.dispose()); ground.material.dispose(); scene.environment && scene.environment.dispose();
      renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
    }
  };
}

/* ---------- no WebGL: the section drawn flat ---------- */
function flat(bench) {
  const cv = document.createElement('canvas'); cv.className = 'fallback'; cv.setAttribute('aria-hidden', 'true'); bench.prepend(cv);
  const g = cv.getContext('2d'); let S = null;
  function draw() {
    if (!S) return; const r = bench.getBoundingClientRect(), dpr = Math.min(devicePixelRatio, 2), w = r.width, h = r.height;
    cv.width = Math.max(1, w * dpr); cv.height = Math.max(1, h * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.fillStyle = '#f3eee5'; g.fillRect(0, 0, w, h);
    const lay = layoutFor(S.n), sc = Math.min(w / 40, h / 36), cx = w / 2, by = h * .86, Z = z => cx + z * sc, Y = y => by - y * sc;
    g.fillStyle = '#f4f1ec'; g.strokeStyle = '#c9c2b6'; g.lineWidth = 1;
    g.fillRect(Z(-lay.w / 2 - 4.2), Y(-.25), (lay.w + 8) * sc, 4.25 * sc); g.strokeRect(Z(-lay.w / 2 - 4.2), Y(-.25), (lay.w + 8) * sc, 4.25 * sc);
    g.fillRect(Z(-lay.w / 2 - 2.6), Y(5.2), (lay.w + 5.4) * sc, 5.2 * sc); g.strokeRect(Z(-lay.w / 2 - 2.6), Y(5.2), (lay.w + 5.4) * sc, 5.2 * sc);
    g.fillStyle = 'rgba(131,184,166,.55)'; lay.z.forEach(z => g.fillRect(Z(z - lay.t / 2), Y(GTOP), lay.t * sc, (GTOP - GBOT) * sc));
    g.fillStyle = '#b9622a'; const hh = 4.4 * Math.max(.1, S.U / 1.1); g.fillRect(Z(-lay.w / 2 - 8), Y(18.5 + hh / 2), (lay.w + 16) * sc, hh * sc);
    g.fillStyle = '#1b2a3a'; g.font = 'italic 18px "DM Serif Display", serif'; g.fillText('Outside', Z(-lay.w / 2 - 12), Y(25)); g.fillText('Inside', Z(lay.w / 2 + 7), Y(25));
  }
  const ro = new ResizeObserver(draw); ro.observe(bench);
  return { set(s, sp) { S = sp; draw(); }, dispose() { ro.disconnect(); cv.remove(); } };
}
