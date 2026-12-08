# PRD (Agent-Ready) — Website CodeHast

> **Cara pakai:** simpan file ini sebagai `PRD.md` di akar proyek, lalu berikan ke AI agent bersama prompt di `PROMPT-AGENT.md`.
> Dokumen ini sudah memutuskan semua pilihan teknis dan konten. Jika ada yang ambigu, agent **memilih default yang masuk akal**, mencatatnya di `DECISIONS.md`, dan melanjutkan (tidak berhenti bertanya). Pengecualian hanya jika benar-benar buntu.

---

## 0. Aturan Mutlak untuk Agent

1. **Jangan mengarang fakta.** Dilarang membuat testimoni, nama klien nyata, logo klien, jumlah proyek selesai, rating, penghargaan, sertifikasi, atau statistik hasil. Satu-satunya angka statistik yang boleh dipakai ada di **Bagian 12**.
2. **Semua proyek portofolio berstatus demo.** Tampilkan label **"Proyek Demo"** pada setiap kartu dan halaman detail.
3. **Tidak ada permintaan jaringan ke pihak ketiga saat halaman dimuat** (tanpa Google Fonts CDN, tanpa skrip pelacak, tanpa gambar stok remote). Font di-host sendiri, gambar dibuat lokal (SVG/WebP).
4. **Konten studi kasus pentest tidak boleh memuat payload, perintah eksploit, atau langkah yang bisa disalahgunakan.** Cukup kategori temuan dan rekomendasi.
5. **Semua teks untuk pengguna dalam Bahasa Indonesia**, bahasa sederhana, tanpa jargon tanpa penjelasan.
6. **Tidak ada rahasia di repositori.** Konfigurasi lewat `.env` (sediakan `.env.example`).
7. **Placeholder** yang belum diketahui ditulis persis `[ISI: deskripsi]` dan didaftar di `TODO-PLACEHOLDER.md` (lihat Bagian 14).
8. Kerjakan bertahap sesuai **Bagian 15**, commit per fase dengan pesan jelas, dan jalankan pemeriksaan di **Bagian 16** sebelum menyatakan selesai.

---

## 1. Ringkasan Produk

**CodeHast** adalah usaha jasa dua orang mahasiswa Teknik Informatika (Eko Saputro dan Bara Abiyyi Muslimin) yang menjual:

1. **Pembuatan Website** (company profile, landing page, toko online sederhana).
2. **Penetration Testing Website** (pengujian keamanan terkontrol dengan izin tertulis).

**Wilayah:** Kota Tegal dan sekitarnya (pemasaran daring boleh menjangkau luar Tegal).
**Target pengunjung:** UMKM, sekolah, organisasi, komunitas; mayoritas membuka dari ponsel.

**Website ini harus:** (a) menjelaskan layanan dan harga dalam < 1 menit, (b) membangun kepercayaan, (c) mengumpulkan permintaan penawaran, (d) menjadi portofolio pertama CodeHast sehingga dibangun dengan praktik keamanan yang dijanjikan.

**Nada merek:** profesional, ramah, tepercaya, tidak menakutkan (hindari estetika peretas hijau-hitam).

---

## 2. Tech Stack (Keputusan Final)

| Hal | Keputusan |
|---|---|
| Framework | **Astro 5** (output **static**), TypeScript strict |
| Gaya | **Tailwind CSS** (v4 atau v3 sesuai versi stabil terbaru yang kompatibel dengan Astro) |
| Konten | **Astro Content Collections** (Markdown/MDX untuk artikel & proyek) + file `src/data/*.ts` atau `.yaml` untuk paket/FAQ |
| Font | **Plus Jakarta Sans** via `@fontsource-variable/plus-jakarta-sans` (self-host) |
| Ikon | `astro-icon` dengan set lokal, atau SVG inline (tanpa CDN) |
| Formulir | Kirim via `fetch` ke endpoint yang diatur `PUBLIC_FORM_ENDPOINT` (kompatibel Formspree/Web3Forms); jika kosong → tampilkan fallback WhatsApp |
| Analitik | Opsional: Umami/Plausible bila `PUBLIC_ANALYTICS_*` terisi; jika kosong, **tidak memuat apa pun** |
| Hosting target | Cloudflare Pages atau Netlify (file `public/_headers` kompatibel keduanya) |
| Paket manajer | npm |
| Kualitas | ESLint + Prettier, `astro check`, Lighthouse CI (opsional), `npm audit` |

**Dilarang:** basis data, CMS eksternal, backend kustom, library UI berat, jQuery, animasi berat yang menurunkan skor performa.

---

## 3. Struktur Proyek (Wajib Diikuti)

```
codehast/
├─ PRD.md
├─ DECISIONS.md
├─ TODO-PLACEHOLDER.md
├─ README.md
├─ .env.example
├─ astro.config.mjs
├─ package.json
├─ public/
│  ├─ _headers
│  ├─ robots.txt
│  ├─ favicon.svg
│  └─ og-default.png            # 1200x630 dibuat lokal
├─ src/
│  ├─ components/
│  │  ├─ layout/ Header.astro Footer.astro WhatsAppFab.astro
│  │  ├─ ui/ Button.astro Card.astro Badge.astro Section.astro Accordion.astro
│  │  ├─ PackageCard.astro  PackageTable.astro
│  │  ├─ ProjectCard.astro  ProcessSteps.astro  FaqList.astro
│  │  ├─ QuoteForm.astro    CostEstimator.astro  Seo.astro
│  ├─ content/
│  │  ├─ config.ts
│  │  ├─ projects/*.md
│  │  └─ articles/*.md
│  ├─ data/
│  │  ├─ site.ts        # nama, kontak, sosmed, URL
│  │  ├─ packages.ts    # semua paket (Bagian 8)
│  │  └─ faq.ts
│  ├─ layouts/BaseLayout.astro
│  ├─ pages/
│  │  ├─ index.astro
│  │  ├─ layanan/index.astro
│  │  ├─ layanan/pembuatan-website.astro
│  │  ├─ layanan/penetration-testing.astro
│  │  ├─ paket.astro
│  │  ├─ portofolio/index.astro
│  │  ├─ portofolio/[slug].astro
│  │  ├─ proses.astro
│  │  ├─ artikel/index.astro
│  │  ├─ artikel/[slug].astro
│  │  ├─ tentang.astro
│  │  ├─ faq.astro
│  │  ├─ kontak.astro
│  │  ├─ terima-kasih.astro
│  │  ├─ kebijakan-privasi.astro
│  │  ├─ etika-pengujian.astro
│  │  ├─ 404.astro
│  │  └─ sitemap integration via @astrojs/sitemap
│  ├─ scripts/ quote-form.ts  estimator.ts
│  └─ styles/global.css
└─ tests/ (opsional: Playwright smoke test)
```

---

## 4. Design System (Token Konkret)

**Warna (CSS variables, dukung light & dark via `prefers-color-scheme`):**

| Token | Light | Dark |
|---|---|---|
| `--bg` | `#F8FAFC` | `#0B1220` |
| `--surface` | `#FFFFFF` | `#111A2E` |
| `--text` | `#0F172A` | `#E5EAF3` |
| `--muted` | `#475569` | `#9AA7BD` |
| `--primary` (navy) | `#0B2545` | `#7FB0FF` |
| `--accent` (biru) | `#1D4ED8` | `#60A5FA` |
| `--cta` (amber) | `#F59E0B` | `#F59E0B` |
| `--cta-text` | `#0B2545` | `#0B2545` |
| `--success` | `#15803D` | `#4ADE80` |
| `--border` | `#E2E8F0` | `#22304A` |

Pastikan kontras teks ≥ 4,5:1 (AA).

**Tipografi:** Plus Jakarta Sans; body 16–18 px, line-height 1,6; H1 `clamp(2rem, 5vw, 3.25rem)`; heading semibold/bold.
**Spasi:** skala 4 px; kontainer maks `72rem`, padding horizontal 1rem (mobile) / 1.5rem.
**Radius:** kartu 16 px, tombol 12 px. **Bayangan:** lembut, satu level.
**Tombol:** Primer = latar `--cta` teks `--cta-text`; Sekunder = outline `--primary`. Target sentuh ≥ 44 px. Fokus terlihat jelas (outline 2 px).
**Gerak:** minimal; hormati `prefers-reduced-motion`.
**Breakpoint:** mobile-first; uji 360 / 768 / 1024 / 1280 px.
**Logo:** buat wordmark teks "CodeHast" (SVG) dengan ikon sederhana `</>` + perisai kecil; simpan di `src/assets/logo.svg`; catat di `TODO-PLACEHOLDER.md` bahwa logo resmi dapat menggantikan.
**Ilustrasi proyek:** buat 6 gambar SVG mockup (bingkai peramban/ponsel dengan blok abstrak berwarna, **tanpa teks palsu yang menyerupai merek nyata**).

---

## 5. Navigasi & Layout Global

- **Header** (sticky): logo · Layanan · Paket · Portofolio · Proses · Artikel · Tentang · tombol **Minta Penawaran** (CTA). Mobile: menu hamburger yang dapat diakses keyboard (`aria-expanded`, tutup dengan Esc).
- **Footer:** ringkasan usaha, tautan halaman, kontak (`[ISI: WhatsApp]`, `[ISI: Email]`), tautan Kebijakan Privasi & Etika Pengujian, © `{tahun} CodeHast`.
- **WhatsApp FAB** (tombol melayang kanan-bawah): tautan `https://wa.me/{nomor}?text={pesan_terenkode}`; teks default: "Halo CodeHast, saya ingin bertanya tentang layanan Anda."
- **Skip link** "Lompat ke konten" di awal halaman.
- Setiap halaman memakai `<Seo>`: title unik (≤ 60 karakter), description (≤ 160), canonical, Open Graph, Twitter card.

---

## 6. Spesifikasi Halaman

### 6.1 Beranda `/`
Urutan bagian:
1. **Hero** — H1: *"Website profesional dan aman untuk usaha Anda di Tegal."* Sub: *"CodeHast membuat website dan menguji keamanannya, dengan harga terjangkau dan laporan yang mudah dipahami."* CTA: **Lihat Paket** (`/paket`), **Minta Penawaran** (`/kontak`). Visual: mockup SVG.
2. **Dua layanan** — kartu "Pembuatan Website" dan "Penetration Testing" dengan satu kalimat + tautan.
3. **Masalah → Solusi** — 3 poin singkat (belum punya website; website rentan; tidak tahu mulai dari mana) dan cara CodeHast membantu.
4. **Paket unggulan** — 3 kartu: Website Starter, Website Business, Pentest Basic ("mulai dari").
5. **Kenapa CodeHast** — 4 poin: *Aman sejak awal*, *Harga terjangkau*, *Lokal Tegal*, *Laporan jelas*.
6. **Portofolio** — 3 proyek demo terbaru.
7. **Alur 4 langkah** — Konsultasi → Kesepakatan tertulis → Pengerjaan → Serah terima.
8. **CTA akhir** — "Ceritakan kebutuhan Anda, kami balas secepatnya." + tombol.

### 6.2 Layanan
- `/layanan`: ringkasan dua layanan dan tautan ke detail.
- `/layanan/pembuatan-website`: apa yang didapat, jenis website (profil, landing page, toko online), teknologi (disederhanakan), ringkasan paket, proses singkat, CTA.
- `/layanan/penetration-testing`: penjelasan awam ("simulasi serangan yang dikendalikan untuk menemukan celah sebelum dimanfaatkan orang lain"), cakupan (acuan OWASP Top 10), apa yang diterima (laporan temuan, tingkat risiko, rekomendasi), perbedaan **pemeriksaan keamanan ringan** vs **pentest**, kotak penting: *"Pengujian hanya dilakukan dengan izin tertulis pemilik sistem."* + tautan ke `/etika-pengujian`, ringkasan paket, CTA.

### 6.3 Paket `/paket`
- Tiga tab/anchor: **Website**, **Pentest**, **Gabungan** (komponen aksesibel: `role="tablist"`, atau cukup anchor + section tanpa JS).
- Tampilkan paket dari `src/data/packages.ts` (Bagian 8): nama, harga (format `Rp 1.500.000`), cocok untuk, fitur (centang), tidak termasuk, estimasi durasi, tombol **Pilih paket ini** → `/kontak?paket={id}`.
- Tabel perbandingan (di mobile berubah menjadi kartu bertumpuk).
- Blok **Ketentuan Umum** (Bagian 8.4).
- **Kalkulator estimasi** (`CostEstimator`): pilih paket website + paket pentest (opsional) → tampilkan total dan catatan "perkiraan, harga final setelah konsultasi". Berjalan di klien tanpa library.

### 6.4 Portofolio
- `/portofolio`: grid kartu, filter (Semua / Website / Pentest) — boleh via JS ringan atau parameter query dengan render statis. Tiap kartu: gambar SVG, judul, sektor, paket, badge **Proyek Demo**.
- `/portofolio/[slug]`: layout studi kasus: ringkasan (jenis, paket, sektor, durasi), masalah, solusi, fitur, teknologi, "hasil (target)", galeri 1–2 SVG, CTA "Butuh yang serupa? Minta penawaran". Data dari Bagian 9.

### 6.5 Proses `/proses`
Dua alur berdampingan (tab atau bagian berurutan):
- **Website:** Konsultasi → Desain (wireframe & mockup) → Pengembangan → Pengujian → Peluncuran → Serah terima & garansi 14 hari.
- **Pentest:** Perjanjian & izin tertulis → Pengumpulan informasi → Pemindaian & enumerasi → Pengujian manual (OWASP Top 10) → Laporan → Retest (Advanced) → Penghapusan data.
Tambahkan blok **Komitmen kerahasiaan**: NDA, laporan PDF dilindungi kata sandi, akses terbatas, data pengujian dihapus setelah proyek selesai.

### 6.6 Artikel
- `/artikel`: daftar kartu (judul, ringkasan, tanggal, estimasi waktu baca, kategori).
- `/artikel/[slug]`: tipografi nyaman baca, daftar isi otomatis untuk artikel panjang, CTA di akhir, JSON-LD `Article`.
- Lima artikel awal (Bagian 11).

### 6.7 Tentang `/tentang`
Cerita singkat usaha, nilai (Aman, Jujur, Jelas, Terjangkau), profil tim:
- **Eko Saputro** — Ketua; hubungan klien, pemasaran, pengujian keamanan.
- **Bara Abiyyi Muslimin** — Web developer & perancang antarmuka; pemeliharaan; administrasi keuangan.
Foto: **jangan membuat foto palsu**; pakai avatar inisial (SVG) dan tulis `[ISI: foto tim (opsional)]` di TODO. Tambahkan bagian "Cara kami menjaga kualitas" (saling meninjau hasil kerja).

### 6.8 FAQ `/faq`
Accordion aksesibel (`<details>` atau komponen dengan ARIA), isi dari `src/data/faq.ts` (Bagian 10). Tambahkan JSON-LD `FAQPage`.

### 6.9 Kontak `/kontak`
- Formulir `QuoteForm` (Bagian 7) + kartu kontak WhatsApp/email + jam respons `[ISI: jam respons]`.
- Parameter query `?paket=website-starter` memilih paket otomatis; `?layanan=pentest` memilih layanan.

### 6.10 Terima kasih `/terima-kasih`
Konfirmasi, apa yang terjadi selanjutnya (dihubungi dalam `[ISI: waktu respons]`), tautan baca artikel. `noindex`.

### 6.11 Halaman Legal
- `/kebijakan-privasi`: data yang dikumpulkan (nama, kontak, jenis usaha, layanan, URL target bila pentest, pesan), tujuan (menanggapi permintaan), dasar persetujuan, retensi (`[ISI: mis. 12 bulan]`), hak pengguna (akses, koreksi, hapus) mengacu **UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi**, kontak pengendali data, tanpa cookie pelacak. Tambahkan catatan: *"Dokumen ini ringkasan praktis, bukan nasihat hukum."*
- `/etika-pengujian`: komitmen: hanya pengujian dengan izin tertulis; ruang lingkup & jadwal disepakati; tidak mengakses/menyalin data di luar kebutuhan bukti; kerahasiaan; penghapusan data; pelaporan celah serius segera; penolakan pengujian tanpa izin.
- `/404`: pesan ramah + tautan ke Beranda & Kontak.

---

## 7. Formulir Permintaan Penawaran (`QuoteForm`)

**Kolom:**

| Kolom | Tipe | Wajib | Catatan |
|---|---|---|---|
| Nama | text | Ya | 2–80 karakter |
| Kontak | text | Ya | Nomor WhatsApp **atau** email, validasi salah satunya |
| Jenis usaha/lembaga | text | Tidak | |
| Layanan | select: Pembuatan Website / Penetration Testing / Keduanya | Ya | |
| Paket | select dinamis berdasarkan layanan | Tidak | Terisi dari query `?paket=` |
| URL website (untuk pentest) | url | Ya jika layanan memuat Pentest | hanya `http(s)://` |
| Pernyataan wewenang | checkbox: *"Saya pemilik atau berwenang atas sistem ini dan mengizinkan pengujian secara tertulis."* | Ya jika layanan memuat Pentest | |
| Pesan | textarea | Tidak | maks 1000 karakter |
| Persetujuan privasi | checkbox + tautan ke kebijakan | Ya | |
| Honeypot | input tersembunyi (`name="website_url_2"`, `tabindex=-1`, `autocomplete=off`) | — | jika terisi → abaikan kirim |

**Perilaku:**
- Validasi di klien dengan pesan galat Bahasa Indonesia, `aria-live`, fokus ke galat pertama.
- Cek waktu minimum isi (≥ 3 detik) sebagai anti-bot sederhana.
- Kirim `POST` JSON ke `PUBLIC_FORM_ENDPOINT`; sukses → redirect ke `/terima-kasih`; gagal → pesan galat + tombol alternatif **Kirim lewat WhatsApp** (pesan terisi dari data formulir).
- Jika `PUBLIC_FORM_ENDPOINT` kosong → sembunyikan tombol kirim formulir dan tampilkan **hanya** jalur WhatsApp/email, dengan catatan di `TODO-PLACEHOLDER.md`.
- Jangan menyimpan data di `localStorage`; jangan log data pribadi ke konsol.
- Tombol dinonaktifkan saat mengirim; cegah kirim ganda.

---

## 8. Data Paket (`src/data/packages.ts`)

Implementasikan **persis** nilai berikut (harga dalam rupiah, bilangan bulat).

### 8.1 Website

```ts
export const packages = [
  {
    id: "website-starter", kategori: "website", nama: "Starter", harga: 1500000,
    cocokUntuk: "Usaha kecil, kegiatan/acara, profil pribadi",
    ringkasan: "Landing page atau company profile hingga 5 halaman",
    fitur: [
      "Landing page / company profile hingga 5 halaman",
      "Desain responsif (ponsel & desktop)",
      "Domain .id dan hosting 1 tahun",
      "SSL (HTTPS)",
      "Pelatihan singkat pengelolaan",
      "Garansi perbaikan kesalahan 14 hari"
    ],
    tidakTermasuk: ["Panel pengelola konten (CMS)", "SEO dasar", "Toko online"],
    durasi: "5–7 hari kerja", unggulan: true
  },
  {
    id: "website-business", kategori: "website", nama: "Business", harga: 3000000,
    cocokUntuk: "UMKM yang ingin tampil profesional dan mudah mengelola konten",
    ringkasan: "Hingga 10 halaman dengan panel pengelola konten",
    fitur: [
      "Hingga 10 halaman",
      "Desain kustom sesuai identitas usaha, responsif",
      "Panel pengelola konten (CMS)",
      "SEO dasar",
      "Integrasi WhatsApp dan peta",
      "SSL (HTTPS)",
      "Pelatihan singkat pengelolaan",
      "Garansi perbaikan kesalahan 14 hari"
    ],
    tidakTermasuk: ["Toko online dan pembayaran daring"],
    durasi: "10–14 hari kerja", unggulan: true
  },
  {
    id: "website-ecommerce", kategori: "website", nama: "E-Commerce", harga: 5000000,
    cocokUntuk: "UMKM yang ingin berjualan online",
    ringkasan: "Toko online dengan katalog, keranjang, dan pembayaran daring",
    fitur: [
      "Katalog produk dan kategori",
      "Keranjang belanja dan checkout",
      "Integrasi pembayaran daring",
      "Panel pengelola konten dan pesanan",
      "Desain kustom, responsif",
      "SEO dasar, integrasi WhatsApp dan peta",
      "SSL (HTTPS)",
      "Pelatihan singkat pengelolaan",
      "Garansi perbaikan kesalahan 14 hari"
    ],
    tidakTermasuk: ["Biaya layanan penyedia pembayaran", "Pengelolaan stok dan pengiriman harian"],
    durasi: "14–21 hari kerja", unggulan: false
  },
```

### 8.2 Penetration Testing

```ts
  {
    id: "pentest-basic", kategori: "pentest", nama: "Basic", harga: 2000000,
    cocokUntuk: "Website UMKM, sekolah, atau organisasi sebelum/sesudah rilis",
    ringkasan: "Pemindaian kerentanan dan pengujian manual untuk 1 aplikasi web",
    fitur: [
      "Cakupan 1 aplikasi web",
      "Pemindaian kerentanan + pengujian manual berdasarkan OWASP Top 10",
      "Laporan temuan, tingkat risiko, dan rekomendasi perbaikan",
      "Laporan PDF dilindungi kata sandi"
    ],
    tidakTermasuk: ["Pengujian ulang (retest)", "Pengujian autentikasi dan API mendalam", "Presentasi hasil"],
    durasi: "5–7 hari kerja", unggulan: true
  },
  {
    id: "pentest-advanced", kategori: "pentest", nama: "Advanced", harga: 4000000,
    cocokUntuk: "Toko online atau aplikasi dengan login pengguna atau API",
    ringkasan: "Cakupan Basic plus autentikasi, API, retest, dan presentasi",
    fitur: [
      "Seluruh cakupan paket Basic",
      "Pengujian autentikasi, sesi, dan API",
      "Pengujian ulang (retest) 1 kali",
      "Sesi presentasi hasil",
      "Laporan PDF dilindungi kata sandi"
    ],
    tidakTermasuk: ["Pengujian lebih dari 1 aplikasi web", "Pengujian infrastruktur jaringan di luar ruang lingkup"],
    durasi: "10–14 hari kerja", unggulan: false
  }
];
```

### 8.3 Paket Gabungan
Tampilkan sebagai blok teks di `/paket`: *"Butuh website sekaligus yakin aman? Ambil paket Website + Pentest dan dapatkan potongan harga."* Besaran potongan: `[ISI: persen potongan paket gabungan]`; sebelum diisi, tampilkan kalimat tanpa angka dan tombol "Tanya paket gabungan" → `/kontak?layanan=keduanya`.
Tambahkan **Pemeriksaan keamanan ringan** (cek HTTPS, security header, versi CMS) sebagai penawaran awal, **hanya setelah persetujuan pemilik website**; harga `[ISI: harga/gratis]`.

### 8.4 Ketentuan Umum (tampilkan di `/paket`)
- Pembayaran: `[ISI: skema DP, usulan DP 50% dan pelunasan saat serah terima]`.
- Perpanjangan domain/hosting tahun kedua dan seterusnya tidak termasuk.
- Revisi desain: `[ISI: jumlah revisi minor]`.
- Pekerjaan di luar cakupan paket dihitung terpisah setelah disepakati.
- Pentest: syarat surat perjanjian, izin pengujian tertulis, dan NDA.
- Harga dapat berubah sesuai kebutuhan; harga final setelah konsultasi.

---

## 9. Data Portofolio (Content Collection `projects`)

Skema frontmatter (Zod): `judul`, `slug`, `jenis` (`website|pentest|internal`), `paket` (id paket atau null), `sektor`, `status` (`demo`), `ringkasan`, `masalah`, `solusi`, `fitur[]`, `teknologi[]`, `durasi`, `hasilTarget`, `gambar`, `tanggal`, `urut`.
Buat enam file `src/content/projects/*.md` berikut:

1. **warung-bahari-rasa** — *Warung Makan Bahari Rasa*; jenis website; paket `website-starter`; sektor Kuliner; masalah: dikenal lewat WhatsApp/Instagram, menu dan jam buka sering ditanyakan berulang; solusi: landing page 5 bagian (Beranda, Menu, Lokasi, Jam Buka, Kontak); fitur: daftar menu berfoto, tombol "Pesan via WhatsApp", peta, responsif, HTTPS; teknologi: Astro, Tailwind; durasi ±5 hari kerja; hasil (target): info menu dan lokasi mudah ditemukan, pemesanan satu klik.
2. **smk-nusa-mandiri** — *Profil SMK Nusa Mandiri*; website; `website-business`; Pendidikan; masalah: informasi tersebar di media sosial, calon siswa sulit menemukan jurusan dan jadwal pendaftaran; solusi: website profil 10 halaman dengan CMS; fitur: profil, jurusan, galeri, berita/pengumuman, info PPDB, kontak, peta, SEO dasar; teknologi: WordPress terkeraskan **atau** Laravel + MySQL, checklist keamanan sebelum rilis; durasi ±10–14 hari kerja; hasil (target): admin memperbarui konten sendiri.
3. **poci-tegal-store** — *Toko Teh Poci "Poci Tegal"*; website; `website-ecommerce`; Ritel/oleh-oleh; masalah: penjualan lewat chat, pencatatan manual rawan salah; solusi: toko online dengan katalog, keranjang, checkout; fitur: katalog & kategori, keranjang, checkout, pembayaran daring (mode sandbox pada demo), panel admin pesanan, notifikasi WhatsApp/email; teknologi: Laravel + MySQL atau WooCommerce; durasi ±14–21 hari kerja; hasil (target): pesanan tercatat otomatis.
4. **pentest-distro-kita** — *Studi Kasus Pentest Toko Online "Distro Kita"*; pentest; `pentest-advanced`; Fesyen/e-commerce; **catatan wajib:** dilakukan pada aplikasi lab sengaja-rentan (mis. OWASP Juice Shop/DVWA) yang dimodifikasi sebagai simulasi, bukan sistem pihak lain; ruang lingkup 1 aplikasi web + autentikasi + API; metode: pengumpulan informasi → pemindaian → pengujian manual OWASP Top 10 → laporan; contoh temuan (kategori saja): kontrol akses rusak, validasi masukan lemah, konfigurasi keamanan kurang (security header tidak ada); isi laporan: ringkasan eksekutif, daftar temuan + tingkat risiko, langkah reproduksi tingkat tinggi, rekomendasi.
5. **pentest-komunitas-hijau** — *Studi Kasus Pentest Website "Komunitas Hijau"*; pentest; `pentest-basic`; Organisasi/komunitas; instans CMS lab; contoh temuan (kategori): versi CMS/plugin usang, HTTPS tidak dipaksa, halaman admin mudah ditebak; rekomendasi: perbarui komponen, paksa HTTPS, batasi percobaan login, autentikasi dua langkah.
6. **website-codehast** — *Website CodeHast*; jenis `internal`; paket null; sektor Jasa teknologi; bukti kemampuan: situs statis, secure-by-design, skor Lighthouse tinggi; tautkan ringkasan hasil uji mandiri (`/portofolio/website-codehast` memuat tabel hasil pemeriksaan **hanya setelah benar-benar dijalankan**; sebelum itu tulis `[ISI: hasil uji mandiri setelah dijalankan]`).

Setiap halaman detail menampilkan banner: *"Ini adalah proyek demo untuk memperlihatkan format dan kemampuan CodeHast, bukan proyek klien nyata."* (untuk `jenis=internal` banner diganti *"Proyek internal CodeHast."*).

---

## 10. FAQ (`src/data/faq.ts`)

Tulis jawaban 2–4 kalimat, ramah dan jujur, untuk pertanyaan berikut (urutan tetap):

1. Apa beda paket Starter, Business, dan E-Commerce?
2. Berapa lama website selesai dibuat?
3. Apakah harga sudah termasuk domain dan hosting?
4. Siapa yang mengelola website setelah selesai? Apakah ada pelatihan?
5. Apa itu penetration testing dan apakah aman untuk website saya?
6. Apakah pengujian bisa merusak atau mengganggu website saya?
7. Mengapa pengujian harus dengan izin tertulis?
8. Bagaimana data dan laporan saya dijaga kerahasiaannya?
9. Apa yang terjadi jika ditemukan celah yang serius?
10. Bagaimana pembayaran dan revisi?
11. Apakah CodeHast bisa mengerjakan dari luar Tegal?
12. Mengapa harga CodeHast terjangkau? *(jawab jujur: dikerjakan tim mahasiswa kecil dengan biaya operasional rendah; tidak membandingkan atau menjelekkan pesaing)*

---

## 11. Artikel Awal (Content Collection `articles`)

Skema: `judul`, `slug`, `ringkasan`, `tanggal`, `kategori` (`Website|Keamanan|Bisnis`), `bacaMenit`. Tiap artikel **500–700 kata**, Bahasa Indonesia, struktur H2/H3, diakhiri CTA. Boleh memakai hanya statistik di Bagian 12.

1. **5 Alasan UMKM Tegal Perlu Website, Bukan Hanya Media Sosial** — kepemilikan identitas, kepercayaan, ditemukan di Google, katalog dan harga permanen, bukan tergantung algoritma.
2. **Apa Itu Penetration Testing? Penjelasan Sederhana untuk Pemilik Usaha** — analogi uji kunci pintu rumah dengan izin pemilik, apa yang diuji, apa yang diterima, kapan perlu.
3. **Checklist Keamanan Website UMKM: 10 Hal yang Bisa Dicek Sendiri** — HTTPS, pembaruan CMS/plugin, kata sandi kuat, akun admin, cadangan, hak akses, formulir, header dasar, pemantauan, hapus plugin tak terpakai.
4. **Kenapa Website WordPress Sering Diretas dan Cara Mencegahnya** — komponen usang, plugin tak resmi, kata sandi lemah, tanpa cadangan; langkah pencegahan konkret.
5. **Berapa Biaya Membuat Website? Cara Memilih Paket yang Tepat** — faktor biaya, jenis kebutuhan, cara memilih antara Starter/Business/E-Commerce (boleh memakai harga paket CodeHast), pertanyaan yang perlu ditanyakan ke penyedia jasa.

---

## 12. Statistik yang Boleh Dipakai (Satu-satunya)

| Fakta | Sumber untuk disebut di teks |
|---|---|
| Pengguna internet Indonesia 2026: 235.261.078 jiwa dari 287.303.234 penduduk (penetrasi 81,72%) | APJII, survei 2026 |
| Sekitar 40% UMKM di Kota Tegal belum memanfaatkan teknologi informasi dalam usahanya | Dinas Koperasi, UKM, dan Perdagangan Kota Tegal (2023), dikutip Hermayanti dkk. (2025) |
| Sekitar 35% UMKM Indonesia belum mengoptimalkan teknologi digital (data 2024); jumlah UMKM > 64 juta | Kemenko Pemberdayaan Masyarakat |
| BSSN mencatat lebih dari 5 miliar anomali trafik internet di Indonesia sepanjang 2025 (belum tentu seluruhnya serangan) | BSSN |

Sebut sumber secara singkat di dekat angka. Angka lain **tidak boleh** ditambahkan.

---

## 13. Persyaratan Non-Fungsional

**Performa:** Lighthouse mobile Performance ≥ 90; LCP < 2,5 dtk (4G); total JS halaman awal ≤ 50 KB (gzip) di luar halaman yang butuh interaksi; gambar WebP/AVIF atau SVG; `loading="lazy"` untuk gambar di bawah lipatan; `width/height` eksplisit (hindari CLS).
**Aksesibilitas:** WCAG 2.1 AA — kontras, navigasi keyboard penuh, urutan fokus logis, label formulir, `alt`, landmark (`header/nav/main/footer`), satu `h1` per halaman, `lang="id"`.
**SEO:** title/description unik; `sitemap.xml` (integrasi Astro); `robots.txt`; canonical; Open Graph + Twitter; JSON-LD `Organization`, `LocalBusiness` (area layanan Tegal; alamat jalan diisi `[ISI: alamat/area layanan]` bila tidak ada kantor, cukup `areaServed`), `Service`, `FAQPage`, `Article`, `BreadcrumbList`.
**Keamanan:** isi `public/_headers`:

```
/*
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: camera=(), microphone=(), geolocation=(), payment=()
  Cross-Origin-Opener-Policy: same-origin
  Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self' https://[ISI: domain endpoint formulir]; form-action 'self'; frame-ancestors 'none'; base-uri 'self'; object-src 'none'
```
Hindari skrip inline (atau gunakan hash/nonce). Sesuaikan `connect-src` dengan nilai `PUBLIC_FORM_ENDPOINT` dan domain analitik jika dipakai. Tidak ada `eval`. Semua tautan eksternal memakai `rel="noopener noreferrer"`.
**Privasi:** tanpa cookie dan pelacak pihak ketiga; analitik hanya jika dikonfigurasi dan ramah privasi.
**Kompatibilitas:** dua versi terbaru Chrome, Safari, Firefox, Edge; Android & iOS.
**Maintainability:** konten dari data/Markdown; komponen kecil dan bertipe; komentar hanya jika perlu; README menjelaskan menjalankan, mengubah konten, dan deploy.

---

## 14. Variabel Lingkungan & Placeholder

`.env.example`:

```
PUBLIC_SITE_URL=https://codehast.id
PUBLIC_WHATSAPP_NUMBER=            # format internasional tanpa +, mis. 62812xxxxxxx
PUBLIC_CONTACT_EMAIL=
PUBLIC_FORM_ENDPOINT=              # mis. endpoint Formspree/Web3Forms
PUBLIC_ANALYTICS_SRC=              # opsional
PUBLIC_ANALYTICS_ID=               # opsional
```

`TODO-PLACEHOLDER.md` harus mendaftar **semua** `[ISI: ...]` yang tersisa beserta file dan barisnya: nomor WhatsApp, email, endpoint formulir, domain final, jam/waktu respons, potongan paket gabungan, skema DP, jumlah revisi, masa retensi data, alamat/area layanan, logo resmi, foto tim, hasil uji mandiri, harga pemeriksaan ringan.

---

## 15. Rencana Kerja untuk Agent (Urutan Wajib)

**Fase 0 — Rencana.** Baca seluruh PRD. Tulis `DECISIONS.md` (asumsi & penyimpangan). Tampilkan rencana singkat. *Jangan menunggu persetujuan; lanjut.*

**Fase 1 — Fondasi.** Inisialisasi Astro (static, TS strict), Tailwind, font self-host, ESLint/Prettier, struktur folder, `BaseLayout`, `Seo`, token desain, komponen UI dasar, `Header/Footer/WhatsAppFab`, `_headers`, `robots.txt`, sitemap. *Commit.*

**Fase 2 — Data & Komponen.** `site.ts`, `packages.ts`, `faq.ts`, content collections + skema Zod, `PackageCard/Table`, `ProjectCard`, `ProcessSteps`, `FaqList`, `CostEstimator`. *Commit.*

**Fase 3 — Halaman.** Semua halaman Bagian 6, termasuk legal dan 404. Ilustrasi SVG proyek. *Commit per kelompok halaman.*

**Fase 4 — Formulir.** `QuoteForm` sesuai Bagian 7, fallback WhatsApp/email, halaman terima kasih. *Commit.*

**Fase 5 — Konten.** Enam proyek (Bagian 9), lima artikel (Bagian 11), FAQ (Bagian 10), teks legal. Pastikan Aturan Mutlak terpenuhi. *Commit.*

**Fase 6 — Kualitas & Keamanan.** Jalankan seluruh pemeriksaan Bagian 16, perbaiki semua temuan, perbarui `README.md`, `TODO-PLACEHOLDER.md`. *Commit akhir.*

---

## 16. Pemeriksaan & Kriteria Selesai

Jalankan dan lampirkan hasil ringkas di laporan akhir:

```bash
npm run lint
npx astro check
npm run build
npm audit --omit=dev
# opsional bila tersedia:
npx lhci autorun         # Lighthouse CI
npx playwright test      # smoke test
```

**Checklist selesai (semua harus ✔):**
- [ ] Seluruh halaman Bagian 6 ada, tertaut, dan tidak ada tautan rusak.
- [ ] Data paket dan harga **identik** dengan Bagian 8.
- [ ] Semua proyek berlabel **Proyek Demo**; tidak ada testimoni, logo klien, atau statistik di luar Bagian 12.
- [ ] Formulir: validasi, honeypot, kondisi pentest (URL + pernyataan wewenang wajib), fallback WhatsApp bekerja; tidak ada data tersimpan di `localStorage`.
- [ ] Tidak ada permintaan jaringan pihak ketiga saat memuat halaman (verifikasi di DevTools/Network atau skrip pemeriksa).
- [ ] `_headers` terpasang; tidak ada pelanggaran CSP di konsol saat menjelajah semua halaman.
- [ ] Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 90, SEO ≥ 90, Best Practices ≥ 95 (laporkan nilai nyata; jika tidak bisa dijalankan, katakan jelas).
- [ ] Navigasi keyboard penuh; skip link bekerja; kontras AA.
- [ ] Sitemap, robots, canonical, OG, JSON-LD valid.
- [ ] `README.md`, `DECISIONS.md`, `TODO-PLACEHOLDER.md` lengkap.
- [ ] `npm run build` sukses tanpa peringatan penting; `npm audit` tanpa kerentanan High/Critical (atau dijelaskan).

**Laporan akhir agent** (singkat): daftar yang dikerjakan, hasil pemeriksaan (angka nyata), daftar placeholder yang harus diisi pemilik, dan keputusan yang menyimpang dari PRD.

---

## 17. Di Luar Lingkup (Jangan Dikerjakan)

Pembayaran online, portal klien/dashboard, basis data, sistem langganan perawatan, multi-bahasa, CMS eksternal, live chat, pop-up/banner iklan, fitur "scan website otomatis" untuk pengunjung (berisiko hukum dan penyalahgunaan).
