export type PackageCategory = 'website' | 'pentest';

export interface PackageItem {
  id: string;
  kategori: PackageCategory;
  nama: string;
  harga: number;
  cocokUntuk: string;
  ringkasan: string;
  fitur: string[];
  tidakTermasuk: string[];
  durasi: string;
  unggulan: boolean;
}

export const packages: PackageItem[] = [
  {
    id: 'website-starter',
    kategori: 'website',
    nama: 'Starter',
    harga: 1500000,
    cocokUntuk: 'Usaha kecil, kegiatan/acara, profil pribadi',
    ringkasan: 'Landing page atau company profile hingga 5 halaman',
    fitur: [
      'Landing page / company profile hingga 5 halaman',
      'Desain responsif (ponsel & desktop)',
      'Domain .id dan hosting 1 tahun',
      'SSL (HTTPS)',
      'Pelatihan singkat pengelolaan',
      'Garansi perbaikan kesalahan 14 hari',
    ],
    tidakTermasuk: ['Panel pengelola konten (CMS)', 'SEO dasar', 'Toko online'],
    durasi: '5–7 hari kerja',
    unggulan: true,
  },
  {
    id: 'website-business',
    kategori: 'website',
    nama: 'Business',
    harga: 3000000,
    cocokUntuk: 'UMKM yang ingin tampil profesional dan mudah mengelola konten',
    ringkasan: 'Hingga 10 halaman dengan panel pengelola konten',
    fitur: [
      'Hingga 10 halaman',
      'Desain kustom sesuai identitas usaha, responsif',
      'Panel pengelola konten (CMS)',
      'SEO dasar',
      'Integrasi WhatsApp dan peta',
      'SSL (HTTPS)',
      'Pelatihan singkat pengelolaan',
      'Garansi perbaikan kesalahan 14 hari',
    ],
    tidakTermasuk: ['Toko online dan pembayaran daring'],
    durasi: '10–14 hari kerja',
    unggulan: true,
  },
  {
    id: 'website-ecommerce',
    kategori: 'website',
    nama: 'E-Commerce',
    harga: 5000000,
    cocokUntuk: 'UMKM yang ingin berjualan online',
    ringkasan: 'Toko online dengan katalog, keranjang, dan pembayaran daring',
    fitur: [
      'Katalog produk dan kategori',
      'Keranjang belanja dan checkout',
      'Integrasi pembayaran daring',
      'Panel pengelola konten dan pesanan',
      'Desain kustom, responsif',
      'SEO dasar, integrasi WhatsApp dan peta',
      'SSL (HTTPS)',
      'Pelatihan singkat pengelolaan',
      'Garansi perbaikan kesalahan 14 hari',
    ],
    tidakTermasuk: [
      'Biaya layanan penyedia pembayaran',
      'Pengelolaan stok dan pengiriman harian',
    ],
    durasi: '14–21 hari kerja',
    unggulan: false,
  },
  {
    id: 'pentest-basic',
    kategori: 'pentest',
    nama: 'Basic',
    harga: 2000000,
    cocokUntuk: 'Website UMKM, sekolah, atau organisasi sebelum/sesudah rilis',
    ringkasan: 'Pemindaian kerentanan dan pengujian manual untuk 1 aplikasi web',
    fitur: [
      'Cakupan 1 aplikasi web',
      'Pemindaian kerentanan + pengujian manual berdasarkan OWASP Top 10',
      'Laporan temuan, tingkat risiko, dan rekomendasi perbaikan',
      'Laporan PDF dilindungi kata sandi',
    ],
    tidakTermasuk: [
      'Pengujian ulang (retest)',
      'Pengujian autentikasi dan API mendalam',
      'Presentasi hasil',
    ],
    durasi: '5–7 hari kerja',
    unggulan: true,
  },
  {
    id: 'pentest-advanced',
    kategori: 'pentest',
    nama: 'Advanced',
    harga: 4000000,
    cocokUntuk: 'Toko online atau aplikasi dengan login pengguna atau API',
    ringkasan: 'Cakupan Basic plus autentikasi, API, retest, dan presentasi',
    fitur: [
      'Seluruh cakupan paket Basic',
      'Pengujian autentikasi, sesi, dan API',
      'Pengujian ulang (retest) 1 kali',
      'Sesi presentasi hasil',
      'Laporan PDF dilindungi kata sandi',
    ],
    tidakTermasuk: [
      'Pengujian lebih dari 1 aplikasi web',
      'Pengujian infrastruktur jaringan di luar ruang lingkup',
    ],
    durasi: '10–14 hari kerja',
    unggulan: false,
  },
];

export const websitePackages = packages.filter((p) => p.kategori === 'website');
export const pentestPackages = packages.filter((p) => p.kategori === 'pentest');
export const featuredPackages = packages.filter((p) => p.unggulan);

export function getPackageById(id: string | null | undefined): PackageItem | undefined {
  if (!id) return undefined;
  return packages.find((p) => p.id === id);
}

export const combinedOffering = {
  headline: 'Paket Gabungan (Website + Penetration Testing)',
  description:
    'Butuh website sekaligus yakin aman? Ambil paket Website + Pentest dan dapatkan potongan harga.',
  discountNote: '[ISI: persen potongan paket gabungan]',
  lightCheckTitle: 'Pemeriksaan Keamanan Ringan',
  lightCheckDescription:
    'Pengecekan awal terhadap konfigurasi HTTPS, security header, dan versi CMS sebagai langkah pembuka. Hanya dilakukan setelah persetujuan pemilik website.',
  lightCheckPrice: '[ISI: harga/gratis]',
};

export const generalTerms: string[] = [
  'Pembayaran: [ISI: skema DP, usulan DP 50% dan pelunasan saat serah terima].',
  'Perpanjangan domain/hosting tahun kedua dan seterusnya di luar paket.',
  'Revisi desain: [ISI: jumlah revisi minor].',
  'Pekerjaan di luar cakupan paket dihitung terpisah setelah disepakati bersama.',
  'Layanan Penetration Testing wajib disertai surat perjanjian, izin pengujian tertulis, dan perjanjian kerahasiaan (NDA).',
  'Harga dapat menyesuaikan kebutuhan khusus proyek; harga final disepakati setelah konsultasi awal.',
];
