/** Isi website demo Komunitas Hijau. Komunitas, kegiatan, dan jadwalnya fiktif. */
const IMAGES = '/img/demo/komunitas-hijau';

export const headline = ['Menanam', 'mangrove di pesisir', 'Tegal, bersama', 'tetangga.'];

export const activities = [
  {
    title: 'Tanam mangrove',
    text: 'Dua kali sebulan kami menanam bibit bakau di pesisir utara.',
    image: `${IMAGES}/bakau.webp`,
    alt: 'Ilustrasi pohon bakau berakar tunjang di tepi laut saat matahari terbenam.',
  },
  {
    title: 'Pilah sampah',
    text: 'Daun jadi kompos. Botol dan kertas disetor ke bank sampah warga.',
    image: `${IMAGES}/pilah.webp`,
    alt: 'Ilustrasi tiga tempat sampah berisi daun, botol, dan kertas.',
  },
  {
    title: 'Kebun kampung',
    text: 'Lahan kosong di antara rumah ditanami cabai, tomat, dan sawi.',
    image: `${IMAGES}/kebun.webp`,
    alt: 'Ilustrasi bedengan sayur dan tomat di depan deretan rumah kampung.',
  },
];

export const schedule = [
  { date: '3 Januari', day: 'Minggu, 06.30', title: 'Tanam mangrove', place: 'Pesisir utara' },
  { date: '17 Januari', day: 'Minggu, 06.30', title: 'Tanam mangrove', place: 'Pesisir utara' },
  { date: '23 Januari', day: 'Sabtu, 08.00', title: 'Belajar kompos', place: 'Balai warga' },
  { date: '30 Januari', day: 'Sabtu, 07.00', title: 'Panen kebun', place: 'Kebun kampung' },
];

export const questions = [
  {
    question: 'Harus bisa berkebun dulu?',
    answer: 'Tidak. Setiap kelompok didampingi satu relawan yang sudah biasa menanam.',
  },
  {
    question: 'Apa yang perlu dibawa?',
    answer: 'Topi, baju ganti, dan botol minum isi ulang. Bibit serta alat sudah kami siapkan.',
  },
  {
    question: 'Boleh mengajak anak?',
    answer: 'Boleh, asalkan ditemani orang tua. Kebun kampung paling nyaman untuk anak.',
  },
  {
    question: 'Bagaimana kalau hujan?',
    answer: 'Kegiatan diundur ke pekan berikutnya, dan peserta diberi kabar sehari sebelumnya.',
  },
];

export const menu = [
  { label: 'Kegiatan', href: '#kegiatan' },
  { label: 'Jadwal', href: '#jadwal' },
  { label: 'Tanya jawab', href: '#tanya' },
  { label: 'Ikut', href: '#ikut' },
];
