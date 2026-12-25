/* Settle elements in as they enter the viewport. ~30 lines, no library.
   Respects prefers-reduced-motion and does nothing when the API is missing. */
(function () {
  'use strict';
  var targets = document.querySelectorAll('[data-reveal]');
  if (!targets.length) return;

  // The hidden state is applied by CSS only under this class, so a page with
  // JavaScript disabled (or a slow script) still shows every row.
  document.documentElement.classList.add('js-reveal');

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  targets.forEach(function (el, i) {
    el.style.setProperty('--reveal-delay', Math.min(i, 6) * 45 + 'ms');
    observer.observe(el);
  });
})();
