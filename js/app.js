/* ---------- Hamburger drawer ----------
   Only runs where the markup exists (index.html). The menu page uses an
   inline section nav instead, so this safely no-ops there. */
(function () {
  const burger = document.getElementById('burger');
  const drawer = document.getElementById('drawer');
  const scrim  = document.getElementById('scrim');
  if (!burger || !drawer || !scrim) return;

  function setDrawer(open) {
    var fa = document.documentElement.lang === 'fa';
    drawer.classList.toggle('open', open);
    scrim.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
    burger.setAttribute('aria-label', open
      ? (fa ? 'بستن منو' : 'Close navigation')
      : (fa ? 'باز کردن منو' : 'Open navigation'));
    drawer.setAttribute('aria-hidden', String(!open));
  }

  burger.addEventListener('click', () => setDrawer(!drawer.classList.contains('open')));
  scrim.addEventListener('click', () => setDrawer(false));
  drawer.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setDrawer(false)));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      setDrawer(false);
      burger.focus();
    }
  });
})();
