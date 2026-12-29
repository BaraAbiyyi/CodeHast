/** Isi panel contoh Poci Tegal. Toko, nama, dan semua angkanya fiktif. */

export type ProductKind = 'melati' | 'kacang' | 'oleh' | 'pilus' | 'tubruk';

export type IconName =
  | 'shop'
  | 'orders'
  | 'box'
  | 'people'
  | 'chart'
  | 'page'
  | 'settings'
  | 'truck'
  | 'invoice'
  | 'chat'
  | 'note'
  | 'plus'
  | 'up'
  | 'down'
  | 'close'
  | 'loader'
  | 'chevron'
  | 'check';

interface NavItem {
  label: string;
  icon: IconName;
  count?: number;
}

interface OrderRow {
  id: string;
  name: string;
  total: string;
  product: ProductKind;
}

export const shopNav: NavItem[] = [
  { label: 'Pesanan', icon: 'orders' },
  { label: 'Produk', icon: 'box' },
  { label: 'Pelanggan', icon: 'people' },
];

export const otherNav: NavItem[] = [
  { label: 'Laporan', icon: 'chart' },
  { label: 'Ulasan', icon: 'chat', count: 2 },
  { label: 'Pengaturan', icon: 'settings' },
];

/** Kelompok tanpa baris tampil tertutup. */
export const orderGroups: { title: string; rows: OrderRow[] }[] = [
  {
    title: 'Perlu dikirim',
    rows: [
      { id: '1040', name: 'Sari Wulandari', total: 'Rp 28.000', product: 'pilus' },
      { id: '1038', name: 'Nur Hidayah', total: 'Rp 36.000', product: 'kacang' },
      { id: '1042', name: 'Rina Astuti', total: 'Rp 45.000', product: 'melati' },
    ],
  },
  {
    title: 'Dalam perjalanan',
    rows: [
      { id: '1041', name: 'Dimas Aji', total: 'Rp 70.000', product: 'oleh' },
      { id: '1037', name: 'Wulan Triani', total: 'Rp 52.000', product: 'melati' },
    ],
  },
  {
    title: 'Selesai',
    rows: [
      { id: '1039', name: 'Yoga Handoko', total: 'Rp 41.000', product: 'tubruk' },
      { id: '1036', name: 'Ayu Lestari', total: 'Rp 64.000', product: 'pilus' },
    ],
  },
  { title: 'Dibatalkan', rows: [] },
];

export const orderActions: { label: string; icon: IconName }[] = [
  { label: 'Lacak', icon: 'truck' },
  { label: 'Faktur', icon: 'invoice' },
  { label: 'Hubungi', icon: 'chat' },
  { label: 'Catatan', icon: 'note' },
  { label: 'Retur', icon: 'box' },
];

/** Hari, pekan ini, pekan lalu (ribu rupiah). */
export const weekSales = [
  ['Rab', 1040, 480],
  ['Kam', 770, 560],
  ['Jum', 890, 670],
  ['Sab', 415, 555],
  ['Min', 655, 830],
  ['Sen', 380, 350],
  ['Sel', 742, 515],
] as const;

export const categories = [
  { label: 'Teh melati', share: 31, color: '#ffd400' },
  { label: 'Kacang', share: 16, color: '#f39a2b' },
  { label: 'Pilus', share: 12, color: '#dc4a34' },
  { label: 'Teh tubruk', share: 9, color: '#4678ee' },
  { label: 'Oleh-oleh', share: 8, color: '#8a9a76' },
  { label: 'Gula batu', share: 7, color: '#73809a' },
  { label: 'Poci tanah', share: 5, color: '#000000' },
  { label: 'Lainnya', share: 12, color: '#dadada' },
];

export const payments: {
  name: string;
  date: string;
  method: string;
  total: string;
  product: ProductKind;
  isPending?: boolean;
}[] = [
  {
    name: 'Bagas Nugroho',
    date: '29 Des 2026, 09.50',
    method: 'Transfer bank',
    total: 'Rp 33.000',
    product: 'kacang',
    isPending: true,
  },
  {
    name: 'Rina Astuti',
    date: '29 Des 2026, 09.42',
    method: 'QRIS',
    total: 'Rp 45.000',
    product: 'melati',
  },
  {
    name: 'Dimas Aji',
    date: '29 Des 2026, 09.18',
    method: 'Transfer bank',
    total: 'Rp 70.000',
    product: 'oleh',
  },
  {
    name: 'Sari Wulandari',
    date: '29 Des 2026, 08.55',
    method: 'QRIS',
    total: 'Rp 28.000',
    product: 'pilus',
  },
];
