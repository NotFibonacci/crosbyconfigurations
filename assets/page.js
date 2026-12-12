// Secondary pages: the phone menu in the top bar.
const bar = document.getElementById('topbar'), b = bar && bar.querySelector('.menu-b'), m = document.getElementById('menu');
if (b && m) {
  const set = on => { m.hidden = !on; b.setAttribute('aria-expanded', on); b.textContent = on ? 'Close' : 'Menu'; };
  b.addEventListener('click', () => { const on = m.hidden; set(on); if (on) m.querySelector('a').focus(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && !m.hidden) { set(false); b.focus(); } });
  document.addEventListener('click', e => { if (!m.hidden && !bar.contains(e.target)) set(false); });
}
