// Loads the shared site header into #header-container and wires up the Demos dropdown.
(function () {
  const container = document.getElementById('header-container');
  if (!container) return;

  // 'no-cache' makes the browser check for a newer header each visit (GitHub Pages otherwise caches it for 10 minutes)
  fetch('/assets/html/header.html', { cache: 'no-cache' })
    .then(res => res.text())
    .then(html => {
      container.innerHTML = html;

      const toggle = document.getElementById('dropdownToggle');
      const menu = document.getElementById('dropdownMenu');
      if (!toggle || !menu) return;

      const setOpen = open => {
        menu.style.display = open ? 'block' : 'none';
        toggle.setAttribute('aria-expanded', String(open));
      };

      toggle.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        setOpen(menu.style.display !== 'block');
      });
      document.addEventListener('click', e => {
        if (!menu.contains(e.target)) setOpen(false);
      });
      document.addEventListener('keydown', e => {
        if (e.key === 'Escape') setOpen(false);
      });
    });
})();
