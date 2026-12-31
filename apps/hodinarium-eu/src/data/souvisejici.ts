/**
 * Převod `relatedSlugs` (kroky.ts, hodinari.ts) na skutečné odkazy.
 *
 * Slug může patřit článku či sbírkové kartě (catalog.json), nebo zápisu
 * v kronice. Ostatní slugy (medailony, soupis) mají na stránkách vlastní
 * sekce, a proto se tu vynechávají. Počty v rejstřících musí vycházet odsud,
 * aby odpovídaly tomu, co stránka opravdu ukáže.
 */
import { getCollection } from 'astro:content';
import catalog from './catalog.json';
import type { CatalogEntry } from './catalog-types';
import { clanekHref } from './url-helpers';
import { sklonuj } from '../utils/sklonuj';

export interface Souvisejici {
  slug: string;
  href: string;
  title: string;
  excerpt: string;
  thumbnail: string | null;
}

const polozky = new Map<string, Souvisejici>();
for (const e of await getCollection('kronika')) {
  polozky.set(e.data.slug, {
    slug: e.data.slug,
    href: `/kronika/${e.id}`,
    title: e.data.title,
    excerpt: e.data.popis ?? '',
    thumbnail: null,
  });
}
for (const e of catalog as CatalogEntry[]) {
  polozky.set(e.slug, {
    slug: e.slug,
    href: clanekHref(e),
    title: e.title || e.slug,
    excerpt: e.excerpt,
    thumbnail: e.thumbnail,
  });
}

export function souvisejici(slugy: string[]): Souvisejici[] {
  return [...new Set(slugy)]
    .map((s) => polozky.get(s))
    .filter((e): e is Souvisejici => Boolean(e));
}

/** „3 články“, nebo „samostatný profil“, když není na co odkázat. */
export function pocetClanku(slugy: string[]): string {
  const n = souvisejici(slugy).length;
  return n > 0 ? `${n} ${sklonuj(n, 'článek', 'články', 'článků')}` : 'samostatný profil';
}
