# DECISIONS.md — Catatan Keputusan Teknis & Penyimpangan PRD

Dokumen ini mencatat keputusan default untuk hal-hal yang bersifat opsional/ambigu di `PRD-AGENT.md` dan `prd.md`, serta penyimpangan atau penyesuaian teknis selama pembangunan website CodeHast.

## 1. Sumber Acuan
- `PRD-AGENT.md` dijadikan acuan utama spesifikasi teknis, struktur direktori, token desain, data paket, alur formulir, header keamanan, dan fase pengerjaan.
- `prd.md` dijadikan referensi pelengkap konteks proposal (seperti detail tabel paket dan latar belakang UMKM Tegal).

## 2. Repositori Git Terpisah
- Direktori proyek `CodeHast` diinisialisasi sebagai repositori Git mandiri (`git init`, branch `main`) agar riwayat commit per fase terisolasi dari direktori induk pengguna.

## 3. Stack & Versi Paket
- **Astro 5** dengan mode output `static` (`astro.config.mjs`) dan TypeScript `strict`.
- **Tailwind CSS v4** melalui `@tailwindcss/vite` untuk integrasi resmi Astro 5 tanpa konfigurasi runtime tambahan.
- **Ikon**: SVG inline berbasis komponen / langsung di template agar nol permintaan jaringan eksternal dan ukuran bundel minimal.
- **Font**: `@fontsource-variable/plus-jakarta-sans` diimpor secara lokal sehingga tidak ada permintaan ke Google Fonts CDN.

## 4. Keamanan & Kebijakan CSP (`public/_headers`)
- Header `Content-Security-Policy` memakai `script-src 'self'` tanpa `'unsafe-inline'`.
- Seluruh interaktivitas klien (menu mobile, filter portofolio, tab paket, kalkulator estimasi, formulir penawaran) ditulis menggunakan bundel `<script>` Astro eksternal (`/ _astro/*.js`) — tanpa skrip `is:inline` atau event handler inline (`onclick`, dll.).
- Skrip JSON-LD menggunakan `<script type="application/ld+json">` yang merupakan blok data terstruktur (bukan skrip eksekusi).
- Pada `connect-src`, placeholder `[ISI: domain endpoint formulir]` tetap dipertahankan sesuai `PRD-AGENT.md` Bagian 13 dan dicatat di `TODO-PLACEHOLDER.md`.

## 5. Tema Terang & Gelap (Light / Dark Mode)
- Menggunakan `prefers-color-scheme` dengan CSS custom properties persis seperti Bagian 4 `PRD-AGENT.md`.
- Tidak menambahkan toggle tema manual berbasis `localStorage` untuk menjaga kesederhanaan, nol penyimpanan lokal, dan ukuran JS awal di bawah batas 50 KB.

## 6. Label Proyek Demo & Proyek Internal
- Proyek 1–5 (`warung-bahari-rasa`, `smk-nusa-mandiri`, `poci-tegal-store`, `pentest-distro-kita`, `pentest-komunitas-hijau`) berstatus `demo` dan menampilkan badge **"Proyek Demo"** pada kartu maupun banner halaman detail.
- Proyek 6 (`website-codehast`) berjenis `internal`. Untuk memenuhi sekaligus aturan umum ("semua proyek portofolio berstatus demo") dan aturan khusus Bagian 9 `PRD-AGENT.md` (`jenis=internal` banner diganti *"Proyek internal CodeHast."*), kartu proyek menampilkan badge **"Proyek Internal · Proyek Demo"** dan halaman detail menampilkan banner *"Proyek internal CodeHast."* beserta catatan hasil uji mandiri.

## 7. Aset Visual Lokal
- Logo (`src/assets/logo.svg`) dan favicon (`public/favicon.svg`) dibuat sebagai SVG geometris (`</>` + perisai + wordmark CodeHast).
- Enam ilustrasi portofolio dibuat sebagai file SVG lokal di `public/img/portofolio/*.svg` bergaya mockup antarmuka abstrak tanpa teks merek palsu.
- Gambar Open Graph default (`public/og-default.png`, 1200×630 px) dibuat secara lokal saat fase pembangunan tanpa sumber eksternal.
- Avatar tim pada halaman `/tentang` memakai SVG inisial (`ES` dan `BA`) tanpa foto stok/palsu.

## 8. Penyesuaian Minor Konten
- **Tanggal proyek & artikel**: menggunakan tanggal Desember 2026 sesuai tanggal penyusunan PRD (`Desember 2026`).
- **Tab Halaman Paket & Filter Portofolio**: diimplementasikan dengan kontrol aksesibel (`role="tablist"` / tombol filter dengan `aria-pressed`) yang tetap menampilkan seluruh bagian/konten secara bermakna apabila JS dimatikan (progressive enhancement).
- **Kalkulator Estimasi (`CostEstimator`)**: berjalan penuh di sisi klien tanpa library tambahan, memungkinkan pemilihan 1 paket Website (opsional) + 1 paket Pentest (opsional) + opsi pemeriksaan keamanan ringan catatan konsultasi, serta menampilkan total perkiraan dan catatan *"Perkiraan biaya; harga final ditentukan setelah konsultasi."*
