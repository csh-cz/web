/**
 * Kanonická adresa stránky. Weby se staví s `format: 'directory'`, takže
 * Cloudflare Pages servíruje stránky s koncovým lomítkem a adresu bez něj
 * přesměruje (308). Canonical proto musí lomítko mít také.
 */
export function canonicalUrl(pathname: string, site: URL): string {
  const isFile = /\.[a-z0-9]+$/i.test(pathname);
  return new URL(pathname.endsWith('/') || isFile ? pathname : `${pathname}/`, site).toString();
}
