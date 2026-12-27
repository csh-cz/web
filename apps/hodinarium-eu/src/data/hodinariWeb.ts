/**
 * Hodináři pro stránky webu: data/hodinari.ts doplněná údaji z medailonů
 * (content/hodinari), které se upravují v administraci. Stránky a komponenty
 * mají importovat odsud, ne přímo z data/hodinari.ts.
 */
import { hodinari as zaklad, type Hodinar } from './hodinari';
import { parseMedailon, sloucitHodinare, type MedailonUdaje } from '../utils/hodinarUdaje';

export { eraLabel, hasType, typesOf, type Hodinar, type HodinarTyp } from './hodinari';

const soubory = import.meta.glob<string>('../../../../content/hodinari/*.{md,mdx}', {
  query: '?raw',
  import: 'default',
  eager: true,
});

const medailony = new Map<string, MedailonUdaje>();
for (const raw of Object.values(soubory)) {
  const m = parseMedailon(raw);
  if (m?.slug) medailony.set(m.slug, m);
}

export const hodinari: Hodinar[] = zaklad.map((h) => sloucitHodinare(h, medailony.get(h.slug)));

export const hodinariBySlug = new Map(hodinari.map((h) => [h.slug, h]));

/** Vrátí seznam hodinářů zmíněných v daném článku (přes relatedSlugs). */
export function hodinariProClanek(clanekSlug: string): Hodinar[] {
  return hodinari.filter((h) => h.relatedSlugs.includes(clanekSlug));
}
