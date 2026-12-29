/** Contoh laporan uji keamanan. Semuanya simulasi lab, tanpa payload atau langkah eksploitasi. */

export const RISK_LEVELS = ['Tinggi', 'Sedang', 'Rendah'] as const;

export type RiskLevel = (typeof RISK_LEVELS)[number];
export type FindingStatus = 'Tertutup' | 'Belum ditutup';

export interface Finding {
  title: string;
  level: RiskLevel;
  status: FindingStatus;
  note: string;
}

export interface SecurityReport {
  name: string;
  slug: string;
  findings: Finding[];
}

export const distroReport: SecurityReport = {
  name: 'Toko online Distro Kita',
  slug: 'distro-kita',
  findings: [
    {
      title: 'Pesanan orang lain bisa dibuka',
      level: 'Tinggi',
      status: 'Tertutup',
      note: 'Server tidak memeriksa apakah pesanan milik akun yang sedang masuk.',
    },
    {
      title: 'Kolom ulasan menerima skrip',
      level: 'Sedang',
      status: 'Belum ditutup',
      note: 'Isian ulasan tampil di halaman produk tanpa dibersihkan lebih dulu.',
    },
    {
      title: 'Header keamanan belum aktif',
      level: 'Rendah',
      status: 'Belum ditutup',
      note: 'Content-Security-Policy dan X-Content-Type-Options belum dipasang.',
    },
  ],
};

export const komunitasReport: SecurityReport = {
  name: 'Website Komunitas Hijau',
  slug: 'komunitas-hijau',
  findings: [
    {
      title: 'Login admin tanpa pembatasan percobaan',
      level: 'Tinggi',
      status: 'Belum ditutup',
      note: 'Kata sandi bisa dicoba berulang kali di alamat login bawaan CMS.',
    },
    {
      title: 'Versi CMS dan plugin usang',
      level: 'Sedang',
      status: 'Belum ditutup',
      note: 'Beberapa plugin tertinggal dari pembaruan keamanan terbaru.',
    },
    {
      title: 'HTTPS belum dipaksa',
      level: 'Sedang',
      status: 'Tertutup',
      note: 'Halaman masih terbuka lewat HTTP biasa, termasuk saat admin masuk.',
    },
  ],
};
