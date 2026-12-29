const rawSiteUrl = import.meta.env.PUBLIC_SITE_URL?.trim() || 'https://codehast.id';
const rawWhatsapp = (import.meta.env.PUBLIC_WHATSAPP_NUMBER?.trim() || '').replace(/\D/g, '');
const rawEmail = import.meta.env.PUBLIC_CONTACT_EMAIL?.trim() || '';
const rawFormEndpoint = import.meta.env.PUBLIC_FORM_ENDPOINT?.trim() || '';
const rawAnalyticsSrc = import.meta.env.PUBLIC_ANALYTICS_SRC?.trim() || '';
const rawAnalyticsId = import.meta.env.PUBLIC_ANALYTICS_ID?.trim() || '';

export const site = {
  name: 'CodeHast',
  tagline: 'Jasa Pembuatan Website & Penetration Testing Website di Tegal',
  description:
    'CodeHast membantu UMKM, sekolah, dan organisasi memiliki website profesional yang aman serta layanan penetration testing berbasis izin tertulis.',
  siteUrl: rawSiteUrl.replace(/\/+$/, ''),
  whatsappNumber: rawWhatsapp,
  whatsappDisplay: rawWhatsapp ? `+${rawWhatsapp}` : '',
  contactEmail: rawEmail,
  emailDisplay: rawEmail || '',
  formEndpoint: rawFormEndpoint,
  analyticsSrc: rawAnalyticsSrc,
  analyticsId: rawAnalyticsId,
  responseHours: '',
  responseTimeShort: '',
  serviceArea: 'Kota Tegal dan sekitarnya (layanan daring menjangkau seluruh Indonesia)',
  officeAddress: 'Kota Tegal, Jawa Tengah',
  defaultWhatsappMessage: 'Halo CodeHast, saya ingin bertanya tentang layanan Anda.',
  social: {
    instagramUrl: '',
    githubUrl: '',
  },
  founders: [
    {
      name: 'Eko Saputro',
      initials: 'ES',
      nim: '23215050',
      role: 'Ketua, Hubungan Klien, Pemasaran & Penetration Testing',
      bio: 'Mahasiswa Teknik Informatika yang memimpin komunikasi klien, perencanaan strategi pemasaran edukatif, dan pelaksanaan pengujian keamanan aplikasi web berbasis metodologi OWASP Top 10.',
    },
    {
      name: 'Bara Abiyyi Muslimin',
      initials: 'BA',
      nim: '23215051',
      role: 'Web Developer, Perancang Antarmuka & Pemeliharaan',
      bio: 'Mahasiswa Teknik Informatika yang menangani perancangan antarmuka ramah ponsel, pengembangan website yang cepat dan terstruktur, pemeliharaan teknis, serta administrasi keuangan usaha.',
    },
  ],
};

export function buildWhatsAppUrl(message: string = site.defaultWhatsappMessage): string {
  const encoded = encodeURIComponent(message);
  if (site.whatsappNumber) {
    return `https://wa.me/${site.whatsappNumber}?text=${encoded}`;
  }
  return `https://wa.me/?text=${encoded}`;
}

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}
