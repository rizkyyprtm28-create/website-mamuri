export const PAGE_PATHS = {
  beranda: '/',
  'tentang-kami': '/tentang-kami',
  produk: '/produk',
  tutorial: '/tutorial',
  dapur: '/dapur',
  toko: '/toko',
  kontak: '/kontak',
  'kelola-mamuri': '/kelola-mamuri',
}

export function getPagePath(pageId) {
  return PAGE_PATHS[pageId] || '/'
}

export function navigateToPage(pageId, query = '') {
  const base = getPagePath(pageId)
  const target = query ? `${base}${query.startsWith('?') ? query : `?${query}`}` : base
  if (typeof window !== 'undefined') {
    window.location.assign(target)
  }
}
