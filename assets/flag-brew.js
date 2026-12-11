// Flagship: Landing page × Dockside Brewing. A sweating tallboy on a wet bar top by the harbor at dusk.
// Click (or wait a beat) and it cracks open and pours into the pint glass; the beer switcher repaints the can, the page and the pour.
import { hasGL, clamp, damp, ease, makeTex, rnd, studioEnv, normalFromHeight, disposeAll } from './landing-kit.js';
const $ = (r, s) => r.querySelector(s);

const LG_brew = /*logo:brew*/'<svg viewBox="0 0 190 44" role="img" aria-label="Dockside Brewing Co."><circle cx="19" cy="22" r="19" fill="currentColor"/><path d="M10 16.2Q10 10.6 19 10.6Q28 10.6 28 16.2V17.6H10ZM13.6 17.6H24.4L23.4 20.4V28.4H14.6V20.4ZM10.4 28.4H27.6V30.6H10.4Z" fill="var(--lg-bg,#0f1b24)"/><path d="M8 34Q11 32 14 34T20 34T26 34T32 33" fill="none" stroke="var(--lg-bg,#0f1b24)" stroke-width="1.6" stroke-linecap="round"/><path d="M44.6 27L44.6 22.1L46.1 22.1L46.1 8.6L44.6 8.6L44.6 3.7L56.8 3.7Q61.8 3.7 64.7 6.4Q67.7 9.2 67.7 15.3L67.7 15.3Q67.7 21.5 64.7 24.3Q61.8 27 56.8 27L56.8 27L44.6 27ZM54.5 22.1L56.2 22.1Q57.3 22.1 57.8 21.5Q58.3 21 58.3 19.9L58.3 19.9L58.3 10.8Q58.3 8.6 56.2 8.6L56.2 8.6L54.5 8.6L54.5 22.1ZM77.6 27.4Q73.3 27.4 70.9 25.2Q68.5 22.9 68.5 18.7L68.5 18.7Q68.5 14.4 70.9 12.1Q73.3 9.9 77.6 9.9L77.6 9.9Q81.9 9.9 84.3 12.2Q86.7 14.4 86.7 18.7L86.7 18.7Q86.7 22.9 84.3 25.2Q81.9 27.4 77.6 27.4L77.6 27.4ZM77.6 22.1Q78.5 22.1 78.9 21.6Q79.3 21.1 79.3 20.2L79.3 20.2L79.3 17.2Q79.3 16.2 78.9 15.7Q78.5 15.2 77.6 15.2L77.6 15.2Q76.7 15.2 76.3 15.7Q75.9 16.2 75.9 17.2L75.9 17.2L75.9 20.2Q75.9 21.1 76.3 21.6Q76.7 22.1 77.6 22.1L77.6 22.1ZM96.6 27.4Q92.3 27.4 89.9 25.2Q87.5 22.9 87.5 18.7L87.5 18.7Q87.5 14.4 89.9 12.1Q92.3 9.9 96.6 9.9L96.6 9.9Q98.6 9.9 100.5 10.5Q102.4 11.0 103.5 11.8L103.5 11.8L103.5 17.7L98.3 17.7L98.3 17.2Q98.3 16.2 97.9 15.7Q97.5 15.2 96.6 15.2L96.6 15.2Q94.8 15.2 94.8 17.2L94.8 17.2L94.8 19.7Q94.8 22.1 97.5 22.1L97.5 22.1Q100.0 22.1 103.3 21.5L103.3 21.5L103.3 26.3Q102.3 26.7 100.4 27.1Q98.6 27.4 96.6 27.4L96.6 27.4ZM119.7 18.1L122.6 22.1L123.9 22.1L123.9 27L116.5 27L113.4 21.2L112.7 21.2L112.7 27L104.5 27L104.5 22.1L105.8 22.1L105.8 8.6L104.5 8.6L104.5 3.7L112.7 3.7L112.7 15.8L113.4 15.8L117.1 10.3L123.5 10.3L123.5 15.2L122.2 15.2L119.7 18.1ZM132.1 27.4Q128.3 27.4 124.8 26.2L124.8 26.2L124.8 21.8L129.7 21.8L129.7 22.1Q129.7 23.5 131.5 23.5L131.5 23.5Q133.1 23.5 133.1 22.4L133.1 22.4Q133.1 21.8 132.7 21.5Q132.2 21.2 131.0 21L131.0 21L129.5 20.7Q124.8 19.9 124.8 15.4L124.8 15.4Q124.8 12.8 126.8 11.3Q128.8 9.9 132.1 9.9L132.1 9.9Q135.9 9.9 138.5 11.2L138.5 11.2L138.5 15.3L133.9 15.3L133.9 15.0Q133.9 14.4 133.5 14.1Q133.1 13.8 132.3 13.8L132.3 13.8Q130.8 13.8 130.8 14.8L130.8 14.8Q130.8 15.3 131.2 15.5Q131.7 15.8 132.8 16.1L132.8 16.1L134.5 16.4Q137.2 16.9 138.3 18.3Q139.4 19.6 139.4 21.8L139.4 21.8Q139.4 24.5 137.5 26.0Q135.6 27.4 132.1 27.4L132.1 27.4ZM148.0 8.7L141.8 8.7L141.8 3.7L148.0 3.7L148.0 8.7ZM149.9 27L140.4 27L140.4 22.1L141.7 22.1L141.7 15.2L140.4 15.2L140.4 10.3L148.6 10.3L148.6 22.1L149.9 22.1L149.9 27ZM156.7 27.4Q153.6 27.4 152.1 25.1Q150.5 22.9 150.5 18.7L150.5 18.7Q150.5 14.5 152.1 12.2Q153.6 9.9 156.7 9.9L156.7 9.9Q158.2 9.9 159.4 10.7Q160.6 11.4 161.3 12.4L161.3 12.4L161.3 8.6L159.6 8.6L159.6 3.7L168.2 3.7L168.2 22.1L169.6 22.1L169.6 27L161.3 27L161.3 25.0Q160.6 25.9 159.4 26.7Q158.2 27.4 156.7 27.4L156.7 27.4ZM159.6 22.1Q160.5 22.1 160.9 21.6Q161.3 21.1 161.3 20.2L161.3 20.2L161.3 17.2Q161.3 16.2 160.9 15.7Q160.5 15.2 159.6 15.2L159.6 15.2Q158.7 15.2 158.3 15.7Q157.9 16.2 157.9 17.2L157.9 17.2L157.9 20.2Q157.9 21.1 158.3 21.6Q158.7 22.1 159.6 22.1L159.6 22.1ZM179.5 27.4Q175.2 27.4 172.8 25.2Q170.4 22.9 170.4 18.7L170.4 18.7Q170.4 14.4 172.8 12.1Q175.2 9.9 179.5 9.9L179.5 9.9Q183.7 9.9 185.6 12.1Q187.4 14.3 187.4 17.6L187.4 17.6L187.4 19.7L177.7 19.7L177.7 19.9Q177.7 21.0 178.4 21.6Q179.0 22.1 180.6 22.1L180.6 22.1Q182.4 22.1 184.0 21.8Q185.7 21.5 186.9 21.1L186.9 21.1L186.9 25.9Q185.9 26.5 183.8 27.0Q181.8 27.4 179.5 27.4L179.5 27.4ZM177.7 16.4L181.2 16.4L181.2 16.1Q181.2 15.1 180.8 14.6Q180.3 14.2 179.5 14.2L179.5 14.2Q178.6 14.2 178.1 14.6Q177.7 15.1 177.7 16.1L177.7 16.1L177.7 16.4Z" fill="currentColor"/><path d="M47.6 40L45.8 40L45.8 34.2L47.6 34.2Q48.5 34.2 49.0 34.7Q49.5 35.1 49.5 35.8L49.5 35.8Q49.5 36.2 49.3 36.5Q49.1 36.8 48.7 36.9L48.7 36.9L48.7 37.1Q49.1 37.2 49.4 37.6Q49.6 37.9 49.6 38.4L49.6 38.4Q49.6 39.1 49.1 39.6Q48.6 40 47.6 40L47.6 40ZM46.7 37.5L46.7 39.1L47.6 39.1Q48.1 39.1 48.4 38.9Q48.7 38.7 48.7 38.3L48.7 38.3Q48.7 37.9 48.4 37.7Q48.1 37.5 47.6 37.5L47.6 37.5L46.7 37.5ZM46.7 35.1L46.7 36.7L47.6 36.7Q48.1 36.7 48.4 36.5Q48.6 36.3 48.6 35.9L48.6 35.9Q48.6 35.5 48.4 35.3Q48.1 35.1 47.6 35.1L47.6 35.1L46.7 35.1ZM52.9 40L51.9 40L51.9 34.2L54.0 34.2Q54.5 34.2 55.0 34.4Q55.4 34.7 55.6 35.0Q55.8 35.4 55.8 35.9L55.8 35.9Q55.8 36.4 55.6 36.8Q55.4 37.2 55.0 37.4L55.0 37.4Q54.7 37.5 54.5 37.5L54.5 37.5L56.0 40L54.9 40L53.5 37.6L52.9 37.6L52.9 40ZM52.9 35.1L52.9 36.8L54.0 36.8Q54.4 36.8 54.6 36.5Q54.9 36.3 54.9 35.9Q54.9 35.6 54.6 35.3Q54.4 35.1 54.0 35.1L54.0 35.1L52.9 35.1ZM61.8 40L58.3 40L58.3 34.2L61.8 34.2L61.8 35.1L59.3 35.1L59.3 36.7L61.5 36.7L61.5 37.5L59.3 37.5L59.3 39.1L61.8 39.1L61.8 40ZM63.7 34.2L64.6 34.2L65.0 37.6L65.1 39.3L65.2 39.3L65.5 35.6L66.7 35.6L67.1 39.3L67.2 39.3L67.3 37.6L67.7 34.2L68.5 34.2L67.8 40L66.5 40L66.2 36.3L66.1 36.3L65.7 40L64.4 40L63.7 34.2ZM74.2 40L70.4 40L70.4 39.1L71.8 39.1L71.8 35.1L70.4 35.1L70.4 34.2L74.2 34.2L74.2 35.1L72.8 35.1L72.8 39.1L74.2 39.1L74.2 40ZM77.4 40L76.5 40L76.5 34.2L78.1 34.2L79.5 39.4L79.6 39.4L79.6 37.5L79.6 34.2L80.4 34.2L80.4 40L78.9 40L77.4 34.9L77.3 34.9L77.4 36.7L77.4 40ZM84.5 40.1L84.5 40.1Q83.6 40.1 83.1 39.3Q82.6 38.6 82.6 37.1L82.6 37.1Q82.6 35.6 83.2 34.9Q83.7 34.1 84.8 34.1L84.8 34.1Q85.4 34.1 85.8 34.4Q86.2 34.6 86.5 35.0Q86.7 35.5 86.8 36.1L86.8 36.1L85.9 36.1Q85.8 35.6 85.5 35.3Q85.2 35.0 84.8 35.0L84.8 35.0Q84.2 35.0 83.9 35.5Q83.6 36.0 83.6 37.1L83.6 37.1Q83.6 38.2 83.9 38.8Q84.2 39.3 84.8 39.3L84.8 39.3Q85.1 39.3 85.3 39.1Q85.6 38.9 85.7 38.6Q85.8 38.3 85.8 37.9L85.8 37.9L84.7 37.9L84.7 37.1L86.6 37.1L86.6 40L85.8 40L85.8 39.5L85.6 39.5Q85.5 39.8 85.2 40.0Q84.9 40.1 84.5 40.1ZM97.2 40.1L97.2 40.1Q96.1 40.1 95.6 39.4Q95.1 38.6 95.1 37.1L95.1 37.1Q95.1 35.6 95.6 34.9Q96.2 34.1 97.2 34.1L97.2 34.1Q97.8 34.1 98.3 34.4Q98.7 34.6 98.9 35.1Q99.2 35.6 99.2 36.3L99.2 36.3L98.4 36.3Q98.3 35.6 98.0 35.3Q97.7 35.0 97.2 35.0L97.2 35.0Q96.6 35.0 96.3 35.5Q96.0 36.0 96.0 37.1L96.0 37.1Q96.0 38.2 96.3 38.7Q96.6 39.2 97.2 39.2L97.2 39.2Q97.6 39.2 97.9 38.9Q98.1 38.6 98.2 38.1L98.2 38.1L99.1 38.1Q99.1 38.7 98.8 39.2Q98.6 39.6 98.2 39.9Q97.7 40.1 97.2 40.1ZM103.2 40.1L103.2 40.1Q102.2 40.1 101.6 39.4Q101.1 38.6 101.1 37.1L101.1 37.1Q101.1 35.6 101.6 34.9Q102.2 34.1 103.2 34.1L103.2 34.1Q104.3 34.1 104.9 34.9Q105.4 35.6 105.4 37.1L105.4 37.1Q105.4 38.6 104.9 39.4Q104.3 40.1 103.2 40.1ZM103.2 39.2L103.2 39.2Q103.9 39.2 104.2 38.7Q104.5 38.2 104.5 37.1L104.5 37.1Q104.5 36.0 104.2 35.5Q103.9 35.0 103.2 35.0L103.2 35.0Q102.6 35.0 102.3 35.5Q102.0 36.0 102.0 37.1L102.0 37.1Q102.0 38.2 102.3 38.7Q102.6 39.2 103.2 39.2ZM109.4 40.1L109.4 40.1Q109.1 40.1 108.9 39.9Q108.7 39.7 108.7 39.3L108.7 39.3Q108.7 38.9 108.9 38.7Q109.1 38.6 109.4 38.6L109.4 38.6Q109.8 38.6 110.0 38.7Q110.2 38.9 110.2 39.3L110.2 39.3Q110.2 39.7 110.0 39.9Q109.8 40.1 109.4 40.1Z" fill="currentColor"/><path d="M118 37.3H187.4" stroke="currentColor" stroke-width="1.4"/></svg>'/*/logo*/;

const BEER = {
  ipa: { short: 'Low Tide', name: 'Low Tide IPA', style: 'Hazy IPA', abv: '6.8%', ibu: '55', hops: 'Citra · Mosaic', note: 'Mango, pine and a little salt air. Soft, hazy and dangerously easy on a warm evening.',
    t: { bg: '#0e1a22', ink: '#f1e7d3', acc: '#f0a73a', acc2: '#4fa3a5', line: 'rgba(241,231,211,.16)', card: '#13232d', on: '#0e1a22' }, liquid: 0xe9a23a, foam: 0xf5ead2, can: ['LOW', 'TIDE', 'HAZY IPA'] },
  stout: { short: 'Fog Horn', name: 'Fog Horn Stout', style: 'Oatmeal stout', abv: '7.2%', ibu: '35', hops: 'Fuggle · EKG', note: 'Coffee, cocoa and a whisper of smoke. Silky oats and a tan head that sticks around.',
    t: { bg: '#14100e', ink: '#eee0c8', acc: '#cf9f68', acc2: '#8d6c52', line: 'rgba(238,224,200,.15)', card: '#1d1714', on: '#14100e' }, liquid: 0x1c0f09, foam: 0xd2ad82, can: ['FOG', 'HORN', 'OATMEAL STOUT'] },
  lager: { short: 'Deckhand', name: 'Deckhand Lager', style: 'Harbor lager', abv: '4.6%', ibu: '18', hops: 'Saaz · Hallertau', note: 'Crisp malt, lemon peel and a clean, snappy finish. The one you order after a long shift.',
    t: { bg: '#e9e2d3', ink: '#14212c', acc: '#c4392a', acc2: '#2c5a78', line: 'rgba(20,33,44,.16)', card: '#f2ece0', on: '#f6f1e6' }, liquid: 0xeec04c, foam: 0xfbf7ee, can: ['DECK', 'HAND', 'HARBOR LAGER'] }
};
const HL = { launch: ['Launch', b => `${b.short} is on&nbsp;tap.`], story: ['Story', () => 'Brewed fifty steps from the water.'], urgency: ['Urgency', () => 'One batch. Gone by the next&nbsp;tide.'] };
const OF = {
  party: ['Release party', 'Your first pour is on us when you RSVP.'],
  pint: ['$2 off a pint', '$2 off your first pint, all week long.'],
  pack: ['4-packs to go', 'Fresh 4-packs to go, while they last.']
};
// sample conversion model: visitors who tap "Find us on tap". The original page is launch + release party + the IPA (5.8%)
const BASE = 5.2, LIFT = { hl: { launch: 0, story: -.4, urgency: .9 }, of: { party: 0, pint: 1.1, pack: .5 }, beer: { ipa: .6, stout: -.3, lager: 0 } };
const fallbackCan = b => `<svg class="fb" viewBox="0 0 160 300" aria-hidden="true"><rect x="20" y="20" width="120" height="260" rx="18" fill="${b.t.acc2}"/><rect x="20" y="20" width="120" height="260" rx="18" fill="url(#bw-sh)"/><rect x="34" y="8" width="92" height="20" rx="6" fill="#b9b6b0"/><text x="80" y="128" text-anchor="middle" font-family="Alfa Slab One,serif" font-size="30" fill="${b.t.ink}">${b.can[0]}</text><text x="80" y="160" text-anchor="middle" font-family="Alfa Slab One,serif" font-size="30" fill="${b.t.ink}">${b.can[1]}</text><path d="M20 220q30-14 60 0t60 0v40H20z" fill="${b.t.acc}"/><defs><linearGradient id="bw-sh" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset=".35" stop-color="#fff" stop-opacity=".3"/><stop offset=".6" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".35"/></linearGradient></defs></svg>`;

export const brew = {
  id: 'brew', biz: 'Dockside Brewing', fonts: 'Alfa Slab One|Martian Mono:wght@400;500;700|Familjen Grotesk:wght@400;500;700',
  css: `.w-brew{container-type:inline-size;--bg:#0e1a22;--ink:#f1e7d3;--acc:#f0a73a;--acc2:#4fa3a5;--line:rgba(241,231,211,.16);--card:#13232d;--on:#0e1a22;background:var(--bg);color:var(--ink);font-family:'Familjen Grotesk',sans-serif;font-size:15.5px;line-height:1.5;transition:background-color .6s,color .6s}
.w-brew .mono{font-family:'Martian Mono',monospace}
.w-brew>.hd{position:relative;z-index:3;display:flex;align-items:center;gap:clamp(14px,2.4vw,34px);padding:16px clamp(18px,3vw,44px);border-bottom:1px solid var(--line)}
.w-brew>.hd .lg{margin-right:auto;line-height:0;color:var(--acc);--lg-bg:var(--bg);transition:color .6s}.w-brew>.hd .lg svg{display:block;height:42px;width:auto}
.w-brew>.hd nav{display:flex;gap:clamp(14px,2vw,28px);font:500 11.5px 'Martian Mono';letter-spacing:.06em;text-transform:uppercase;white-space:nowrap}
.w-brew .btn{display:inline-flex;align-items:center;justify-content:center;gap:10px;min-height:50px;padding:0 22px;border:2px solid var(--acc);background:var(--acc);color:var(--on);font:700 12px 'Martian Mono';letter-spacing:.06em;text-transform:uppercase;cursor:pointer;transition:background-color .3s,color .3s,border-color .3s,transform .2s}
.w-brew .btn:hover{transform:translateY(-1px)}
.w-brew .btn.gh{background:transparent;color:var(--ink);border-color:var(--ink)}
.w-brew>.hd .btn{min-height:42px;padding:0 16px;font-size:11px}
.w-brew .hero{display:grid;grid-template-columns:minmax(0,1.18fr) minmax(0,1fr);border-bottom:1px solid var(--line)}
.w-brew .can{position:relative;min-width:0;display:flex;flex-direction:column;border-right:1px solid var(--line)}
.w-brew .can .cv{position:relative;flex:1;min-height:clamp(440px,64vh,640px);overflow:hidden;background:#0b141b}
.w-brew .can canvas.b3d{position:absolute;inset:0;width:100%;height:100%;cursor:pointer;touch-action:pan-y;transition:opacity .25s}
.w-brew .can .fb{position:absolute;left:50%;top:50%;height:78%;width:auto;transform:translate(-50%,-50%)}
.w-brew .pour{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px clamp(14px,2vw,24px);border-top:1px solid var(--line)}
.w-brew .pour small{font:500 10.5px/1.5 'Martian Mono';letter-spacing:.05em;text-transform:uppercase;opacity:.8}
.w-brew .pour .btn{min-height:44px;padding:0 16px;font-size:11px}
.w-brew .spec{min-width:0;display:flex;flex-direction:column;justify-content:center;padding:clamp(24px,3vw,44px) clamp(20px,3vw,44px)}
.w-brew .eb{display:flex;flex-wrap:wrap;justify-content:space-between;gap:4px 10px;margin:0 0 16px;font:500 10.5px 'Martian Mono';letter-spacing:.08em;text-transform:uppercase;color:var(--acc);transition:color .6s}
.w-brew .beer .ctl-l{display:none}
.w-brew .beer .opts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0;border:2px solid var(--ink)}
.w-brew .beer .opts button{display:flex;flex-direction:column;align-items:flex-start;gap:2px;min-height:64px;padding:10px 12px;border:0;border-left:2px solid var(--ink);background:transparent;color:var(--ink);font:400 20px/1 'Alfa Slab One';text-align:left;cursor:pointer;transition:background-color .3s,color .3s}
.w-brew .beer .opts button:first-child{border-left:0}
.w-brew .beer .opts button small{font:500 10px/1.3 'Martian Mono';letter-spacing:.02em;opacity:.75}.w-brew .beer .opts button small i{font-style:normal}
.w-brew .beer .opts button[aria-pressed=true]{background:var(--ink);color:var(--bg)}
.w-brew h4{font:400 clamp(40px,4.3vw,70px)/.98 'Alfa Slab One',serif;letter-spacing:-.01em;margin:26px 0 14px;text-wrap:balance;transition:opacity .3s}
.w-brew .tn{margin:0 0 20px;max-width:30em;opacity:.86}
.w-brew .specs{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));margin:0 0 22px;border-top:1px solid var(--line);border-bottom:1px solid var(--line)}
.w-brew .specs div{padding:12px 10px 11px 0;min-width:0}
.w-brew .specs div+div{padding-left:12px;border-left:1px solid var(--line)}
.w-brew .specs dt{font:500 9.5px 'Martian Mono';letter-spacing:.1em;text-transform:uppercase;opacity:.65;margin-bottom:4px}
.w-brew .specs dd{margin:0;font:700 14px/1.25 'Martian Mono'}
.w-brew .acts{display:flex;flex-wrap:wrap;gap:10px}
.w-brew .ofl{margin:12px 0 0;font:500 11px/1.5 'Martian Mono';letter-spacing:.02em;color:var(--acc);transition:color .6s}
.w-brew .bench{display:grid;grid-template-columns:auto auto auto minmax(220px,1fr);align-items:center;gap:16px 22px;padding:18px clamp(18px,3vw,44px);background:var(--card);border-bottom:1px solid var(--line);transition:background-color .6s}
.w-brew .bench>b{font:700 10.5px/1.5 'Martian Mono';letter-spacing:.1em;text-transform:uppercase;color:var(--acc)}
.w-brew .bench>b span{display:block;font-weight:400;opacity:.7;color:var(--ink)}
.w-brew .bench .ctl{margin:0;min-width:0}
.w-brew .bench .ctl-l{display:block;margin-bottom:7px;font:500 10px 'Martian Mono';letter-spacing:.1em;text-transform:uppercase;opacity:.7}
.w-brew .bench .opts{display:flex;flex-wrap:wrap;gap:6px}
.w-brew .bench .opts button{min-height:38px;padding:0 10px;border:1px solid var(--line);border-color:color-mix(in srgb,var(--ink) 35%,transparent);background:transparent;color:var(--ink);font:500 11px 'Martian Mono';cursor:pointer}
.w-brew .bench .opts button[aria-pressed=true]{background:var(--acc);border-color:var(--acc);color:var(--on)}
.w-brew .meter{min-width:0}
.w-brew .meter b{display:block;margin-top:4px;font:400 40px/1 'Alfa Slab One';color:var(--acc);transition:color .6s}
.w-brew .meter small{font:500 10px/1.4 'Martian Mono';letter-spacing:.04em;text-transform:uppercase;opacity:.8}
.w-brew .meter .bar{position:relative;height:8px;margin:8px 0 6px;background:repeating-linear-gradient(90deg,var(--line) 0 2px,transparent 2px 10%)}
.w-brew .meter .bar i{position:absolute;left:0;top:0;bottom:0;background:var(--acc);transition:width .8s cubic-bezier(.2,.8,.2,1),background-color .6s}
.w-brew .meter .bar em{position:absolute;top:-4px;bottom:-4px;width:2px;background:var(--ink)}
.w-brew .meter .dl{display:block;opacity:.7;text-transform:none;letter-spacing:0}
.w-brew .sec{padding:clamp(44px,6vw,96px) clamp(18px,3vw,44px);border-bottom:1px solid var(--line)}
.w-brew .kick{display:block;margin:0 0 14px;font:500 10.5px 'Martian Mono';letter-spacing:.1em;text-transform:uppercase;color:var(--acc);transition:color .6s}
.w-brew h5{font:400 clamp(36px,4.4vw,68px)/1 'Alfa Slab One';margin:0 0 18px;letter-spacing:-.01em;text-wrap:balance}
.w-brew .party{position:relative;display:grid;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr);gap:0;border:2px solid var(--ink);overflow:hidden}
.w-brew .party .pl{position:relative;padding:clamp(24px,3vw,44px);border-right:2px dashed var(--ink)}
.w-brew .party .pl::before,.w-brew .party .pl::after{content:"";position:absolute;right:-14px;width:24px;height:24px;border-radius:50%;background:var(--bg);border:2px solid var(--ink);transition:background-color .6s}
.w-brew .party .pl::before{top:-14px}.w-brew .party .pl::after{bottom:-14px}
.w-brew .party .pl h5{font-size:clamp(40px,4.8vw,78px);line-height:.94;margin-bottom:16px}
.w-brew .party .pl p{margin:0;max-width:28em;opacity:.86}
.w-brew .party .pr{padding:clamp(22px,3vw,40px);display:flex;flex-direction:column;gap:16px}
.w-brew .party ul{list-style:none;margin:0;padding:0;font:500 12.5px/1.5 'Martian Mono'}
.w-brew .party li{display:flex;gap:14px;padding:9px 0;border-bottom:1px solid var(--line)}
.w-brew .party li span{flex:none;width:5.5em;opacity:.65}
.w-brew .party .hot{padding:12px 14px;background:var(--acc);color:var(--on);font:700 12px/1.45 'Martian Mono';transition:background-color .6s,color .6s}
.w-brew .party .btn{align-self:flex-start}
.w-brew .tap{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(24px,5vw,80px);align-items:start}
.w-brew .tap p{margin:0 0 14px;max-width:30em;opacity:.86}
.w-brew .hrs{width:100%;border-collapse:collapse;font:500 13px 'Martian Mono'}
.w-brew .hrs th,.w-brew .hrs td{padding:13px 0;border-bottom:1px solid var(--line);text-align:left;font-weight:500}
.w-brew .hrs th{font-size:11px;letter-spacing:.08em;text-transform:uppercase;opacity:.7;width:40%}
.w-brew .hrs td{text-align:right}
.w-brew .find{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:24px clamp(24px,5vw,80px);align-items:end;background:var(--acc);color:var(--on);border-bottom:0;transition:background-color .6s,color .6s}
.w-brew .find h5{font-size:clamp(48px,6.4vw,108px);line-height:.9;margin:0}
.w-brew .find .kick{color:var(--on);opacity:.8}
.w-brew .find form{display:flex;flex-wrap:wrap;gap:10px}
.w-brew .find label{flex-basis:100%;font:500 10.5px 'Martian Mono';letter-spacing:.08em;text-transform:uppercase}
.w-brew .find input{flex:1 1 140px;min-width:0;min-height:50px;padding:0 14px;border:2px solid var(--on);background:transparent;color:var(--on);font:500 15px 'Martian Mono'}
.w-brew .find input::placeholder{color:var(--on);opacity:.55}
.w-brew .find .btn{background:var(--on);border-color:var(--on);color:var(--acc)}
.w-brew .find .res{flex-basis:100%;margin:4px 0 0;min-height:1.5em;font:500 12px/1.5 'Martian Mono'}
.w-brew .ft{display:flex;flex-wrap:wrap;align-items:center;gap:12px 28px;padding:24px clamp(18px,3vw,44px) 28px;font:500 11px 'Martian Mono';letter-spacing:.04em;text-transform:uppercase;opacity:.75}
.w-brew .ft span:last-child{margin-right:clamp(0px,14vw,210px)}
.w-brew .vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
@container (max-width:1100px){.w-brew .bench{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.w-brew .bench>b{grid-column:1/-1}.w-brew .specs{grid-template-columns:1fr 1fr}.w-brew .specs div:nth-child(3){padding-left:0;border-left:0}.w-brew .specs div:nth-child(n+3){border-top:1px solid var(--line)}}
@container (max-width:900px){
 .w-brew .hero{grid-template-columns:1fr}
 .w-brew .can{border-right:0;border-bottom:1px solid var(--line)}
 .w-brew .can .cv{flex:none;height:clamp(380px,70vw,520px);min-height:0}
 .w-brew .party,.w-brew .tap,.w-brew .find{grid-template-columns:1fr}
 .w-brew .party .pl{border-right:0;border-bottom:2px dashed var(--ink)}
 .w-brew .party .pl::before{top:auto;bottom:-14px;left:-14px;right:auto}.w-brew .party .pl::after{right:-14px}
}
@container (max-width:600px){
 .w-brew{font-size:15px}
 .w-brew>.hd{padding:12px 16px}
 .w-brew>.hd nav,.w-brew>.hd .btn{display:none}
 .w-brew>.hd .lg svg{height:36px}
 .w-brew .can .cv{height:390px}
 .w-brew .pour{padding:10px 14px}
 .w-brew .spec{padding:22px 16px 26px}
 .w-brew .beer .opts button{min-height:60px;padding:8px 9px;font-size:17px}
 .w-brew .beer .opts button small{font-size:9.5px}.w-brew .beer .opts button small i{display:none}
 .w-brew .eb span+span{display:none}
 .w-brew h4{font-size:40px;margin-top:22px}
 .w-brew .bench{grid-template-columns:1fr;padding:18px 16px}
 .w-brew .bench .opts button{min-height:40px}
 .w-brew .sec{padding:44px 16px}
 .w-brew .party .pl,.w-brew .party .pr{padding:20px 16px}
 .w-brew .party li span{width:4.8em}
 .w-brew .hrs th,.w-brew .hrs td{font-size:12px}
 .w-brew .ft span:last-child{margin:0}
}`,
  mount(root, c) {
    root.insertAdjacentHTML('beforeend', `<header class="hd" data-hd><span class="lg" data-logo>${LG_brew}</span><nav aria-hidden="true"><span>Beers</span><span>Taproom</span><span>Events</span></nav><button type="button" class="btn gh tapgo">Find us on tap</button></header>
<div class="in">
 <section class="hero">
  <div class="can"><div class="cv"></div><div class="pour"><small class="cap">Tap the can to crack one open</small><button type="button" class="btn gh again">Crack &amp; pour</button></div></div>
  <div class="spec">
   <p class="eb"><span>Seasonal release</span><span>Small batch · 16 oz cans</span></p>
   <div class="pick"></div>
   <h4 class="hl"></h4>
   <p class="tn"></p>
   <dl class="specs mono"><div><dt>ABV</dt><dd class="s-abv"></dd></div><div><dt>IBU</dt><dd class="s-ibu"></dd></div><div><dt>Style</dt><dd class="s-sty"></dd></div><div><dt>Hops</dt><dd class="s-hop"></dd></div></dl>
   <div class="acts"><button type="button" class="btn tapgo">Find us on tap</button><button type="button" class="btn gh rsvp">RSVP to the party</button></div>
   <p class="ofl"></p>
  </div>
 </section>
 <section class="bench"><b>Owner view<span>A/B test · sample</span></b><div class="ctrls" style="display:contents"></div>
  <div class="meter"><small>Sample: visitors who tap "Find us on tap"</small><b class="mval">0%</b><div class="bar"><i></i><em></em></div><small class="dl"></small></div></section>
 <section class="sec">
  <div class="party">
   <div class="pl"><span class="kick">Release party</span><h5 class="pn"></h5><p>Saturday afternoon at the taproom. First pours at two, live music on the deck from four, and a food truck parked by the water all day.</p></div>
   <div class="pr"><ul><li><span>When</span>Saturday, 2 pm till late</li><li><span>Where</span>The taproom on the pier</li><li><span>Music</span>Live on the deck from 4</li><li><span>Food</span>Food truck all day</li></ul><p class="hot"></p><button type="button" class="btn rsvp">RSVP, it's free</button></div>
  </div>
 </section>
 <section class="sec tap">
  <div><span class="kick">The taproom</span><h5>Pull up a stool by the water.</h5><p>Sixteen taps, a deck over the harbor and a window into the brewhouse. Dogs welcome outside, kids welcome until eight.</p><p>Everything on tap is brewed fifty steps from where you're sitting.</p></div>
  <table class="hrs"><caption class="vh">Taproom hours</caption><tbody><tr><th scope="row">Mon – Tue</th><td>Closed for brewing</td></tr><tr><th scope="row">Wed – Thu</th><td>3 pm – 10 pm</td></tr><tr><th scope="row">Friday</th><td>Noon – 11 pm</td></tr><tr><th scope="row">Saturday</th><td>Noon – 11 pm</td></tr><tr><th scope="row">Sunday</th><td>Noon – 8 pm</td></tr></tbody></table>
 </section>
 <section class="sec find">
  <div><span class="kick">Bars and bottle shops</span><h5>Find us on tap.</h5></div>
  <form class="ff" novalidate><label for="bw-zip">Your ZIP code</label><input id="bw-zip" inputmode="numeric" maxlength="5" placeholder="e.g. 04101" autocomplete="postal-code"><button type="submit" class="btn">Find a pour</button><p class="res" role="status"></p></form>
 </section>
 <footer class="ft"><span>Dockside Brewing Co.</span><span>Beers · Taproom · Events</span><span>Drink fresh. Drink local.</span></footer>
</div><span class="vh live" role="status"></span>`);

    const beer = c.chips({ label: 'Pick your beer', options: Object.entries(BEER).map(([k, b]) => [k, k === 'ipa' ? 'IPA' : k[0].toUpperCase() + k.slice(1), `${b.short}<i> · ${b.abv}</i>`]), value: 'ipa', cls: 'beer' });
    $(root, '.pick').append(beer.el);
    const hl = c.chips({ label: 'Headline', options: Object.entries(HL).map(([k, v]) => [k, v[0]]), value: 'launch' });
    const of = c.chips({ label: 'Offer', options: Object.entries(OF).map(([k, v]) => [k, v[0]]), value: 'party' });
    $(root, '.ctrls').append(hl.el, of.el);
    $(root, '.meter .bar em').style.left = ((BASE + LIFT.beer.ipa) / 10 * 100) + '%';

    let scene = null, dead = false;
    function render() {
      const B = BEER[beer.get()];
      for (const k in B.t) root.style.setProperty('--' + k, B.t[k]);
      const h4 = $(root, '.hl'), txt = HL[hl.get()][1](B);
      if (h4.innerHTML !== txt) { if (!c.reduce && h4.innerHTML) { h4.style.opacity = 0; setTimeout(() => { h4.innerHTML = txt; h4.style.opacity = 1; }, 220); } else h4.innerHTML = txt; }
      $(root, '.tn').textContent = B.note; $(root, '.s-abv').textContent = B.abv; $(root, '.s-ibu').textContent = B.ibu; $(root, '.s-sty').textContent = B.style; $(root, '.s-hop').textContent = B.hops;
      $(root, '.pn').textContent = B.name + ' drops this weekend.';
      $(root, '.ofl').textContent = OF[of.get()][1]; $(root, '.hot').textContent = OF[of.get()][1];
      const v = BASE + LIFT.hl[hl.get()] + LIFT.of[of.get()] + LIFT.beer[beer.get()], d = v - BASE - LIFT.beer.ipa;
      c.tween($(root, '.mval'), v, x => x.toFixed(1) + '%'); $(root, '.meter .bar i').style.width = (v / 10 * 100) + '%';
      $(root, '.dl').textContent = Math.abs(d) < .05 ? 'The original page. Sample numbers, not a forecast.' : `${d > 0 ? '+' : '−'}${Math.abs(d).toFixed(1)} pts vs. the original page. Sample numbers.`;
      if (scene) scene.beer(beer.get()); else { const fb = $(root, '.can .fb'); if (fb) fb.outerHTML = fallbackCan(B); }
    }
    beer.on(render); hl.on(render); of.on(render);
    root.querySelectorAll('.tapgo,.rsvp').forEach(b => b.addEventListener('click', () => c.tryIt('Landing page')));
    $(root, '.ff').addEventListener('submit', e => { e.preventDefault(); const z = $(root, '#bw-zip').value.replace(/\D/g, '').slice(0, 5); const B = BEER[beer.get()];
      $(root, '.res').textContent = z.length === 5 ? `Sample result: 14 bars and bottle shops pour ${B.name} within 10 miles of ${z}.` : 'Enter a five-digit ZIP code to see a sample result.'; c.tryIt('Landing page'); });

    // the pour: the button, a tap on the can, or once on its own when the visitor first sees it
    const btn = $(root, '.again'), cap = $(root, '.cap'), live = $(root, '.live');
    const ui = {
      state(s) { if (s === 'idle') { btn.textContent = 'Crack & pour'; btn.disabled = false; cap.textContent = 'Tap the can to crack one open'; }
        else if (s === 'pouring') { btn.textContent = 'Pouring…'; btn.disabled = true; cap.textContent = 'Fresh off the line'; live.textContent = `Pouring a ${BEER[beer.get()].name}.`; }
        else { btn.textContent = 'Pour another'; btn.disabled = false; cap.textContent = BEER[beer.get()].name + ', poured'; } }
    };
    btn.addEventListener('click', () => scene && scene.pour());
    const host = $(root, '.can .cv');
    const noGL = () => { host.insertAdjacentHTML('beforeend', fallbackCan(BEER[beer.get()])); $(root, '.pour').style.display = 'none'; };
    if (!hasGL()) noGL(); else import('/vendor/three.module.min.js').then(THREE => {
      if (dead) return;
      try { scene = build(THREE, host, c, ui, beer.get()); }
      catch (e) { scene = null; noGL(); return; }
    }).catch(() => noGL());
    render();
    return { destroy() { dead = true; scene && scene.dispose(); scene = null; } };
  }
};

/* ---------- the 3D bar top ---------- */
function build(THREE, host, c, ui, first) {
  const V3 = THREE.Vector3, reduce = c.reduce, R = rnd(5), texs = [];
  const canvas = document.createElement('canvas'); canvas.className = 'b3d'; canvas.setAttribute('aria-hidden', 'true');
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });  // throws without WebGL
  host.prepend(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75)); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0b141b);
  scene.environment = studioEnv(THREE, renderer, [{ p: [-5, 4, 4], s: [4, 3], i: 5, c: 0xffcf98 }, { p: [5, 3, -4], s: [2, 6], i: 3.5, c: 0x9cc0ff }, { p: [-2.5, 2, 6], s: [.7, 6], i: 7, c: 0xfff0dc }, { p: [3.5, 2, 5], s: [.5, 5], i: 4 }, { p: [0, 7, 1], s: [8, 1.4], i: 2, c: 0xffe2bd }, { p: [6, 1.5, 3], s: [2, 3], i: 1.6, c: 0xffd8a8 }], 0x14110f);
  scene.environmentIntensity = .9;
  const cam = new THREE.PerspectiveCamera(30, 1, .1, 80);

  // the harbor at dusk behind the bar: painted, then thrown out of focus
  const harbor = makeTex(THREE, 1024, 512, (g, w, h) => {
    const sky = g.createLinearGradient(0, 0, 0, h * .6); sky.addColorStop(0, '#0a1420'); sky.addColorStop(.45, '#1a2c40'); sky.addColorStop(.8, '#5d4a4c'); sky.addColorStop(1, '#b8744c'); g.fillStyle = sky; g.fillRect(0, 0, w, h * .6);
    g.fillStyle = '#0a1117'; g.beginPath(); g.moveTo(0, h * .6); for (let x = 0; x <= w; x += 24) g.lineTo(x, h * (.56 - .03 * Math.sin(x / 90) - .02 * Math.sin(x / 31))); g.lineTo(w, h * .6); g.fill();
    const sea = g.createLinearGradient(0, h * .6, 0, h); sea.addColorStop(0, '#16222c'); sea.addColorStop(1, '#070d12'); g.fillStyle = sea; g.fillRect(0, h * .6, w, h * .4);
    for (let i = 0; i < 90; i++) { const y = h * (.61 + R() * .37), x = R() * w; g.fillStyle = `rgba(${R() > .6 ? '255,190,120' : '196,122,74'},${.08 + R() * .2})`; g.fillRect(x, y, 8 + R() * 60, 1.5); }
    for (let i = 0; i < 26; i++) { const x = R() * w, y = h * (.52 + R() * .06); g.fillStyle = `rgba(255,${190 + R() * 50},${120 + R() * 60},.85)`; g.fillRect(x, y, 2, 2); }
    // masts and a pier: thin dark verticals
    g.fillStyle = '#081016'; for (let i = 0; i < 9; i++) { const x = w * (.55 + R() * .4); g.fillRect(x, h * (.32 + R() * .12), 2, h * .3); } g.fillRect(0, h * .585, w * .42, 8);
    g.globalCompositeOperation = 'lighter';
    // string lights along two sagging wires: big soft bokeh
    for (const [y0, sag, n] of [[.2, .09, 9], [.3, .06, 7]]) for (let i = 0; i <= n; i++) { const t = i / n, x = t * w, y = h * (y0 + sag * Math.sin(t * Math.PI)); const r = 16 + R() * 10, gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,214,150,.9)'); gr.addColorStop(.55, 'rgba(255,184,110,.45)'); gr.addColorStop(1, 'rgba(255,170,90,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
    g.globalCompositeOperation = 'source-over';
    const cp = document.createElement('canvas'); cp.width = w; cp.height = h; const cg = cp.getContext('2d'); cg.filter = 'blur(6px)'; cg.drawImage(g.canvas, 0, 0); g.clearRect(0, 0, w, h); g.drawImage(cp, 0, 0);
  }, texs);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(16, 8), new THREE.MeshBasicMaterial({ map: harbor, toneMapped: false })); back.position.set(0, 1.4, -7); scene.add(back);

  // wet bar top: planks running left to right, darker where it's wet, glossy in the puddles
  const wet = Array.from({ length: 20 }, () => [R(), R(), 30 + R() * 120]);
  const planks = (g, w, h, rough) => {
    const ph = h / 7;
    for (let p = 0; p < 7; p++) { const y = p * ph, tone = R();
      if (rough) { g.fillStyle = 'rgb(150,150,150)'; g.fillRect(0, y, w, ph); }
      else { g.fillStyle = `rgb(${74 + tone * 22},${54 + tone * 14},${40 + tone * 10})`; g.fillRect(0, y, w, ph);
        for (let i = 0; i < 70; i++) { const yy = y + R() * ph, a = R() * .16; g.strokeStyle = `rgba(${R() > .5 ? '40,24,12' : '160,118,80'},${a})`; g.lineWidth = .6 + R() * 1.8; g.beginPath(); g.moveTo(0, yy); for (let x = 0; x <= w; x += 32) g.lineTo(x, yy + Math.sin(x / (80 + R() * 40) + i) * 2.4); g.stroke(); }
        if (R() > .5) { const kx = R() * w, ky = y + ph * (.3 + R() * .4); g.strokeStyle = 'rgba(40,22,10,.35)'; for (let r = 4; r < 22; r += 4) { g.beginPath(); g.ellipse(kx, ky, r * 2.2, r * .6, 0, 0, 7); g.stroke(); } } }
      g.fillStyle = rough ? 'rgb(235,235,235)' : 'rgba(18,10,4,.9)'; g.fillRect(0, y, w, 4); }
    for (const [x, y, r] of wet) { const gr = g.createRadialGradient(x * w, y * h, 0, x * w, y * h, r); if (rough) { gr.addColorStop(0, 'rgba(20,20,20,.95)'); gr.addColorStop(.7, 'rgba(40,40,40,.6)'); gr.addColorStop(1, 'rgba(150,150,150,0)'); } else { gr.addColorStop(0, 'rgba(20,10,4,.45)'); gr.addColorStop(1, 'rgba(20,10,4,0)'); } g.fillStyle = gr; g.beginPath(); g.ellipse(x * w, y * h, r * 1.6, r, 0, 0, 7); g.fill(); }
  };
  const woodMap = makeTex(THREE, 1024, 1024, (g, w, h) => planks(g, w, h, false), texs);
  const woodRough = makeTex(THREE, 512, 512, (g, w, h) => planks(g, w, h, true), texs); woodRough.colorSpace = THREE.NoColorSpace;
  [woodMap, woodRough].forEach(t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1.6, 1); });
  const bar = new THREE.Mesh(new THREE.PlaneGeometry(16, 9), new THREE.MeshStandardMaterial({ map: woodMap, roughnessMap: woodRough, roughness: 1, bumpMap: woodMap, bumpScale: .8, envMapIntensity: 1.1 }));
  bar.rotation.x = -Math.PI / 2; bar.position.z = -.5; bar.receiveShadow = true; scene.add(bar);

  // condensation: a height field of droplets and a few runs, turned into a normal map; droplets are glossy, the frost between them isn't
  const dropH = document.createElement('canvas'); dropH.width = dropH.height = 512;
  { const g = dropH.getContext('2d'); g.fillStyle = '#000'; g.fillRect(0, 0, 512, 512);
    const dot = (x, y, r, sy = 1) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(.6, 'rgba(200,200,200,.8)'); gr.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = gr; g.beginPath(); g.ellipse(x, y, r, r * sy, 0, 0, 7); g.fill(); };
    for (let i = 0; i < 2600; i++) dot(R() * 512, R() * 512, .8 + R() * 1.6);
    for (let i = 0; i < 420; i++) dot(R() * 512, R() * 512, 2 + R() * 4.5, 1 + R() * .3);
    for (let i = 0; i < 7; i++) { const x = R() * 512; let y = R() * 300; for (let k = 0; k < 40; k++) { dot(x + Math.sin(k * .4) * 1.5, y, 2.4 - k * .03, 1.6); y += 4; } dot(x, y + 4, 5, 1.3); } }
  const nrm = new THREE.CanvasTexture(normalFromHeight(dropH, 3.2)); nrm.wrapS = nrm.wrapT = THREE.RepeatWrapping; nrm.repeat.set(2.6, 1.7); texs.push(nrm);
  const rgh = makeTex(THREE, 512, 512, (g, w, h) => { g.fillStyle = 'rgb(140,140,140)'; g.fillRect(0, 0, w, h); g.globalCompositeOperation = 'difference'; g.drawImage(dropH, 0, 0); g.globalCompositeOperation = 'source-over'; g.fillStyle = 'rgba(0,0,0,.25)'; g.fillRect(0, 0, w, h); }, texs);
  rgh.colorSpace = THREE.NoColorSpace; rgh.wrapS = rgh.wrapT = THREE.RepeatWrapping; rgh.repeat.copy(nrm.repeat);

  // can art per beer, painted in the brand's fonts. u = 0.5 faces the camera
  const CW = 1536, CH = 988;
  const art = makeTex(THREE, CW, CH, () => {}, texs);
  const track = (g, px) => { if ('letterSpacing' in g) g.letterSpacing = px + 'px'; };
  function paintCan(key) {
    const B = BEER[key], g = art.image.getContext('2d'), w = CW, h = CH, cx = w / 2, R2 = rnd(3);
    const waves = (y, amp, col, per = 128, ph = 0) => { g.fillStyle = col; g.beginPath(); g.moveTo(0, h); for (let x = 0; x <= w; x += 8) g.lineTo(x, y + Math.sin(x / per * Math.PI * 2 + ph) * amp); g.lineTo(w, h); g.fill(); };
    if (key === 'ipa') { g.fillStyle = '#17535b'; g.fillRect(0, 0, w, h); g.fillStyle = '#f0a73a'; g.beginPath(); g.arc(cx, h * .64, 200, 0, 7); g.fill();
      waves(h * .63, 12, '#f4e6c8', 128); waves(h * .69, 12, '#2e8a8c', 128, 1); waves(h * .75, 11, '#f0a73a', 128, 2); waves(h * .82, 10, '#0f3c44', 128, 3); waves(h * .9, 9, '#f4e6c8', 128, 4); }
    else if (key === 'stout') { g.fillStyle = '#1b1c22'; g.fillRect(0, 0, w, h); g.fillStyle = 'rgba(233,220,195,.1)'; g.beginPath(); g.moveTo(cx + 240, h * .6); g.lineTo(-200, h * .2); g.lineTo(-200, h * .95); g.closePath(); g.fill();
      for (let i = 0; i < 5; i++) { g.fillStyle = `rgba(233,220,195,${.04 + i * .015})`; g.fillRect(0, h * (.62 + i * .07), w, h * .05); } g.fillStyle = '#e9dcc3'; g.fillRect(cx + 222, h * .5, 36, h * .2); g.fillStyle = '#cf9f68'; g.fillRect(cx + 216, h * .47, 48, 34); }
    else { g.fillStyle = '#efe8d8'; g.fillRect(0, 0, w, h); [['#1d3a52', .8, 34], ['#c4392a', .86, 34], ['#1d3a52', .92, 34]].forEach(([col, y, t]) => { g.fillStyle = col; g.fillRect(0, h * y, w, t); });
      const fl = ['#c4392a', '#1d3a52', '#efe8d8', '#d9a33a']; for (let i = 0; i < 26; i++) { const x = i * (w / 26) + 10, y = 150; g.fillStyle = fl[i % 4]; g.fillRect(x, y, 44, 44); g.fillStyle = fl[(i + 1) % 4]; g.beginPath(); g.moveTo(x, y); g.lineTo(x + 44, y + 44); g.lineTo(x, y + 44); g.fill(); g.strokeStyle = '#1d3a52'; g.lineWidth = 2; g.strokeRect(x, y, 44, 44); } }
    const ink = key === 'lager' ? '#1d3a52' : key === 'stout' ? '#e9dcc3' : '#f4e6c8', acc = key === 'lager' ? '#c4392a' : key === 'stout' ? '#cf9f68' : '#f0a73a';
    g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.fillStyle = ink; track(g, 6); g.font = '500 24px "Martian Mono", monospace'; g.fillText('DOCKSIDE BREWING CO.', cx, key === 'lager' ? 110 : 96); track(g, 0);
    g.font = '400 150px "Alfa Slab One", serif'; g.fillText(B.can[0], cx, 350); g.fillText(B.can[1], cx, 500);
    g.fillStyle = key === 'ipa' ? '#f0a73a' : acc; track(g, 5); g.font = '700 34px "Martian Mono", monospace'; g.fillText(B.can[2], cx, 570); track(g, 0);
    g.fillStyle = key === 'ipa' ? '#0f3c44' : ink; track(g, 3); g.font = '500 24px "Martian Mono", monospace'; g.fillText(`${B.abv} ABV · 16 FL OZ`, cx, h - 34); track(g, 0);
    // the back of the can: small print, never quite in view but there when it turns
    g.save(); g.fillStyle = ink; g.globalAlpha = .8; g.font = '500 20px "Martian Mono", monospace'; g.textAlign = 'center'; ['BREWED FIFTY STEPS', 'FROM THE WATER.', 'DRINK FRESH,', 'KEEP COLD.'].forEach((t, i) => g.fillText(t, w * .06, 300 + i * 30)); g.restore();
    art.needsUpdate = true;
  }

  const P = o => new THREE.MeshPhysicalMaterial(o), M = o => new THREE.MeshStandardMaterial(o);
  const alu = M({ color: 0xcfd2d6, metalness: 1, roughness: .28, normalMap: nrm, normalScale: new THREE.Vector2(.5, .5) });
  const body = P({ map: art, normalMap: nrm, normalScale: new THREE.Vector2(.85, .85), roughnessMap: rgh, roughness: 1, metalness: .5, clearcoat: .25, clearcoatRoughness: .4 });
  const v2 = a => a.map(([x, y]) => new THREE.Vector2(x, y));
  // the can: origin at the center of its foot
  const can = new THREE.Group(); scene.add(can);
  const shell = new THREE.Group(); can.add(shell);
  const cyl = new THREE.Mesh(new THREE.CylinderGeometry(.33, .33, 1.33, 96, 1, true, Math.PI, Math.PI * 2), body); cyl.position.y = .735; shell.add(cyl);
  const foot = new THREE.Mesh(new THREE.LatheGeometry(v2([[0, .03], [.2, .006], [.25, 0], [.27, .006], [.3, .03], [.33, .072]]), 64), alu); shell.add(foot);
  const top = new THREE.Mesh(new THREE.LatheGeometry(v2([[.33, 1.398], [.326, 1.44], [.302, 1.49], [.288, 1.525], [.292, 1.546], [.284, 1.554], [.272, 1.549], [.267, 1.534], [0, 1.534]]), 96), alu); shell.add(top);
  [cyl, foot, top].forEach(m => { m.castShadow = true; m.receiveShadow = true; });
  const LID = 1.535;
  // the opening (shown once cracked) sits on the +x side, toward the glass; the tab pivots on the rivet at the center
  const hole = new THREE.Shape(); hole.moveTo(.06, -.07); hole.quadraticCurveTo(.2, -.09, .22, 0); hole.quadraticCurveTo(.2, .09, .06, .07); hole.quadraticCurveTo(.045, 0, .06, -.07);
  const opening = new THREE.Mesh(new THREE.ShapeGeometry(hole, 12), M({ color: 0x0c0c0d, roughness: .6 })); opening.rotation.x = -Math.PI / 2; opening.position.y = LID + .002; opening.visible = false; can.add(opening);
  const tabS = new THREE.Shape(); tabS.moveTo(-.2, -.06); tabS.lineTo(.03, -.06); tabS.quadraticCurveTo(.08, -.06, .08, 0); tabS.quadraticCurveTo(.08, .06, .03, .06); tabS.lineTo(-.2, .06); tabS.quadraticCurveTo(-.24, .06, -.24, 0); tabS.quadraticCurveTo(-.24, -.06, -.2, -.06);
  const tabH = new THREE.Path(); tabH.moveTo(-.18, -.03); tabH.lineTo(-.07, -.03); tabH.quadraticCurveTo(-.05, 0, -.07, .03); tabH.lineTo(-.18, .03); tabH.quadraticCurveTo(-.2, 0, -.18, -.03); tabS.holes.push(tabH);
  const tabG = new THREE.ExtrudeGeometry(tabS, { depth: .008, bevelEnabled: false }); tabG.rotateX(-Math.PI / 2);
  const tab = new THREE.Group(); tab.position.y = LID + .006; can.add(tab);
  const tabM = new THREE.Mesh(tabG, M({ color: 0xc9ccd1, metalness: 1, roughness: .25 })); tabM.castShadow = true; tab.add(tabM);
  const rivet = new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, .012, 16), alu); rivet.position.y = LID + .006; can.add(rivet);
  const MOUTH = new V3(.15, LID, 0);

  // the pint glass, the beer in it and its head
  const GX = .86, GZ = -.34, GR = y => .29 + .085 * clamp((y - .08) / 1.17, 0, 1);
  const glassM = P({ color: 0xffffff, transmission: 1, thickness: .12, ior: 1.5, roughness: .02, side: THREE.DoubleSide, specularIntensity: 1, envMapIntensity: 1.3 });
  const glass = new THREE.Mesh(new THREE.LatheGeometry(v2([[0, .012], [.25, 0], [.282, .012], [.292, .05], [.293, .09], [GR(1.25), 1.25], [GR(1.25) + .004, 1.262], [GR(1.25) - .006, 1.268], [GR(1.25) - .012, 1.25], [GR(.12) - .012, .12], [0, .12]]), 96), glassM);
  glass.position.set(GX, 0, GZ); scene.add(glass); glass.renderOrder = 2;
  const liqGrad = makeTex(THREE, 8, 256, (g, w, h) => { const gr = g.createLinearGradient(0, 0, 0, h); gr.addColorStop(0, '#fff'); gr.addColorStop(.36, '#fff'); gr.addColorStop(.62, '#b9b2a8'); gr.addColorStop(1, '#8a8278'); g.fillStyle = gr; g.fillRect(0, 0, w, h); }, texs);
  const liqM = P({ color: 0xe9a23a, map: liqGrad, roughness: .2, emissive: 0xe9a23a, emissiveIntensity: .07, clearcoat: .5 }), foamM = M({ color: 0xf5ead2, roughness: .9 });
  const liquid = new THREE.Mesh(new THREE.BufferGeometry(), liqM), foam = new THREE.Mesh(new THREE.BufferGeometry(), foamM);
  [liquid, foam].forEach(m => { m.position.set(GX, 0, GZ); scene.add(m); });
  let fillShown = -1, foamShown = -1;
  function setFill(f, ft) {  // f: top of the beer (y), ft: thickness of the head
    if (Math.abs(f - fillShown) < .002 && Math.abs(ft - foamShown) < .002) return; fillShown = f; foamShown = ft;
    liquid.geometry.dispose(); foam.geometry.dispose();
    const y0 = .125; liquid.visible = f > y0 + .01; foam.visible = ft > .004 && liquid.visible;
    liquid.geometry = new THREE.LatheGeometry(v2([[0, y0], [GR(y0) - .016, y0], [GR(f) - .016, f], [0, f]]), 64);
    foam.geometry = new THREE.LatheGeometry(v2([[0, f], [GR(f) - .016, f], [GR(f + ft) - .016, f + ft], [GR(f + ft) * .7, f + ft + .018], [0, f + ft + .022]]), 64);
  }
  setFill(0, 0);
  const streamCurve = new THREE.CatmullRomCurve3([new V3(), new V3(), new V3(), new V3()]);
  const stream = new THREE.Mesh(new THREE.BufferGeometry(), liqM); stream.visible = false; scene.add(stream);
  const SEG = 40, RAD = 10, PER = RAD * 6;

  // light: warm string lights from the front left, a cool harbor rim from behind
  scene.add(new THREE.HemisphereLight(0x3b5a7a, 0x2a1a10, .55));
  const key = new THREE.SpotLight(0xffcf98, 3.2, 0, .55, .7, 0); key.position.set(-3.6, 5.2, 4); key.target.position.set(.3, .4, -.2); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -.0004; key.shadow.normalBias = .02; key.shadow.camera.near = 3; key.shadow.camera.far = 16; scene.add(key, key.target);
  const rim = new THREE.DirectionalLight(0x8fb4e0, 1.8); rim.position.set(3, 3, -5); scene.add(rim);
  const kick2 = new THREE.PointLight(0xffb070, 1.4, 6, 2); kick2.position.set(2.4, 1.2, 1.6); scene.add(kick2);

  /* ---------- the pour ---------- */
  const HOME = new V3(-.42, 0, .12), TILT = -1.86, FULL = 1.1, HEAD = .15;
  const PT = { crack: .45, lift: 1.25, pour: 3.1, back: 1.2 };
  let phase = 'idle', t0 = 0, liqC = new THREE.Color(0xe9a23a), foamC = new THREE.Color(0xf5ead2), liqT = liqC.clone(), foamT = foamC.clone(), pose = new V3();
  can.position.copy(HOME); can.rotation.y = .14;
  function pourPose() {  // where the can's origin must be so its mouth sits just over the glass when tipped
    const q = new THREE.Object3D(); q.rotation.set(0, 0, TILT); q.updateMatrixWorld(); const m = MOUTH.clone().applyMatrix4(q.matrixWorld);
    return new V3(GX - .04, 1.62, GZ).sub(m);
  }
  function buildStream(top, bottomY) {
    stream.geometry.dispose(); streamCurve.points[0].copy(top); streamCurve.points[1].set(top.x + .03, top.y - .12, top.z); streamCurve.points[2].set(GX - .01, (top.y + bottomY) / 2, GZ); streamCurve.points[3].set(GX, bottomY, GZ);
    stream.geometry = new THREE.TubeGeometry(streamCurve, SEG, .026, RAD, false); stream.geometry.setDrawRange(0, 0);
  }
  function pour() {
    if (phase === 'pouring') return;
    if (phase === 'done') { reset(true); }
    phase = 'pouring'; t0 = performance.now() / 1000; pose = pourPose(); ui.state('pouring');
    if (reduce) t0 -= 99;
    kick();
  }
  function reset(fade) {
    phase = 'idle'; can.position.copy(HOME); can.rotation.set(0, .14, 0); tab.rotation.set(0, 0, 0); opening.visible = false; setFill(0, 0); stream.visible = false; ui.state('idle');
    if (fade && !reduce) { canvas.style.opacity = 0; setTimeout(() => { canvas.style.opacity = 1; }, 60); }
    kick();
  }
  function stepPour(now) {
    const t = now - t0, { crack, lift, pour: pd, back } = PT, total = crack + lift + pd + back;
    // crack: the tab levers up and the can jumps a hair
    const kc = clamp(t / crack, 0, 1); tab.rotation.z = -1.05 * Math.sin(Math.min(1, kc * 1.3) * Math.PI / 2) * (t > crack + .25 ? Math.max(.25, 1 - (t - crack - .25) * 3) : 1); opening.visible = kc > .4;
    const jolt = t < crack ? Math.sin(kc * Math.PI) * .012 : 0;
    // lift and tip toward the glass, pour, then set it back down
    const kl = ease.io((t - crack) / lift), kb = ease.io((t - crack - lift - pd) / back), k = kl * (1 - kb);
    can.position.lerpVectors(HOME, pose, k); can.position.y += jolt + Math.sin(kl * Math.PI) * .25 * (1 - kb);
    can.rotation.set(0, .14 * (1 - k), TILT * ease.io(k * 1.04));
    const tp = (t - crack - lift) / pd, f = .125 + (FULL - .125) * ease.out(clamp(tp * 1.05, 0, 1)), head = HEAD * clamp((tp - .25) / .75, 0, 1);
    if (tp > 0) setFill(f, head * (1 + .25 * Math.max(0, 1 - Math.abs(tp - .8) * 4)));
    // the stream runs while the can is fully tipped
    if (tp > -.02 && tp < 1.02) { if (!stream.visible) { can.updateMatrixWorld(); buildStream(MOUTH.clone().applyMatrix4(can.matrixWorld), .2); stream.visible = true; }
      const n = SEG * PER, a = clamp((tp + .02) / .12, 0, 1), b = clamp((tp - .9) / .12, 0, 1); stream.geometry.setDrawRange(Math.floor(b * SEG) * PER, Math.floor((a - b) * SEG) * PER); }
    else stream.visible = false;
    if (t >= total) { phase = 'done'; can.position.copy(HOME); can.rotation.set(0, .14, 0); stream.visible = false; setFill(FULL, HEAD); ui.state('done'); return false; }
    return true;
  }

  const tapCan = () => pour();
  canvas.addEventListener('click', tapCan);
  let W0 = 1, H0 = 1;
  function size() { const r = host.getBoundingClientRect(); W0 = Math.max(1, r.width); H0 = Math.max(1, r.height); renderer.setSize(W0, H0, false); cam.aspect = W0 / H0; cam.updateProjectionMatrix(); kick(); }
  const ro = new ResizeObserver(size); ro.observe(host);

  /* ---------- render on demand ---------- */
  let raf = 0, last = 0, visible = true, dead = false, seen = 0, auto = !reduce, az = .14, el = .15, dist = 5.3, ty = .9;
  const io = new IntersectionObserver(es => { visible = es[0].isIntersecting; if (visible) { seen = performance.now(); kick(); } }); io.observe(canvas);
  function kick() { if (!raf && !dead) raf = requestAnimationFrame(frame); }
  const tgt = new V3();
  function frame(ms) {
    raf = 0; if (dead || !visible) return;
    const now = ms / 1000, dt = Math.min(.1, last ? now - last : .016); last = now; let busy = false;
    // pours once on its own, a beat after it comes into view
    if (auto && phase === 'idle' && seen && ms - seen > 2200) { auto = false; pour(); }
    if (auto && phase === 'idle') busy = true;
    if (phase === 'pouring') busy = stepPour(now) || true;
    liqC.lerp(liqT, 1 - Math.exp(-dt * 4)); foamC.lerp(foamT, 1 - Math.exp(-dt * 4)); if (Math.abs(liqC.r - liqT.r) + Math.abs(liqC.g - liqT.g) + Math.abs(liqC.b - liqT.b) > .003) busy = true;
    liqM.color.copy(liqC); liqM.emissive.copy(liqC); foamM.color.copy(foamC);
    // camera: low over the bar; it rises a touch while the can is up
    const up = phase === 'pouring' ? 1 : 0, nz = W0 < 560 ? .97 : 1;
    const ta = .14, te = .15 + up * .03, td = (5.3 + up * .6) * nz * (cam.aspect < .9 ? .9 / cam.aspect : 1), tty = .9 + up * .35;
    if (reduce) { az = ta; el = te; dist = td; ty = tty; } else { az = damp(az, ta, 2, dt); el = damp(el, te, 2, dt); dist = damp(dist, td, 2, dt); ty = damp(ty, tty, 2, dt); if (Math.abs(dist - td) + Math.abs(ty - tty) > .003) busy = true; }
    tgt.set(.2, ty, 0); cam.position.set(tgt.x + Math.sin(az) * Math.cos(el) * dist, ty + Math.sin(el) * dist, Math.cos(az) * Math.cos(el) * dist); cam.lookAt(tgt);
    renderer.render(scene, cam);
    if (busy) kick();
  }
  function beer(k) { const B = BEER[k]; paintCan(k); liqT.set(B.liquid); foamT.set(B.foam); if (reduce) { liqC.copy(liqT); foamC.copy(foamT); } kick(); }
  let curKey = first;
  const beer2 = k => { curKey = k; beer(k); };
  liqC.set(BEER[first].liquid); foamC.set(BEER[first].foam); beer(first);
  // the can is painted in the brand's fonts: repaint once they've loaded
  Promise.all(['400 40px "Alfa Slab One"', '500 20px "Martian Mono"', '700 20px "Martian Mono"'].map(f => document.fonts.load(f))).then(() => { if (!dead) { paintCan(curKey); kick(); } }).catch(() => {});
  size(); ui.state('idle');
  return {
    beer: beer2, pour,
    dispose() {
      dead = true; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); canvas.removeEventListener('click', tapCan);
      disposeAll(scene, [...texs, scene.environment, key.shadow.map]); renderer.dispose(); renderer.forceContextLoss(); canvas.remove();
    }
  };
}
