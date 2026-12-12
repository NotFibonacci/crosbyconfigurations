// Secondary pages: the phone menu is a <details> (it works without JavaScript); this adds the niceties.
const d = document.querySelector('#topbar .menu-d');
if (d) {
  const b = d.querySelector('.menu-b');
  d.addEventListener('toggle', () => { b.textContent = d.open ? 'Close' : 'Menu'; if (d.open) d.querySelector('.menu a').focus(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && d.open) { d.open = false; b.focus(); } });
  document.addEventListener('click', e => { if (d.open && !d.contains(e.target)) d.open = false; });
}
