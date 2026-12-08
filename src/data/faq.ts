export interface FaqItem {
  question: string;
  answer: string;
}

export const faqItems: FaqItem[] = [
  {
    question: 'Apa beda paket Starter, Business, dan E-Commerce?',
    answer:
      'Paket Starter cocok untuk profil sederhana atau landing page hingga 5 halaman tanpa panel admin. Paket Business mencakup hingga 10 halaman dengan panel pengelola konten (CMS), SEO dasar, dan integrasi WhatsApp/peta agar Anda bisa memperbarui informasi sendiri. Paket E-Commerce dirancang khusus untuk jualan daring lengkap dengan katalog produk, keranjang belanja, checkout, dan pembayaran online.',
  },
  {
    question: 'Berapa lama website selesai dibuat?',
    answer:
      'Estimasi pengerjaan bergantung pada paket dan kelengkapan materi dari Anda. Paket Starter umumnya selesai dalam 5–7 hari kerja, paket Business 10–14 hari kerja, dan paket E-Commerce 14–21 hari kerja setelah kesepakatan dan materi awal diterima.',
  },
  {
    question: 'Apakah harga sudah termasuk domain dan hosting?',
    answer:
      'Paket Website Starter sudah termasuk domain .id dan hosting untuk 1 tahun pertama. Untuk paket Business dan E-Commerce, pilihan domain dan kapasitas hosting disesuaikan dengan kebutuhan trafik dan fitur usaha Anda. Biaya perpanjangan domain serta hosting pada tahun kedua dan seterusnya dibayar terpisah.',
  },
  {
    question: 'Siapa yang mengelola website setelah selesai? Apakah ada pelatihan?',
    answer:
      'Setelah website selesai, pengelolaan penuh berada di tangan Anda sebagai pemilik. Semua paket pembuatan website sudah termasuk sesi pelatihan singkat agar Anda atau admin usaha dapat mengoperasikan website dengan nyaman, disertai garansi perbaikan kesalahan teknis selama 14 hari.',
  },
  {
    question: 'Apa itu penetration testing dan apakah aman untuk website saya?',
    answer:
      'Penetration testing adalah simulasi pemeriksaan keamanan yang terkendali untuk menemukan celah pada website sebelum disalahgunakan pihak tidak bertanggung jawab. Pengujian dilakukan secara aman, terukur, dan terkoordinasi dengan pemilik sistem agar tidak merusak data maupun operasional usaha Anda.',
  },
  {
    question: 'Apakah pengujian bisa merusak atau mengganggu website saya?',
    answer:
      'Kami membatasi teknik pengujian dan menjadwalkannya di luar jam ramai bila diperlukan agar layanan Anda tetap berjalan lancar. Jika ada bagian sensitif yang berisiko terganggu, kami selalu menyepakati pengujiannya pada lingkungan uji (staging) atau membatasinya sesuai ruang lingkup tertulis.',
  },
  {
    question: 'Mengapa pengujian harus dengan izin tertulis?',
    answer:
      'Menguji keamanan sistem tanpa izin tertulis dari pemilik yang sah melanggar hukum dan kode etik keamanan informasi. Surat perjanjian dan izin tertulis melindungi kedua belah pihak dengan menetapkan batas domain, jadwal, dan kewenangan pengujian secara jelas.',
  },
  {
    question: 'Bagaimana data dan laporan saya dijaga kerahasiaannya?',
    answer:
      'Setiap proyek penetration testing dilengkapi perjanjian kerahasiaan (NDA) dan kami hanya mengakses data sebatas bukti teknis yang diperlukan. Laporan dikirim dalam format PDF yang dilindungi kata sandi, dan seluruh data hasil pengujian di perangkat kami dihapus setelah proyek selesai.',
  },
  {
    question: 'Apa yang terjadi jika ditemukan celah yang serius?',
    answer:
      'Jika kami menemukan celah berisiko tinggi saat pengujian berlangsung, kami akan langsung menghubungi Anda tanpa menunggu laporan akhir selesai. Anda akan menerima penjelasan sederhana mengenai dampaknya dan langkah perbaikan prioritas, serta opsi pengujian ulang (retest) pada paket Advanced.',
  },
  {
    question: 'Bagaimana pembayaran dan revisi?',
    answer:
      'Skema pembayaran disepakati di awal sebelum pengerjaan dimulai, yaitu [ISI: skema DP, usulan DP 50% dan pelunasan saat serah terima]. Untuk menjaga jadwal pengerjaan tetap tepat waktu, perubahan tampilan diberikan sesuai kuota revisi yaitu [ISI: jumlah revisi minor] sebelum masuk tahap finalisasi.',
  },
  {
    question: 'Apakah CodeHast bisa mengerjakan dari luar Tegal?',
    answer:
      'Bisa. Meskipun basis kami berada di Kota Tegal dan siap bertemu langsung untuk klien sekitar Tegal, seluruh proses konsultasi, pemantauan progres, hingga serah terima dapat dilakukan secara daring melalui WhatsApp dan rapat video untuk klien di kota lain.',
  },
  {
    question: 'Mengapa harga CodeHast terjangkau?',
    answer:
      'CodeHast dijalankan oleh tim kecil beranggotakan dua mahasiswa Teknik Informatika dengan biaya operasional kantor yang rendah. Dengan alur kerja yang ringkas tanpa perantara, kami dapat memberikan layanan yang fokus pada kualitas dan keamanan dasar dengan biaya yang ramah bagi UMKM, sekolah, dan komunitas.',
  },
];
