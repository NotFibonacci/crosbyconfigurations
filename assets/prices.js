// Every price on the site, and the one function that turns a choice of site and tools into a price.
// The estimator, the spec pop-up, the chat and the collection all use these, so they always agree.
// The same numbers appear as static text in /index.html (for search engines and visitors without JavaScript):
// change both together. `grep -n '2,450\|1,750\|245' index.html` finds them.

export const FOUNDING = { left: 3, total: 6, off: 0.3 };  // 6 founding spots in all, 3 already taken
export const SITE = { site: 2450, pages: 5, perPage: 245, redesignPages: 6, care: 245 };
// `about` and `incl` are the description and what's included, as on the old site's tool cards
export const TOOLS = [
  { id: 'quote', no: '01', name: 'Quote builder', price: 1260, blurb: 'Customers price the job themselves in under a minute. You get the lead with every detail filled in.', w: ['moving', 'millwork', 'tile'], about: "Customers price the job themselves in under a minute. You get a qualified lead with every detail already filled in.", incl: ["Your pricing logic", "Leads to email or CRM", "Embeds on any site"] },
  { id: 'savings', no: '02', name: 'Savings calculator', price: 840, blurb: 'Show customers what they save before they ask. "Too expensive" becomes "pays for itself".', w: ['solar', 'heat', 'windows'], about: "Show customers what they save before they ask. Turns \"too expensive\" into \"pays for itself\".", incl: ["Payback and ROI", "Financing options", "Shareable results"] },
  { id: 'reskin', no: '03', name: 'Website reskin', price: 1750, blurb: 'Your content, rebuilt with a modern look, faster pages and clear ways to book.', w: ['plumber', 'bakery', 'landscape'], about: "Your content and pages, rebuilt with a modern look, faster load times and clear calls to book.", incl: ["Up to 6 pages", "Mobile first", "Keeps your Google rankings"] },
  { id: 'booking', no: '04', name: 'Booking widget', price: 630, blurb: 'People grab a time without a phone call. Syncs with the calendar you already use.', w: ['clean', 'barber', 'groom'], about: "People grab a time slot without a phone call. Syncs with the calendar you already use.", incl: ["Google or Outlook sync", "Text reminders", "Deposits and no-show rules"] },
  { id: 'config', no: '05', name: 'Product configurator', price: 1540, blurb: 'Buyers pick colors, finishes and personalization and watch the product change as the price updates.', w: ['bottle', 'candle', 'planter'], about: "Customers pick colors, finishes and personalization and turn the product in 3D as the price updates.", incl: ["Live 3D preview", "Bulk pricing", "Shopify or Stripe checkout"] },
  { id: 'seo', no: '06', name: 'SEO foundations', price: 700, blurb: 'Titles, structure, speed and schema done properly, so the right customers find you on Google and in AI answers.', w: ['coffee', 'dental', 'auto'], about: "Titles, descriptions, structure, speed and schema done properly on every key page, aimed at what your customers actually search.", incl: ["Keyword map", "Technical fixes", "Search Console setup"] },
  { id: 'landing', no: '07', name: 'Landing page', price: 1050, blurb: 'One page for a launch, an ad campaign or your best seller, built to make one thing happen.', w: ['skin', 'brew', 'sauce'], about: "A page for a launch, an ad campaign or your best seller, or a rework of the one you have so it says the right thing first.", incl: ["Copy written with you", "Two versions to A/B test", "Analytics and pixels"] },
  { id: 'dash', no: '08', name: 'Lead dashboard', price: 1400, blurb: 'One screen that shows where customers come from and which ones turn into money.', w: ['gym', 'resto', 'realty'], about: "One page that shows where customers come from and which ones turn into money, pulled from the tools you already use.", incl: ["Forms, Sheets, Stripe, CRM", "Updates itself", "Weekly email summary"] },
  { id: 'auto', no: '09', name: 'Admin automation', price: 840, blurb: 'Follow-ups, reminders and data entry that run on their own. You approve, it sends.', w: ['cpa', 'law', 'property'], about: "Follow-ups, write-ups, reminders and data entry that run on their own. You approve, it sends.", incl: ["Zapier, Make or scripts", "Documented", "Alerts when anything fails"] },
  { id: 'intake', no: '10', name: 'Lead qualifier', price: 700, blurb: 'A few friendly questions that sort serious buyers from browsers and send each to the right place.', w: ['venue', 'cater', 'supper'], about: "A short, friendly set of questions that sorts serious buyers from browsers and sends each to the right place.", incl: ["Scoring you control", "Text alerts for hot leads", "Helpful auto-replies"] }
];
export const fmt = n => '$' + Math.round(n).toLocaleString('en-US');
// founding price: list less 30%, to the nearest $10 (one rule everywhere: a tool, a package or a whole project)
export const found = p => Math.round(p * (1 - FOUNDING.off) / 10) * 10;
export const tool = id => TOOLS.find(t => t.id === id);
const r50 = v => Math.round(v / 50) * 50;
export const BASES = {
  new: { name: 'New website', price: pages => SITE.site + Math.max(0, pages - SITE.pages) * SITE.perPage, label: pages => `New website, ${pages} page${pages === 1 ? '' : 's'}` },
  reskin: { name: 'Website redesign', price: () => tool('reskin').price, label: () => `Website redesign, up to ${SITE.redesignPages} pages` },
  landing: { name: 'Landing page', price: () => tool('landing').price, label: () => 'Landing page' },
  none: { name: '', price: () => 0, label: () => '' }
};
/* quote({ base, pages, tools, founding }) -> { lines, list, total, deposit, rest, low, high }
   base: 'new' | 'reskin' | 'landing' | 'none';  tools: tool ids;  founding: apply the founding-client price (if spots are left).
   Two or more tools with a site save 10% on the tools. The founding price is found() of the whole one-off list price.
   The 50/50 split adds up exactly: the deposit is rounded up to the dollar, the rest is what remains. The care plan is monthly, never in the total. */
export function quote({ base = 'none', pages = SITE.pages, tools = [], founding = true } = {}) {
  const B = BASES[base] || BASES.none, lines = [];
  pages = Math.max(SITE.pages, pages | 0);
  if (base !== 'none') lines.push({ label: B.label(pages), amount: B.price(pages) });
  const picked = tools.map(tool).filter(Boolean); let ts = 0;
  picked.forEach(t => { lines.push({ label: t.name, amount: t.price }); ts += t.price; });
  if (base !== 'none' && picked.length >= 2) lines.push({ label: 'Bundle saving, 10% off tools', amount: -Math.round(ts * .1) });
  const list = lines.reduce((a, l) => a + l.amount, 0), useF = founding && FOUNDING.left > 0 && list > 0;
  if (useF) lines.push({ label: `Founding-client discount, ${Math.round(FOUNDING.off * 100)}%`, amount: found(list) - list, founding: true });
  const total = useF ? found(list) : list, deposit = Math.ceil(total / 2);
  return { lines, list, total, founding: useF, deposit, rest: total - deposit, low: r50(total * .92), high: r50(total * 1.08) };
}
