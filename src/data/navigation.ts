export interface NavLink {
  label: string;
  href: string;
  note?: string;
}

export interface NavEntry extends NavLink {
  children?: NavLink[];
}

export const mainNav: NavEntry[] = [
  {
    label: 'Layanan',
    href: '/layanan',
    children: [
      {
        label: 'Pembuatan website',
        href: '/layanan/pembuatan-website',
        note: 'Profil usaha, sekolah, sampai toko online',
      },
      {
        label: 'Uji keamanan',
        href: '/layanan/penetration-testing',
        note: 'Pentest dengan izin tertulis dan laporan jelas',
      },
      { label: 'Proses kerja', href: '/proses', note: 'Tahap demi tahap sampai serah terima' },
      { label: 'Semua layanan', href: '/layanan', note: 'Ringkasan keduanya di satu halaman' },
    ],
  },
  { label: 'Solusi', href: '/solusi' },
  { label: 'Paket', href: '/paket' },
  { label: 'Portofolio', href: '/portofolio' },
  {
    label: 'Sumber',
    href: '/artikel',
    children: [
      { label: 'Artikel', href: '/artikel', note: 'Biaya, WordPress, dan keamanan dasar' },
      { label: 'Pertanyaan umum', href: '/faq', note: 'Domain, revisi, pelatihan, garansi' },
      { label: 'Etika pengujian', href: '/etika-pengujian', note: 'Batas yang kami patuhi' },
      { label: 'Tentang kami', href: '/tentang', note: 'Dua orang di balik CodeHast' },
    ],
  },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: 'Layanan',
    links: [
      { label: 'Pembuatan website', href: '/layanan/pembuatan-website' },
      { label: 'Uji keamanan', href: '/layanan/penetration-testing' },
      { label: 'Solusi', href: '/solusi' },
      { label: 'Paket dan harga', href: '/paket' },
    ],
  },
  {
    title: 'CodeHast',
    links: [
      { label: 'Tentang kami', href: '/tentang' },
      { label: 'Portofolio', href: '/portofolio' },
      { label: 'Proses kerja', href: '/proses' },
      { label: 'Kontak', href: '/kontak' },
    ],
  },
  {
    title: 'Sumber',
    links: [
      { label: 'Artikel', href: '/artikel' },
      { label: 'Pertanyaan umum', href: '/faq' },
      { label: 'Etika pengujian', href: '/etika-pengujian' },
      { label: 'Kebijakan privasi', href: '/kebijakan-privasi' },
    ],
  },
];
