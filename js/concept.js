document.addEventListener('DOMContentLoaded', () => {
  const modal = document.querySelector('[data-modal]');
  const triggers = document.querySelectorAll('[data-open-modal]');
  const closes = document.querySelectorAll('[data-close-modal]');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (!modal) return;

  const openModal = () => {
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('nav-open');
    const dialog = modal.querySelector('.modal__dialog');
    if (dialog) dialog.focus({ preventScroll: prefersReducedMotion });
  };

  const closeModal = () => {
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('nav-open');
  };

  triggers.forEach((el) => el.addEventListener('click', openModal));
  closes.forEach((el) => el.addEventListener('click', closeModal));

  modal.addEventListener('click', (event) => {
    const target = event.target;
    if (target instanceof HTMLElement && target.hasAttribute('data-close-modal')) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeModal();
  });
});
