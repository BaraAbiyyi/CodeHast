const CLOSE_DELAY_MS = 120;
const SCROLLED_AFTER_PX = 8;
/** Perubahan posisi gulir sebesar ini, dibanding tinggi layar, dianggap lompatan. */
const JUMP_RATIO = 0.5;

/** Klik dari papan ketik punya detail 0. Aksi papan ketik tampil tanpa gerak. */
const isKeyboardClick = (event: MouseEvent) => event.detail === 0;

function initScrolledHeader(header: HTMLElement) {
  const update = () => header.toggleAttribute('data-scrolled', window.scrollY > SCROLLED_AFTER_PX);
  window.addEventListener('scroll', update, { passive: true });
  update();
}

/** Tombol utama di pembuka halaman berpindah ke header begitu tersentuh header, dan sebaliknya. */
function initHeaderCta(header: HTMLElement) {
  const source = document.querySelector<HTMLElement>(
    "main > section:first-of-type a.button-primary[href^='/kontak']",
  );
  const target = header.querySelector<HTMLElement>('.header-cta');
  if (!source || !target) return;
  let lastY = window.scrollY;
  // Sebelum ada guliran dari pengunjung, perubahan posisi berasal dari peramban (muat ulang, kembali).
  let isHandScroll = false;

  function trackDistance(from: DOMRect, headerBox: DOMRect) {
    if (!target || target.offsetWidth === 0) return;
    // Saat melompat jauh, titik awalnya ditahan di tepi bawah header supaya geraknya tetap pendek.
    const fromTop = Math.max(from.top, headerBox.bottom);
    target.style.setProperty('--dx', `${from.left - headerBox.left - target.offsetLeft}px`);
    target.style.setProperty('--dy', `${fromTop - headerBox.top - target.offsetTop}px`);
    target.style.setProperty('--sx', String(from.width / target.offsetWidth));
    target.style.setProperty('--sy', String(from.height / target.offsetHeight));
  }

  async function returnSource() {
    await Promise.allSettled(target?.getAnimations().map((animation) => animation.finished) ?? []);
    if (!header.hasAttribute('data-past-cta')) source?.removeAttribute('data-cta-away');
  }

  function update() {
    if (!source || !target) return;
    const from = source.getBoundingClientRect();
    const headerBox = header.getBoundingClientRect();
    const isPast = from.top < headerBox.bottom;
    const isJump = Math.abs(window.scrollY - lastY) > window.innerHeight * JUMP_RATIO;
    lastY = window.scrollY;
    trackDistance(from, headerBox);
    if (isPast === header.hasAttribute('data-past-cta')) return;
    target.toggleAttribute('data-instant', isJump || !isHandScroll);
    // Di layar tersempit tombol header tidak ada, jadi tombol asalnya tetap di tempat.
    if (isPast && target.offsetWidth > 0) source.setAttribute('data-cta-away', '');
    header.toggleAttribute('data-past-cta', isPast);
    if (!isPast) void returnSource();
  }

  ['wheel', 'touchstart', 'pointerdown'].forEach((name) =>
    window.addEventListener(name, () => (isHandScroll = true), { passive: true }),
  );
  window.addEventListener('keydown', () => (isHandScroll = false));
  window.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

function initDropdowns(header: HTMLElement) {
  const groups = Array.from(header.querySelectorAll<HTMLElement>('[data-nav-group]'));

  function setOpen(group: HTMLElement, open: boolean, instant = false) {
    group.toggleAttribute('data-instant', instant);
    group.querySelector('button')?.setAttribute('aria-expanded', String(open));
  }

  function openOnly(target: HTMLElement, instant = false) {
    // Berpindah dari satu menu ke menu lain langsung berganti, tanpa membuka ulang.
    const hadOpen = groups.some(
      (group) => group !== target && group.querySelector('[aria-expanded="true"]'),
    );
    groups.forEach((group) => setOpen(group, group === target, instant || hadOpen));
  }

  groups.forEach((group) => {
    const button = group.querySelector('button');
    let timer = 0;

    group.addEventListener('pointerenter', (event) => {
      if (event.pointerType !== 'mouse') return;
      window.clearTimeout(timer);
      if (button?.getAttribute('aria-expanded') !== 'true') openOnly(group);
    });
    group.addEventListener('pointerleave', (event) => {
      if (event.pointerType !== 'mouse') return;
      timer = window.setTimeout(() => setOpen(group, false), CLOSE_DELAY_MS);
    });
    button?.addEventListener('click', (event) => {
      const isOpen = button.getAttribute('aria-expanded') === 'true';
      const isKeyboard = isKeyboardClick(event);
      // Kursor sudah membuka menu lewat hover, jadi klik tidak langsung menutupnya lagi.
      if (isOpen && !isKeyboard && window.matchMedia('(hover: hover)').matches) return;
      if (isOpen) setOpen(group, false, isKeyboard);
      else openOnly(group, isKeyboard);
    });
    group.addEventListener('focusout', (event) => {
      if (!group.contains(event.relatedTarget as Node | null)) setOpen(group, false, true);
    });
    group.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || button?.getAttribute('aria-expanded') !== 'true') return;
      setOpen(group, false, true);
      button.focus();
    });
  });

  document.addEventListener('pointerdown', (event) => {
    if (!header.contains(event.target as Node)) groups.forEach((group) => setOpen(group, false));
  });
}

function initDrawer() {
  const toggle = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-nav') as HTMLDialogElement | null;
  if (!toggle || !drawer) return;

  toggle.addEventListener('click', (event) => {
    drawer.toggleAttribute('data-instant', isKeyboardClick(event));
    drawer.showModal();
  });
  document.getElementById('mobile-nav-close')?.addEventListener('click', (event) => {
    drawer.toggleAttribute('data-instant', isKeyboardClick(event));
    drawer.close();
  });
  drawer.addEventListener('cancel', () => drawer.setAttribute('data-instant', ''));
  // Klik pada latar di luar laci diterima oleh elemen dialog itu sendiri.
  drawer.addEventListener('click', (event) => {
    const box = drawer.getBoundingClientRect();
    if (event.target === drawer && event.clientX < box.left) drawer.close();
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', () => drawer.close());
}

const header = document.getElementById('site-header');
if (header) {
  initScrolledHeader(header);
  initHeaderCta(header);
  initDropdowns(header);
}
initDrawer();
