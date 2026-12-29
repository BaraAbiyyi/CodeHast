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
- **Font**: `@fontsource-variable/geist` diimpor secara lokal sehingga tidak ada permintaan ke Google Fonts CDN.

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
- Proyek 6 (`website-codehast`) berjenis `internal`. Untuk memenuhi sekaligus aturan umum ("semua proyek portofolio berstatus demo") dan aturan khusus Bagian 9 `PRD-AGENT.md` (`jenis=internal` banner diganti _"Proyek internal CodeHast."_), kartu proyek menampilkan badge **"Proyek Internal · Proyek Demo"** dan halaman detail menampilkan banner _"Proyek internal CodeHast."_ beserta catatan hasil uji mandiri.

## 7. Aset Visual Lokal

- Logo (`src/assets/logo.svg`) dan favicon (`public/favicon.svg`) dibuat sebagai SVG geometris (`</>` + perisai + wordmark CodeHast).
- Enam ilustrasi portofolio dibuat sebagai file SVG lokal di `public/img/portofolio/*.svg` bergaya mockup antarmuka abstrak tanpa teks merek palsu.
- Gambar Open Graph default (`public/og-default.png`, 1200×630 px) dibuat secara lokal saat fase pembangunan tanpa sumber eksternal.
- Avatar tim pada halaman `/tentang` memakai SVG inisial (`ES` dan `BA`) tanpa foto stok/palsu.

## 8. Penyesuaian Minor Konten

- **Tanggal proyek & artikel**: menggunakan tanggal Desember 2026 sesuai tanggal penyusunan PRD (`Desember 2026`).
- **Tab Halaman Paket & Filter Portofolio**: diimplementasikan dengan kontrol aksesibel (`role="tablist"` / tombol filter dengan `aria-pressed`) yang tetap menampilkan seluruh bagian/konten secara bermakna apabila JS dimatikan (progressive enhancement).
- **Kalkulator Estimasi (`CostEstimator`)**: berjalan penuh di sisi klien tanpa library tambahan, memungkinkan pemilihan 1 paket Website (opsional) + 1 paket Pentest (opsional) + opsi pemeriksaan keamanan ringan catatan konsultasi, serta menampilkan total perkiraan dan catatan _"Perkiraan biaya; harga final ditentukan setelah konsultasi."_

## 9. Penyesuaian Build untuk CSP Ketat

- Pada `astro.config.mjs`, opsi `vite.build.assetsInlineLimit: 0` diaktifkan agar skrip komponen kecil (seperti menu mobile, tab paket, filter portofolio, dan kalkulator) tetap diekspor sebagai berkas JS eksternal di `/_astro/*.js` alih-alih disisipkan sebagai inline `<script>`, sehingga kebijakan `Content-Security-Policy: script-src 'self'` terpenuhi dengan nol pelanggaran konsol.
- Pada `CostEstimator.astro`, atribut inline `onsubmit="return false;"` dipindahkan ke `addEventListener('submit', ...)` di `src/scripts/estimator.ts` agar bebas dari inline event handler.

## 10. Catatan `npm audit --omit=dev` pada Astro 5

- `npm audit --omit=dev` melaporkan 5 kerentanan (1 low, 3 high, 1 critical) pada rantai dependensi `astro@5.18.2` (`astro`, `esbuild`, `sharp`, `zod`, `zod-to-ts`) dengan saran perbaikan berupa upgrade mayor ke `astro@7.4.14` (breaking change).
- Diputuskan tetap menggunakan **Astro 5** sesuai mandat Bagian 2 PRD (`Astro 5`, `output: static`, `src/content/config.ts`). Karena proyek ini hanya melakukan kompilasi statis saat build dan tidak menjalankan server SSR, `define:vars`, maupun endpoint gambar runtime di produksi, kerentanan server-side tersebut tidak masuk ke artefak statis `dist/`.

## 11. Perombakan UI: versi 3, mengikuti skill `emil-design-eng`

- Antarmuka netral hitam-putih; warna datang dari contoh kerja. Tepi memakai bayangan transparan.
- Beranda berpusat pada alat pilih paket: contoh, durasi, dan total berubah sesuai pilihan.
- Gerak hanya untuk umpan balik, perubahan keadaan, dan asal elemen. Kurva ada di `--ease-out`
  dan `--ease-in-out`, durasi interaksi paling lama 250 ms.
- Aksi lewat papan ketik tidak dianimasikan. `prefers-reduced-motion` menyisakan pudar saja.
- Gambar proyek berupa tangkapan layar halaman demo (sumber HTML di `design/demo/`).
- Tombol WhatsApp mengambang hanya tampil bila `PUBLIC_WHATSAPP_NUMBER` terisi, dan tidak
  tampil di halaman Kontak.

### Kedalaman dan gerak versi 3

- Tiga lapis permukaan: kanvas abu, panel putih terangkat, dan cekungan abu di dalam panel.
- Warna panggung contoh mengikuti merek demo yang dipilih. Warna merek CodeHast tetap hitam-putih.
- Tiga gerak di luar interaksi biasa: contoh naik sekali saat beranda dibuka (600 ms), contoh miring
  mengikuti kursor dengan pegas, dan pegangan pembanding bergerak sekali (1.400 ms) untuk menunjukkan
  bisa digeser. Ketiganya mati saat pengguna mengurangi gerak.

## 12. Versi 4: struktur situs produk, isi tetap jasa CodeHast

Bagian 11 menjelaskan versi 3. Untuk versi 4, bagian ini yang berlaku.

- Struktur mengikuti situs perangkat lunak (menu tarik-turun, hero dengan produk, pameran antarmuka,
  solusi per bidang, harga dengan sakelar), tetapi isinya jasa dan paket CodeHast yang sebenarnya.
- Palet: tinta navy `#0a1424` untuk pembuka dan penutup, putih untuk isi, biru `#2461f5` untuk aksi. Font Geist.
- Sakelar bulanan/tahunan diganti sakelar uji keamanan karena paket dibayar sekali. Total dan tautan
  penawaran ikut berubah.
- Tidak ada Sign In, buletin, testimoni, logo klien, atau angka capaian karena CodeHast belum memilikinya.
- Satu tema per bagian, tanpa tombol mode gelap. Bagian gelap memakai kelas `on-ink`.
- Antarmuka contoh di `src/components/mock/` ditulis sebagai HTML, jadi tajam di semua layar.
- Teks `[ISI: ...]` tidak lagi tampil ke pengunjung. Data yang belum ada disembunyikan atau ditulis netral.
- Gerak: hero sekali saat dibuka, kemunculan saat gulir hanya untuk elemen di bawah layar, garis langkah
  mengikuti gulir. Aksi papan ketik tanpa gerak; `prefers-reduced-motion` dihormati.

### Website demo Komunitas Hijau

- Ada di `/demo/komunitas-hijau`, terpisah dari gaya CodeHast. Tata letaknya mengacu ke template Artex:
  judul bertingkat, gambar miring, cahaya kabur, lengkung ke bagian gelap, dan kartu bertumpuk.
- Tidak ada aset atau font Artex yang dipakai. Font Federo dan Marcellus (OFL), ilustrasi dibuat dengan
  `design/demo/komunitas-hijau/ilustrasi.py`.
- `noindex` dan tidak masuk sitemap karena komunitasnya fiktif. Formulirnya tidak mengirim data.

### Panel pesanan di beranda

- Atas permintaan pengguna, panel ini memakai desain gambar acuan (dasbor kartu bank) apa adanya:
  hitam dan kuning, bukan biru CodeHast. Hanya isinya yang diganti dengan toko contoh.
- Di hero, panel sengaja dipotong di bawah dan menempel ke ujung bagian. Di bawah 900px susunan
  desktopnya dipertahankan dan sisi kanannya ikut terpotong; di ponsel hanya bawahnya. Kartu temuan
  melayang di sudut bawah tanpa menutupi pesanan yang ditandai.
- Di tab contoh dan halaman Layanan panel tampil utuh: tiga kolom mulai 900px, dua kolom mulai 560px,
  satu kolom di bawahnya.
- Bingkai browser memakai alamat `demo.codehast.id`, bukan domain karangan milik pihak lain.
- Foto produk dan poci dirender dari `design/demo/poci-tegal/produk.html`. Kemasannya fiktif.

### Tampilan bagian keamanan

- Atas permintaan pengguna, bagian keamanan mengacu ke konsol ARTEX: netral, kartu bergaris tipis,
  lencana risiko, halaman daftar temuan, dan halaman rincian. Kode, merek, dan data dari konsol itu
  tidak disalin. Isinya simulasi lab CodeHast di `src/data/security-reports.ts`.
- Warna teks lencana dibuat lebih gelap dari acuannya supaya kontrasnya cukup.

### Tombol "Minta penawaran" di header

- Di halaman yang pembukanya punya tombol ke `/kontak`, tombol header baru ada setelah tombol itu
  tersentuh header. Tombolnya tampak berpindah, jadi tidak pernah ada dua sekaligus di pembuka.
- Perpindahannya 250 ms dan hanya untuk guliran tangan. Muat ulang, tombol kembali, tautan jangkar,
  dan papan ketik langsung menampilkan hasil akhirnya.
- Halaman lain menampilkan tombol header sejak awal.
- Di `/kontak`, tombol ini tidak ada di header maupun menu ponsel karena halamannya sudah terbuka.
