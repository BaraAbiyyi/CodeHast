---
judul: 'Website Resmi CodeHast (Proyek Internal)'
jenis: 'internal'
paket: null
sektor: 'Jasa Teknologi'
status: 'internal'
ringkasan: 'Website portofolio pertama CodeHast yang dibangun dengan arsitektur statis, nol permintaan eksternal, header keamanan ketat, dan diuji mandiri sebelum rilis.'
masalah: 'Website penyedia jasa pembuatan web dan keamanan harus menjadi bukti langsung praktik pengembangan yang rapi, cepat di ponsel, dan aman.'
solusi: 'Membangun situs statis dengan Astro dan Tailwind CSS tanpa basis data, font self-hosted, validasi formulir ketat, serta konfigurasi header keamanan.'
fitur:
  - 'Output HTML statis penuh tanpa basis data publik'
  - 'Font self-hosted dan aset SVG/PNG lokal tanpa CDN eksternal'
  - 'Header keamanan ketat (HSTS, CSP, X-Content-Type-Options, Referrer-Policy)'
  - 'Formulir kontak dengan validasi, honeypot, dan tanpa localStorage'
  - 'SEO lengkap (sitemap, robots.txt, Open Graph, dan JSON-LD)'
teknologi:
  - 'Astro 5'
  - 'Tailwind CSS'
  - 'TypeScript Strict'
  - 'Cloudflare Pages / Netlify Headers'
durasi: 'Proyek Internal Berkelanjutan'
hasilTarget: 'Bukti nyata standar rekayasa dan keamanan yang diterapkan CodeHast untuk proyek klien.'
gambar: '/img/portofolio/website-codehast.svg'
tanggal: '2026-12-08'
urut: 6
---

## Mengapa Proyek Ini Menjadi Portofolio Utama

CodeHast percaya bahwa standar keamanan dan kualitas tampilan harus dibuktikan terlebih dahulu pada rumah sendiri sebelum ditawarkan kepada klien. Karena itu, website ini dibangun mengikuti praktik yang sama dengan yang kami rekomendasikan untuk UMKM, sekolah, dan organisasi.

## Arsitektur Keamanan & Privasi

- **Minim Permukaan Serangan**: situs dihasilkan secara statis sehingga tidak memiliki panel login admin terbuka atau basis data SQL di server web.
- **Tanpa Permintaan Pihak Ketiga**: font (`Plus Jakarta Sans`) dan seluruh ilustrasi disimpan lokal sehingga tidak ada pelacak maupun panggilan jaringan ke domain luar saat halaman dimuat.
- **Header Keamanan**: dikonfigurasi melalui berkas `_headers` termasuk `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, dan `Content-Security-Policy` (`script-src 'self'`).

## Ringkasan Hasil Uji Mandiri

Pengujian mandiri dilakukan terhadap hasil build statis (`dist/`) pada lingkungan lokal sebelum rilis:

| Pemeriksaan                                                               | Hasil                                                                                                    |
| ------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| `npm run lint` (ESLint + `jsx-a11y`)                                      | 0 galat, 0 peringatan                                                                                    |
| `npx astro check` (43 berkas)                                             | 0 galat, 0 peringatan                                                                                    |
| `npm run build`                                                           | Sukses membangun 26 halaman statis + `sitemap-index.xml`                                                 |
| Lighthouse Mobile (halaman utama `/`)                                     | Performance **100**, Accessibility **100**, Best Practices **100**, SEO **100**                          |
| Uji Browser Headless (Playwright Chromium, 18 rute, 360 px &amp; 1280 px) | 0 galat konsol/CSP, 0 permintaan jaringan pihak ketiga, 0 overflow horizontal                            |
| Ukuran bundel JS klien total                                              | 9,53 KB mentah (~4,25 KB gzip) di seluruh halaman                                                        |
| Konfigurasi header keamanan (`public/_headers`)                           | HSTS, CSP (`script-src 'self'`), `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, COOP |

> **Catatan `npm audit --omit=dev`:** tercatat 5 temuan pada toolchain build `astro@5.18.2` (`astro <=7.4.6`, `esbuild`, `sharp`, `zod`, `zod-to-ts`) karena PRD mengunci penggunaan Astro 5, sedangkan versi perbaikan berada di Astro 7 (`astro@7.4.14`, breaking change). Karena situs ini menghasilkan **HTML statis penuh** tanpa server SSR, tanpa `define:vars`, dan tanpa endpoint gambar runtime, kerentanan runtime server tersebut tidak diekspos pada hasil deploy statis.
