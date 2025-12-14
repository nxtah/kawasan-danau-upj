(() => {
  const root = document.getElementById('navbar-root');
  if (!root) return;

  fetch('components/navbar.html')
    .then((res) => res.text())
    .then((html) => {
      root.innerHTML = html;
      initNavbar();
    })
    .catch((err) => console.error('Failed to load navbar', err));

  function initNavbar() {
    const nav = root.querySelector('.nav');
    const toggle = root.querySelector('.nav__toggle');
    const linksWrap = root.querySelector('.nav__links');
    const links = Array.from(root.querySelectorAll('.nav__links a[data-page]'));

    if (!nav || !toggle || !linksWrap) return;

    const current = (() => {
      const path = window.location.pathname.split('/').pop() || 'index.html';
      const name = path.replace('.html', '') || 'index';
      return name === '' ? 'index' : name;
    })();

    links.forEach((link) => {
      if (link.dataset.page === current) {
        link.classList.add('active');
      }
    });

    const openMenu = () => {
      nav.classList.add('is-open');
      toggle.setAttribute('aria-expanded', 'true');
      document.body.classList.add('nav-open');
    };

    const closeMenu = () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('nav-open');
    };

    const toggleMenu = () => {
      if (nav.classList.contains('is-open')) {
        closeMenu();
      } else {
        openMenu();
      }
    };

    toggle.addEventListener('click', toggleMenu);

    linksWrap.addEventListener('click', (event) => {
      const target = event.target;
      if (target instanceof HTMLElement && target.tagName.toLowerCase() === 'a') {
        closeMenu();
      }
    });

    document.addEventListener('click', (event) => {
      if (!nav.classList.contains('is-open')) return;
      if (!nav.contains(event.target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 900) closeMenu();
    });
  }
})();
