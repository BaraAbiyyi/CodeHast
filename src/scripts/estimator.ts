export function initEstimator() {
  const form = document.getElementById('cost-estimator-form') as HTMLFormElement | null;
  if (!form) return;

  const websiteSelect = document.getElementById('est-website') as HTMLSelectElement | null;
  const pentestSelect = document.getElementById('est-pentest') as HTMLSelectElement | null;
  const totalEl = document.getElementById('est-total');
  const breakdownEl = document.getElementById('est-breakdown');
  const discountEl = document.getElementById('est-discount-note');
  const ctaLink = document.getElementById('est-cta') as HTMLAnchorElement | null;

  function formatRupiahClient(value: number): string {
    return `Rp ${value.toLocaleString('id-ID')}`;
  }

  function updateEstimate() {
    if (!websiteSelect || !pentestSelect || !totalEl || !breakdownEl || !ctaLink) return;

    const webOption = websiteSelect.selectedOptions[0];
    const penOption = pentestSelect.selectedOptions[0];

    const webPrice = Number(webOption?.dataset.price || 0);
    const penPrice = Number(penOption?.dataset.price || 0);
    const total = webPrice + penPrice;

    totalEl.textContent = formatRupiahClient(total);

    const parts: string[] = [];
    if (webPrice > 0 && webOption) parts.push(webOption.textContent?.trim() || 'Website');
    if (penPrice > 0 && penOption) parts.push(penOption.textContent?.trim() || 'Pentest');

    if (parts.length === 0) {
      breakdownEl.textContent =
        'Pilih minimal satu paket website atau penetration testing untuk melihat perkiraan biaya.';
    } else {
      breakdownEl.textContent = `Rincian pilihan: ${parts.join(' + ')}`;
    }

    if (discountEl) {
      discountEl.classList.toggle('hidden', !(webPrice > 0 && penPrice > 0));
    }

    const webVal = websiteSelect.value;
    const penVal = pentestSelect.value;
    if (webVal && penVal) {
      ctaLink.href = `/kontak?layanan=keduanya&paket=${encodeURIComponent(webVal)}`;
    } else if (webVal) {
      ctaLink.href = `/kontak?paket=${encodeURIComponent(webVal)}`;
    } else if (penVal) {
      ctaLink.href = `/kontak?paket=${encodeURIComponent(penVal)}`;
    } else {
      ctaLink.href = '/kontak';
    }
  }

  form.addEventListener('submit', (event) => event.preventDefault());
  websiteSelect?.addEventListener('change', updateEstimate);
  pentestSelect?.addEventListener('change', updateEstimate);
  updateEstimate();
}

initEstimator();
