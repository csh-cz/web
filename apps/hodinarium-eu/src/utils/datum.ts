/**
 * Datum z frontmatteru („2026-05-04“) v českém tvaru („4. 5. 2026“).
 * 1. leden a 31. prosinec v datech zastupují celý rok, zobrazí se tedy jen rok.
 * Rozsah „od — do“ se převede po částech, neznámý tvar projde beze změny.
 */
const NBSP = '\u00a0';

export function ceskeDatum(iso: string): string {
  const casti = iso.split(' — ').map((cast) => {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(cast.trim());
    if (!m) return cast;
    const [, rok, mesic, den] = m;
    if (`${mesic}-${den}` === '01-01' || `${mesic}-${den}` === '12-31') return rok;
    return `${Number(den)}.${NBSP}${Number(mesic)}.${NBSP}${rok}`;
  });
  return casti.every((c) => /^\d{4}$/.test(c)) ? casti.join('–') : casti.join(' — ');
}
