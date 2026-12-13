/* Menu page. The hamburger itself is handled by app.js (loaded first). */

/* If an artwork photo is missing, hide the broken icon and keep the frame */
document.querySelectorAll('.item-pic img').forEach(img => {
  const markMissing = () => img.closest('.item-pic').classList.add('no-img');
  img.addEventListener('error', markMissing);
  if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) markMissing();
});

/* Highlight the current section in the under-logo nav while scrolling */
const links = [...document.querySelectorAll('.section-nav a[href^="#"]')];
const byId = new Map(links.map(a => [a.getAttribute('href').slice(1), a]));

if ('IntersectionObserver' in window && links.length) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(l => l.removeAttribute('aria-current'));
      const active = byId.get(entry.target.id);
      if (active) active.setAttribute('aria-current', 'true');
    });
  }, { rootMargin: '-35% 0px -55% 0px' });

  document.querySelectorAll('.menu-section').forEach(section => observer.observe(section));
}

/* ---------- Drag-to-scroll for the overflow nav (mouse/pen; touch stays native) ---------- */
(function () {
  const scrollers = document.querySelectorAll('.nav-list');
  if (!scrollers.length) return; // safely no-op if the nav is absent

  const CLICK_THRESHOLD = 5; // px of movement before a drag counts (and cancels the click)
  let scroller = null;
  let startX = 0;
  let startLeft = 0;
  let dragging = false;
  let moved = false;
  let rtl = false;
  let rtlNegative = null; // cached: does this browser report negative scrollLeft in RTL?

  /* Modern browsers (Chrome 85+, Firefox, Safari) report RTL scrollLeft as 0 -> negative.
     Legacy WebKit/IE used 0 -> positive. Probe once so the pan direction stays natural. */
  function rtlScrollIsNegative() {
    if (rtlNegative === null) {
      const probe = document.createElement('div');
      probe.setAttribute('dir', 'rtl');
      probe.style.cssText =
        'position:absolute;left:-9999px;top:0;width:40px;height:20px;overflow:auto;';
      probe.innerHTML = '<div style="width:120px;height:1px"></div>';
      (document.body || document.documentElement).appendChild(probe);
      probe.scrollLeft = -10;
      rtlNegative = probe.scrollLeft < 0;
      probe.remove();
    }
    return rtlNegative;
  }

  function onMove(e) {
    if (!dragging || !scroller) return;
    const dx = e.clientX - startX;
    if (!moved && Math.abs(dx) > CLICK_THRESHOLD) moved = true;
    if (!moved) return;
    // Content follows the pointer in both directions. The flip is only for the
    // legacy positive-model RTL browsers; modern RTL uses the same delta as LTR.
    const delta = rtl && !rtlScrollIsNegative() ? dx : -dx;
    scroller.scrollLeft = startLeft + delta;
    if (e.cancelable) e.preventDefault();
  }

  function onPointerLeave(e) {
    if (!e.relatedTarget) endDrag(); // left the window, not just an element
  }

  function endDrag() {
    if (!dragging) return;
    dragging = false;
    if (scroller) scroller.classList.remove('is-grabbing');

    if (moved && scroller) {
      // Swallow the click that follows the drag so links don't fire.
      const el = scroller;
      const kill = ev => { ev.preventDefault(); ev.stopPropagation(); };
      el.addEventListener('click', kill, true);
      setTimeout(() => el.removeEventListener('click', kill, true), 0);
    }

    scroller = null;
    moved = false;
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', endDrag);
    window.removeEventListener('pointercancel', endDrag);
    window.removeEventListener('blur', endDrag);
    document.removeEventListener('pointerleave', onPointerLeave);
  }

  scrollers.forEach(el => {
    el.addEventListener('pointerdown', e => {
      if (e.pointerType === 'touch' || e.button !== 0) return; // touch uses native scroll
      dragging = true;
      moved = false;
      scroller = el;
      startX = e.clientX;
      startLeft = el.scrollLeft;
      rtl = getComputedStyle(el).direction === 'rtl';
      el.classList.add('is-grabbing');
      window.addEventListener('pointermove', onMove, { passive: false });
      window.addEventListener('pointerup', endDrag);
      window.addEventListener('pointercancel', endDrag);
      window.addEventListener('blur', endDrag);
      document.addEventListener('pointerleave', onPointerLeave);
    });
    el.addEventListener('dragstart', e => e.preventDefault());
  });
})();
