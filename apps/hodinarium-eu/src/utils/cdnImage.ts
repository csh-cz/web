/**
 * R2 CDN URL helper — symetrie s rehype-picture (packages/rehype-picture/index.mjs)
 * a Photo.astro (apps/hodinarium-eu/src/components/Photo.astro).
 *
 * Použít všude, kde Astro template rendruje `<img src={...}>` z dat
 * (např. thumbnail v tabulkách hodinari medailonů, kde nejde Photo komponenta
 * kvůli table cell layoutu).
 *
 * **Cíl A.26**: žádné `<img src="/img/...">` v live HTML — všechny img
 * směřují na R2 CDN. Po validation week se `git rm -r public/img/` a
 * lokální `/img/` URL přestane existovat.
 *
 * TODO: extrahovat cdnBase do shared config (astro.config.mjs, Photo.astro,
 * cdnImage.ts dnes všechny hardcoded — symptomy proč to dělat až po DNS switch
 * kdy se i tak změní z `pub-...r2.dev` na `imgcdn.<doména>`).
 */

import imageHashes from '../data/image-hashes.json';
import imageSizes from '../data/image-sizes.json';

const CDN_BASE = 'https://pub-e96bd8c658664b38af73a48cb8872b60.r2.dev';

/** Cache-bust query pro `/img/...` zdroj se známým content-hashem
 *  (image-hashes.json, plněno CI při R2-move). Prázdné, když hash chybí.
 *  R2 servíruje rastry `Cache-Control: immutable, max-age=1 rok` — bez
 *  busted URL by změna obsahu pod stejným názvem nedorazila do prohlížeče.
 *  Viz Photo.astro pro plný komentář. */
export function cdnCacheBust(src: string | undefined | null): string {
  if (!src) return '';
  const h = (imageHashes as Record<string, string>)[src];
  return h ? `?v=${h}` : '';
}

/** Přepíše `/img/...` URL na R2 CDN; externí URL nechá netknutou. */
export function cdnUrl(src: string | undefined | null): string {
  if (!src) return '';
  // SVG se na R2 nenahrávají (sync bere jen rastry) — servíruje je Pages.
  if (/\.svg$/i.test(src)) return src;
  return src.startsWith('/img/') ? `${CDN_BASE}${src}${cdnCacheBust(src)}` : src;
}

/** Pro `<picture>` s AVIF/WebP variantami vrátí base URL bez extense.
 *  Vrací `null` pokud src není raster image v `/img/...`.
 *  Cache-bust query si volající doplní zvlášť přes `cdnCacheBust(src)`
 *  (base nemá extenzi, query musí být až za `.avif`/`.webp`). */
export function cdnVariantBase(src: string | undefined | null): string | null {
  if (!src || !src.startsWith('/img/')) return null;
  const m = /\.(jpe?g|png)(\?.*)?$/i.exec(src);
  if (!m) return null;
  return `${CDN_BASE}${src.slice(0, -m[0].length)}`;
}

/** Šířky zmenšených variant. Stejné pravidlo jako scripts/generate-image-formats.ts
 *  a Photo.astro: varianty existují jen u zdrojů širokých aspoň 1024 px
 *  a vždy jen menší než zdroj. */
const VARIANT_WIDTHS = [480, 1024, 1920];
const VARIANT_MIN_SOURCE_WIDTH = 1024;

/** Šířka zdroje, pokud k němu existují zmenšené varianty; jinak 0. */
function variantSourceWidth(src: string): number {
  const w = (imageSizes as Record<string, { w: number }>)[src]?.w ?? 0;
  return w >= VARIANT_MIN_SOURCE_WIDTH ? w : 0;
}

/** Zmenšená verze (480 px) pro náhledy v kartách a tabulkách. Bez varianty
 *  (malý zdroj, GIF, SVG, externí URL) vrací totéž co `cdnUrl`. */
export function cdnThumb(src: string | undefined | null): string {
  const base = cdnVariantBase(src);
  if (!src || !base || !variantSourceWidth(src)) return cdnUrl(src);
  return `${base}-480w.webp${cdnCacheBust(src)}`;
}

/** `srcset` se zmenšenými verzemi pro větší obrázky mimo Photo.astro.
 *  `undefined`, když varianty nejsou — atribut se pak nevykreslí. */
export function cdnSrcset(src: string | undefined | null): string | undefined {
  const base = cdnVariantBase(src);
  if (!src || !base) return undefined;
  const w = variantSourceWidth(src);
  if (!w) return undefined;
  const q = cdnCacheBust(src);
  const parts = VARIANT_WIDTHS.filter((v) => v < w).map((v) => `${base}-${v}w.webp${q} ${v}w`);
  if (w <= 1920) parts.push(`${base}.webp${q} ${w}w`);
  return parts.join(', ');
}
