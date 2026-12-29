export interface Solution {
  id: string;
  title: string;
  short: string;
  problem: string;
  answers: string[];
  image: string;
  imageAlt: string;
  packageId: string;
  project: string;
}

/** Kebutuhan tiap bidang. Contohnya proyek demo dan simulasi lab, bukan pekerjaan klien. */
export const solutions: Solution[] = [
  {
    id: 'kuliner',
    title: 'Warung dan kuliner',
    short: 'Menu, harga, jam buka, dan tombol pesan di satu alamat.',
    problem:
      'Daftar menu dan jam buka ditanyakan berulang lewat chat, padahal warung sudah punya pelanggan di media sosial.',
    answers: [
      'Satu halaman berisi menu, harga, jam buka, dan lokasi',
      'Ringan dibuka lewat jaringan seluler',
      'Bisa ditemukan lewat pencarian, bukan hanya lewat akun media sosial',
    ],
    image: '/img/portofolio/bahari-rasa.webp',
    imageAlt: 'Halaman demo Warung Makan Bahari Rasa dengan daftar menu dan harga.',
    packageId: 'website-starter',
    project: 'warung-bahari-rasa',
  },
  {
    id: 'sekolah',
    title: 'Sekolah',
    short: 'Berita, jurusan, dan jadwal PPDB yang diperbarui staf sendiri.',
    problem:
      'Info PPDB tersebar di unggahan media sosial, sehingga calon siswa dan orang tua sulit menemukan jadwal yang benar.',
    answers: [
      'Halaman PPDB, jurusan, berita, dan galeri dalam satu struktur',
      'Panel konten untuk staf tata usaha, tanpa menyentuh kode',
      'Pelatihan singkat untuk admin sekolah',
    ],
    image: '/img/portofolio/smk-nusa-mandiri.webp',
    imageAlt: 'Halaman demo SMK Nusa Mandiri dengan berita sekolah dan jadwal PPDB.',
    packageId: 'website-business',
    project: 'smk-nusa-mandiri',
  },
  {
    id: 'toko',
    title: 'Toko dan oleh-oleh',
    short: 'Katalog, keranjang, dan pesanan yang tercatat rapi.',
    problem:
      'Pesanan masih dicatat manual dari chat, sehingga alamat dan jumlah barang rawan keliru saat pembeli ramai.',
    answers: [
      'Katalog per kategori dengan keranjang dan checkout',
      'Pembayaran daring yang langsung tercatat',
      'Panel pesanan untuk memantau status sampai dikirim',
    ],
    image: '/img/portofolio/poci-tegal.webp',
    imageAlt: 'Halaman demo toko Poci Tegal dengan katalog teh dan keranjang belanja.',
    packageId: 'website-ecommerce',
    project: 'poci-tegal-store',
  },
  {
    id: 'organisasi',
    title: 'Komunitas dan organisasi',
    short: 'Website yang sudah berjalan, diperiksa celahnya sebelum disalahgunakan.',
    problem:
      'Website berbasis CMS dipasang cepat untuk publikasi acara, lalu plugin dan halaman adminnya jarang diperiksa lagi.',
    answers: [
      'Pemeriksaan versi CMS, plugin, HTTPS, dan akses admin',
      'Daftar temuan berurutan dari yang paling berisiko',
      'Langkah perbaikan dalam bahasa sehari-hari',
    ],
    image: '/img/portofolio/pentest-komunitas.webp',
    imageAlt: 'Contoh laporan uji keamanan simulasi untuk website Komunitas Hijau.',
    packageId: 'pentest-basic',
    project: 'pentest-komunitas-hijau',
  },
];
