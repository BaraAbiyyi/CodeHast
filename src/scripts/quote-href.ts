/** Alamat formulir penawaran untuk paket website dan/atau pentest yang dipilih. */
export function buildQuoteHref(websiteId: string, pentestId: string): string {
  const params = new URLSearchParams();
  if (websiteId && pentestId) {
    params.set('layanan', 'keduanya');
    params.set('paket', websiteId);
    params.set('pentest', pentestId);
  } else if (websiteId || pentestId) {
    params.set('paket', websiteId || pentestId);
  }
  const query = params.toString();
  return query ? `/kontak?${query}` : '/kontak';
}
