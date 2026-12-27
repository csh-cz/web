/**
 * Odkaz do redakčního systému na článek nebo kartu sbírky.
 * Kolekce v public/admin/config.yml umí jen jednu příponu, články .mdx
 * proto mají vlastní (`clanky-mdx`); odkaz do nesprávné kolekce skončí
 * hláškou „položka nenalezena".
 */
export function cmsOdkazClanku(entry: {
  id: string;
  filePath?: string;
  data: { podsekce?: string | null };
}): string {
  const kolekce =
    entry.data.podsekce === 'karta' ? 'karty'
    : entry.filePath?.endsWith('.mdx') ? 'clanky-mdx'
    : 'clanky';
  return `/admin/#/collections/${kolekce}/entries/${entry.id}`;
}
