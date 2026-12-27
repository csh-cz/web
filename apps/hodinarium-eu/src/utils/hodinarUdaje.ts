import { parse } from 'yaml';
import type { Hodinar, HodinarTyp } from '../data/hodinari';
import { isPubliclyBuildable } from './workflow-visibility';

type Workflow = Parameters<typeof isPubliclyBuildable>[0];

export interface MedailonUdaje {
  slug: string;
  title?: string;
  typ?: HodinarTyp | HodinarTyp[];
  obdobi?: string | null;
  mesto?: string | null;
  zeme?: string | null;
  shrnuti?: string | null;
  workflow?: Workflow;
}

/** Frontmatter z celého textu MDX souboru. */
export function parseMedailon(raw: string): MedailonUdaje | null {
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return m ? (parse(m[1]) as MedailonUdaje) : null;
}

/**
 * Údaje o hodináři pro web. Platí medailon z content/hodinari, protože ten se
 * upravuje v administraci; záznam z data/hodinari.ts je záloha pro hodináře
 * bez medailonu nebo s medailonem, který ještě není veřejný.
 */
export function sloucitHodinare(hodinar: Hodinar, medailon?: MedailonUdaje | null): Hodinar {
  if (!medailon || !isPubliclyBuildable(medailon.workflow)) return hodinar;
  return {
    ...hodinar,
    jmeno: medailon.title?.trim() || hodinar.jmeno,
    typ: medailon.typ ?? hodinar.typ,
    obdobi: medailon.obdobi?.trim() || null,
    mesto: medailon.mesto?.trim() || null,
    zeme: medailon.zeme?.trim() || 'CZ',
    shrnuti: medailon.shrnuti?.trim() || hodinar.shrnuti,
  };
}

/**
 * Roky narození a úmrtí (vzniku a zániku) pro strukturovaná data. U údajů typu
 * „akt. 1880–1920“ jde o dobu činnosti, ne o životní data, proto se vynechají.
 */
export function zivotniRoky(obdobi: string | null): { od?: string; do?: string } {
  if (!obdobi || !/^[\s~*\d]/.test(obdobi)) return {};
  const casti = obdobi.split(';')[0].split('–');
  if (casti.length !== 2) return {};
  const rok = (s: string) => s.match(/\b\d{4}\b/)?.[0];
  return { od: rok(casti[0]), do: rok(casti[1]) };
}
