const HINT_POSITIONS = [50, 36, 60, 50];
const HINT_DURATION_MS = 1400;
const HINT_VISIBLE_RATIO = 0.7;

/** Sekali saja, saat pertama terlihat: pegangan bergerak sendiri untuk menunjukkan bisa digeser. */
function playHintOnce(input: HTMLInputElement, after: HTMLElement, handle: HTMLElement) {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  let animations: Animation[] = [];
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const timing = {
        duration: HINT_DURATION_MS,
        easing: 'linear',
      };
      const easing = 'cubic-bezier(0.77, 0, 0.175, 1)';
      animations = [
        after.animate(
          HINT_POSITIONS.map((p) => ({ clipPath: `inset(0 0 0 ${p}%)`, easing })),
          timing,
        ),
        handle.animate(
          HINT_POSITIONS.map((p) => ({ transform: `translateX(${p}%)`, easing })),
          timing,
        ),
      ];
    },
    { threshold: HINT_VISIBLE_RATIO },
  );
  observer.observe(input);

  // Begitu pengunjung menyentuhnya, kendali langsung berpindah.
  const stop = () => {
    observer.disconnect();
    animations.forEach((animation) => animation.cancel());
  };
  ['pointerdown', 'focus', 'input'].forEach((name) =>
    input.addEventListener(name, stop, { once: true }),
  );
}

export function initBeforeAfter() {
  const root = document.getElementById('before-after');
  const input = root?.querySelector<HTMLInputElement>('input[type="range"]');
  const after = root?.querySelector<HTMLElement>('.after');
  const handle = root?.querySelector<HTMLElement>('.handle');
  if (!input || !after || !handle) return;

  function update() {
    const position = Number(input!.value);
    after!.style.clipPath = `inset(0 0 0 ${position}%)`;
    handle!.style.transform = `translateX(${position}%)`;
    input!.setAttribute('aria-valuetext', `${position}% sebelum, ${100 - position}% sesudah`);
  }

  input.addEventListener('input', update);
  window.addEventListener('pageshow', update);
  update();
  playHintOnce(input, after, handle);
}

initBeforeAfter();
