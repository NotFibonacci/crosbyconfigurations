// Cookie notice: the site sets no tracking or advertising cookies, so the choice only decides whether the
// optional on-device notes (e.g. "already saw the spec pop-up") are kept. The choice itself is stored as cc-consent.
const KEY = 'cc-consent';
const get = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
const set = v => { try { localStorage.setItem(KEY, v); } catch (e) {} };

function show() {
  if (document.getElementById('ck')) return document.querySelector('#ck button').focus();
  const box = document.createElement('section');
  box.id = 'ck'; box.className = 'ck'; box.setAttribute('aria-label', 'Cookies');
  box.innerHTML = `<p class="ck-t"><b>Cookies</b> No tracking or advertising cookies here. Your browser keeps a few small notes on your device, like this choice, so the site works smoothly. <a href="/privacy/#cookies">Privacy</a></p>
  <div class="ck-b"><button type="button" class="btn" data-v="accepted">Accept</button><button type="button" class="btn ghost" data-v="declined">Decline</button></div>`;
  box.addEventListener('click', e => {
    const b = e.target.closest('button[data-v]'); if (!b) return;
    set(b.dataset.v);
    if (b.dataset.v === 'declined') { try { ['cc-chat-opened', 'cc-spec-seen'].forEach(k => localStorage.removeItem(k)); } catch (err) {} }
    box.remove();
  });
  document.body.appendChild(box);
}
const chat = () => document.getElementById('cc-panel');
new MutationObserver(() => { const b = document.getElementById('ck'), p = chat(); const h = !!(p && !p.hidden); if (b && b.hidden !== h) b.hidden = h; }).observe(document.body, { subtree: true, attributes: true, attributeFilter: ['hidden'] });

// a "Cookie settings" link in every footer reopens the notice
document.querySelectorAll('.foot-links').forEach(nav => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'ck-open'; b.textContent = 'Cookie settings';
  b.addEventListener('click', show); nav.appendChild(b);
});
// ?nopop is the site's testing switch: it also keeps this notice from opening on its own
if (!get() && !/[?&]nopop\b/.test(location.search)) show();
