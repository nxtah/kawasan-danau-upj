document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const note = form.querySelector('.form__note');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(form);
    const name = (formData.get('name') || '').toString().trim();
    const email = (formData.get('email') || '').toString().trim();
    const message = (formData.get('message') || '').toString().trim();

    if (!name || !email || !message) {
      if (note) note.textContent = 'Lengkapi semua kolom sebelum mengirim.';
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      if (note) note.textContent = 'Gunakan format email yang valid.';
      return;
    }

    if (note) {
      note.textContent = 'Terima kasih! Pesan Anda terekam (demo frontend).';
      note.style.color = 'var(--green)';
    }
    form.reset();
  });
});
