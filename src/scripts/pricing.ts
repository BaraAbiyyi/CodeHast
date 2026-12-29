import { buildQuoteHref } from '@/scripts/quote-href';

const SWAP_MS = 200;
const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)';
const formatPrice = (value: number) => `Rp ${value.toLocaleString('id-ID')}`;

/** Sakelar menambahkan harga uji keamanan ke setiap paket website. */
function initPricing() {
  const root = document.getElementById('pricing-plans');
  if (!root) return;
  const plans = Array.from(root.querySelectorAll<HTMLElement>('[data-plan]'));
  const canMove = window.matchMedia('(prefers-reduced-motion: no-preference)');

  function update(isAnimated: boolean) {
    const addon = root!.querySelector<HTMLInputElement>('input[name="addon"]:checked');
    if (!addon) return;
    const addonPrice = Number(addon.dataset.price);

    plans.forEach((plan) => {
      const price = plan.querySelector<HTMLElement>('[data-plan-price]');
      const detail = plan.querySelector<HTMLElement>('[data-plan-detail]');
      const link = plan.querySelector('a');
      if (!price || !detail || !link) return;
      detail.dataset.original ??= detail.textContent?.trim();

      const next = formatPrice(Number(plan.dataset.base) + addonPrice);
      if (price.textContent?.trim() !== next) {
        price.textContent = next;
        if (isAnimated && canMove.matches) {
          price.animate([{ opacity: 0, transform: 'translateY(8px)' }, {}], {
            duration: SWAP_MS,
            easing: EASE_OUT,
          });
        }
      }
      detail.textContent = addon.value
        ? `Termasuk ${addon.dataset.name} ${formatPrice(addonPrice)}. Ujinya ${addon.dataset.days}.`
        : (detail.dataset.original ?? '');
      link.href = buildQuoteHref(plan.dataset.plan ?? '', addon.value);
    });
  }

  root.addEventListener('change', (event) =>
    update(!(event.target as HTMLElement).matches(':focus-visible')),
  );
  window.addEventListener('pageshow', () => update(false));
  update(false);
}

initPricing();
