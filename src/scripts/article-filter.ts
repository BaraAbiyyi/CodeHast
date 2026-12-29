/** Kategori dan kata kunci bekerja bersama: artikel harus cocok dengan keduanya. */
function initArticleFilter() {
  const buttons = Array.from(
    document.querySelectorAll<HTMLButtonElement>('#article-filters [data-cat]'),
  );
  const cards = Array.from(document.querySelectorAll<HTMLElement>('[data-article-card]'));
  const search = document.getElementById('article-search') as HTMLInputElement | null;
  const grid = document.getElementById('article-grid');
  const empty = document.getElementById('article-empty');
  if (!search || !grid || !empty) return;

  function update() {
    const active = buttons.find((button) => button.getAttribute('aria-pressed') === 'true');
    const category = active?.dataset.cat ?? 'all';
    const words = search!.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const visible = cards.filter((card) => {
      const hasCategory = category === 'all' || card.dataset.cat === category;
      return hasCategory && words.every((word) => card.dataset.search?.includes(word));
    });
    cards.forEach((card) => card.classList.toggle('hidden', !visible.includes(card)));
    grid!.classList.toggle('hidden', visible.length === 0);
    empty!.hidden = visible.length > 0;
  }

  buttons.forEach((button) =>
    button.addEventListener('click', () => {
      buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      update();
    }),
  );
  search.addEventListener('input', update);
  // Peramban bisa memulihkan isi pencarian saat tombol kembali dipakai.
  window.addEventListener('pageshow', update);
}

initArticleFilter();
