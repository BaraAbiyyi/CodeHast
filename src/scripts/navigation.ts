const CLOSE_DELAY_MS = 120;
const SCROLLED_AFTER_PX = 8;

/** Klik dari papan ketik punya detail 0. Aksi papan ketik tampil tanpa gerak. */
const isKeyboardClick = (event: MouseEvent) => event.detail === 0;

function initScrolledHeader(header: HTMLElement) {
  const update = () => header.toggleAttribute('data-scrolled', window.scrollY > SCROLLED_AFTER_PX);
  window.addEventListener('scroll', update, { passive: true });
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
  initDropdowns(header);
}
initDrawer();
