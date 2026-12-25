// Phone menu: the header nav links are hidden below 431px, so this opens the
// drawer that holds them. Kept separate from app.js so nothing there can throw
// before it runs.
(function () {
  var btn = document.getElementById('navToggle');
  var drawer = document.getElementById('navDrawer');
  if (!btn || !drawer) return;

  function setOpen(open) {
    drawer.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  }

  btn.addEventListener('click', function (event) {
    event.stopPropagation();
    setOpen(drawer.hidden);
  });

  document.addEventListener('click', function (event) {
    if (drawer.hidden) return;
    if (drawer.contains(event.target) || btn.contains(event.target)) return;
    setOpen(false);
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') setOpen(false);
  });
})();
