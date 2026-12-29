const KEY_STEP: Record<string, number> = { ArrowRight: 1, ArrowLeft: -1 };

function initProductTabs() {
  const views = document.getElementById('product-views');
  const tabs = Array.from(document.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  if (!views || tabs.length === 0) return;

  function select(selected: HTMLButtonElement, isKeyboard: boolean) {
    views!.toggleAttribute('data-instant', isKeyboard);
    tabs.forEach((tab) => {
      const isSelected = tab === selected;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.tabIndex = isSelected ? 0 : -1;
      const panel = document.getElementById(tab.getAttribute('aria-controls') ?? '');
      panel?.toggleAttribute('data-active', isSelected);
    });
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', (event) => select(tab, event.detail === 0));
    tab.addEventListener('keydown', (event) => {
      const step = KEY_STEP[event.key];
      if (!step) return;
      event.preventDefault();
      const next = tabs[(index + step + tabs.length) % tabs.length];
      select(next, true);
      next.focus();
    });
  });
}

initProductTabs();
