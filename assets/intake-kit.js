// Shared by the three lead-qualifier flagships (Willowmere Estate, Saffron Table, The Gilded Spoon):
// the branching question list, scoring tiers, a calendar slot picker and the sample lead email the business receives.
// Each brand renders its own questions; only the plumbing lives here.
export const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// the questions that apply to these answers, in order (a question with when() only shows when it returns true)
export const live = (Q, a) => Q.filter(q => !q.when || q.when(a));
// forget answers to questions that no longer apply, so a changed answer can't leave a stale branch scoring
export function prune(Q, a) { const on = new Set(live(Q, a).map(q => q.k)); for (const k of Object.keys(a)) if (!on.has(k) && Q.some(q => q.k === k)) delete a[k]; }
export const isDone = (q, a) => { const v = a[q.k]; if (q.opt) return v !== undefined; if (Array.isArray(v)) return v.length > 0; if (v && typeof v === 'object') return (q.need || []).every(n => String(v[n] || '').trim()); return v !== undefined && v !== null && v !== ''; };

export const tierOf = s => s >= 75 ? 'hot' : s >= 50 ? 'warm' : 'cold';
export const TIER = { hot: 'Hot lead', warm: 'Warm lead', cold: 'Not a fit' };
// a score is a list of [points, max, reason]; returns the 0-100 total and the reasons, best first
export function total(parts, cap) {
  const max = parts.reduce((s, p) => s + p[1], 0) || 1, got = parts.reduce((s, p) => s + p[0], 0);
  let score = Math.round(got / max * 100); if (cap != null) score = Math.min(score, cap);
  return { score, plus: parts.filter(p => p[0] >= p[1] * .7).map(p => p[2]), minus: parts.filter(p => p[0] < p[1] * .7).map(p => p[2]) };
}

// arrow keys move focus between the buttons of a group (Enter and Space press them, as buttons do)
export function roving(el, sel = 'button') {
  el.addEventListener('keydown', e => {
    if (!/^Arrow(Left|Right|Up|Down)$/.test(e.key)) return;
    const bs = [...el.querySelectorAll(sel)].filter(b => !b.disabled && b.offsetParent), i = bs.indexOf(document.activeElement); if (i < 0) return;
    e.preventDefault(); bs[(i + (/Right|Down/.test(e.key) ? 1 : bs.length - 1)) % bs.length].focus();
  });
}

/* ---------- the calendar: the next open days with a few times each; some already taken ---------- */
const DAY = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const longDay = d => `${['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][d.getDay()]}, ${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][d.getMonth()]} ${d.getDate()}`;
export function openDays({ days = [1, 2, 3, 4, 5, 6], times, count = 8, seed = 1 }) {
  const out = [], d = new Date(); d.setHours(12, 0, 0, 0); d.setDate(d.getDate() + 2);  // two days' notice
  while (out.length < count) {
    if (days.includes(d.getDay())) { const k = d.getDate() * 7 + d.getMonth() * 3 + seed;
      out.push({ date: new Date(d), times: times.map((t, i) => ({ t, taken: ((k + i * 5) % 7) < 2 })) }); }
    d.setDate(d.getDate() + 1);
  }
  return out;
}
// renders a day strip and the times for the chosen day into el; onPick(dayObj, time) when a time is pressed
export function slotPicker(el, { days, title, sub, cta, onPick }) {
  let di = days.findIndex(d => d.times.some(t => !t.taken)), pick = null;
  const uid = 'sp' + Math.random().toString(36).slice(2, 7);
  el.innerHTML = `<p class="sp-t" id="${uid}">${title}</p>${sub ? `<p class="sp-s">${sub}</p>` : ''}<div class="sp-days" role="group" aria-labelledby="${uid}"></div><div class="sp-times" role="group" aria-label="Times"></div><div class="sp-ok" aria-live="polite"></div>`;
  const D = el.querySelector('.sp-days'), T = el.querySelector('.sp-times'), OK = el.querySelector('.sp-ok');
  D.innerHTML = days.map((d, i) => `<button type="button" data-i="${i}" aria-pressed="${i === di}"><small>${DAY[d.date.getDay()]}</small><b>${d.date.getDate()}</b><small>${MON[d.date.getMonth()]}</small></button>`).join('');
  const times = () => { T.innerHTML = days[di].times.map((t, i) => `<button type="button" data-i="${i}" ${t.taken ? 'disabled aria-label="' + t.t + ', taken"' : ''} aria-pressed="${!!pick && pick.d === di && pick.i === i}">${t.t}</button>`).join(''); };
  times(); roving(D); roving(T);
  D.addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; di = +b.dataset.i; D.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); times(); });
  T.addEventListener('click', e => { const b = e.target.closest('button'); if (!b || b.disabled) return; pick = { d: di, i: +b.dataset.i }; times(); const d = days[di], t = d.times[pick.i].t;
    OK.innerHTML = `<span><b>${longDay(d.date)} at ${t}</b> ${cta}</span><em>Demo: nothing was sent.</em>`; onPick && onPick(d, t);
    T.querySelector(`[data-i="${pick.i}"]`).focus(); });
}

/* ---------- the email the business gets: a sample, laid out like a real inbox row opened ---------- */
export function inbox({ from, to, subject, tier, score, fields, reasons, next, mark }) {
  const now = new Date(), hh = now.getHours() % 12 || 12, mm = String(now.getMinutes()).padStart(2, '0');
  return `<div class="ib" data-tier="${tier}"><div class="ib-bar"><span>Sample: what lands in your inbox</span><span>${hh}:${mm} ${now.getHours() < 12 ? 'AM' : 'PM'}</span></div>
<div class="ib-h"><span class="ib-m" aria-hidden="true">${mark}</span><div><p class="ib-f"><b>${esc(from)}</b> <span>to ${esc(to)}</span></p><p class="ib-s">${esc(subject)}</p></div></div>
<div class="ib-b"><p class="ib-tag"><b>${TIER[tier]}</b><span>Fit score ${score}/100</span></p><dl>${fields.filter(f => f[1]).map(([k, v]) => `<dt>${esc(k)}</dt><dd>${esc(v)}</dd>`).join('')}</dl>
${reasons.length ? `<p class="ib-r">${reasons.map(esc).join(' · ')}</p>` : ''}<p class="ib-n"><b>Next step:</b> ${esc(next)}</p></div></div>`;
}
