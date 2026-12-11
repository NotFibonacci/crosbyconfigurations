// Flagship: Savings calculator × Ember & Frost Heat Pumps. A thermal scan of a cutaway house in false color.
// Insulation sets how much heat leaks through walls, roof and windows (and how deep the attic insulation is);
// the current system sets the emitters, the flue and the chimney. The heat pump switch takes the old system off:
// emitters and chimney cool, the rooms level out, and an outdoor unit appears, colder than the air it pulls heat from.
const $ = (r, s) => r.querySelector(s);
const hasGL = () => { try { const t = document.createElement('canvas'); return !!(t.getContext('webgl2') || t.getContext('webgl')); } catch (e) { return false; } };
const reduceQ = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- sample rates (labeled on the page) ---------- */
const ELEC = .17, HP_COP = 2.7, REBATE = 2000, RISE = .025;
const PER_MMBTU = { oil: 3.9 / (.1385 * .8), propane: 2.7 / (.0915 * .85), elec: ELEC / .003412, gas: 1.45 / (.1 * .8) };
const HP_MMBTU = ELEC / (.003412 * HP_COP);
const SYS = {
  oil: { n: 'Oil', sub: 'Boiler and radiators', fuel: 'oil', emit: 'rad', flue: 70 },
  propane: { n: 'Propane', sub: 'Furnace and ducts', fuel: 'propane', emit: 'air', flue: 46 },
  elec: { n: 'Electric baseboard', sub: 'Heaters on every wall', fuel: 'elec', emit: 'base', flue: 0 },
  gasac: { n: 'Gas and old AC', sub: 'Furnace plus central air', fuel: 'gas', emit: 'air', flue: 42, ac: true }
};
// heating load in kBtu per sq ft per year, and how the envelope reads on camera (°F above the outside air)
const INS = {
  drafty: { n: 'Drafty', k: 52, wall: 26, roof: 22, glass: 21, cold: 14, attic: 46, depth: .07 },
  avg: { n: 'Average', k: 38, wall: 15, roof: 12, glass: 16, cold: 8, attic: 34, depth: .2 },
  tight: { n: 'Tight', k: 26, wall: 6, roof: 4, glass: 9, cold: 3, attic: 24, depth: .36 }
};
const T_OUT = 20, T_IN = 68, T_MIN = 10, T_MAX = 80, GAM = .7;
// like an auto-ranged camera, the cold end gets more of the palette: t = ((T − min) / range)^0.7
const tOf = T => Math.pow(Math.max(0, Math.min(1, (T - T_MIN) / (T_MAX - T_MIN))), GAM);
function calc(st) {
  const I = INS[st.ins], S = SYS[st.sys], load = st.sqft * I.k / 1000;
  const cool = st.sqft * 1.6, r10 = x => Math.round(x / 10) * 10;
  const today = r10(load * PER_MMBTU[S.fuel] + (S.ac ? cool * ELEC : 0)), hp = r10(load * HP_MMBTU + (S.ac ? cool * 10 / 18 * ELEC : 0));
  const save = today - hp, cost = Math.round((6500 + 4.2 * st.sqft) / 100) * 100;
  let ten = 0; for (let y = 0; y < 10; y++) ten += save * Math.pow(1 + RISE, y);
  return { today, hp, save, cost, net: cost - REBATE, ten: Math.round(ten / 100) * 100, pay: save > 0 ? (cost - REBATE) / save : null };
}
const baysFor = sqft => sqft < 1700 ? 3 : sqft < 2600 ? 4 : 5;

const LG_heat = /*logo:heat*/'<svg viewBox="0 0 181.8 44" role="img" aria-label="Ember and Frost Heat Pumps"><path d="M4 20L17 7L30 20" fill="none" stroke="#ff7a3d" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M4 26L17 39L30 26" fill="none" stroke="#3d9dff" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M45.9 17.8h6v1.9h-6l-.3 2.1h6.7v2.2h-9.6l.8-5.2l-.8-5.3h9.5v2.2h-6.6l.3 2.1m19.4-4.3h4.1v10.5h-2.5v-8.2l-3.7 8.2h-2.7l-3.7-8.1v8.1h-2.5v-10.5h4.1l3.5 8l3.4-8m14.8 5q.5.1.8.2q.8.4 1.1 1q.4.6.4 1.4q0 .8-.4 1.5q-.4.6-1.1 1q-.8.4-2 .4h-7.5l.8-5.4l-.8-5.1h7.3q1.4 0 2.2.7q.8.7.8 1.8q0 .7-.3 1.3q-.3.6-1 1q-.1.1-.3.2m-5.5 1l-.4 2.6h4.1q.7 0 1.1-.3q.4-.3.4-.9q0-.7-.5-1q-.4-.4-1.2-.4h-3.5m0-1.8h3.1q.6 0 1-.3q.4-.4.4-.9q0-.5-.4-.8q-.3-.3-.9-.3h-3.6l.4 2.3m12.5.1h5.9v1.9h-5.9l-.4 2.1h6.8v2.2h-9.6l.8-5.2l-.8-5.3h9.5v2.2h-6.7l.4 2.1m12.7 2.3h-1.6v3.9h-2.7v-10.5h6.1q1.2 0 2.1.4q.9.4 1.4 1.2q.4.7.4 1.7q0 1-.4 1.7q-.5.8-1.4 1.2q-.4.2-1 .3l3.2 4h-3.1l-3-3.9m-1.6-4.6v2.6h3.1q.7 0 1.2-.3q.4-.4.4-1q0-.6-.4-.9q-.5-.4-1.2-.4h-3.1m22.6-2h9.1v2.3h-6.5v2.1h6.3v2.2h-6.3v3.9h-2.6v-10.5m15.3 6.6h-1.7v3.9h-2.7v-10.5h6.2q1.1 0 2 .4q.9.4 1.4 1.2q.5.7.5 1.7q0 1-.5 1.7q-.5.8-1.4 1.2q-.4.2-.9.3l3.1 4h-3.1l-2.9-3.9m-1.7-4.6v2.6h3.1q.8 0 1.2-.3q.4-.4.4-1q0-.6-.4-.9q-.4-.4-1.2-.4h-3.1m15.1 8.7q-1.9 0-3.3-.7q-1.4-.6-2.1-1.9q-.8-1.2-.8-2.8q0-1.7.8-2.9q.7-1.3 2.1-1.9q1.4-.7 3.3-.7q1.8 0 3.2.7q1.4.6 2.2 1.9q.8 1.2.8 2.9q0 1.6-.8 2.8q-.8 1.3-2.2 1.9q-1.4.7-3.2.7m0-2.3q1.1 0 1.9-.4q.7-.4 1.2-1.1q.4-.7.4-1.6q0-1-.4-1.7q-.5-.7-1.2-1.1q-.8-.4-1.9-.4q-1.1 0-1.9.4q-.8.4-1.2 1.1q-.4.7-.4 1.7q0 .9.4 1.6q.4.7 1.2 1.1q.8.4 1.9.4m7.5-1.3h2.7q.1.4.4.8q.4.4 1 .6q.6.2 1.4.2q1.2 0 1.8-.4q.7-.3.7-.9q0-.4-.4-.7q-.4-.2-1.4-.3l-2-.2q-2.2-.2-3.1-1q-.9-.8-.9-2.1q0-1.1.6-1.8q.6-.7 1.7-1.1q1.2-.4 2.7-.4q1.5 0 2.6.4q1.2.4 1.8 1.2q.7.8.8 1.8h-2.7q0-.4-.4-.7q-.3-.3-.9-.5q-.5-.2-1.3-.2q-1 0-1.7.3q-.6.3-.6.9q0 .4.4.7q.4.2 1.3.3l2.1.2q1.5.2 2.4.5q.9.4 1.3 1q.4.5.4 1.4q0 1.1-.7 1.9q-.6.8-1.8 1.3q-1.2.4-2.7.4q-1.6 0-2.9-.4q-1.2-.5-1.9-1.3q-.6-.8-.7-1.9m11.7-4.8v-2.3h10.8v2.3h-4.1v8.2h-2.6v-8.2h-4.1" fill="#fff"/><path d="M116.8 16.5h-2.6q0-.6-.5-1q-.4-.4-1.2-.4q-.4 0-.8.2q-.3.1-.5.3q-.2.2-.2.5q0 .3.2.5q.2.3.5.6l3.3 2.8l1.3-1.7h2.7l-2.6 2.9l3.2 2.8h-3.2l-1.4-1.2q-.3.3-.5.4q-.7.5-1.6.8q-.8.2-1.8.2q-1.3 0-2.2-.4q-.9-.4-1.4-1.1q-.5-.7-.5-1.6q0-.8.4-1.4q.4-.7 1.3-1.1q.4-.2.9-.3q-.5-.6-.9-1.1q-.4-.6-.4-1.2q0-.8.5-1.4q.5-.6 1.4-1q.9-.3 2.2-.3q1.4 0 2.4.4q.9.4 1.4 1.1q.6.7.6 1.7m-3.2 5.1l-2.8-2.3q-.4.1-.7.4q-.5.5-.5 1.1q0 .4.2.7q.2.4.7.6q.4.2 1 .2q1 0 1.7-.4q.2-.1.4-.3" fill="#ff9a5c"/><path d="M44 37.5h-1v-5.4h1v2.2h2.5v-2.2h1v5.4h-1v-2.3h-2.5v2.3m11.2 0h-3.5v-5.4h3.5v.8h-2.6v1.5h2.4v.8h-2.4v1.5h2.6v.8m4.7 0h-1l1.9-5.4h1.2l1.9 5.4h-1l-.5-1.3h-2l-.5 1.3m.7-2.1h1.5l-.2-.7q-.1-.4-.3-1q-.1-.4-.2-.8q-.1.4-.2.8q-.2.6-.3 1l-.3.7m8.6-2.5h-1.7v-.8h4.3v.8h-1.7v4.6h-.9v-4.6m12.5 4.6h-1v-5.4h2q.6 0 1.1.2q.4.3.6.7q.2.4.2.9q0 .5-.2.9q-.2.4-.6.6q-.5.3-1.1.3h-1v1.8m0-4.6v2h.9q.3 0 .6-.1q.2-.2.3-.4q.1-.2.1-.5q0-.3-.1-.5q-.1-.2-.3-.4q-.3-.1-.6-.1h-.9m9.1 4.7q-.7 0-1.2-.3q-.5-.2-.7-.7q-.3-.4-.3-1v-3.5h1v3.5q0 .3.1.6q.2.2.4.4q.3.1.7.1q.3 0 .6-.1q.3-.2.4-.4q.2-.3.2-.6v-3.5h1v3.5q0 .6-.3 1q-.3.5-.8.7q-.5.3-1.1.3m7.3-.1h-1v-5.4h1.5l1 2.8q.1.2.1.4q.1.2.2.5q.1.3.1.6q0 0 0 0q0 0 0 0q.1-.3.2-.6q0-.3.1-.5q.1-.2.1-.4l1-2.8h1.5v5.4h-1v-2.7q0-.2 0-.4q0-.3 0-.6q0-.2.1-.5q0-.2 0-.3q-.1.1-.1.3q-.1.3-.2.6q-.1.3-.1.5q-.1.2-.2.4l-1 2.7h-.8l-1-2.7q-.1-.2-.1-.4q-.1-.2-.2-.5q-.1-.3-.2-.6q0-.1 0-.3q0 .1 0 .2q0 .3 0 .6q0 .3 0 .6q0 .2 0 .4v2.7m9.9 0h-.9v-5.4h2q.6 0 1 .2q.5.3.7.7q.2.4.2.9q0 .5-.2.9q-.2.4-.7.6q-.4.3-1 .3h-1.1v1.8m0-4.6v2h1q.3 0 .6-.1q.2-.2.3-.4q.1-.2.1-.5q0-.3-.1-.5q-.1-.2-.4-.4q-.2-.1-.6-.1h-.9m8.9 4.7q-.7 0-1.1-.2q-.5-.2-.8-.6q-.2-.4-.2-.9h.9q0 .3.2.5q.1.2.4.3q.2.1.5.1q.4 0 .6-.1q.3-.1.4-.3q.1-.2.1-.4q0-.2-.1-.4q-.1-.1-.3-.2q-.3-.1-.5-.2l-.7-.1q-.6-.2-1-.5q-.4-.4-.4-1q0-.4.3-.8q.2-.4.7-.6q.4-.2 1-.2q.6 0 1 .2q.4.2.7.6q.2.3.2.8h-.9q-.1-.4-.3-.5q-.3-.2-.7-.2q-.3 0-.6.1q-.2 0-.3.2q-.1.2-.1.4q0 .2.1.3q.2.2.4.3q.2.1.4.1l.5.1q.3.1.6.2q.3.2.5.3q.2.2.4.5q.1.2.1.6q0 .5-.3.8q-.2.4-.6.6q-.5.2-1.1.2" fill="#fff" fill-opacity=".62"/></svg>'/*/logo*/;
const hd = (logo, nav) => `<header class="hd" data-hd><span class="lg" data-logo>${logo}</span><nav aria-hidden="true">${nav}</nav></header>`;

export const heat = {
  id: 'heat', biz: 'Ember & Frost Heat Pumps', fonts: 'Unbounded:wght@500;700|Inter:wght@400;500;600|IBM Plex Mono:wght@500',
  css: `.w-heat{--em:#ff7a3d;--fr:#4aa3ff;--bg:#110d15;--card:#1a1520;--line:rgba(255,255,255,.1);--mute:#a69eae;background:var(--bg);color:#f3eee9;font-family:Inter,sans-serif;font-variant-numeric:tabular-nums}
.stage>.world.w-heat{display:grid;grid-template-columns:minmax(240px,268px) minmax(0,1fr) minmax(250px,282px);grid-template-rows:auto minmax(0,1fr);column-gap:clamp(18px,2vw,30px);padding:0 clamp(18px,2.4vw,32px)}
.w-heat>.hd{grid-column:1/-1;display:flex;align-items:center;gap:26px;padding:clamp(16px,1.8vw,22px) 0 clamp(14px,1.6vw,20px)}
.w-heat>.hd .lg{margin-right:auto;line-height:0}.w-heat>.hd .lg svg{display:block;height:40px;width:auto}
.w-heat>.hd nav{display:flex;gap:24px;font:500 13px Inter;color:#cfc7d6}
.w-heat .mono{font:500 11px 'IBM Plex Mono',monospace;letter-spacing:.08em;text-transform:uppercase}
.w-heat .side{grid-column:1;grid-row:2;padding-bottom:28px}
.w-heat h4{font:700 clamp(25px,2.2vw,31px)/1.08 Unbounded,sans-serif;letter-spacing:-.025em;margin:4px 0 12px}
.w-heat h4 em{font-style:normal;color:var(--em)}.w-heat h4 i{font-style:normal;color:var(--fr)}
.w-heat .side>p{margin:0 0 18px;color:var(--mute);font-size:14px;line-height:1.5}
.w-heat .ctl{margin:0 0 16px}
.w-heat .ctl-l,.w-heat .rng label{display:flex;justify-content:space-between;align-items:baseline;font:500 11px 'IBM Plex Mono',monospace;letter-spacing:.08em;text-transform:uppercase;color:var(--mute);margin-bottom:8px}
.w-heat .rng output{font:600 15px Inter;letter-spacing:0;text-transform:none;color:#fff}
.w-heat input[type=range]{width:100%;margin:0;accent-color:var(--em)}
.w-heat .opts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px}
.w-heat .opts button{padding:10px 6px;border:1px solid var(--line);border-radius:9px;background:var(--card);color:#e9e3ee;font:500 13px Inter;cursor:pointer}
.w-heat .opts button[aria-pressed=true]{border-color:var(--em);background:#2a1a17;color:#fff;box-shadow:inset 0 0 0 1px var(--em)}
.w-heat .sys .opts{grid-template-columns:1fr 1fr}
.w-heat .sys .opts button{display:flex;flex-direction:column;align-items:flex-start;gap:3px;text-align:left;padding:10px 11px 9px;font:600 13.5px Inter}
.w-heat .sys .opts button small{font:400 11.5px/1.25 Inter;color:var(--mute)}
.w-heat .cam{grid-column:2;grid-row:2;display:flex;flex-direction:column;gap:12px;padding-bottom:26px;min-width:0}
.w-heat .thermo{position:relative;flex:1 1 auto;min-height:440px;border-radius:14px;overflow:hidden;background:#08060d;box-shadow:0 0 0 1px rgba(255,255,255,.08),0 30px 60px rgba(0,0,0,.45)}
.w-heat .thermo canvas,.w-heat .thermo .fallback{position:absolute;inset:0;display:block;width:100%;height:100%}
.w-heat .hud{position:absolute;inset:0;pointer-events:none;color:#efe9f2}
.w-heat .hud::after{content:"";position:absolute;inset:0;background:radial-gradient(ellipse at 50% 45%,transparent 58%,rgba(4,2,8,.5) 100%)}
.w-heat .hud .tl{position:absolute;left:14px;top:12px;z-index:1;display:flex;gap:10px;align-items:center}
.w-heat .hud .tl i{width:7px;height:7px;border-radius:50%;background:var(--em)}
.w-heat .hud .brk{position:absolute;inset:10px;z-index:1;background:linear-gradient(#efe9f2,#efe9f2) left top/14px 1.5px,linear-gradient(#efe9f2,#efe9f2) left top/1.5px 14px,linear-gradient(#efe9f2,#efe9f2) right top/14px 1.5px,linear-gradient(#efe9f2,#efe9f2) right top/1.5px 14px,linear-gradient(#efe9f2,#efe9f2) left bottom/14px 1.5px,linear-gradient(#efe9f2,#efe9f2) left bottom/1.5px 14px,linear-gradient(#efe9f2,#efe9f2) right bottom/14px 1.5px,linear-gradient(#efe9f2,#efe9f2) right bottom/1.5px 14px;background-repeat:no-repeat;opacity:.55}
.w-heat .scale{position:absolute;right:16px;top:44px;bottom:44px;z-index:1;width:46px;display:flex;flex-direction:column;justify-content:space-between;align-items:flex-end}
.w-heat .scale::before{content:"";position:absolute;right:0;top:0;bottom:0;width:8px;border-radius:2px;background:linear-gradient(#fff6d6,#fbc44e 13%,#f0812a 26%,#d24438 40%,#93206f 55%,#4a1170 72%,#1d0b3a 88%,#07050d)}
.w-heat .scale b{position:absolute;right:14px;transform:translateY(-50%);font:500 10.5px 'IBM Plex Mono',monospace}
.w-heat .tag{position:absolute;left:0;top:0;z-index:1;display:flex;align-items:center;gap:7px;white-space:nowrap;font:500 11px 'IBM Plex Mono',monospace;letter-spacing:.04em;opacity:0;transition:opacity .4s}
.w-heat .tag i{flex:none;width:11px;height:11px;border:1.5px solid #fff;border-radius:50%;box-shadow:0 0 0 1px rgba(0,0,0,.35)}
.w-heat .tag em{font-style:normal;color:#d8d0de}.w-heat .tag span{padding:3px 6px;border-radius:3px;background:rgba(8,6,13,.72)}.w-heat .tag b{font-weight:500;color:#fff}
.w-heat .tag.l{flex-direction:row-reverse}
.w-heat .swap{display:grid;grid-template-columns:1fr 1fr;padding:4px;border-radius:12px;background:var(--card);box-shadow:inset 0 0 0 1px var(--line)}
.w-heat .swap button{display:flex;align-items:center;justify-content:center;gap:9px;min-height:46px;padding:6px 10px;border:0;border-radius:9px;background:transparent;color:#cfc7d6;font:600 14px Inter;cursor:pointer}
.w-heat .swap .hpn{display:none}.w-heat .swap button i{width:9px;height:9px;border-radius:50%;background:currentColor;opacity:.7}
.w-heat .swap button[aria-pressed=true]{background:#2b1b16;color:#fff;box-shadow:inset 0 0 0 1px var(--em)}
.w-heat .swap button[aria-pressed=true] i{background:var(--em);opacity:1}
.w-heat .swap button.hp[aria-pressed=true]{background:#14223a;box-shadow:inset 0 0 0 1px var(--fr)}
.w-heat .swap button.hp[aria-pressed=true] i{background:var(--fr)}
.w-heat .out{grid-column:3;grid-row:2;padding-bottom:52px}
.w-heat .cmp{display:grid;gap:12px;margin:10px 0 18px}
.w-heat .cmp .row{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:4px 10px;align-items:baseline;font-size:13px;color:#d9d2df}
.w-heat .cmp .row b{font:600 15px Inter;color:#fff}
.w-heat .cmp .bar{grid-column:1/-1;height:8px;border-radius:4px;background:rgba(255,255,255,.06);overflow:hidden}
.w-heat .cmp .bar i{display:block;height:100%;width:0;border-radius:4px;background:var(--em);transition:width .8s cubic-bezier(.2,.7,.2,1)}
.w-heat .cmp .row.hp .bar i{background:var(--fr)}
.w-heat .save{padding:16px 0 14px;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.w-heat .save b{display:block;font:700 clamp(40px,3.6vw,50px)/1 Unbounded;letter-spacing:-.04em;margin:8px 0 6px}
.w-heat .save small{font-size:13px;color:var(--mute)}
.w-heat .facts{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:14px 0}
.w-heat .facts b{display:block;font:600 18px Inter;white-space:nowrap}.w-heat .facts small{display:block;font-size:12px;line-height:1.35;color:var(--mute);margin-top:2px}
.w-heat .rebate{display:flex;gap:10px;align-items:flex-start;padding:11px 12px;border:1px dashed rgba(255,255,255,.22);border-radius:10px;font-size:12px;line-height:1.45;color:#cfc7d6}
.w-heat .rebate .mono{flex:none;padding:3px 6px;border-radius:4px;background:#2a2230;color:#fff;font-size:10px}
.w-heat .rebate b{color:#fff;font-weight:600}
.w-heat .go{width:100%;margin-top:14px;padding:14px 16px;border:0;border-radius:10px;background:var(--em);color:#1d0e07;font:600 15px Inter;cursor:pointer}
.w-heat .go:hover{background:#ff8c55}
.w-heat button:focus-visible{outline:2px solid #fff;outline-offset:2px}
.w-heat .fine{margin:10px 0 0;font-size:11px;line-height:1.45;color:#8b8394}
@media(max-width:1100px) and (min-width:861px){.stage>.world.w-heat{grid-template-columns:minmax(250px,290px) minmax(0,1fr);grid-template-rows:auto auto auto}.w-heat .side{grid-row:2;grid-column:1}.w-heat .out{grid-row:3;grid-column:1}.w-heat .cam{grid-row:2/4;grid-column:2;align-self:start}.w-heat .thermo{flex:none;height:min(620px,78vh)}}
@media(max-width:860px){
 .stage>.world.w-heat{display:flex;flex-direction:column;padding:0}
 .w-heat>.hd{order:-3;padding:14px 18px 12px}.w-heat>.hd .lg svg{height:34px}.w-heat>.hd nav{display:none}
 .w-heat .cam{order:-2;padding:0 0 4px;gap:10px}
 .w-heat .thermo{flex:none;height:clamp(340px,70vw,460px);min-height:0;border-radius:0;box-shadow:none}
 .w-heat .swap{margin:0 14px}
 .w-heat .side{padding:22px 18px 6px}
 .w-heat .out{padding:0 18px 22px}
 .w-heat .tag.x{display:none}
}
@media(max-width:600px){.stage .world.w-heat{padding-bottom:38px}.w-heat .swap .wa{display:none}.w-heat .swap .hpn{display:inline}.w-heat .scale{top:40px;bottom:40px}}`,
  mount(root, c) {
    const reduce = c.reduce || reduceQ();
    root.insertAdjacentHTML('beforeend', hd(LG_heat, '<span>Heat pumps</span><span>Rebates</span><span>Service</span>') +
      `<div class="side"><span class="mono" style="color:var(--mute)">Heating cost check</span><h4>Same <em>warmth</em>.<br>Smaller <i>bill</i>.</h4><p>Pick what heats your home now. The thermal view shows where the heat goes, and what changes with a heat pump.</p><div class="ctrls"></div></div>` +
      `<div class="cam"><div class="thermo" aria-hidden="true"><div class="hud"><div class="brk"></div><span class="tl mono"><i></i><span class="tout">Thermal view · 20°F outside</span></span>` +
      `<div class="scale">${[80, 60, 40, 20, 10].map(t => `<b style="top:${((1 - tOf(t)) * 100).toFixed(1)}%">${t}°F</b>`).join('')}</div>` +
      `<span class="tag t0"><i></i><span><em class="k"></em> <b class="v"></b></span></span><span class="tag t1"><i></i><span><em class="k"></em> <b class="v"></b></span></span><span class="tag t2 x"><i></i><span><em class="k"></em> <b class="v"></b></span></span></div></div>` +
      `<div class="swap" role="group" aria-label="Show the house"><button type="button" class="now" aria-pressed="true"><i aria-hidden="true"></i><span class="nl">Today</span></button><button type="button" class="hp" aria-pressed="false"><i aria-hidden="true"></i><span><span class="wa">With a heat pump</span><span class="hpn">Heat pump</span></span></button></div></div>` +
      `<div class="out"><span class="mono" style="color:var(--mute)">Your heating, per year</span>` +
      `<div class="cmp"><div class="row"><span class="ln"></span><b class="c0">$0</b><div class="bar"><i class="b0"></i></div></div><div class="row hp"><span>Heat pump</span><b class="c1">$0</b><div class="bar"><i class="b1"></i></div></div></div>` +
      `<div class="save"><span class="mono" style="color:var(--mute)">You'd save about</span><b class="p">$0</b><small class="sv">a year on heating</small></div>` +
      `<div class="facts"><div><b class="ten">$0</b><small>over 10 years</small></div><div><b class="pay">0 yrs</b><small>to pay back after the rebate</small></div></div>` +
      `<div class="rebate"><span class="mono">Sample</span><span><b>Rebate shown: $2,000 off.</b> Real programs vary by state and utility. We check what you qualify for.</span></div>` +
      `<button class="go" type="button">See if my home qualifies</button>` +
      `<p class="fine">Sample rates: oil $3.90/gal, propane $2.70/gal, gas $1.45/therm, power 17¢/kWh, installed price from $6,500 plus $4.20 per sq ft.</p></div>`);
    const ctr = $(root, '.ctrls');
    const sys = c.chips({ label: 'You heat with', options: Object.entries(SYS).map(([k, s]) => [k, s.n, s.sub]), value: 'oil', cls: 'sys' });
    const size = c.range({ label: 'Home size', min: 1000, max: 4000, step: 100, value: 2000, out: v => v.toLocaleString('en-US') + ' sq ft' });
    const ins = c.chips({ label: 'Insulation', options: Object.entries(INS).map(([k, s]) => [k, s.n]), value: 'avg' });
    [sys, size, ins].forEach(x => ctr.append(x.el));
    $(root, '.go').addEventListener('click', () => c.tryIt('Heat pump savings'));
    const bNow = $(root, '.swap .now'), bHp = $(root, '.swap .hp');

    const st = { sys: 'oil', sqft: 2000, ins: 'avg', hp: false };
    let view = null, dead = false;
    function money() {
      const R = calc(st), mx = Math.max(R.today, R.hp, 1);
      $(root, '.ln').textContent = SYS[st.sys].n + ' today';
      c.tween($(root, '.c0'), R.today); c.tween($(root, '.c1'), R.hp);
      $(root, '.b0').style.width = (R.today / mx * 100) + '%'; $(root, '.b1').style.width = (R.hp / mx * 100) + '%';
      c.tween($(root, '.p'), Math.max(0, R.save));
      $(root, '.sv').textContent = SYS[st.sys].ac ? 'a year on heating and cooling' : 'a year on heating';
      c.tween($(root, '.ten'), Math.max(0, R.ten));
      $(root, '.pay').textContent = R.pay === null || R.pay > 30 ? '30+ yrs' : R.pay.toFixed(1) + ' yrs';
      $(root, '.nl').textContent = 'Today: ' + SYS[st.sys].n.toLowerCase().replace('electric baseboard', 'baseboard').replace('gas and old ac', 'gas + old AC');
    }
    const push = () => view && view.set(st);
    sys.on(() => { st.sys = sys.get(); if (st.hp) setHp(false, true); money(); push(); });
    size.on(() => { st.sqft = size.get(); money(); push(); });
    ins.on(() => { st.ins = ins.get(); money(); push(); });
    function setHp(on, quiet) { st.hp = on; bNow.setAttribute('aria-pressed', !on); bHp.setAttribute('aria-pressed', on); if (!quiet) push(); }
    bNow.addEventListener('click', () => setHp(false)); bHp.addEventListener('click', () => setHp(true));
    money();

    const box = $(root, '.thermo');
    const fallback = () => { if (dead || box.querySelector('.fallback')) return; view = flat(box, root); view.set(st); };
    if (!hasGL()) fallback(); else import('/vendor/three.module.min.js').then(THREE => {
      if (dead) return;
      try { view = build(THREE, root, box, reduce); view.set(st); }
      catch (e) { view && view.dispose && view.dispose(); view = null; fallback(); }
    }).catch(fallback);
    return { destroy() { dead = true; view && view.dispose(); view = null; } };
  }
};

/* ---------- the camera's model: what every surface reads, in °F, for a state ---------- */
// each surface: T = base + a·R + b·G + c·B (channels of its own map) + k·clamp(dot(p, lin) + lc, 0, 1)
function reads(st) {
  const I = INS[st.ins], S = SYS[st.sys], on = !st.hp, rad = on && S.emit === 'rad', air = on && S.emit === 'air', base = on && S.emit === 'base';
  const strat = air ? 15 : rad ? 9 : base ? 8 : 1.5;
  return {
    ext: { base: T_OUT, a: I.wall, b: rad ? 9 : 0, c: base ? 7 : 0 },
    gable: { base: T_OUT + I.wall * .3, a: 0 },
    roof: { base: T_OUT, a: I.roof },
    glassX: { base: T_OUT + I.glass },
    glassI: { base: T_IN - I.cold * 1.6 - 6 },
    int: { base: T_IN - strat * .45, a: -I.cold, b: rad ? 30 : 0, c: base ? 24 : 0, k: strat },
    sec: { base: T_IN - 2, k: T_OUT + 4 - T_IN + 2 },
    slab: { base: T_IN - 4 },
    attic: { base: I.attic }, insul: { base: I.attic + 3 }, rafter: { base: I.attic - 2 },
    chim: { base: T_OUT + 3 + (on && S.flue ? 3 : 0), k: on ? S.flue : 0 },
    rad: { base: rad ? 150 : T_IN - 1, a: rad ? -18 : -1 }, bb: { base: base ? 130 : T_IN - 1 }, reg: { base: air ? 104 : T_IN - 2 },
    boiler: { base: on && S.flue ? (S.emit === 'rad' ? 140 : 110) : T_IN - 3 }, flue: { base: on && S.flue ? 160 : T_IN - 3 },
    head: { base: st.hp ? 92 : T_IN }, odu: { base: T_OUT - 8, a: -5 }, ac: { base: T_OUT + .5 },
    furn: { base: T_IN - 3 }, ground: { base: T_OUT - 4, a: 10 + I.wall * .25 }
  };
}

function build(THREE, root, box, reduce) {
  const V3 = THREE.Vector3;
  const canvas = document.createElement('canvas'); canvas.setAttribute('aria-hidden', 'true');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  box.prepend(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); renderer.toneMapping = THREE.NoToneMapping;
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#08060d');
  const cam = new THREE.PerspectiveCamera(30, 1, .5, 400);

  /* the false-color material: one shader, per-surface uniforms; output is written as display color (it's a camera image, not a lit scene) */
  const VS = 'varying vec2 vUv;varying vec3 vW;varying vec3 vN;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*w;}';
  const FS = `uniform sampler2D map;uniform float base,a,b,c,k,lc;uniform vec3 lin;varying vec2 vUv;varying vec3 vW;varying vec3 vN;
    vec3 iron(float t){
      vec3 c0=vec3(.027,.020,.051),c1=vec3(.114,.043,.227),c2=vec3(.29,.067,.44),c3=vec3(.576,.125,.435),c4=vec3(.824,.267,.22),c5=vec3(.941,.506,.165),c6=vec3(.984,.769,.306),c7=vec3(1.,.965,.84);
      if(t<.12)return mix(c0,c1,t/.12);if(t<.28)return mix(c1,c2,(t-.12)/.16);if(t<.45)return mix(c2,c3,(t-.28)/.17);if(t<.6)return mix(c3,c4,(t-.45)/.15);
      if(t<.74)return mix(c4,c5,(t-.6)/.14);if(t<.87)return mix(c5,c6,(t-.74)/.13);return mix(c6,c7,clamp((t-.87)/.13,0.,1.));}
    float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
    void main(){vec3 m=texture2D(map,vUv).rgb;
      float T=base+a*m.r+b*m.g+c*m.b+k*clamp(dot(vW,lin)+lc,0.,1.);
      vec3 col=iron(pow(clamp((T-${T_MIN.toFixed(1)})/${(T_MAX - T_MIN).toFixed(1)},0.,1.),${GAM.toFixed(2)}));
      // a little form from a fixed key so the model reads in 3D, and sensor grain
      float sh=.8+.2*max(dot(normalize(vN),normalize(vec3(-.45,.8,.4))),0.);
      gl_FragColor=vec4(col*sh+(hash(gl_FragCoord.xy)-.5)*.03,1.);}`;
  const white = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1);  // no map: channels read zero white.needsUpdate = true;
  const TM = {};  // name → { mats: [], cur: {}, goal: {} }
  const texs = [white], geos = [];
  function therm(name, map, lin) {
    const m = new THREE.ShaderMaterial({ vertexShader: VS, fragmentShader: FS, uniforms: { map: { value: map || white }, base: { value: 20 }, a: { value: 0 }, b: { value: 0 }, c: { value: 0 }, k: { value: 0 }, lin: { value: lin ? new V3(...lin[0]) : new V3() }, lc: { value: lin ? lin[1] : 0 } } });
    (TM[name] = TM[name] || { mats: [], cur: null, goal: null }).mats.push(m); if (TM[name].cur) apply(TM[name]); return m;
  }
  function apply(G) { for (const m of G.mats) for (const key of ['base', 'a', 'b', 'c', 'k']) m.uniforms[key].value = G.cur[key] || 0; }

  /* canvas maps: R = where the envelope is weak, G = behind radiators, B = behind baseboards (all 0..1) */
  const PX = 40;
  function mapTex(wm, hm, draw) {
    const cv = document.createElement('canvas'); cv.width = Math.ceil(wm * PX); cv.height = Math.ceil(hm * PX); const g = cv.getContext('2d');
    g.fillStyle = '#000'; g.fillRect(0, 0, cv.width, cv.height); g.globalCompositeOperation = 'lighter';
    // draw in meters with y up from the bottom of the face
    const R = (x, y, w, h, col) => { g.fillStyle = col; g.fillRect(x * PX, cv.height - (y + h) * PX, w * PX, h * PX); };
    const soft = (x, y, w, h, col, spread, steps = 7) => { for (let i = steps; i > 0; i--) { const e = spread * i / steps; R(x - e, y - e, w + 2 * e, h + 2 * e, col); } };
    draw({ g, R, soft, w: wm, h: hm });
    const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.NoColorSpace; t.minFilter = THREE.LinearMipmapLinearFilter; texs.push(t); return t;
  }
  // an exterior wall: field, studs at 16", rim joists, top plate, leaky frames around openings; warm patches behind the old emitters
  function extWall(wm, hm, wins, door, studsAt = 0) {
    return mapTex(wm, hm, ({ R, soft }) => {
      R(0, 0, wm, hm, 'rgb(84,0,0)');
      for (let x = studsAt; x < wm; x += .406) R(x, .45, .06, hm - .45, 'rgba(255,0,0,.11)');
      [[.4, .22], [3.2, .3], [hm - .25, .25]].forEach(([y, h]) => soft(0, y, wm, h, 'rgba(255,0,0,.05)', .12, 4));
      soft(0, 0, wm, .45, 'rgba(255,0,0,.06)', .1, 3);
      for (const w of wins) { soft(w.x, w.y, w.w, w.h, 'rgba(255,0,0,.075)', .32, 8); R(w.x - .06, w.y - .06, w.w + .12, w.h + .12, 'rgba(255,0,0,.25)');
        soft(w.x + .1, w.f + .05, w.w - .2, Math.max(.2, w.y - w.f - .2), 'rgba(0,255,0,.12)', .3, 6); }
      if (door) { soft(door.x, door.y, door.w, door.h, 'rgba(255,0,0,.07)', .25, 6); R(door.x - .05, door.y, door.w + .1, door.h + .05, 'rgba(255,0,0,.3)'); }
      [.45, 3.25].forEach(f => soft(0, f, wm, .3, 'rgba(0,0,255,.11)', .14, 5));
    });
  }
  function intWall(wm, hm, wins, floor) {  // seen from inside: cold around glass and at the floor line, warm above radiators / along baseboards
    return mapTex(wm, hm, ({ R, soft }) => {
      soft(0, 0, wm, .05, 'rgba(255,0,0,.06)', .35, 7);
      for (const w of wins) { soft(w.x, w.y - floor, w.w, w.h, 'rgba(255,0,0,.09)', .35, 7);
        soft(w.x + .1, .1, w.w - .2, w.y - floor - .2, 'rgba(0,255,0,.12)', .3, 6); soft(w.x + .2, w.y - floor + w.h, w.w - .4, .6, 'rgba(0,255,0,.05)', .3, 5); }
      soft(0, .06, wm, .22, 'rgba(0,0,255,.13)', .2, 6);
    });
  }
  const groundTex = mapTex(44, 44, ({ R, soft }) => { soft(22 - 8, 22 - 5, 16, 10, 'rgba(255,0,0,.06)', 2.2, 10); });
  const roofTex = mapTex(16, 6, ({ R, soft }) => { R(0, 0, 16, 6, 'rgb(96,0,0)'); for (let x = .2; x < 16; x += .406) R(x, 0, .07, 6, 'rgba(255,0,0,.09)'); soft(0, 5.6, 16, .4, 'rgba(255,0,0,.09)', .2, 4); soft(0, 0, 16, .3, 'rgba(255,0,0,.08)', .2, 4); });
  const grilleTex = mapTex(1, 1, ({ g }) => { g.globalCompositeOperation = 'source-over'; g.fillStyle = '#000'; g.fillRect(0, 0, 40, 40); g.strokeStyle = 'rgb(255,0,0)'; g.lineWidth = 1.2; for (let r = 4; r < 17; r += 2.6) { g.beginPath(); g.arc(20, 20, r, 0, 7); g.stroke(); } });
  const finTex = mapTex(1, .6, ({ R }) => { for (let x = 0; x < 1; x += .07) R(x, 0, .03, .6, 'rgb(255,0,0)'); });

  /* the house, rebuilt when the number of bays changes */
  const BW = 2.8, D = 8, FH = 2.8, F0 = .45, T = .25, TOP = F0 + 2 * FH, PITCH = 35 * Math.PI / 180, RIDGE = TOP + D / 2 * Math.tan(PITCH), OV = .35;
  const sky = new THREE.Group(); scene.add(sky);
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(44, 44), therm('ground', groundTex)); ground.rotation.x = -Math.PI / 2; scene.add(ground);
  const far = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), therm('ground')); far.rotation.x = -Math.PI / 2; far.position.y = -.02; scene.add(far);
  let house = null, bays = 0, anchors = {}, dyn = {};
  const add = (g, geo, m, x, y, z) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); g.add(o); return o; };
  const boxAt = (g, m, x0, y0, z0, x1, y1, z1) => add(g, new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), m, (x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  const plane = (g, m, w, h, x, y, z, ry = 0, rx = 0) => { const o = add(g, new THREE.PlaneGeometry(w, h), m, x, y, z); o.rotation.set(rx, ry, 0, 'YXZ'); return o; };
  const ownMats = [];
  function makeHouse(N) {
    if (house) { scene.remove(house); house.traverse(o => { if (o.geometry) { o.geometry.dispose(); } }); ownMats.forEach(m => { for (const k in TM) TM[k].mats = TM[k].mats.filter(x => x !== m); if (m.uniforms.map.value !== white && texs.includes(m.uniforms.map.value) && m.uniforms.map.value._own) m.uniforms.map.value.dispose(); m.dispose(); }); ownMats.length = 0; }
    const own = (name, map, lin) => { const m = therm(name, map, lin); ownMats.push(m); if (map) map._own = true; return m; };
    house = new THREE.Group(); scene.add(house); bays = N; dyn = {}; anchors = {};
    const W = N * BW, x0 = -W / 2, x1 = W / 2, xc = x0 + 2 * BW, zf = D / 2, zb = -D / 2;
    // openings, in each face's own meters (x from the face's left as seen from outside, y up from the ground)
    const winW = 1.2, winH = 1.5, sill = .95;
    const frontWins = [], rearWins = [];
    for (let i = 0; i < N; i++) for (let f = 0; f < 2; f++) {
      const y = F0 + f * FH + sill;
      if (i >= 2 && !(i === 2 && f === 0)) frontWins.push({ x: i * BW + (BW - winW) / 2 - 2 * BW, y, w: winW, h: winH, f: F0 + f * FH, i });
      rearWins.push({ x: (N - 1 - i) * BW + (BW - winW) / 2, y, w: winW, h: winH, f: F0 + f * FH, i });
    }
    const door = { x: (BW - 1) / 2, y: F0, w: 1, h: 2.2 };
    const gWins = [0, 1].map(f => ({ x: 1.6, y: F0 + f * FH + sill, w: 1.1, h: 1.4, f: F0 + f * FH }));  // left gable, seen from outside: x runs from front (z=+4) to back
    const extF = own('ext', extWall(x1 - xc, TOP, frontWins, door, .1)), extL = own('ext', extWall(D, TOP, gWins, null)), extR = own('ext', extWall(D, TOP, [0, 1].map(f => ({ x: D / 2 - .55, y: F0 + f * FH + sill, w: 1.1, h: 1.4, f: F0 + f * FH })), null)), extB = own('ext', extWall(W, TOP, rearWins, null));
    const sec = (axis, inner, outer) => own('sec', null, [axis === 'z' ? [0, 0, 1 / (outer - inner)] : [1 / (outer - inner), 0, 0], -inner / (outer - inner)]);
    const secZ = sec('z', zf - T, zf), secX = sec('x', x0 + T, x0);
    const slab = own('slab'), attic = own('attic'), insul = own('insul'), rafter = own('rafter'), gable = own('gable', null);
    // walls: [+x, −x, +y, −y, +z, −z]
    boxAt(house, [slab, secZ, slab, slab, extF, slab], xc, 0, zf - T, x1 - T, TOP, zf);                     // front, uncut bays
    boxAt(house, [slab, slab, slab, slab, slab, extB], x0 + T, 0, zb, x1 - T, TOP, zb + T);                     // rear
    boxAt(house, [slab, extL, slab, slab, secX, slab], x0, 0, zb, x0 + T, TOP, zf);                     // left gable (its front edge is cut)
    boxAt(house, [extR, slab, slab, slab, slab, slab], x1 - T, 0, zb, x1, TOP, zf);                     // right gable
    boxAt(house, [slab, slab, slab, slab, own('sec', null, [[0, 0, 0], 0]), slab], x0 + T, 0, zb + T, xc, F0, zf);      // ground floor slab, cut edge
    boxAt(house, [slab, slab, slab, slab, own('slab'), slab], x0 + T, F0 + FH - .3, zb + T, xc, F0 + FH, zf);  // upper floor slab
    boxAt(house, [slab, slab, attic, slab, slab, slab], x0 + T, TOP - .3, zb + T, xc, TOP, zf);             // attic floor
    // partition closing the cut rooms
    boxAt(house, [slab, slab, slab, slab, slab, slab], xc, F0, zb + T, xc + .14, TOP - .3, zf - T);
    // attic insulation; its depth follows the choice
    const ins = boxAt(house, insul, x0 + T, TOP, zb + T, xc, TOP + 1, zf - .02); ins.geometry.translate(0, .5 - .5, 0); dyn.ins = ins; ins.scale.y = .2; ins.position.y = TOP + .1;
    // gable triangles
    { const s = new THREE.Shape(); s.moveTo(-D / 2, 0); s.lineTo(D / 2, 0); s.lineTo(0, RIDGE - TOP); s.closePath(); const g = new THREE.ExtrudeGeometry(s, { depth: T, bevelEnabled: false }); geos.push(g);
      [[x0, gable], [x1 - T, gable]].forEach(([x, m]) => { const o = new THREE.Mesh(g, m); o.rotation.y = Math.PI / 2; o.position.set(x, TOP, 0); house.add(o); }); }
    // roof slabs; the front one stops at the cut
    const roofM = own('roof', roofTex), slabFor = (sgn, xa, xb, cutEnd) => { const n = new V3(0, Math.cos(PITCH), sgn * Math.sin(PITCH)), u = new V3(1, 0, 0), w = new V3().crossVectors(u, n), L = (D / 2 + OV) / Math.cos(PITCH);
      const m = new THREE.Mesh(new THREE.BoxGeometry(xb - xa, .22, L), [cutEnd === 1 ? attic : slab, cutEnd === -1 ? attic : slab, roofM, rafter, slab, slab]); geos.push(m.geometry);
      m.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(u, n, w)); m.position.set((xa + xb) / 2, TOP - OV * Math.tan(PITCH), sgn * (D / 2 + OV)).addScaledVector(new V3(0, Math.sin(PITCH), -sgn * Math.cos(PITCH)), L / 2).addScaledVector(n, .11); house.add(m); };
    slabFor(1, xc, x1 + OV, -1); slabFor(-1, x0 - OV, x1 + OV, 0);
    // glass, inside and out
    const gx = own('glassX'), gi = own('glassI');
    frontWins.forEach(w => plane(house, gx, w.w, w.h, xc + w.x + w.w / 2, w.y + w.h / 2, zf + .005));
    gWins.forEach(w => plane(house, gx, w.w, w.h, x0 - .005, w.y + w.h / 2, zb + w.x + w.w / 2, -Math.PI / 2));
    rearWins.forEach(w => { const x = x1 - w.x - w.w / 2; if (x < xc) plane(house, gi, w.w, w.h, x, w.y + w.h / 2, zb + T + .03); });
    gWins.forEach(w => plane(house, gi, w.w, w.h, x0 + T + .03, w.y + w.h / 2, zb + w.x + w.w / 2, Math.PI / 2));
    // inside faces of the cut rooms, one material per floor so warm air can rise within each room
    for (let f = 0; f < 2; f++) {
      const yF = F0 + f * FH + (f ? 0 : 0), yC = F0 + (f + 1) * FH - .3, h = yC - yF, lin = [[0, 1 / h, 0], -yF / h];
      const rearT = intWall(xc - x0 - T, h, rearWins.filter(w => x1 - w.x - w.w / 2 < xc && w.f === F0 + f * FH).map(w => ({ ...w, x: (x1 - w.x - w.w) - (x0 + T) })), F0 + f * FH);
      plane(house, own('int', rearT, lin), xc - x0 - T, h, (x0 + T + xc) / 2, yF + h / 2, zb + T + .01);
      const leftT = intWall(D - T, h, gWins.filter(w => w.f === F0 + f * FH).map(w => ({ ...w, x: zf - (zb + w.x + w.w) })), F0 + f * FH);
      plane(house, own('int', leftT, lin), D - T, h, x0 + T + .01, yF + h / 2, (zb + T + zf) / 2, Math.PI / 2);
      plane(house, own('int', intWall(D - 2 * T, h, [], 0), lin), D - 2 * T, h, xc - .01, yF + h / 2, 0, -Math.PI / 2);
      const fl = mapTex(xc - x0 - T, D - T, ({ soft, w, h: hh }) => { soft(0, hh - .05, w, .05, 'rgba(255,0,0,.06)', .6, 7); soft(0, 0, .05, hh, 'rgba(255,0,0,.06)', .6, 7); }); fl._own = true;
      plane(house, own('int', fl, [[0, 0, 0], .4]), xc - x0 - T, D - T, (x0 + T + xc) / 2, yF + .005, (zb + T + zf) / 2, 0, -Math.PI / 2);
    }
    // the systems: radiators under the rear windows, baseboards along the walls, floor registers, the boiler and its flue
    const radM = own('rad', finTex), bbM = own('bb'), regM = own('reg'), boilM = own('boiler'), flueM = own('flue'), headM = own('head'), furnM = own('furn');
    dyn.rad = []; dyn.bb = []; dyn.reg = []; anchors.emit = {};
    rearWins.forEach(w => { const x = x1 - w.x - w.w / 2; if (x >= xc - .2) return; const y0 = w.f;
      const r = boxAt(house, radM, x - .5, y0 + .12, zb + T + .06, x + .5, y0 + .72, zb + T + .2); dyn.rad.push(r);
      const b = boxAt(house, bbM, x - .8, y0 + .06, zb + T + .02, x + .8, y0 + .26, zb + T + .1); dyn.bb.push(b);
      const g = boxAt(house, regM, x - .3, y0 + .006, zb + T + .3, x + .3, y0 + .02, zb + T + .55); dyn.reg.push(g);
      if (w.f === F0) { anchors.emit.rad = new V3(x, y0 + .5, zb + T + .2); anchors.emit.bb = new V3(x, y0 + .2, zb + T + .1); anchors.emit.reg = new V3(x, y0 + .05, zb + T + .45); } });
    [0, 1].forEach(f => { const y0 = F0 + f * FH, b = boxAt(house, bbM, x0 + T + .02, y0 + .06, -2.2, x0 + T + .1, y0 + .26, -.6); dyn.bb.push(b); });
    // utility corner, ground floor: boiler/furnace with a flue into the chimney
    dyn.boiler = boxAt(house, boilM, x0 + T + .15, F0, zb + T + .2, x0 + T + .85, F0 + 1.45, zb + T + .85);
    dyn.flue = boxAt(house, flueM, x0 + T + .4, F0 + 1.45, zb + T + .42, x0 + T + .6, F0 + 1.75, zb + T + .62);
    dyn.flue2 = boxAt(house, flueM, x0 - .02, F0 + 1.55, zb + T + .42, x0 + T + .6, F0 + 1.75, zb + T + .62);
    anchors.boiler = new V3(x0 + T + .5, F0 + 1.1, zb + T + .85);
    // furniture for scale
    boxAt(house, furnM, xc - 2.4, F0, -1.2, xc - .4, F0 + .45, .4); boxAt(house, furnM, xc - .55, F0, -1.2, xc - .3, F0 + .85, .4);
    boxAt(house, furnM, x0 + 1.4, F0 + FH, -2.6, x0 + 3.4, F0 + FH + .5, -.4); boxAt(house, furnM, x0 + 1.4, F0 + FH, -2.75, x0 + 3.4, F0 + FH + 1.05, -2.6);
    // wall-mounted heat pump heads, one per floor (they warm up only with the heat pump on)
    dyn.head = [0, 1].map(f => boxAt(house, headM, x0 + 2.35, F0 + f * FH + 2.05, zb + T + .02, x0 + 3.25, F0 + f * FH + 2.35, zb + T + .24));
    anchors.head = new V3(x0 + 2.8, F0 + 2.2, zb + T + .24);
    // chimney on the left gable: warms toward the top with the flue
    const chimM = own('chim', null, [[0, 1 / (RIDGE + 1.2 - (TOP - 1.5)), 0], -(TOP - 1.5) / (RIDGE + 1.2 - (TOP - 1.5))]);
    boxAt(house, chimM, x0 - .7, 0, .45, x0, RIDGE + 1.2, 1.55); boxAt(house, chimM, x0 - .78, RIDGE + 1.2, .37, x0 + .08, RIDGE + 1.32, 1.63);
    anchors.chim = new V3(x0 - .35, RIDGE + 1.1, 1.55);
    // outdoor units at the front: the old AC (ambient) and the heat pump (colder than the air)
    const ux = xc + 1.6, uz = zf + 1.3;
    dyn.ac = new THREE.Group(); house.add(dyn.ac); boxAt(dyn.ac, own('ac'), ux - .42, 0, uz - .42, ux + .42, .78, uz + .42); boxAt(dyn.ac, own('ac', grilleTex), ux - .3, .79, uz - .3, ux + .3, .8, uz + .3);
    dyn.odu = new THREE.Group(); house.add(dyn.odu); const odm = own('odu', grilleTex), odb = own('odu');
    boxAt(dyn.odu, [odb, odb, odb, odb, odm, odb], ux - .5, .12, uz - .2, ux + .5, .92, uz + .2); boxAt(dyn.odu, own('furn'), ux - .5, 0, uz - .25, ux + .5, .12, uz + .25);
    boxAt(dyn.odu, odb, ux - .2, .5, zf, ux - .12, .58, uz - .2);  // line set to the wall
    anchors.odu = new V3(ux, .9, uz + .2);
    anchors.win = (() => { const w = frontWins.find(q => q.f > 1) || frontWins[0]; return new V3(xc + w.x + w.w / 2, w.y + w.h, zf); })();
    anchors.attic = new V3(x0 + 2.6, TOP + .3, 1.2);
    for (const k in TM) if (TM[k].cur) apply(TM[k]);
    return W;
  }

  /* camera: looks into the cut from the front left */
  let W0 = 1, H0 = 1, houseW = 11.2, camD = null;
  const target = new V3(), lean = { x: 0, y: 0, tx: 0, ty: 0 };
  function size() { const r = box.getBoundingClientRect(); W0 = Math.max(1, r.width); H0 = Math.max(1, r.height); renderer.setSize(W0, H0, false); cam.aspect = W0 / H0; cam.setViewOffset(W0, H0, 22, 0, W0, H0); cam.updateProjectionMatrix(); kick(); }
  // the distance at which every corner of the model (chimney to outdoor unit) fits the frame, perspective included
  const corner = new V3(), fv = new V3(), rv = new V3(), uv2 = new V3();
  function fitDist(yaw, el) {
    fv.set(Math.sin(yaw) * Math.cos(el), Math.sin(el), Math.cos(yaw) * Math.cos(el)); rv.set(Math.cos(yaw), 0, -Math.sin(yaw)); uv2.crossVectors(fv, rv).negate();
    const tv = Math.tan(15 * Math.PI / 180) * .92, th = tv * cam.aspect * .97, hw = houseW / 2; let d = 0;
    for (const x of [-hw - .9, hw + .2]) for (const y of [0, RIDGE + 1.4]) for (const z of [-4, 5.7]) { corner.set(x, y, z).sub(target);
      const depth = corner.dot(fv); d = Math.max(d, depth + Math.abs(corner.dot(rv)) / th, depth + Math.abs(corner.dot(uv2)) / tv); }
    return d;
  }
  function placeCam(dt) {
    const yaw0 = -18 * Math.PI / 180, el0 = 6 * Math.PI / 180, want = fitDist(yaw0, el0);
    camD = camD === null || reduce ? want : camD + (want - camD) * Math.min(1, dt * 4);
    const yaw = yaw0 + lean.x * .05, el = el0 + lean.y * .02;
    target.set(-houseW * .03 - .3, 4.2, .6);
    cam.position.set(Math.sin(yaw) * Math.cos(el), Math.sin(el), Math.cos(yaw) * Math.cos(el)).multiplyScalar(camD).add(target); cam.lookAt(target);
  }
  /* callouts follow their points */
  const tags = [...box.querySelectorAll('.tag')], P = new V3();
  let spots = [];
  function placeTags() {
    tags.forEach((el, i) => { const s = spots[i]; if (!s) { el.style.opacity = 0; return; }
      P.copy(s.p).project(cam); const x = (P.x + 1) / 2 * W0, y = (1 - P.y) / 2 * H0, left = x + el.offsetWidth > W0 - 70;
      el.classList.toggle('l', left); el.style.opacity = P.z < 1 && x > 8 && x < W0 - 8 && y > 30 && y < H0 - 10 ? 1 : 0;
      el.style.transform = `translate(${left ? x - el.offsetWidth + 6 : x - 6}px,${y - 6}px)`;
      el.querySelector('.k').textContent = s.k; el.querySelector('.v').textContent = Math.round(s.t()) + '°F'; });
  }

  let st = null, raf = 0, last = 0, visible = true, dead = false, odu = 0, oduGoal = 0;
  function kick() { if (!raf && !dead) raf = requestAnimationFrame(frame); }
  function frame(now) {
    raf = 0; if (dead || !st) return; const dt = last ? Math.min(.05, (now - last) / 1000) : .016; last = now; let busy = false;
    const kk = reduce ? 1 : 1 - Math.exp(-dt * 2.6);
    for (const n in TM) { const G = TM[n]; if (!G.goal) continue; if (!G.cur) G.cur = { ...G.goal };
      let moved = false; for (const key in G.goal) { const d = G.goal[key] - (G.cur[key] || 0); if (Math.abs(d) > .02) { G.cur[key] = (G.cur[key] || 0) + d * kk; moved = true; } else G.cur[key] = G.goal[key]; }
      apply(G); busy = busy || moved; }
    // the outdoor unit settles onto its pad
    odu += (oduGoal - odu) * (reduce ? 1 : Math.min(1, dt * 5)); if (Math.abs(oduGoal - odu) > .002) busy = true; else odu = oduGoal;
    dyn.odu.visible = odu > .01; dyn.odu.position.y = (1 - odu) * 1.2; dyn.odu.scale.setScalar(.9 + .1 * odu);
    const di = dyn.ins, want = INS[st.ins].depth; di.scale.y += (want - di.scale.y) * (reduce ? 1 : Math.min(1, dt * 4)); di.position.y = TOP + di.scale.y / 2; if (Math.abs(want - di.scale.y) > .002) busy = true;
    lean.x += (lean.tx - lean.x) * .08; lean.y += (lean.ty - lean.y) * .08; if (Math.abs(lean.tx - lean.x) + Math.abs(lean.ty - lean.y) > .002) busy = true;
    const prev = camD; placeCam(dt); if (prev !== null && Math.abs(camD - prev) > .01) busy = true;
    if (visible) { renderer.render(scene, cam); placeTags(); }
    if (busy && visible) kick();
  }
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) kick(); }, { rootMargin: '80px' }); io.observe(box);
  const ro = new ResizeObserver(size); ro.observe(box);
  const fine = matchMedia('(pointer: fine)').matches && !reduce;
  const onMove = e => { if (!fine) return; const r = box.getBoundingClientRect(); lean.tx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - .5) * 2)); lean.ty = Math.max(-1, Math.min(1, -((e.clientY - r.top) / r.height - .5) * 2)); kick(); };
  const onLeave = () => { lean.tx = lean.ty = 0; kick(); };
  box.addEventListener('pointermove', onMove); box.addEventListener('pointerleave', onLeave);
  const cur = n => TM[n] && TM[n].cur ? TM[n].cur.base + (TM[n].cur.k || 0) : 0;

  return {
    set(s) {
      const first = !st; st = s;
      const N = baysFor(s.sqft); if (N !== bays) houseW = makeHouse(N);
      const G = reads(s); for (const n in G) { (TM[n] = TM[n] || { mats: [], cur: null, goal: null }).goal = { base: 0, a: 0, b: 0, c: 0, k: 0, ...G[n] }; if (first || reduce) { TM[n].cur = { ...TM[n].goal }; apply(TM[n]); } }
      const S = SYS[s.sys], on = !s.hp;
      dyn.rad.forEach(m => m.visible = S.emit === 'rad'); dyn.bb.forEach(m => m.visible = S.emit === 'base'); dyn.reg.forEach(m => m.visible = S.emit === 'air');
      dyn.boiler.visible = dyn.flue.visible = dyn.flue2.visible = !!S.flue; dyn.ac.visible = !!S.ac && !s.hp; dyn.head.forEach(m => m.visible = s.hp);
      oduGoal = s.hp ? 1 : 0; if (first || reduce) odu = oduGoal;
      if (first) dyn.ins.scale.y = INS[s.ins].depth;
      const I = INS[s.ins], emitP = S.emit === 'rad' ? anchors.emit.rad : S.emit === 'base' ? anchors.emit.bb : anchors.emit.reg;
      const emitK = { rad: 'Radiator', base: 'Baseboard', air: 'Air register' }[S.emit], emitN = { rad: 'rad', base: 'bb', air: 'reg' }[S.emit];
      spots = [
        { p: anchors.win, k: 'Window', t: () => cur('glassX') },
        s.hp ? { p: anchors.odu, k: 'Outdoor unit', t: () => cur('odu') } : S.flue ? { p: anchors.chim, k: 'Chimney', t: () => TM.chim.cur.base + TM.chim.cur.k * .97 } : { p: anchors.attic, k: 'Attic', t: () => cur('insul') },
        s.hp ? { p: anchors.head, k: 'Rooms', t: () => T_IN } : { p: emitP, k: emitK, t: () => cur(emitN) }
      ];
      $(root, '.tout').textContent = `Thermal view · ${T_OUT}°F outside`;
      if (first) size();
      kick();
    },
    dispose() {
      dead = true; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); box.removeEventListener('pointermove', onMove); box.removeEventListener('pointerleave', onLeave);
      scene.traverse(o => { if (o.geometry) o.geometry.dispose(); });
      for (const n in TM) TM[n].mats.forEach(m => m.dispose()); geos.forEach(g => g.dispose()); texs.forEach(t => t.dispose());
      renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
    }
  };
}

/* ---------- no WebGL: a flat thermal elevation of the same house ---------- */
function flat(box, root) {
  const cv = document.createElement('canvas'); cv.className = 'fallback'; cv.setAttribute('aria-hidden', 'true'); box.prepend(cv);
  const g = cv.getContext('2d'); let st = null;
  const stops = [[0, '#07050d'], [.12, '#1d0b3a'], [.28, '#4a1170'], [.45, '#93206f'], [.6, '#d24438'], [.74, '#f0812a'], [.87, '#fbc44e'], [1, '#fff6d6']];
  const col = T => { const t = tOf(T); for (let i = 1; i < stops.length; i++) if (t <= stops[i][0]) { const [a, ca] = stops[i - 1], [b, cb] = stops[i], k = (t - a) / (b - a), A = parseInt(ca.slice(1), 16), B = parseInt(cb.slice(1), 16); return `rgb(${[16, 8, 0].map(s => Math.round(((A >> s) & 255) * (1 - k) + ((B >> s) & 255) * k)).join(',')})`; } return stops[7][1]; };
  function draw() {
    if (!st) return; const r = box.getBoundingClientRect(), dpr = Math.min(devicePixelRatio, 2), w = r.width, h = r.height;
    cv.width = Math.max(1, w * dpr); cv.height = Math.max(1, h * dpr); g.setTransform(dpr, 0, 0, dpr, 0, 0);
    const G = reads(st), N = baysFor(st.sqft), sc = Math.min(w / (N * 2.8 + 6), h / 14), cx = w / 2, gy = h * .78, W = N * 2.8 * sc;
    g.fillStyle = '#08060d'; g.fillRect(0, 0, w, h); g.fillStyle = col(G.ground.base); g.fillRect(0, gy, w, h - gy);
    g.fillStyle = col(G.ext.base + G.ext.a * .35); g.fillRect(cx - W / 2, gy - 6.05 * sc, W, 6.05 * sc);
    g.fillStyle = col(G.roof.base + G.roof.a * .4); g.beginPath(); g.moveTo(cx - W / 2 - .35 * sc, gy - 6.05 * sc); g.lineTo(cx + W / 2 + .35 * sc, gy - 6.05 * sc); g.lineTo(cx + W / 2, gy - 8.85 * sc); g.lineTo(cx - W / 2, gy - 8.85 * sc); g.fill();
    for (let i = 0; i < N; i++) for (let f = 0; f < 2; f++) { const x = cx - W / 2 + (i * 2.8 + .8) * sc, y = gy - (.45 + f * 2.8 + .95 + 1.5) * sc;
      g.fillStyle = col(G.ext.base + G.ext.a); g.fillRect(x - .1 * sc, y - .1 * sc, 1.4 * sc, 1.7 * sc); g.fillStyle = col(G.glassX.base); g.fillRect(x, y, 1.2 * sc, 1.5 * sc); }
    g.fillStyle = col(G.chim.base + G.chim.k * .8); g.fillRect(cx - W / 2 - .7 * sc, gy - 10 * sc, .7 * sc, 10 * sc);
    if (st.hp) { g.fillStyle = col(G.odu.base); g.fillRect(cx + W / 2 - 2.4 * sc, gy - .9 * sc, 1 * sc, .8 * sc); }
  }
  const ro = new ResizeObserver(draw); ro.observe(box);
  return { set(s) { st = s; draw(); }, dispose() { ro.disconnect(); cv.remove(); } };
}
