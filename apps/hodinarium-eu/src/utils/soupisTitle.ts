/**
 * Nadpis záznamu soupisu věžních hodin („Obec rok — hodinář").
 *
 * Když má víc záznamů stejnou obec, rok i hodináře, přidá se budova (případně
 * upřesnění místa), aby se titulky stránek a odkazy na ně daly rozlišit.
 */
import { hodinari } from '../data/hodinariWeb';

interface SoupisData {
  slug: string;
  rok: string | number;
  hodinar?: string | null;
  hodinarText?: string | null;
  puvodniMisto: { obec: string; budova?: string | null; cast?: string | null };
}

const jmena = new Map<string, string>(hodinari.map((h) => [h.slug, h.jmeno]));

function casti(d: SoupisData) {
  // `rok: "?"` / „nedatováno" = datace není známá; otazník do titulku nepatří.
  const nedatovano = d.rok === '?' || d.rok === 'nedatováno';
  const text = d.hodinarText === 'neznámý' ? '' : d.hodinarText;
  const hodinar = (d.hodinar && (jmena.get(d.hodinar) || d.hodinar)) || text || 'neznámý hodinář';
  return { konec: `${nedatovano ? ', nedatováno' : ` ${d.rok}`} — ${hodinar}` };
}

const zaklad = (d: SoupisData) => `${d.puvodniMisto.obec}${casti(d).konec}`;

/** slug → nadpis pro všechny záznamy soupisu. */
export function soupisTitles(vse: SoupisData[]): Map<string, string> {
  const pocet = new Map<string, number>();
  for (const d of vse) pocet.set(zaklad(d), (pocet.get(zaklad(d)) ?? 0) + 1);
  return new Map(
    vse.map((d) => {
      const { obec, budova, cast } = d.puvodniMisto;
      const t = zaklad(d);
      if ((pocet.get(t) ?? 0) < 2) return [d.slug, t];
      const poradi = cast?.match(/^(první|druhá) ze dvou/)?.[1];
      const upresneni = budova?.replace(/\s*\(.*\)\s*$/, '') || (poradi && `${poradi} zakázka`);
      return [d.slug, upresneni ? `${obec} (${upresneni})${casti(d).konec}` : t];
    }),
  );
}
