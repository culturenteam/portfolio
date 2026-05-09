/* ============================================================
   nav.js — generic accessible disclosure menus.
   Supports nested triggers (e.g. mobile menu containing the
   Work submenu): toggling a nested trigger does NOT close its
   ancestor menu.

   Markup contract:
     <button aria-controls="MENU_ID" aria-expanded="false">…</button>
     <div id="MENU_ID" hidden>…</div>

   Also: portrait fallback for figure[data-portrait] images.
   ============================================================ */
(function () {
  const triggers = Array.from(
    document.querySelectorAll('[aria-controls][aria-expanded]')
  );
  if (!triggers.length) return;

  function menuOf(t)   { return document.getElementById(t.getAttribute('aria-controls')); }
  function isOpen(t)   { return t.getAttribute('aria-expanded') === 'true'; }
  function open(t)     { t.setAttribute('aria-expanded', 'true');  const m = menuOf(t); if (m) m.hidden = false; }
  function close(t)    { t.setAttribute('aria-expanded', 'false'); const m = menuOf(t); if (m) m.hidden = true;  }

  // True if `inner` lives inside `outer`'s menu (so closing outer would
  // also close inner — we want to skip that case for nested triggers).
  function isAncestorOf(outer, inner) {
    const m = menuOf(outer);
    return !!m && m.contains(inner);
  }

  // On mobile page-load the nav panel has no `hidden` attribute yet, so it
  // renders open before the user touches the hamburger. Close it immediately.
  triggers.forEach(function (t) {
    if (t.classList.contains('nav__toggle')) close(t);
  });

  triggers.forEach(function (t) {
    t.addEventListener('click', function (e) {
      e.stopPropagation();
      const wasOpen = isOpen(t);

      // Close siblings — but never an ancestor of `t`.
      triggers.forEach(function (other) {
        if (other === t) return;
        if (isAncestorOf(other, t)) return;
        close(other);
      });

      if (wasOpen) close(t); else open(t);
    });
  });

  // Click anywhere outside an open menu/trigger pair → close it.
  document.addEventListener('click', function (e) {
    triggers.forEach(function (t) {
      if (!isOpen(t)) return;
      const m = menuOf(t);
      if (t.contains(e.target) || (m && m.contains(e.target))) return;
      close(t);
    });
  });

  // Escape closes the innermost-open trigger first, returns focus to it.
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    const open = triggers.filter(isOpen);
    if (!open.length) return;
    // Close the deepest one first
    open.sort(function (a, b) {
      if (isAncestorOf(a, b)) return -1;
      if (isAncestorOf(b, a)) return  1;
      return 0;
    });
    const last = open[open.length - 1];
    last.focus();
    close(last);
  });

  // Portrait fallback — replace broken image with empty-state styling.
  document.querySelectorAll('[data-portrait] img').forEach(function (img) {
    img.addEventListener('error', function () {
      const fig = img.closest('[data-portrait]');
      if (fig) fig.classList.add('hero__portrait--empty');
      img.remove();
    });
  });

  // --- Nav scroll / surface state -------------------------------------------
  // On light-surface pages the nav text is dark; once the user scrolls past
  // 40px we switch to a frosted dark panel regardless of surface.
  var navEl = document.querySelector('.nav');
  if (navEl) {
    var lightSurfaces = ['section--light', 'section--warm', 'section--yellow'];
    var firstSection  = document.querySelector('main > section');
    var initialLight  = firstSection
      ? lightSurfaces.some(function (c) { return firstSection.classList.contains(c); })
      : false;

    function updateNavState() {
      var scrolled = window.scrollY > 40;
      navEl.classList.toggle('nav--scrolled', scrolled);
      navEl.classList.toggle('nav--on-light', !scrolled && initialLight);
    }

    // Apply initial state before first paint — disable transition so there's no flash
    navEl.style.transition = 'none';
    updateNavState();
    // Re-enable transition on next frame
    requestAnimationFrame(function () {
      navEl.style.transition = '';
    });

    window.addEventListener('scroll', updateNavState, { passive: true });
  }

  // When viewport crosses the mobile breakpoint, ensure the mobile menu
  // doesn't stay "open but invisible" — sync by closing on resize up.
  const mql = window.matchMedia('(min-width: 721px)');
  function syncOnDesktop(ev) {
    if (!ev.matches) return;
    triggers.forEach(function (t) {
      if (t.classList.contains('nav__toggle')) close(t);
    });
  }
  if (mql.addEventListener) mql.addEventListener('change', syncOnDesktop);
  else if (mql.addListener) mql.addListener(syncOnDesktop);
})();
