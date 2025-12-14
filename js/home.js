document.addEventListener('DOMContentLoaded', () => {
  const scrollBtn = document.querySelector('[data-scroll-target]');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (scrollBtn) {
    scrollBtn.addEventListener('click', () => {
      const target = scrollBtn.getAttribute('data-scroll-target');
      if (!target) return;
      const el = document.querySelector(target);
      if (el) {
        el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    });
  }
});
