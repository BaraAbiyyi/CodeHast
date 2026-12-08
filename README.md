# CodeHast — Website Company Profile & Penjualan Jasa

Website resmi **CodeHast**, usaha jasa mahasiswa Teknik Informatika (Eko Saputro & Bara Abiyyi Muslimin) di Kota Tegal untuk **Pembuatan Website** dan **Penetration Testing Website**.

Dibangun dengan **Astro 5** (output statis), **Tailwind CSS v4**, **TypeScript strict**, font self-hosted (`@fontsource-variable/plus-jakarta-sans`), tanpa permintaan jaringan pihak ketiga saat halaman dimuat, serta header keamanan ketat (`public/_headers`).

## Menjalankan Secara Lokal

Prasyarat: **Node.js 20+** dan **npm**.

```bash
npm install
npm run dev
```

Buka `http://localhost:4321` di peramban.

### Perintah yang Tersedia

| Perintah               | Fungsi                                                           |
| ---------------------- | ---------------------------------------------------------------- |
| `npm run dev`          | Menjalankan server pengembangan lokal                            |
| `npm run check`        | Memeriksa tipe TypeScript dan template Astro (`astro check`)     |
| `npm run build`        | Menjalankan `astro check` lalu membangun situs statis ke `dist/` |
| `npm run preview`      | Menjalankan pratinjau hasil build `dist/` secara lokal           |
| `npm run lint`         | Menjalankan ESLint (termasuk aturan aksesibilitas `jsx-a11y`)    |
| `npm run format:check` | Mengecek format kode dengan Prettier                             |

## Mengisi Variabel Lingkungan (`.env`)

Salin `.env.example` menjadi `.env` (jangan pernah meng-commit `.env` ke repositori):

```bash
cp .env.example .env
```

Isi variabel berikut:

- `PUBLIC_SITE_URL` — URL final situs (mis. `https://codehast.id`)
- `PUBLIC_WHATSAPP_NUMBER` — Nomor WhatsApp internasional tanpa tanda `+` (mis. `62812xxxxxxxx`)
- `PUBLIC_CONTACT_EMAIL` — Alamat surel resmi usaha
- `PUBLIC_FORM_ENDPOINT` — Endpoint penerima formulir JSON (mis. Formspree / Web3Forms / Cloudflare Worker). Jika dikosongkan, tombol kirim API otomatis disembunyikan dan pengunjung diarahkan ke jalur WhatsApp/email.
- `PUBLIC_ANALYTICS_SRC` & `PUBLIC_ANALYTICS_ID` — _(Opsional)_ URL skrip dan ID situs untuk analitik ramah privasi (mis. Umami). Jika kosong, tidak ada skrip analitik yang dimuat.

> **Penting:** Jika mengisi `PUBLIC_FORM_ENDPOINT`, tambahkan domain endpoint tersebut ke direktif `connect-src` di `public/_headers`.

Daftar lengkap bagian yang masih bertanda `[ISI: ...]` tersedia di [`TODO-PLACEHOLDER.md`](./TODO-PLACEHOLDER.md).

## Mengubah Konten

Seluruh konten dipisahkan dari kode tata letak agar mudah diperbarui:

- **Informasi umum, kontak, & tim:** `src/data/site.ts`
- **Daftar paket & ketentuan umum:** `src/data/packages.ts`
- **Daftar FAQ:** `src/data/faq.ts`
- **Portofolio / studi kasus:** berkas Markdown di `src/content/projects/*.md`
- **Artikel blog:** berkas Markdown di `src/content/articles/*.md`
- **Ilustrasi mockup & aset visual:** `public/img/portofolio/*.svg`, `public/img/hero-mockup.svg`, `src/assets/logo.svg`, dan `public/favicon.svg`

## Deploy ke Cloudflare Pages atau Netlify

Situs ini menghasilkan file HTML statis penuh di folder `dist/`, dan sudah dilengkapi `public/_headers` serta `public/robots.txt` yang kompatibel dengan Cloudflare Pages dan Netlify.

### Cloudflare Pages

1. Hubungkan repositori Git ke **Cloudflare Pages**.
2. Atur **Build command**: `npm run build`
3. Atur **Build output directory**: `dist`
4. Tambahkan variabel lingkungan (`PUBLIC_SITE_URL`, `PUBLIC_WHATSAPP_NUMBER`, `PUBLIC_CONTACT_EMAIL`, `PUBLIC_FORM_ENDPOINT`) di dashboard **Settings → Environment variables**.
5. Pastikan fitur **Always Use HTTPS** aktif di pengaturan SSL/TLS domain Cloudflare Anda.

### Netlify

1. Impor repositori Git di **Netlify**.
2. Atur **Build command**: `npm run build`
3. Atur **Publish directory**: `dist`
4. Tambahkan variabel lingkungan di **Site configuration → Environment variables**.
5. Berkas `dist/_headers` akan otomatis dibaca Netlify untuk menerapkan header keamanan (`HSTS`, `CSP`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `COOP`).

## Dokumentasi Tambahan

- [`DECISIONS.md`](./DECISIONS.md) — Catatan keputusan teknis dan penyesuaian terhadap PRD.
- [`TODO-PLACEHOLDER.md`](./TODO-PLACEHOLDER.md) — Daftar placeholder `[ISI: ...]` yang harus dilengkapi pemilik usaha sebelum rilis publik.
