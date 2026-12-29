/** Aksi papan ketik (detail 0) tampil tanpa gerak. */
function initMenu() {
  const menu = document.getElementById('menu') as HTMLDialogElement | null;
  if (!menu) return;

  document.getElementById('menu-open')?.addEventListener('click', (event) => {
    menu.toggleAttribute('data-instant', event.detail === 0);
    menu.showModal();
  });
  document.getElementById('menu-close')?.addEventListener('click', (event) => {
    menu.toggleAttribute('data-instant', event.detail === 0);
    menu.close();
  });
  menu.addEventListener('cancel', () => menu.setAttribute('data-instant', ''));
  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => menu.close()));
}

/** Formulir contoh: memeriksa isian lalu menjawab di tempat. Tidak ada data yang dikirim. */
function initJoinForm() {
  const form = document.getElementById('join-form') as HTMLFormElement | null;
  const name = document.getElementById('join-name') as HTMLInputElement | null;
  const activity = document.getElementById('join-activity') as HTMLSelectElement | null;
  const status = document.getElementById('join-status');
  if (!form || !name || !activity || !status) return;

  document.querySelectorAll<HTMLElement>('[data-activity]').forEach((link) =>
    link.addEventListener('click', () => {
      activity.value = link.dataset.activity ?? activity.value;
    }),
  );
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = name.value.trim();
    name.setAttribute('aria-invalid', String(value === ''));
    if (value === '') {
      status.textContent = 'Nama belum diisi.';
      name.focus();
      return;
    }
    status.textContent = `Terima kasih, ${value}. Ini situs demo, jadi pendaftaran tidak dikirim ke mana pun.`;
  });
}

initMenu();
initJoinForm();
