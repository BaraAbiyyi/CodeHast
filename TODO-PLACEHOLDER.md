# TODO-PLACEHOLDER.md — Daftar Isian yang Harus Dilengkapi Pemilik

Sebelum merilis website CodeHast ke domain produksi, lengkapi seluruh placeholder `[ISI: ...]` dan variabel lingkungan di bawah ini dengan data resmi usaha Anda.

## 1. Variabel Lingkungan (`.env`)

Salin `.env.example` menjadi `.env` dan isi nilai sebenarnya:

| Variabel                                       | Lokasi                                                                        | Keterangan                                                                                                                                   |
| ---------------------------------------------- | ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `PUBLIC_SITE_URL`                              | `.env` (acuan: `.env.example:1`, `astro.config.mjs:6`, `public/robots.txt:5`) | Domain final website (usulan: `https://codehast.id`)                                                                                         |
| `PUBLIC_WHATSAPP_NUMBER`                       | `.env` (acuan: `.env.example:2`, `src/data/site.ts:7`)                        | Nomor WhatsApp bisnis format internasional tanpa `+`, mis. `62812xxxxxxx`                                                                    |
| `PUBLIC_CONTACT_EMAIL`                         | `.env` (acuan: `.env.example:3`, `src/data/site.ts:8`)                        | Alamat email resmi usaha (mis. `halo@codehast.id`)                                                                                           |
| `PUBLIC_FORM_ENDPOINT`                         | `.env` (acuan: `.env.example:4`, `src/data/site.ts:9`)                        | Endpoint penerimaan formulir JSON (mis. Formspree / Web3Forms). Jika kosong, tombol kirim API disembunyikan dan dialihkan ke WhatsApp/email. |
| `PUBLIC_ANALYTICS_SRC` & `PUBLIC_ANALYTICS_ID` | `.env` (acuan: `.env.example:5-6`, `src/data/site.ts:10-11`)                  | _(Opsional)_ URL skrip dan ID situs analitik ramah privasi (Umami/Plausible)                                                                 |

## 2. Daftar `[ISI: ...]` di Kode & Konten

| Item yang Perlu Diisi                              | File & Baris                                                         | Nilai Saat Ini                                                                                   |
| -------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Domain endpoint formulir di CSP                    | `public/_headers:7`                                                  | `https://[ISI: domain endpoint formulir]`                                                        |
| Nomor WhatsApp fallback tampilan                   | `src/data/site.ts:20`                                                | `[ISI: nomor WhatsApp resmi CodeHast]` _(otomatis terganti jika `PUBLIC_WHATSAPP_NUMBER` diisi)_ |
| Email fallback tampilan                            | `src/data/site.ts:22`                                                | `[ISI: email resmi CodeHast]` _(otomatis terganti jika `PUBLIC_CONTACT_EMAIL` diisi)_            |
| Jam dan estimasi waktu respons                     | `src/data/site.ts:27`                                                | `[ISI: jam dan estimasi waktu respons, mis. Senin–Sabtu 09.00–17.00 WIB, balas maks. 1x24 jam]`  |
| Estimasi waktu respons singkat (`/terima-kasih`)   | `src/data/site.ts:28`                                                | `[ISI: estimasi waktu respons, mis. maksimal 1x24 jam kerja]`                                    |
| Alamat atau area layanan resmi (JSON-LD & Privasi) | `src/data/site.ts:30`                                                | `[ISI: alamat atau area layanan resmi]`                                                          |
| Akun Instagram CodeHast                            | `src/data/site.ts:41`                                                | `[ISI: akun Instagram CodeHast]`                                                                 |
| Akun GitHub CodeHast                               | `src/data/site.ts:43`                                                | `[ISI: akun GitHub CodeHast]`                                                                    |
| Persen potongan paket gabungan                     | `src/data/packages.ts:136` & `src/components/CostEstimator.astro:76` | `[ISI: persen potongan paket gabungan]`                                                          |
| Harga pemeriksaan keamanan ringan                  | `src/data/packages.ts:140`                                           | `[ISI: harga/gratis]`                                                                            |
| Skema DP & pembayaran                              | `src/data/packages.ts:144` & `src/data/faq.ts:55`                    | `[ISI: skema DP, usulan DP 50% dan pelunasan saat serah terima]`                                 |
| Jumlah revisi desain minor                         | `src/data/packages.ts:146` & `src/data/faq.ts:55`                    | `[ISI: jumlah revisi minor]`                                                                     |
| Pesan placeholder endpoint formulir                | `src/components/QuoteForm.astro:211`                                 | `[ISI: endpoint formulir]` _(otomatis hilang jika `PUBLIC_FORM_ENDPOINT` diisi)_                 |
| Masa retensi data formulir                         | `src/pages/kebijakan-privasi.astro:88`                               | `[ISI: masa retensi data, mis. 12 bulan]`                                                        |
| Foto tim (opsional)                                | `src/pages/tentang.astro:79`                                         | `[ISI: foto tim (opsional)]` _(saat ini memakai avatar inisial SVG)_                             |

## 3. Aset Merek & Tindak Lanjut Pra-Rilis

- **Logo resmi**: saat ini menggunakan wordmark SVG dengan ikon `</>` + perisai di `src/assets/logo.svg`, `public/favicon.svg`, `src/components/layout/Header.astro`, dan `src/components/layout/Footer.astro`. Dapat diganti setelah logo resmi CodeHast final.
- **Domain final di `robots.txt`**: sesuaikan `Sitemap: https://codehast.id/sitemap-index.xml` pada `public/robots.txt:5` bila domain final berbeda dari `codehast.id`.
- **Hasil uji mandiri**: ringkasan hasil uji build, lint, Playwright, dan Lighthouse lokal sudah diisikan pada `src/content/projects/website-codehast.md`. Setelah deploy ke domain produksi dengan HTTPS aktif, tambahkan verifikasi header keamanan live dan pendaftaran Google Search Console.
