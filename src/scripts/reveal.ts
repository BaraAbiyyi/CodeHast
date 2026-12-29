const VISIBLE_MARGIN = '0px 0px -10% 0px';

/** Elemen di bawah layar disembunyikan dulu, lalu muncul sekali saat digulir. */
function initReveal() {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const pending = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]')).filter(
    (el) => el.getBoundingClientRect().top > window.innerHeight,
  );
  const observer = new IntersectionObserver(
    (entries) => {
      const reached = entries
        .filter((entry) => entry.isIntersecting)
        .map((entry) => pending.indexOf(entry.target as HTMLElement));
      if (reached.length === 0) return;
      // Yang terlewat saat melompat jauh (tombol End, tautan jangkar) ikut ditampilkan.
      pending.slice(0, Math.max(...reached) + 1).forEach((el) => {
        el.dataset.reveal = 'shown';
        observer.unobserve(el);
      });
    },
    { rootMargin: VISIBLE_MARGIN },
  );
  pending.forEach((el) => {
    el.dataset.reveal = 'pending';
    observer.observe(el);
  });
}

initReveal();
