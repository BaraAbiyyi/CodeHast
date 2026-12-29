interface PackageOption {
  id: string;
  kategori: 'website' | 'pentest';
  label: string;
}

const PACKAGE_OPTIONS: PackageOption[] = [
  { id: 'website-starter', kategori: 'website', label: 'Website Starter (Rp 1.500.000)' },
  { id: 'website-business', kategori: 'website', label: 'Website Business (Rp 3.000.000)' },
  { id: 'website-ecommerce', kategori: 'website', label: 'Website E-Commerce (Rp 5.000.000)' },
  { id: 'pentest-basic', kategori: 'pentest', label: 'Pentest Basic (Rp 2.000.000)' },
  { id: 'pentest-advanced', kategori: 'pentest', label: 'Pentest Advanced (Rp 4.000.000)' },
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^(?:\+?62|0)[0-9\s-]{8,15}$/;

function isValidContact(raw: string): boolean {
  const val = raw.trim();
  if (EMAIL_RE.test(val)) return true;
  const normalized = val.replace(/[\s-]/g, '');
  return PHONE_RE.test(normalized);
}

function isValidHttpUrl(raw: string): boolean {
  try {
    const parsed = new URL(raw.trim());
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function initQuoteForm() {
  const form = document.getElementById('quote-form') as HTMLFormElement | null;
  if (!form) return;

  const loadedAt = Date.now();
  const endpoint = (form.dataset.endpoint || '').trim();
  const waNumber = (form.dataset.whatsapp || '').replace(/\D/g, '');

  const namaInput = document.getElementById('qf-nama') as HTMLInputElement;
  const kontakInput = document.getElementById('qf-kontak') as HTMLInputElement;
  const usahaInput = document.getElementById('qf-usaha') as HTMLInputElement;
  const layananSelect = document.getElementById('qf-layanan') as HTMLSelectElement;
  const paketSelect = document.getElementById('qf-paket') as HTMLSelectElement;
  const pentestFields = document.getElementById('qf-pentest-fields');
  const urlInput = document.getElementById('qf-url') as HTMLInputElement;
  const authorityCheckbox = document.getElementById('qf-wewenang') as HTMLInputElement;
  const pesanTextarea = document.getElementById('qf-pesan') as HTMLTextAreaElement;
  const privasiCheckbox = document.getElementById('qf-privasi') as HTMLInputElement;
  const honeypotInput = document.getElementById('qf-honeypot') as HTMLInputElement;

  const errorBox = document.getElementById('qf-error-summary');
  const submitBtn = document.getElementById('qf-submit') as HTMLButtonElement | null;
  const waBtn = document.getElementById('qf-whatsapp-btn') as HTMLButtonElement | null;
  const fallbackBox = document.getElementById('qf-fallback-box');
  const fallbackWaLink = document.getElementById('qf-fallback-wa') as HTMLAnchorElement | null;

  function includesPentest(layanan: string): boolean {
    return layanan === 'pentest' || layanan === 'keduanya';
  }

  function populatePackages(layanan: string, preferredPackageId?: string) {
    const allowed =
      layanan === 'keduanya'
        ? PACKAGE_OPTIONS
        : PACKAGE_OPTIONS.filter((opt) => opt.kategori === layanan);

    paketSelect.innerHTML = '';
    const emptyOpt = document.createElement('option');
    emptyOpt.value = '';
    emptyOpt.textContent = 'Belum yakin / konsultasikan dulu';
    paketSelect.appendChild(emptyOpt);

    allowed.forEach((opt) => {
      const el = document.createElement('option');
      el.value = opt.id;
      el.textContent = opt.label;
      if (preferredPackageId && opt.id === preferredPackageId) {
        el.selected = true;
      }
      paketSelect.appendChild(el);
    });
  }

  function syncPentestVisibility() {
    const needsPentest = includesPentest(layananSelect.value);
    pentestFields?.classList.toggle('hidden', !needsPentest);
    urlInput.required = needsPentest;
    authorityCheckbox.required = needsPentest;
  }

  function setFieldError(id: string, message: string) {
    const el = document.getElementById(id);
    if (el) el.textContent = message;
  }

  function clearErrors() {
    [
      'err-nama',
      'err-kontak',
      'err-layanan',
      'err-url',
      'err-wewenang',
      'err-pesan',
      'err-privasi',
    ].forEach((id) => setFieldError(id, ''));
    if (errorBox) {
      errorBox.classList.add('hidden');
      errorBox.textContent = '';
    }
  }

  function buildWhatsAppMessage(): string {
    const selectedPaketText =
      paketSelect.value && paketSelect.selectedOptions[0]
        ? paketSelect.selectedOptions[0].textContent?.trim()
        : '';
    const layananLabel =
      layananSelect.value === 'website'
        ? 'Pembuatan Website'
        : layananSelect.value === 'pentest'
          ? 'Penetration Testing'
          : 'Website + Penetration Testing';

    const lines = [
      'Halo CodeHast, saya ingin meminta penawaran layanan.',
      `Nama: ${namaInput.value.trim()}`,
      `Kontak: ${kontakInput.value.trim()}`,
    ];

    if (usahaInput.value.trim()) {
      lines.push(`Usaha/Lembaga: ${usahaInput.value.trim()}`);
    }
    lines.push(`Layanan: ${layananLabel}`);
    if (selectedPaketText) {
      lines.push(`Paket: ${selectedPaketText}`);
    }
    if (includesPentest(layananSelect.value) && urlInput.value.trim()) {
      lines.push(`URL Target: ${urlInput.value.trim()}`);
      lines.push('Pernyataan: Saya pemilik/berwenang atas sistem ini.');
    }
    if (pesanTextarea.value.trim()) {
      lines.push(`Catatan: ${pesanTextarea.value.trim()}`);
    }
    return lines.join('\n');
  }

  function buildWaHref(message: string): string {
    const encoded = encodeURIComponent(message);
    return waNumber
      ? `https://wa.me/${waNumber}?text=${encoded}`
      : `https://wa.me/?text=${encoded}`;
  }

  function validateForm(checkMinTime: boolean): {
    valid: boolean;
    firstInvalid: HTMLElement | null;
    messages: string[];
  } {
    clearErrors();
    const messages: string[] = [];
    const invalidFields: HTMLElement[] = [];

    function addErr(field: HTMLElement, errId: string, msg: string) {
      setFieldError(errId, msg);
      messages.push(msg);
      invalidFields.push(field);
    }

    const nama = namaInput.value.trim();
    if (nama.length < 2 || nama.length > 80) {
      addErr(namaInput, 'err-nama', 'Nama wajib diisi antara 2 sampai 80 karakter.');
    }

    if (!isValidContact(kontakInput.value)) {
      addErr(
        kontakInput,
        'err-kontak',
        'Masukkan nomor WhatsApp aktif (mis. 0812...) atau alamat email yang valid.',
      );
    }

    if (!layananSelect.value) {
      addErr(layananSelect, 'err-layanan', 'Pilih layanan yang dibutuhkan.');
    }

    if (includesPentest(layananSelect.value)) {
      if (!isValidHttpUrl(urlInput.value)) {
        addErr(
          urlInput,
          'err-url',
          'Masukkan URL website yang valid diawali https:// atau http://.',
        );
      }
      if (!authorityCheckbox.checked) {
        addErr(
          authorityCheckbox,
          'err-wewenang',
          'Untuk layanan pentest, Anda wajib menyatakan memiliki wewenang atas sistem tersebut.',
        );
      }
    }

    if (pesanTextarea.value.length > 1000) {
      addErr(pesanTextarea, 'err-pesan', 'Pesan maksimal 1000 karakter.');
    }

    if (!privasiCheckbox.checked) {
      addErr(
        privasiCheckbox,
        'err-privasi',
        'Silakan centang persetujuan Kebijakan Privasi sebelum melanjutkan.',
      );
    }

    if (checkMinTime && Date.now() - loadedAt < 3000) {
      messages.push('Mohon periksa kembali isian Anda beberapa detik sebelum mengirim.');
    }

    const firstInvalid = invalidFields[0] ?? null;
    if (messages.length > 0 && errorBox) {
      errorBox.textContent = messages[0];
      errorBox.classList.remove('hidden');
      firstInvalid?.focus();
    }

    return { valid: messages.length === 0, firstInvalid, messages };
  }

  // Apply URL query params (?paket= and ?layanan=)
  const params = new URLSearchParams(window.location.search);
  const queryPaket = params.get('paket')?.trim() || '';
  const queryLayanan = params.get('layanan')?.trim() || '';

  let initialLayanan = 'website';
  if (queryLayanan === 'pentest' || queryLayanan === 'keduanya' || queryLayanan === 'website') {
    initialLayanan = queryLayanan;
  } else if (queryPaket.startsWith('pentest-')) {
    initialLayanan = 'pentest';
  }

  const secondPackage = PACKAGE_OPTIONS.find(
    (opt) => opt.kategori === 'pentest' && opt.id === params.get('pentest'),
  );
  if (secondPackage && initialLayanan === 'keduanya' && !pesanTextarea.value) {
    pesanTextarea.value = `Paket uji keamanan yang diminati: ${secondPackage.label}.`;
  }

  layananSelect.value = initialLayanan;
  populatePackages(initialLayanan, queryPaket);
  syncPentestVisibility();

  layananSelect.addEventListener('change', () => {
    populatePackages(layananSelect.value);
    syncPentestVisibility();
  });

  waBtn?.addEventListener('click', () => {
    if (honeypotInput.value.trim() !== '') return;
    const { valid } = validateForm(false);
    if (!valid) return;
    const url = buildWaHref(buildWhatsAppMessage());
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    // Honeypot check: ignore silently
    if (honeypotInput.value.trim() !== '') return;

    if (!endpoint) return;

    const { valid } = validateForm(true);
    if (!valid) return;

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Mengirim permintaan...';
    }

    const payload = {
      nama: namaInput.value.trim(),
      kontak: kontakInput.value.trim(),
      jenis_usaha: usahaInput.value.trim() || undefined,
      layanan: layananSelect.value,
      paket: paketSelect.value || undefined,
      url_target: includesPentest(layananSelect.value) ? urlInput.value.trim() : undefined,
      pernyataan_wewenang: includesPentest(layananSelect.value)
        ? authorityCheckbox.checked
        : undefined,
      pesan: pesanTextarea.value.trim() || undefined,
      persetujuan_privasi: privasiCheckbox.checked,
      waktu: new Date().toISOString(),
    };

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error('Gagal mengirim');
      }

      window.location.href = '/terima-kasih';
    } catch {
      if (errorBox) {
        errorBox.textContent =
          'Pengiriman formulir gagal terhubung ke server. Silakan gunakan tombol Kirim lewat WhatsApp di bawah agar permintaan Anda tetap langsung kami terima.';
        errorBox.classList.remove('hidden');
      }
      if (fallbackBox && fallbackWaLink) {
        fallbackWaLink.href = buildWaHref(buildWhatsAppMessage());
        fallbackBox.classList.remove('hidden');
      }
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.textContent = 'Kirim Permintaan Penawaran';
      }
    }
  });
}

initQuoteForm();
