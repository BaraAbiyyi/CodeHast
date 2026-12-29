/** Menunjuk atau memfokus satu bidang mengganti gambar contoh di sebelahnya. */
function initUseCases() {
  const list = document.getElementById('usecase-list');
  const pictures = document.querySelector<HTMLElement>('.pictures');
  if (!list || !pictures) return;

  function show(event: Event) {
    const link = (event.target as HTMLElement).closest<HTMLElement>('[data-usecase]');
    if (!link) return;
    pictures!.toggleAttribute('data-instant', event.type === 'focusin');
    list!
      .querySelectorAll('[data-usecase]')
      .forEach((item) => item.toggleAttribute('data-active', item === link));
    pictures!
      .querySelectorAll<HTMLElement>('[data-picture]')
      .forEach((img) =>
        img.toggleAttribute('data-active', img.dataset.picture === link.dataset.usecase),
      );
  }

  list.addEventListener('pointerover', show);
  list.addEventListener('focusin', show);
}

initUseCases();
