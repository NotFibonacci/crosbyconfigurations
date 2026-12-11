// Flagship: Lead dashboard × Ironclad Gym. A front-desk screen in the gym's own black and acid green:
// a control rail on the left, a scoreboard of five numbers, and the signature, a class-capacity heat grid for the week
// that fills as leads book free trials. New leads arrive every few seconds; every number glides to its new value.
import { minuteMax, $, esc, reduceQ, money, kmoney, int, pct, sample, period, weeks, weekLabels, ratio, liveClock, liveButton, tweener, tips, lineChart, hBars, spark, funnel, segmented, chanToggles, feed, FIRST, INIT, pick, pickChan, rng, sizer } from './dash-kit.js';

const LG_gym = /*logo:gym*/'<svg viewBox="0 0 230.8 42" role="img" aria-label="Ironclad Gym"><path d="M3 4H31V20Q31 33 17 40Q3 33 3 20Z" fill="none" stroke="#a6ff3f" stroke-width="2.6" stroke-linejoin="round"/><path d="M17 4V40" stroke="#a6ff3f" stroke-width="1.4"/><path d="M3 4H17V40Q3 33 3 20Z" fill="#a6ff3f" fill-opacity=".22"/><g fill="#a6ff3f"><circle cx="8" cy="9" r="1.6"/><circle cx="26" cy="9" r="1.6"/><circle cx="8" cy="22" r="1.6"/><circle cx="26" cy="22" r="1.6"/></g><path d="M45.1 12.8v15.7q0 .5-.5.5h-2.2q-.6 0-.6-.5v-15.7q0-.5.6-.5h2.2q.5 0 .5.5m9.4 16.2h-2.2q-.5 0-.5-.5v-15.7q0-.5.5-.5h6.2q2 0 3.2 1.1q1.1 1.1 1.1 3.1v2.1q0 2.9-2.3 3.9v.1l2.8 5.8q.2.6-.5.6h-2.1q-.4 0-.7-.1q-.2-.1-.3-.4l-2.6-5.7h-1.7q-.3 0-.3.3v5.4q0 .5-.6.5m.8-8.8h2.6q.8 0 1.2-.4q.4-.3.4-1.1v-2q0-.8-.4-1.2q-.4-.4-1.2-.4h-2.6q-.2 0-.2.3v4.5q0 .3.2.3m18.3 5.9h1.9q.8 0 1.2-.3q.3-.4.3-1.2v-7.9q0-.9-.3-1.2q-.4-.4-1.2-.4h-1.9q-.8 0-1.1.4q-.4.3-.4 1.2v7.9q0 .8.4 1.2q.3.3 1.1.3m2.4 2.9h-2.9q-2 0-3.1-1.1q-1.2-1.1-1.2-3.1v-8.3q0-2 1.2-3.1q1.1-1.1 3.1-1.1h2.9q2.1 0 3.2 1.1q1.1 1.1 1.1 3.1v8.3q0 2-1.1 3.1q-1.1 1.1-3.2 1.1m13.3 0h-2.2q-.5 0-.5-.5v-15.7q0-.5.5-.5h2q.5 0 .7.3l5.2 9.9h.1v-9.7q0-.5.6-.5h2.2q.5 0 .5.5v15.7q0 .5-.5.5h-1.9q-.6 0-.9-.5l-5.2-9.7h-.1v9.7q0 .5-.5.5m22.5 0h-2.9q-2 0-3.1-1.1q-1.2-1.1-1.2-3.1v-8.3q0-2 1.2-3.1q1.1-1.1 3.1-1.1h2.9q2 0 3.1 1.1q1.1 1.1 1.1 3.1v1.2q0 .6-.5.6h-2.2q-.6 0-.6-.6v-1q0-.9-.3-1.2q-.4-.4-1.2-.4h-1.8q-.8 0-1.1.4q-.4.3-.4 1.2v7.9q0 .8.4 1.2q.3.3 1.1.3h1.8q.8 0 1.2-.3q.3-.4.3-1.2v-1.1q0-.5.6-.5h2.2q.5 0 .5.5v1.3q0 2-1.1 3.1q-1.1 1.1-3.1 1.1m19.3 0h-8.5q-.6 0-.6-.5v-15.7q0-.5.6-.5h2.2q.5 0 .5.5v13q0 .3.3.3h5.5q.5 0 .5.6v1.8q0 .5-.5.5m7.4 0h-2.5q-.4 0-.3-.5l4.1-15.7q.2-.5.8-.5h3.5q.6 0 .8.5l4.1 15.7q.1.5-.3.5h-2.5q-.3 0-.4-.1q-.1-.1-.2-.4l-.7-2.9h-5.1l-.7 2.9q-.1.3-.2.4q-.1.1-.4.1m3.9-13.6h-.1l-1.9 7.5h3.9l-1.9-7.5m15.6 10.7h2.8q.9 0 1.2-.3q.4-.4.4-1.2v-7.9q0-.9-.4-1.2q-.3-.4-1.2-.4h-2.8q-.3 0-.3.3v10.5q0 .2.3.2m-3.6 2.4v-15.7q0-.5.5-.5h6.5q2 0 3.1 1.1q1.2 1.1 1.2 3.1v8.3q0 2-1.2 3.1q-1.1 1.1-3.1 1.1h-6.5q-.5 0-.5-.5" fill="#fff"/><path d="M184.6 29h-2.8q-2 0-3.2-1.1q-1.1-1.1-1.1-3.1v-8.3q0-2 1.1-3.1q1.2-1.1 3.2-1.1h2.8q2 0 3.1 1.1q1.1 1.1 1.1 3.1v.8q0 .6-.5.6h-2.2q-.6 0-.6-.6v-.6q0-.9-.3-1.2q-.3-.4-1.2-.4h-1.7q-.8 0-1.1.4q-.4.3-.4 1.2v7.9q0 .8.4 1.2q.3.3 1.1.3h1.7q.9 0 1.2-.3q.3-.4.3-1.2v-1.6q0-.3-.3-.3h-1.5q-.6 0-.6-.6v-1.7q0-.6.6-.6h4.5q.6 0 .6.6v4.4q0 2-1.1 3.1q-1.1 1.1-3.1 1.1m16.6 0h-2.2q-.6 0-.6-.5v-5.6l-4.7-10q-.1-.3 0-.4q.1-.2.4-.2h2.7q.4 0 .6.5l2.6 6.3h.2l2.6-6.3q.1-.5.6-.5h2.7q.3 0 .4.1q.1.2 0 .5l-4.7 10v5.6q0 .5-.6.5m21.5-16.7h3.9q.5 0 .5.5v15.7q0 .5-.5.5h-2.2q-.5 0-.5-.5v-12.4h-.1l-2.7 8.7q-.1.6-.6.6h-2.2q-.5 0-.6-.6l-2.7-8.7h-.1v12.4q0 .3-.1.4q-.2.1-.5.1h-2.1q-.6 0-.6-.5v-15.7q0-.5.6-.5h3.9q.3 0 .4.3l2.8 9.2h.2l2.7-9.2q.1-.3.5-.3" fill="#a6ff3f"/></svg>'/*/logo*/;

/* ---------- sample business (all numbers are samples) ---------- */
// visits/day, lead rate, trial rate, join rate, $ per lead, first-year value of a member, minutes to first reply
const CH = [
  { id: 'gads', name: 'Google Ads', color: '#4f8ff0', v: 40, lr: .055, br: .45, wr: .5, cpl: 24, val: 708, rt: 16 },
  { id: 'web', name: 'Website', color: '#e8702a', v: 30, lr: .045, br: .5, wr: .55, cpl: 9, val: 708, rt: 12 },
  { id: 'tt', name: 'TikTok', color: '#9a85f0', v: 26, lr: .03, br: .35, wr: .35, cpl: 14, val: 708, rt: 26 },
  { id: 'ref', name: 'Referrals', color: '#34a853', v: 6, lr: .35, br: .7, wr: .7, cpl: 6, val: 708, rt: 7 },
  { id: 'ig', name: 'Instagram', color: '#d65aa0', v: 28, lr: .045, br: .4, wr: .45, cpl: 17, val: 708, rt: 20 }
];
const TARGET = 15;  // minutes to first reply
const T = { ink: '#eef5ea', mute: '#8d9a88', grid: '#232b21', surf: '#111411', font: 'Inter, sans-serif' };
const LIME = '#a6ff3f';
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const SLOTS = [['6:00', 'am', 'Strength', 20, 1.05], ['7:15', 'am', 'HIIT', 18, .95], ['9:30', 'am', 'Mobility', 16, .6], ['12:15', 'pm', 'Express', 16, .7], ['5:30', 'pm', 'HIIT', 20, 1.08], ['6:30', 'pm', 'Strength', 20, 1.12], ['7:30', 'pm', 'Boxing', 16, .9]];
const SLOT_H = [6, 7.25, 9.5, 12.25, 17.5, 18.5, 19.5];
// one hue, dark to light: share of the class that is booked
const RAMP = [[.4, '#1b2618', '<40%'], [.6, '#2b4419', '40%'], [.75, '#42701c', '60%'], [.9, '#6fa923', '75%'], [.999, '#8fd630', '90%'], [9, LIME, 'Full']];
const shade = r => RAMP.find(x => r < x[0]);

export const gym = {
  id: 'gym', biz: 'Ironclad Gym', fonts: 'Rajdhani:wght@600;700|Inter:wght@400;500;600;700',
  css: `.w-gym{--bg:#0a0c0a;--s1:#111411;--ln:#232b21;--ink:#eef5ea;--mute:#8d9a88;--lime:${LIME};background:var(--bg);color:var(--ink);font-family:Inter,sans-serif;font-variant-numeric:tabular-nums}
.w-gym .tn{font-variant-numeric:tabular-nums}
.w-gym>.hd{display:flex;align-items:center;gap:22px;padding:16px clamp(18px,2.4vw,30px);border-bottom:1px solid var(--ln)}
.w-gym>.hd .lg{margin-right:auto;line-height:0}.w-gym>.hd .lg svg{height:36px;width:auto;display:block}
.w-gym>.hd nav{display:flex;gap:22px;font:600 13px Rajdhani;letter-spacing:.14em;text-transform:uppercase;color:var(--mute)}
.w-gym .live{display:flex;align-items:center;gap:8px;padding:0 12px;height:34px;border:1px solid var(--ln);border-radius:4px;background:transparent;color:var(--lime);font:700 13px Rajdhani;letter-spacing:.16em;text-transform:uppercase;cursor:pointer}
.w-gym .live i{width:8px;height:8px;border-radius:50%;background:var(--lime);animation:gyP 1.6s ease-in-out infinite}
.w-gym .live[aria-pressed=true]{color:var(--mute)}.w-gym .live[aria-pressed=true] i{background:var(--mute);animation:none}
@keyframes gyP{50%{opacity:.3}}
.w-gym button:focus-visible{outline:2px solid var(--lime);outline-offset:2px}
.w-gym .app{display:grid;grid-template-columns:212px minmax(0,1fr);flex:1 0 auto}
.w-gym .rail{border-right:1px solid var(--ln);padding:22px 18px 60px;display:flex;flex-direction:column;gap:24px}
.w-gym .eb{font:700 11.5px Rajdhani;letter-spacing:.2em;text-transform:uppercase;color:var(--mute)}
.w-gym h4{margin:6px 0 0;font:700 34px/.95 Rajdhani;text-transform:uppercase;letter-spacing:.01em}.w-gym h4 em{font-style:normal;color:var(--lime)}
.w-gym .ttl p{margin:10px 0 0;font-size:12.5px;line-height:1.5;color:var(--mute)}
.w-gym .grp>.eb{display:block;margin-bottom:8px}
.w-gym .seg{display:grid;grid-template-columns:repeat(3,1fr);border:1px solid var(--ln);border-radius:4px;overflow:hidden}
.w-gym .seg button{height:36px;border:0;border-right:1px solid var(--ln);background:transparent;color:var(--ink);font:700 14px Rajdhani;letter-spacing:.08em;cursor:pointer}
.w-gym .seg button:last-child{border-right:0}.w-gym .seg button[aria-pressed=true]{background:var(--lime);color:#0a0c0a}
.w-gym .chs{display:flex;flex-direction:column;gap:2px}
.w-gym .chs button{display:grid;grid-template-columns:12px 1fr auto;align-items:center;gap:10px;height:36px;padding:0 10px;border:0;border-radius:4px;background:transparent;color:var(--ink);font:500 13.5px Inter;text-align:left;cursor:pointer}
.w-gym .chs button:hover{background:#151a14}
.w-gym .chs i{width:12px;height:12px;border-radius:3px}
.w-gym .chs b{font-weight:600;font-size:12.5px;color:var(--mute)}
.w-gym .chs button[aria-pressed=false]{color:#5d6859}.w-gym .chs button[aria-pressed=false] i{background:transparent!important;box-shadow:inset 0 0 0 1.5px #4a5546}.w-gym .chs button[aria-pressed=false] b{color:#4a5546}
.w-gym .fine{margin:auto 0 0;font-size:11.5px;line-height:1.5;color:#6f7b6b}
.w-gym .main{padding:20px clamp(16px,2vw,26px) 56px;display:flex;flex-direction:column;gap:14px;min-width:0}
.w-gym .kpis{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));border:1px solid var(--ln);border-radius:6px;background:var(--s1)}
.w-gym .kpi{padding:14px 16px 12px;border-right:1px solid var(--ln);min-width:0;display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:8px}
.w-gym .kpi:last-child{border-right:0}
.w-gym .kpi .eb{grid-row:1;grid-column:1/3;font-size:11px;letter-spacing:.16em;white-space:nowrap}
.w-gym .kpi b{grid-row:2;grid-column:1;display:block;margin-top:4px;font:600 30px/1.05 Inter;letter-spacing:-.03em;color:#fff;white-space:nowrap}
.w-gym .kpi .sp{grid-row:2;grid-column:2;align-self:end;line-height:0;margin-bottom:6px}.w-gym .kpi b i{font-style:normal;font-size:15px;font-weight:500;letter-spacing:0;color:var(--mute);margin-left:3px}
.w-gym .kpi small{grid-column:1/3;margin-top:5px;font-size:12px;color:var(--mute);white-space:nowrap}
.w-gym .kpi small em{font-style:normal;color:var(--ink);font-weight:600}
.w-gym .r1{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(0,1fr);gap:14px}
.w-gym .r2{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.5fr);gap:14px}
.w-gym .r3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}
.w-gym .card{background:var(--s1);border:1px solid var(--ln);border-radius:6px;padding:15px 16px 14px;min-width:0;position:relative}
.w-gym .card h5{margin:0;font:700 14px Rajdhani;letter-spacing:.16em;text-transform:uppercase;color:var(--ink)}
.w-gym .card .sub{display:block;margin:3px 0 12px;font-size:12px;color:var(--mute)}
.w-gym .cv{width:100%;line-height:0}.w-gym .cv svg{display:block;overflow:visible}
.w-gym .hg{display:grid;grid-template-columns:76px repeat(7,minmax(0,1fr));gap:3px}
.w-gym .hg .dh{font:700 12px Rajdhani;letter-spacing:.14em;text-transform:uppercase;color:var(--mute);text-align:center;padding:0 0 4px}
.w-gym .hg .dh.now{color:var(--lime)}
.w-gym .hg .sl{display:flex;flex-direction:column;justify-content:center;font-size:12px;line-height:1.2;color:var(--ink)}.w-gym .hg .sl small{font-size:11px;color:var(--mute)}
.w-gym .hc{position:relative;height:38px;border-radius:3px;display:flex;align-items:center;justify-content:center;gap:1px;font-size:12.5px;font-weight:600;transition:background-color .5s}
.w-gym .hc small{font-weight:400;font-size:11px;opacity:.75}
.w-gym .hc .tr{position:absolute;left:5px;bottom:4px;display:flex;gap:2px}.w-gym .hc .tr i{width:4px;height:4px;border-radius:50%;background:currentColor}
.w-gym .hc.today{box-shadow:inset 0 0 0 1px rgba(238,245,234,.35)}
.w-gym .hc.past{opacity:.42}
.w-gym .hc.ping{animation:gyPing 1.4s cubic-bezier(.2,.8,.2,1)}
@keyframes gyPing{0%{box-shadow:inset 0 0 0 2px #fff;transform:scale(1.06)}100%{box-shadow:inset 0 0 0 2px rgba(255,255,255,0);transform:scale(1)}}
.w-gym .lgd{display:flex;flex-wrap:wrap;align-items:center;gap:6px 14px;margin-top:12px;font-size:11.5px;color:var(--mute)}
.w-gym .lgd .rp{display:flex;align-items:center;gap:3px}.w-gym .lgd .rp span{display:flex;flex-direction:column;align-items:center;gap:3px}.w-gym .lgd .rp i{width:30px;height:8px;border-radius:2px}
.w-gym .lgd .dot{display:flex;align-items:center;gap:6px}.w-gym .lgd .dot i{width:5px;height:5px;border-radius:50%;background:var(--ink)}
.w-gym .fd{list-style:none;margin:0;padding:0}
.w-gym .fd li{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:2px 10px;padding:9px 0;border-top:1px solid var(--ln)}
.w-gym .fd li:first-child{border-top:0}
.w-gym .fd li.new{animation:gyIn .7s cubic-bezier(.2,.8,.2,1)}
@keyframes gyIn{from{opacity:0;transform:translateY(-8px);background:rgba(166,255,63,.08)}}
.w-gym .fd b{font-size:13.5px;font-weight:600}.w-gym .fd .k{font:700 11.5px Rajdhani;letter-spacing:.14em;text-transform:uppercase;color:var(--lime);text-align:right}
.w-gym .fd .d{font-size:12px;color:var(--mute);display:flex;align-items:center;gap:6px;min-width:0}.w-gym .fd .d i{width:8px;height:8px;border-radius:2px;flex:none}
.w-gym .fd time{font-size:11.5px;color:var(--mute);text-align:right;white-space:nowrap}
.w-gym .tip{position:absolute;left:0;top:0;z-index:20;pointer-events:none;opacity:0;transition:opacity .15s;padding:8px 10px;border-radius:4px;background:#eef5ea;color:#0a0c0a;font:500 12px/1.4 Inter;box-shadow:0 6px 20px rgba(0,0,0,.5);max-width:260px}
.w-gym .tip.on{opacity:1}.w-gym .tip b{display:block;font-size:13px}.w-gym .tip span{display:block;color:#3b4538}
@media(max-width:980px){.w-gym .kpis{grid-template-columns:repeat(3,minmax(0,1fr))}.w-gym .kpi:nth-child(3){border-right:0}.w-gym .kpi:nth-child(n+4){border-top:1px solid var(--ln)}.w-gym .r1,.w-gym .r2{grid-template-columns:1fr}.w-gym .r3{grid-template-columns:1fr 1fr}}
@media(max-width:760px){
 .w-gym>.hd{padding:14px 16px}.w-gym>.hd nav{display:none}.w-gym>.hd .lg svg{height:30px}
 .w-gym .app,.w-gym .rail,.w-gym .main,.w-gym .r1,.w-gym .r2,.w-gym .r3{display:contents}
 .w-gym .app{display:flex;flex-direction:column;gap:12px;padding:16px 14px 20px}
 .w-gym .ttl{order:0}.w-gym h4{font-size:30px}.w-gym .ttl p{display:none}
 .w-gym .kpis{order:1;grid-template-columns:1fr 1fr}.w-gym .kpi{border-right:0;border-top:1px solid var(--ln);padding:12px 12px 10px}.w-gym .kpi:nth-child(-n+2){border-top:0}.w-gym .kpi:nth-child(odd){border-right:1px solid var(--ln)}.w-gym .kpi:last-child{grid-column:1/3;border-right:0}
 .w-gym .kpi b{font-size:26px}
 .w-gym .heat{order:2}.w-gym .grp{order:3}.w-gym .feedc{order:5}.w-gym .r2>*,.w-gym .r3>*{order:6}.w-gym .fine{order:9;margin-top:6px}
 .w-gym .chs{display:grid;grid-template-columns:1fr 1fr;gap:6px}.w-gym .chs button{border:1px solid var(--ln);height:42px}
 .w-gym .seg button{height:42px}
 .w-gym .hg{grid-template-columns:46px repeat(7,minmax(0,1fr));gap:2px}.w-gym .hc{height:34px;font-size:12px}.w-gym .hc small{display:none}.w-gym .hg .sl small{display:none}.w-gym .hg .sl{font-size:10.5px;letter-spacing:-.01em}.w-gym .hg .dh{font-size:11px;letter-spacing:.06em}
 .w-gym .lgd .rp i{width:22px}
}`,
  mount(root, c) {
    const reduce = c.reduce || reduceQ();
    const S = sample({ seed: 8801, chans: CH, dow: [.75, 1.25, 1.15, 1.1, 1, .85, .7], rtFrom: 1.55 });
    const R = rng(4242);
    root.insertAdjacentHTML('beforeend', `<header class="hd" data-hd><span class="lg" data-logo>${LG_gym}</span><nav aria-hidden="true"><span>Members</span><span>Classes</span><span>Front desk</span></nav><button class="live" type="button"><i aria-hidden="true"></i><span>Live</span></button></header>
<div class="app"><aside class="rail"><div class="ttl"><span class="eb">Lead dashboard</span><h4>Every lead, <em>live</em></h4><p>Where members come from, what each one costs, and how fast the front desk answers.</p></div>
<div class="grp"><span class="eb" id="gy-r">Range</span><div class="rg"></div></div><div class="grp"><span class="eb">Channels</span><div class="cg"></div></div>
<p class="fine">Sample business, sample numbers. Your dashboard reads your own ads, forms and booking system.</p></aside>
<div class="main"><section class="kpis" aria-label="Key numbers"></section>
<div class="r1"><section class="card heat" aria-labelledby="gy-h"><h5 id="gy-h">Class capacity · this week</h5><span class="sub">Share of each class that's booked. Dots are free-trial guests from leads.</span><div class="hg" role="grid" aria-label="Class capacity, this week"></div><div class="lgd" aria-hidden="true"></div></section>
<section class="card feedc" aria-labelledby="gy-f"><h5 id="gy-f">Front desk feed</h5><span class="sub">New leads and bookings as they come in</span><ol class="fd" aria-label="Latest leads"></ol></section></div>
<div class="r2"><section class="card"><h5>Funnel</h5><span class="sub fsub"></span><div class="cv c-fun"></div></section><section class="card"><h5>12-week trend</h5><span class="sub">Leads and new members per week</span><div class="cv c-trend"></div></section></div>
<div class="r3"><section class="card"><h5>Cost per lead</h5><span class="sub">By channel · dashed line is the average</span><div class="cv c-cpl"></div></section><section class="card"><h5>First reply time</h5><span class="sub">Average minutes per week · target ${TARGET} min</span><div class="cv c-resp"></div></section><section class="card"><h5>Revenue by source</h5><span class="sub rsub"></span><div class="cv c-rev"></div></section></div>
</div></div>`);

    const range = segmented({ label: 'Date range', options: [['7', '7D'], ['30', '30D'], ['90', '90D']], value: '30' });
    $(root, '.rg').append(range.el); range.el.setAttribute('aria-labelledby', 'gy-r');
    const chans = chanToggles({ label: 'Channels', chans: CH, extra: ch => `<b class="cn-${ch.id}">0</b>` });
    $(root, '.cg').append(chans.el);

    // the scoreboard
    const KP = [['leads', 'Leads', int], ['booked', 'Trials booked', int], ['won', 'New members', int], ['cpl', 'Cost per lead', v => money(v)], ['reply', 'First reply', v => v.toFixed(1), 'min']];
    $(root, '.kpis').innerHTML = KP.map(([k, l]) => `<div class="kpi k-${k}"><span class="eb">${l}</span><b>0</b><span class="sp"></span><small></small></div>`).join('');
    const kEl = Object.fromEntries(KP.map(([k]) => [k, { b: $(root, `.k-${k} b`), sp: $(root, `.k-${k} .sp`), s: $(root, `.k-${k} small`) }]));

    /* ---------- the heat grid: this week's classes ---------- */
    const now = new Date(), today = (now.getDay() + 6) % 7, hour = now.getHours() + now.getMinutes() / 60;
    const cells = [];
    SLOTS.forEach((sl, r) => DAYS.forEach((d, i) => {
      const wk = i < 5 ? 1 : i === 5 ? .78 : .55, fill = Math.min(1, sl[4] * wk * (.6 + R() * .38) + (r >= 4 && i < 4 ? .12 : 0));
      const trials = []; const nt = Math.floor(R() * 3.2 * fill); for (let k = 0; k < nt; k++) trials.push(pickChan(R, CH, CH.map(x => x.id)).id);
      cells.push({ r, i, cap: sl[3], booked: Math.max(trials.length, Math.round(sl[3] * fill)), trials, past: i < today || (i === today && SLOT_H[r] < hour) });
    }));
    const hg = $(root, '.hg');
    hg.innerHTML = '<span></span>' + DAYS.map((d, i) => `<span class="dh${i === today ? ' now' : ''}" role="columnheader">${d}</span>`).join('') +
      SLOTS.map((sl, r) => `<span class="sl" role="rowheader">${sl[0]}${sl[1]}<small>${sl[2]}</small></span>` + DAYS.map((d, i) => `<div class="hc" role="gridcell" data-c="${r * 7 + i}"></div>`).join('')).join('');
    const cEls = [...hg.querySelectorAll('.hc')];
    function drawCell(k) {
      const cl = cells[k], el = cEls[k], on = chans.get(), tr = cl.trials.filter(t => on.includes(t)).length, rr = cl.booked / cl.cap, sh = shade(rr), dark = rr >= .75;
      el.style.background = sh[1]; el.style.color = dark ? '#0a0c0a' : T.ink;
      el.classList.toggle('today', cl.i === today); el.classList.toggle('past', cl.past);
      el.innerHTML = `${cl.booked}<small>/${cl.cap}</small><span class="tr">${'<i></i>'.repeat(tr)}</span>`;
      const sl = SLOTS[cl.r];
      el.dataset.tip = `${cl.booked} of ${cl.cap} booked|${DAYS[cl.i]} ${sl[0]} ${sl[1]} · ${sl[2]}|${tr} free-trial guest${tr === 1 ? '' : 's'} from selected channels`;
      el.setAttribute('aria-label', `${DAYS[cl.i]} ${sl[0]} ${sl[1]} ${sl[2]}: ${cl.booked} of ${cl.cap} booked, ${tr} trial guests`);
    }
    const drawGrid = () => cEls.forEach((_, k) => drawCell(k));
    $(root, '.lgd').innerHTML = `<span class="rp">${RAMP.map(x => `<span><i style="background:${x[1]}"></i>${x[2]}</span>`).join('')}</span><span class="dot"><i></i>Trial guest</span>`;

    /* ---------- the feed ---------- */
    const KIND = { lead: 'New lead', trial: 'Trial booked', join: 'Joined' };
    const fd = feed($(root, '.fd'), { max: 5, reduce, row: it => `<b>${esc(it.name)}</b><span class="k">${KIND[it.kind]}</span><span class="d"><i style="background:${it.ch.color}"></i>${esc(it.ch.name)} · ${esc(it.det)}</span><time data-t="${it.t}"></time>` });
    const person = () => pick(R, FIRST) + ' ' + pick(R, INIT) + '.';
    const slotName = cl => `${DAYS[cl.i]} ${SLOTS[cl.r][0]} ${SLOTS[cl.r][1]} ${SLOTS[cl.r][2]}`;
    const DET = { lead: ['Asked about prices', 'Wants a class schedule', 'Asked about personal training', 'Downloaded the class pass'], join: ['Monthly plan', '12-month plan', 'Class pack, 20 visits'] };
    [190, 171, 152, 140, 126, 113, 98, 86, 77, 63, 54, 47, 39, 31, 22, 14, 9, 5, 2].forEach(m => { const ch = pickChan(R, CH, CH.map(x => x.id)), kind = m % 3 === 0 ? 'join' : m % 2 ? 'trial' : 'lead', cl = pick(R, cells);
      fd.push({ t: Date.now() - m * 6e4, name: person(), ch, kind, det: kind === 'trial' ? slotName(cl) : pick(R, DET[kind]) }, true); });

    /* ---------- the numbers ---------- */
    const XS = weekLabels(S);
    function model() {
      const n = +range.get(), ids = chans.get(), { cur, prev } = period(S, ids, n), W = weeks(S, ids);
      const k = { leads: cur.leads, booked: cur.booked, won: cur.won, cpl: ratio(cur.spend, cur.leads), reply: ratio(cur.resp, cur.leads) };
      const p = { leads: prev.leads, booked: prev.booked, won: prev.won, cpl: ratio(prev.spend, prev.leads), reply: ratio(prev.resp, prev.leads) };
      const sp = { leads: W.map(w => w.leads), booked: W.map(w => w.booked), won: W.map(w => w.won), cpl: W.map(w => ratio(w.spend, w.leads)), reply: W.map(w => ratio(w.resp, w.leads)) };
      const per = CH.map(ch => { const s = period(S, [ch.id], n).cur; return { id: ch.id, on: ids.includes(ch.id) ? 1 : 0, leads: s.leads, cpl: ratio(s.spend, s.leads), rev: s.rev }; });
      return { n, k, p, sp, per, fun: [cur.visits, cur.leads, cur.booked, cur.won], wl: W.map(w => w.leads), ww: W.map(w => w.won), wr: W.map(w => ratio(w.resp, w.leads)) };
    }
    const cv = cls => $(root, '.c-' + cls), wOf = el => Math.max(120, Math.floor(el.clientWidth));
    const delta = (k, v, pv, n) => {
      if (!(pv > 0)) return '';
      if (k === 'reply') { const d = v - pv; return `<em>${d <= 0 ? '▼' : '▲'} ${Math.abs(d).toFixed(1)} min</em> ${d <= 0 ? 'faster' : 'slower'}`; }
      if (k === 'cpl') { const d = v - pv; if (Math.abs(d) < .5) return `<em>Flat</em> vs prior ${n}d`; return `<em>${d <= 0 ? '▼' : '▲'} ${money(Math.abs(d))}</em> vs prior ${n}d`; }
      const d = (v - pv) / pv; return `<em>${d >= 0 ? '▲' : '▼'} ${Math.abs(d * 100).toFixed(0)}%</em> vs prior ${n}d`;
    };
    function render(v, to) {
      const n = to.n;
      KP.forEach(([k, , f, u]) => { const e = kEl[k]; e.b.innerHTML = f(v.k[k]) + (u ? `<i>${u}</i>` : ''); e.s.innerHTML = delta(k, to.k[k], to.p[k], n); });
      CH.forEach((ch, i) => { const b = $(root, '.cn-' + ch.id); if (b) b.textContent = int(v.per[i].leads); });
      const on = CH.map((ch, i) => [ch, v.per[i]]).filter(([, p], i) => to.per[i].on);
      const steps = [{ label: 'Site visits', v: v.fun[0] }, { label: 'Leads', v: v.fun[1] }, { label: 'Trials booked', v: v.fun[2] }, { label: 'Joined', v: v.fun[3] }];
      cv('fun').innerHTML = funnel({ w: wOf(cv('fun')), steps, color: LIME, T, mode: 'center', labelW: 100, title: 'Funnel: ' + steps.map(s => s.label + ' ' + int(s.v)).join(', ') });
      const band = [Math.max(0, 12 - Math.ceil(n / 7)), 11];
      cv('trend').innerHTML = lineChart({ w: wOf(cv('trend')), h: 196, xs: XS, band, T, endW: 92, title: 'Leads and new members per week, last 12 weeks',
        series: [{ name: 'Leads', vals: v.wl, color: LIME, area: true, ends: true }, { name: 'New members', vals: v.ww, color: '#c9d3c5', ends: true }] });
      const blended = ratio(on.reduce((a, [, p]) => a + p.cpl * p.leads, 0), on.reduce((a, [, p]) => a + p.leads, 0));
      cv('cpl').innerHTML = hBars({ w: wOf(cv('cpl')), T, rows: on.map(([ch, p]) => ({ label: ch.name, v: p.cpl, color: ch.color, tip: `${money(p.cpl)} per lead|${ch.name}|${int(p.leads)} leads` })), fmt: v => money(v), ref: { v: blended, label: 'Avg ' + money(blended) }, title: 'Cost per lead by channel' });
      cv('resp').innerHTML = lineChart({ w: wOf(cv('resp')), h: 168, xs: XS, T, band, fmt: x => x.toFixed(1) + ' min', yfmt: x => Math.round(x) + 'm', ref: { v: TARGET, label: `Target ${TARGET} min` }, max: minuteMax(v.wr, TARGET), title: 'Average minutes to first reply, per week',
        series: [{ name: 'avg reply', vals: v.wr, color: LIME }] });
      cv('rev').innerHTML = hBars({ w: wOf(cv('rev')), T, rows: on.map(([ch, p]) => ({ label: ch.name, v: p.rev, color: ch.color, tip: `${kmoney(p.rev)}|${ch.name}|first-year value of new members` })).sort((a, b) => b.v - a.v), fmt: kmoney, title: 'Revenue by source' });
      $(root, '.fsub').textContent = `Last ${n} days · each step's rate under its name`;
      $(root, '.rsub').textContent = `First-year member value · last ${n} days`;
    }
    function sparks(to) { KP.forEach(([k]) => { kEl[k].sp.innerHTML = spark({ w: 56, h: 22, vals: to.sp[k], T, color: '#5d6859', accent: LIME }); }); }
    const tw = tweener(render, reduce);
    const update = instant => { const m = model(); tw.set(m, instant); sparks(m); };
    range.on(() => update()); chans.on(() => { update(); drawGrid(); fd.filter(it => chans.get().includes(it.ch.id)); });
    fd.filter(it => chans.get().includes(it.ch.id));
    drawGrid(); update(true);
    const ro = sizer([$(root, '.main')], () => tw.redraw());
    const tp = tips(root);

    /* ---------- live: a lead every few seconds; some book a trial, a few join ---------- */
    const D = id => S.D[id][S.last];
    function step() {
      const ch = pickChan(R, CH, CH.map(x => x.id)), d = D(ch.id), x = R();
      d.visits += 12 + Math.floor(R() * 14); d.leads++; d.spend += ch.cpl * (.8 + R() * .4); d.resp += ch.rt * (.6 + R() * .8);
      let kind = 'lead', det = pick(R, DET.lead);
      if (x < .45) {
        const open = cells.filter(cl => !cl.past && cl.booked < cl.cap);
        if (open.length) { const cl = pick(R, open); cl.booked++; cl.trials.push(ch.id); d.booked++; kind = 'trial'; det = slotName(cl);
          const k = cells.indexOf(cl); drawCell(k); if (!reduce && chans.get().includes(ch.id)) { const el = cEls[k]; el.classList.remove('ping'); void el.offsetWidth; el.classList.add('ping'); } }
      } else if (x > .84) { d.booked++; d.won++; d.rev += ch.val; kind = 'join'; det = pick(R, DET.join); }
      fd.push({ t: Date.now(), name: person(), ch, kind, det }, !chans.get().includes(ch.id));
      update();
    }
    const clock = liveClock(root, { step, delay: () => 2600 + R() * 1800 });
    liveButton($(root, '.live'), clock);
    const ageT = setInterval(() => fd.ages(), 30000);
    return { destroy() { clock.destroy(); tw.stop(); tp.destroy(); ro.disconnect(); clearInterval(ageT); } };
  }
};
