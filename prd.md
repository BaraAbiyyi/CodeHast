# PRD — Website CodeHast

**Produk:** Website company profile & penjualan jasa CodeHast
**Jasa yang dijual:** Pembuatan Website dan Penetration Testing Website
**Pemilik:** Eko Saputro (23215050) dan Bara Abiyyi Muslimin (23215051)
**Wilayah layanan:** Kota Tegal dan sekitarnya (pemasaran daring dapat menjangkau di luar Tegal)
**Sumber:** Proposal Kewirausahaan Berbasis Teknologi "CodeHast"
**Status:** Draf 1.0 — Desember 2026

---

## 1. Ringkasan

CodeHast adalah usaha jasa mahasiswa Teknik Informatika yang menyediakan pembuatan website dan penetration testing website bagi UMKM, sekolah, organisasi, dan komunitas di area Tegal. Website CodeHast berfungsi sebagai:

1. **Etalase** — menjelaskan layanan, paket, dan harga secara jelas.
2. **Bukti kredibilitas** — menampilkan portofolio, proses kerja, dan komitmen etika/keamanan.
3. **Saluran penjualan** — mengumpulkan permintaan penawaran (lead) lewat formulir dan WhatsApp.
4. **Media edukasi** — artikel keamanan website untuk menarik calon klien (sesuai strategi pemasaran di proposal).

Website ini juga menjadi **portofolio pertama CodeHast sendiri**, sehingga harus dibangun dengan praktik keamanan yang sama seperti yang dijanjikan kepada klien.

## 2. Latar Belakang & Masalah

Dari proposal:

- Sekitar 40% UMKM di Kota Tegal belum memanfaatkan teknologi informasi (Dinkop UKM dan Perdagangan Kota Tegal, 2023, dikutip Hermayanti dkk., 2025). Penjualan banyak berfokus offline.
- UMKM terkendala SDM, biaya agensi yang dirasa mahal, dan minim pemahaman teknis.
- Website yang dibuat tanpa memperhatikan keamanan sering memiliki celah (plugin usang, kata sandi lemah, tanpa HTTPS, validasi input lemah).

**Masalah yang diselesaikan website ini:** calon klien belum tahu CodeHast ada, belum paham layanan pentest, dan ragu pada penyedia jasa mahasiswa. Website harus menjawab tiga pertanyaan dalam kurang dari satu menit: *Apa yang dijual? Berapa harganya? Apakah bisa dipercaya?*

## 3. Tujuan & Indikator Keberhasilan

| Tujuan | Indikator (KPI) | Target awal (3 bulan pertama) |
|---|---|---|
| Menghasilkan permintaan penawaran | Jumlah formulir/klik WhatsApp per bulan | ≥ 15 permintaan/bulan |
| Mendukung target penjualan proposal | Proyek website dan pentest yang closing | Mengikuti rencana proposal: website 1→4 proyek/bulan, pentest 1→2 proyek/bulan (bulan 1–5) |
| Membangun kepercayaan | Halaman Portofolio dan Proses dikunjungi sebelum kontak | ≥ 40% pengirim formulir melihat Portofolio |
| Performa dan kualitas teknis | Lighthouse (mobile) | Performance ≥ 90, Accessibility ≥ 90, SEO ≥ 90, Best Practices ≥ 95 |
| Keamanan | Hasil uji mandiri sebelum rilis | 0 temuan Critical/High pada OWASP Top 10 |

> Target di atas adalah asumsi awal dan perlu disesuaikan setelah data analitik tersedia.

## 4. Target Pengguna

| Persona | Deskripsi | Kebutuhan utama | Kekhawatiran |
|---|---|---|---|
| **Bu Sari — pemilik UMKM kuliner** | 40-an tahun, jualan lewat WhatsApp dan Instagram, belum punya website | Website sederhana, harga jelas, tidak ribet | "Mahal dan saya tidak paham teknis" |
| **Pak Dedi — admin/guru sekolah** | Mengelola informasi sekolah/organisasi | Website profil dan info pendaftaran, mudah dikelola | Siapa yang merawat setelah jadi? |
| **Rizky — pemilik toko online kecil** | 25-an tahun, sudah punya toko online/CMS | Cek keamanan sebelum menerima banyak pelanggan | Takut data pelanggan bocor, khawatir diretas |
| **Dina — pengelola komunitas/organisasi** | Butuh website acara/komunitas | Landing page cepat dan murah | Tenggat waktu dan kualitas |

Pengguna dominan membuka dari **ponsel** (via Instagram, WhatsApp, TikTok, Google), sehingga desain **mobile-first**.

## 5. Ruang Lingkup

### 5.1 Termasuk (MVP)
- Halaman: Beranda, Layanan, Paket & Harga, Portofolio (+ detail proyek), Proses Kerja, Tentang Kami, Artikel (blog), FAQ, Kontak/Minta Penawaran, Kebijakan Privasi, Etika & Kerahasiaan.
- Formulir permintaan penawaran dengan pemilihan paket.
- Tombol WhatsApp (pesan otomatis terisi).
- Kalkulator estimasi paket sederhana (client-side).
- Blog dengan 5 artikel awal.
- SEO dasar, sitemap, analitik ramah privasi.

### 5.2 Tidak termasuk (fase berikutnya)
- Pembayaran online dan invoice otomatis.
- Portal klien/dashboard proyek.
- Sistem langganan paket perawatan (disebut di proposal sebagai pengembangan usaha, masuk fase 2).
- Multi-bahasa (MVP hanya Bahasa Indonesia).

## 6. Arsitektur Informasi

```
/                       Beranda
/layanan                Ringkasan 2 layanan
  /layanan/pembuatan-website
  /layanan/penetration-testing
/paket                  Paket & harga (tab: Website | Pentest | Gabungan)
/portofolio             Daftar proyek (filter: jenis, sektor)
  /portofolio/[slug]    Detail proyek / studi kasus
/proses                 Alur kerja website & pentest
/artikel                Blog edukasi
  /artikel/[slug]
/tentang                Tim, nilai, etika
/faq
/kontak                 Formulir permintaan penawaran
/kebijakan-privasi
/etika-pengujian        Komitmen izin tertulis & kerahasiaan
```

Navigasi utama: **Layanan · Paket · Portofolio · Proses · Artikel · Tentang** + tombol **Minta Penawaran** (selalu terlihat). Footer: kontak, media sosial, tautan legal.

## 7. Kebutuhan Fungsional

### 7.1 Beranda
| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-01 | Hero: judul nilai jual, subjudul, dua CTA ("Lihat Paket", "Minta Penawaran") | Must |
| FR-02 | Blok dua layanan (Website, Pentest) dengan ikon dan tautan | Must |
| FR-03 | Cuplikan 3 paket unggulan dengan harga "mulai dari" | Must |
| FR-04 | Cuplikan 3 proyek portofolio | Must |
| FR-05 | Bagian "Kenapa CodeHast" (aman sejak awal, harga terjangkau, lokal Tegal, laporan jelas) | Must |
| FR-06 | Ringkasan alur 4 langkah | Should |
| FR-07 | CTA akhir halaman dan tombol WhatsApp melayang | Must |

### 7.2 Layanan
| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-10 | Halaman layanan Pembuatan Website: apa yang didapat, teknologi, hasil | Must |
| FR-11 | Halaman layanan Penetration Testing: apa itu pentest (bahasa awam), cakupan OWASP Top 10, contoh isi laporan (dianonimkan), tingkat risiko | Must |
| FR-12 | Pernyataan jelas: pengujian **hanya** dengan izin tertulis pemilik sistem | Must |
| FR-13 | Penjelasan perbedaan "pemeriksaan keamanan ringan" dan pentest penuh | Should |

### 7.3 Paket & Harga
| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-20 | Tabel paket dari data terstruktur (lihat Bagian 8), tab Website / Pentest / Gabungan | Must |
| FR-21 | Setiap paket: nama, harga, cakupan, durasi estimasi, yang tidak termasuk, tombol "Pilih paket ini" yang mengisi formulir kontak otomatis | Must |
| FR-22 | Catatan: harga dapat berubah sesuai kebutuhan; biaya domain/hosting tahun berikutnya dijelaskan | Must |
| FR-23 | Paket gabungan (Website + Pentest) dengan potongan harga | Should |
| FR-24 | Kalkulator estimasi: pilih paket + tambahan → perkiraan biaya | Could |

### 7.4 Portofolio
| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-30 | Kartu proyek: gambar, judul, sektor, paket, teknologi | Must |
| FR-31 | Filter berdasarkan jenis (Website / Pentest) dan sektor | Should |
| FR-32 | Halaman detail studi kasus: latar, masalah, solusi, fitur, teknologi, durasi, hasil | Must |
| FR-33 | Label jelas bila proyek berstatus **"Proyek Demo"** (bukan klien nyata) | Must |
| FR-34 | Studi kasus pentest selalu dianonimkan dan tidak memuat detail eksploit yang dapat disalahgunakan | Must |

### 7.5 Proses Kerja
| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-40 | Alur Website: konsultasi → desain (wireframe/mockup) → pengembangan → pengujian → peluncuran → serah terima dan garansi 14 hari | Must |
| FR-41 | Alur Pentest: perjanjian dan izin tertulis → pengumpulan informasi → pemindaian dan enumerasi → pengujian manual (OWASP Top 10) → laporan → retest (Advanced) → penghapusan data | Must |
| FR-42 | Ringkasan komitmen kerahasiaan (NDA, laporan PDF terproteksi kata sandi) | Must |

### 7.6 Kontak / Minta Penawaran
| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-50 | Formulir: nama, kontak (WhatsApp/surel), jenis usaha, layanan, paket, URL website (jika pentest), pesan, persetujuan kebijakan privasi | Must |
| FR-51 | Validasi sisi klien dan **sisi server**, proteksi spam (honeypot atau CAPTCHA ramah privasi), pembatasan laju (rate limit) | Must |
| FR-52 | Pengiriman ke surel tim dan/atau spreadsheet, konfirmasi ke pengirim | Must |
| FR-53 | Untuk layanan Pentest: kolom pernyataan "Saya pemilik/berwenang atas sistem ini" wajib dicentang | Must |
| FR-54 | Tombol WhatsApp dengan teks otomatis (misal: "Halo CodeHast, saya tertarik paket Website Starter") | Must |
| FR-55 | Data formulir dikumpulkan seminimal mungkin dan dihapus sesuai kebijakan retensi | Must |

### 7.7 Artikel (Blog)
| ID | Kebutuhan | Prioritas |
|---|---|---|
| FR-60 | Daftar dan detail artikel, kategori, estimasi waktu baca | Should |
| FR-61 | Konten ditulis dalam Markdown/MDX di repositori | Should |
| FR-62 | Artikel awal (lihat Bagian 10) | Should |

### 7.8 Halaman Legal & Lainnya
- **Kebijakan Privasi:** data apa dikumpulkan, tujuan, retensi, hak pengguna (mengacu UU No. 27 Tahun 2022 tentang PDP). **Wajib** karena ada formulir.
- **Etika Pengujian:** komitmen izin tertulis, ruang lingkup, kerahasiaan, penghapusan data.
- **FAQ:** minimal 10 pertanyaan (lihat Bagian 10).
- **Halaman 404** dan halaman terima kasih setelah formulir.

## 8. Konten Paket & Harga

Harga mengacu pada proposal. Proyeksi keuangan proposal memakai paket termurah (Website Starter dan Pentest Basic).

### 8.1 Pembuatan Website

| | **Starter** | **Business** | **E-Commerce** |
|---|---|---|---|
| **Harga** | Rp 1.500.000 | Rp 3.000.000 | Rp 5.000.000 |
| **Cocok untuk** | Usaha kecil, kegiatan/acara, profil pribadi | UMKM yang ingin tampil profesional dan mudah mengelola konten | UMKM yang ingin berjualan online |
| **Halaman** | Landing page / company profile hingga 5 halaman | Hingga 10 halaman | Katalog produk + halaman toko |
| **Desain** | Responsif (ponsel & desktop) | Responsif, desain kustom sesuai identitas | Responsif, desain kustom toko |
| **Domain & hosting** | Domain .id + hosting 1 tahun | Mengikuti kebutuhan | Mengikuti kebutuhan |
| **SSL (HTTPS)** | Ya | Ya | Ya |
| **Pengelola konten (CMS)** | — | Ya | Ya |
| **SEO dasar** | — | Ya | Ya |
| **Integrasi WhatsApp & peta** | — | Ya | Ya |
| **Katalog, keranjang, pembayaran daring** | — | — | Ya |
| **Pelatihan singkat pengelolaan** | Ya | Ya | Ya |
| **Garansi perbaikan kesalahan** | 14 hari | 14 hari | 14 hari |
| **Estimasi pengerjaan** | 5–7 hari kerja | 10–14 hari kerja | 14–21 hari kerja |

> Estimasi durasi adalah usulan awal; sesuaikan dengan kapasitas tim (proposal: ±20 jam kerja untuk website Starter).

### 8.2 Penetration Testing Website

| | **Basic** | **Advanced** |
|---|---|---|
| **Harga** | Rp 2.000.000 | Rp 4.000.000 |
| **Cocok untuk** | Website UMKM/sekolah/organisasi sebelum atau sesudah rilis | Toko online / aplikasi dengan login pengguna atau API |
| **Cakupan** | 1 aplikasi web | 1 aplikasi web + pengujian autentikasi dan API |
| **Metode** | Pemindaian kerentanan + pengujian manual berdasarkan OWASP Top 10 | Cakupan Basic + pengujian autentikasi, sesi, dan API |
| **Laporan** | Temuan, tingkat risiko, rekomendasi perbaikan (PDF terproteksi kata sandi) | Sama, lebih rinci |
| **Pengujian ulang (retest)** | — | 1 kali |
| **Presentasi hasil** | — | Ya |
| **Estimasi pengerjaan** | 5–7 hari kerja | 10–14 hari kerja |

**Syarat semua paket pentest:** surat perjanjian + izin pengujian tertulis, NDA, ruang lingkup dan jadwal disepakati tertulis; data hasil pengujian dihapus setelah proyek selesai.

### 8.3 Paket Gabungan
- **Website + Pentest** (misal Business + Basic): potongan harga untuk paket gabungan (besaran ditentukan pemilik; isi sebelum rilis: `[__]%`).
- **Pemeriksaan keamanan ringan** (cek HTTPS, security header, versi CMS) sebagai penawaran awal, hanya dilakukan setelah persetujuan pemilik website.

### 8.4 Ketentuan Umum (ditampilkan di halaman Paket)
- Pembayaran: usulan DP 50% sebelum pengerjaan, pelunasan saat serah terima (`[sesuaikan]`).
- Biaya perpanjangan domain/hosting tahun kedua dan seterusnya di luar paket.
- Revisi desain: `[__]` kali revisi minor (tentukan).
- Layanan di luar cakupan paket dihitung terpisah setelah kesepakatan.

## 9. Contoh Proyek Portofolio

> **Penting:** CodeHast baru memulai usaha. Contoh di bawah adalah **proyek demo** (proyek rekaan untuk menunjukkan kemampuan dan format studi kasus). Label **"Proyek Demo"** wajib ditampilkan di website. Ganti dengan proyek klien nyata (dengan izin tertulis) begitu tersedia. Jangan menampilkan angka hasil yang tidak benar-benar terjadi.

### Proyek 1 — Warung Makan "Bahari Rasa" *(Proyek Demo)*
| Atribut | Isi |
|---|---|
| **Jenis** | Pembuatan Website |
| **Paket** | Starter (Rp 1.500.000) |
| **Sektor** | Kuliner |
| **Masalah** | Warung hanya dikenal lewat WhatsApp dan Instagram; menu dan jam buka sering ditanyakan berulang |
| **Solusi** | Landing page 5 bagian: Beranda, Menu, Lokasi (peta), Jam Buka, Kontak |
| **Fitur** | Daftar menu dengan foto dan harga, tombol "Pesan via WhatsApp" berisi pesan otomatis, peta Google, responsif, HTTPS |
| **Teknologi** | HTML, CSS, JavaScript (statis) / Astro, hosting statis |
| **Durasi** | ±5 hari kerja |
| **Hasil (target, bukan klaim)** | Informasi menu dan lokasi mudah ditemukan di Google; pelanggan memesan dengan satu klik |

### Proyek 2 — Profil SMK "Nusa Mandiri" *(Proyek Demo)*
| Atribut | Isi |
|---|---|
| **Jenis** | Pembuatan Website |
| **Paket** | Business (Rp 3.000.000) |
| **Sektor** | Pendidikan |
| **Masalah** | Informasi sekolah tersebar di media sosial; calon siswa kesulitan mencari jurusan dan jadwal pendaftaran |
| **Solusi** | Website profil sekolah 10 halaman dengan CMS agar admin dapat memperbarui berita dan pengumuman |
| **Fitur** | Profil, jurusan, galeri kegiatan, berita/pengumuman, info PPDB, formulir kontak, peta, SEO dasar |
| **Teknologi** | WordPress (hardened) atau Laravel + MySQL; ditinjau dengan checklist keamanan sebelum rilis |
| **Durasi** | ±10–14 hari kerja |
| **Hasil (target)** | Admin sekolah dapat memperbarui konten sendiri tanpa bantuan teknis |

### Proyek 3 — Toko Teh Poci "Poci Tegal" *(Proyek Demo)*
| Atribut | Isi |
|---|---|
| **Jenis** | Pembuatan Website |
| **Paket** | E-Commerce (Rp 5.000.000) |
| **Sektor** | Ritel / oleh-oleh |
| **Masalah** | Penjualan hanya lewat chat; pencatatan pesanan manual dan rawan salah |
| **Solusi** | Toko online dengan katalog, keranjang, dan checkout |
| **Fitur** | Katalog produk dan kategori, keranjang, checkout, integrasi pembayaran daring, panel admin pesanan, notifikasi ke WhatsApp/surel |
| **Teknologi** | Laravel + MySQL atau WooCommerce; payment gateway (mode sandbox pada demo) |
| **Durasi** | ±14–21 hari kerja |
| **Hasil (target)** | Pesanan tercatat otomatis dan pelanggan dapat membayar tanpa chat panjang |

### Proyek 4 — Pentest Toko Online "Distro Kita" *(Studi Kasus Demo — Lab Terisolasi)*
| Atribut | Isi |
|---|---|
| **Jenis** | Penetration Testing |
| **Paket** | Advanced (Rp 4.000.000) |
| **Sektor** | Fesyen / e-commerce |
| **Catatan** | Dilakukan pada **aplikasi lab sengaja-rentan** (misal OWASP Juice Shop/DVWA) yang dimodifikasi sebagai simulasi toko, bukan sistem milik pihak lain |
| **Ruang lingkup** | 1 aplikasi web, autentikasi, API |
| **Metode** | Pengumpulan informasi → pemindaian (OWASP ZAP, Nmap) → pengujian manual berdasarkan OWASP Top 10 → laporan |
| **Contoh temuan (kategori)** | Kontrol akses rusak (IDOR pada pesanan), validasi masukan lemah (XSS), konfigurasi keamanan kurang (security header tidak ada) |
| **Isi laporan** | Ringkasan eksekutif, daftar temuan dengan tingkat risiko, langkah reproduksi (tingkat tinggi), rekomendasi perbaikan |
| **Catatan keamanan** | Studi kasus tidak memuat payload atau detail eksploit |

### Proyek 5 — Pentest Website Organisasi "Komunitas Hijau" *(Studi Kasus Demo — Lab Terisolasi)*
| Atribut | Isi |
|---|---|
| **Jenis** | Penetration Testing |
| **Paket** | Basic (Rp 2.000.000) |
| **Sektor** | Organisasi / komunitas |
| **Ruang lingkup** | 1 website berbasis CMS (instans lab) |
| **Contoh temuan (kategori)** | Versi CMS dan plugin usang, tidak ada HTTPS paksa, halaman admin mudah ditebak |
| **Rekomendasi** | Pembaruan komponen, paksa HTTPS, pembatasan login dan autentikasi dua langkah |

### Proyek 6 — Website CodeHast *(Proyek Internal)*
Website ini sendiri sebagai bukti kemampuan: dibangun dengan praktik secure-by-design, skor Lighthouse tinggi, dan lolos uji mandiri OWASP Top 10 (tautkan ringkasan hasil uji setelah selesai).

## 10. Contoh Konten Pendukung

### 10.1 Artikel Awal (blog)
1. "5 Alasan UMKM Tegal Perlu Punya Website, Bukan Hanya Media Sosial"
2. "Apa Itu Penetration Testing? Penjelasan Sederhana untuk Pemilik Usaha"
3. "Checklist Keamanan Website UMKM: 10 Hal yang Bisa Dicek Sendiri"
4. "Kenapa Website WordPress Sering Diretas dan Cara Mencegahnya"
5. "Berapa Biaya Membuat Website? Cara Memilih Paket yang Tepat"

### 10.2 FAQ
1. Apa bedanya paket Starter, Business, dan E-Commerce?
2. Berapa lama website selesai dibuat?
3. Apakah harga sudah termasuk domain dan hosting?
4. Siapa yang mengelola website setelah selesai? Apakah ada pelatihan?
5. Apa itu penetration testing dan apakah aman untuk website saya?
6. Apakah pengujian merusak atau mengganggu website saya?
7. Mengapa pengujian harus dengan izin tertulis?
8. Bagaimana data dan laporan saya dijaga kerahasiaannya?
9. Apa yang terjadi jika ditemukan celah serius?
10. Bagaimana sistem pembayaran dan revisi?
11. Apakah bisa mengerjakan dari luar Tegal?

### 10.3 Contoh Teks Hero
> **Website profesional dan aman untuk usaha Anda di Tegal.**
> CodeHast membuat website dan menguji keamanannya, dengan harga terjangkau dan laporan yang mudah dipahami.
> [Lihat Paket] [Minta Penawaran]

## 11. Kebutuhan Non-Fungsional

| Kategori | Kebutuhan |
|---|---|
| **Performa** | LCP < 2,5 dtk pada jaringan 4G; gambar dioptimasi (WebP/AVIF), lazy loading, ukuran halaman awal < 1 MB |
| **Responsif** | Mobile-first; diuji pada lebar 360 px hingga desktop |
| **Aksesibilitas** | WCAG 2.1 AA: kontras warna, navigasi keyboard, teks alternatif, label formulir |
| **SEO** | Judul/meta unik per halaman, Open Graph, sitemap.xml, robots.txt, data terstruktur `LocalBusiness` dan `Service` |
| **Keamanan** | HTTPS paksa (HSTS); header: CSP, X-Content-Type-Options, X-Frame-Options/frame-ancestors, Referrer-Policy, Permissions-Policy; validasi dan sanitasi input sisi server; rate limiting; tanpa kerentanan Critical/High pada OWASP Top 10; dependensi dipindai berkala; rahasia (API key) tidak masuk repositori |
| **Privasi** | Data formulir seminimal mungkin; analitik ramah privasi tanpa cookie pelacak; persetujuan eksplisit; mengacu UU PDP |
| **Ketersediaan** | Hosting dengan uptime ≥ 99%; backup konten otomatis |
| **Maintainability** | Konten (paket, proyek, artikel) dari file data/Markdown agar mudah diperbarui tanpa mengubah kode |
| **Kompatibilitas** | Dua versi terbaru Chrome, Safari, Firefox, Edge; Android dan iOS |

## 12. Rekomendasi Teknis

| Lapisan | Pilihan | Alasan |
|---|---|---|
| **Framework** | Astro (atau Next.js) | Situs mayoritas statis → cepat dan aman; mudah dikelola dua orang |
| **Gaya** | Tailwind CSS | Pengembangan cepat dan konsisten |
| **Konten** | Markdown/MDX + file JSON/YAML (paket, proyek) | Tanpa basis data → permukaan serangan kecil |
| **Formulir** | Fungsi serverless (misal Cloudflare Workers/Netlify Functions) + kirim surel/spreadsheet | Tanpa server khusus |
| **Hosting** | Cloudflare Pages / Netlify / Vercel | HTTPS otomatis, CDN, biaya rendah |
| **Domain** | `codehast.id` (usulan) | Selaras dengan paket Starter (.id) |
| **Analitik** | Plausible atau Umami (self-host) | Ramah privasi |
| **Repositori & CI** | Git + GitHub; CI menjalankan lint, build, Lighthouse CI, audit dependensi | Kualitas terjaga |
| **Uji keamanan mandiri** | OWASP ZAP, Burp Suite Community, Nmap, pengecekan security header | Menunjukkan praktik yang dijanjikan |

## 13. Model Data (file konten)

```yaml
# data/packages.yaml
- id: website-starter
  kategori: website
  nama: Starter
  harga: 1500000
  ringkasan: "Landing page atau company profile hingga 5 halaman"
  fitur:
    - "Desain responsif"
    - "Domain .id dan hosting 1 tahun"
    - "SSL"
    - "Pelatihan singkat"
    - "Garansi perbaikan 14 hari"
  tidak_termasuk: ["CMS", "SEO dasar", "Toko online"]
  durasi: "5-7 hari kerja"

# data/projects.yaml
- slug: warung-bahari-rasa
  judul: "Warung Makan Bahari Rasa"
  jenis: website
  paket: website-starter
  sektor: kuliner
  status: demo          # demo | klien
  masalah: "..."
  solusi: "..."
  fitur: ["Menu", "Pesan via WhatsApp", "Peta"]
  teknologi: ["Astro", "Tailwind"]
  durasi: "5 hari kerja"
  gambar: "/img/portofolio/bahari-rasa.webp"

# Inquiry (dikirim ke surel/spreadsheet, bukan disimpan di situs)
inquiry:
  nama, kontak, jenis_usaha, layanan, paket, url_target?,
  pernyataan_wewenang (wajib untuk pentest), pesan, persetujuan_privasi, waktu
```

## 14. Desain & Merek

- **Karakter:** profesional, ramah, tepercaya; modern tetapi tidak "menakutkan" (hindari kesan peretas dengan kode hijau/hitam).
- **Warna (usulan):** biru tua/navy sebagai warna utama (kepercayaan), aksen cerah (teal/kuning) untuk CTA, latar terang; sediakan mode gelap bila waktu memungkinkan.
- **Tipografi:** satu keluarga sans-serif yang jelas (misal Inter/Plus Jakarta Sans) dengan cadangan sistem.
- **Gaya penulisan:** Bahasa Indonesia sederhana, hindari jargon; setiap istilah teknis diberi penjelasan satu kalimat.
- **Logo:** `[menunggu aset logo CodeHast]`.
- **Ilustrasi/foto:** mockup situs proyek dan ikon; jangan memakai foto stok yang menyesatkan sebagai "klien".

## 15. Alur Pengguna Utama

**A. Calon klien website (Bu Sari)**
Instagram → Beranda → Paket (Starter) → Portofolio (Warung Bahari Rasa) → "Pilih paket ini" → Formulir (terisi otomatis) → Terima kasih → dihubungi via WhatsApp.

**B. Calon klien pentest (Rizky)**
Google ("cek keamanan website") → Artikel/Layanan Pentest → Etika Pengujian → Paket Pentest → Formulir (centang pernyataan wewenang) → konfirmasi → perjanjian dan izin tertulis sebelum pengujian.

## 16. Kriteria Penerimaan (Definition of Done)

- [ ] Semua halaman pada Bagian 6 tersedia dan tertaut.
- [ ] Data paket di website sesuai Bagian 8 dan proposal.
- [ ] Semua proyek demo berlabel "Proyek Demo"; tidak ada klaim hasil yang tidak benar.
- [ ] Formulir bekerja (uji kirim), tervalidasi sisi server, dan terlindungi spam.
- [ ] Tombol WhatsApp membuka pesan otomatis yang benar.
- [ ] Lighthouse mobile ≥ 90 (Performance, Accessibility, SEO) dan ≥ 95 (Best Practices).
- [ ] Header keamanan terpasang; HTTPS paksa aktif.
- [ ] Uji mandiri OWASP Top 10 tanpa temuan Critical/High; ringkasan didokumentasikan.
- [ ] Kebijakan Privasi dan Etika Pengujian terbit.
- [ ] Sitemap, robots.txt, meta, dan Open Graph terpasang; situs terdaftar di Google Search Console.
- [ ] Teruji di Chrome, Safari, Firefox, dan ponsel Android/iOS.

## 17. Rencana Pengerjaan

| Fase | Kegiatan | Penanggung jawab | Estimasi |
|---|---|---|---|
| 1. Persiapan | Finalisasi PRD, nama domain, logo, kerangka (wireframe) | Eko & Bara | Minggu 1 |
| 2. Desain | Desain UI (Figma): Beranda, Paket, Portofolio, Kontak; sistem desain | Bara | Minggu 1–2 |
| 3. Pengembangan | Setup repo/CI, halaman statis, data paket & proyek, formulir | Bara | Minggu 2–3 |
| 4. Konten | Teks halaman, 5 artikel, FAQ, kebijakan privasi, etika pengujian, proyek demo | Eko | Minggu 2–3 |
| 5. Pengujian | Uji fungsional, Lighthouse, uji keamanan mandiri, perbaikan | Eko (keamanan) & Bara | Minggu 4 |
| 6. Peluncuran | Deploy, DNS, SSL, analitik, Search Console, pengumuman media sosial | Eko & Bara | Minggu 4 |

Total estimasi **±4 minggu**, sejalan dengan jadwal INPUT pada bulan 1 di proposal.

## 18. Risiko & Mitigasi

| Risiko | Dampak | Mitigasi |
|---|---|---|
| Portofolio kosong → kurang dipercaya | Lead rendah | Proyek demo berlabel jelas; kerjakan 1–2 proyek diskon/gratis untuk klien nyata dengan izin tampil |
| Situs penyedia keamanan diretas | Reputasi hancur | Situs statis, header keamanan, dependensi dipindai, uji mandiri |
| Formulir disalahgunakan (spam/XSS) | Surel penuh, data tercemar | Validasi server, honeypot/CAPTCHA, rate limit |
| Salah paham soal legalitas pentest | Risiko hukum | Wajib izin tertulis, pernyataan wewenang di formulir, halaman Etika Pengujian |
| Waktu tim terbatas (2 orang, kuliah) | Jadwal molor | Ruang lingkup MVP dibatasi, konten dari file, tanpa basis data |
| Harga dan estimasi tidak realistis | Rugi atau klien kecewa | Tinjau setelah 3 proyek pertama |

## 19. Pertanyaan Terbuka

1. Domain final yang dipakai (`codehast.id` atau lainnya) dan siapa pemegang akunnya?
2. Besaran potongan paket gabungan dan kebijakan DP/revisi?
3. Apakah ada logo dan warna merek resmi?
4. Nomor WhatsApp dan surel resmi usaha yang dipublikasikan?
5. Kebijakan portofolio: apakah ada klien nyata (teman/UMKM binaan) yang bersedia ditampilkan?
6. Tempat penyimpanan data formulir (surel saja atau spreadsheet)?

## 20. Lampiran — Ringkasan Angka dari Proposal

| Komponen | Nilai |
|---|---|
| Modal awal | Rp 2.500.000 |
| Harga proyeksi: Website Starter / Pentest Basic | Rp 1.500.000 / Rp 2.000.000 |
| Rencana proyek website per bulan (bulan 1–5) | 1, 2, 2, 3, 4 |
| Rencana proyek pentest per bulan (bulan 1–5) | 1, 1, 1, 2, 2 |
| Total penjualan 5 bulan | Rp 32.000.000 |
| Total laba bersih 5 bulan | Rp 18.790.000 |
| Perkiraan balik modal | ±1,37 bulan (sekitar bulan ke-2) |
| Biaya operasional umum | Rp 1.200.000/bulan |
