import { describe, expect, it } from 'vitest';
import type { Hodinar } from '../../apps/hodinarium-eu/src/data/hodinari';
import {
  parseMedailon,
  sloucitHodinare,
  zivotniRoky,
} from '../../apps/hodinarium-eu/src/utils/hodinarUdaje';

const zaklad: Hodinar = {
  slug: 'x', jmeno: 'Starý', aliasy: ['S'], typ: 'osoba', obdobi: '1800–1850',
  mesto: 'Brno', zeme: 'CZ', shrnuti: 'Staré.', relatedSlugs: ['a'], era: '19stol',
};
const raw = '---\nslug: x\ntitle: Nový\ntyp: firma\nobdobi: "1801–1851"\nzeme: DE\nshrnuti: |\n  Nové.\n---\n\ntext';

describe('sloucitHodinare', () => {
  it('uses the CMS values and keeps the technical fields', () => {
    expect(sloucitHodinare(zaklad, parseMedailon(raw))).toEqual({
      ...zaklad, jmeno: 'Nový', typ: 'firma', obdobi: '1801–1851', mesto: null, zeme: 'DE', shrnuti: 'Nové.',
    });
  });
  it('falls back without a public medailon', () => {
    expect(sloucitHodinare(zaklad, null)).toBe(zaklad);
    const draft = { ...parseMedailon(raw)!, workflow: { status: 'todo' } as never };
    expect(sloucitHodinare(zaklad, draft)).toBe(zaklad);
  });
});

describe('zivotniRoky', () => {
  it.each([
    ['1869–1955', '1869', '1955'],
    ['29. 2. 1780 – 7. 7. 1858', '1780', '1858'],
    ['~1700–13. 6. 1742', '1700', '1742'],
    ['1841 (resp. 1844) – 1928', '1841', '1928'],
    ['akt. 1880–1920', undefined, undefined],
    ['činný 1585–1593, † kolem 1597/1598', undefined, undefined],
    [null, undefined, undefined],
  ])('%s', (obdobi, od, konec) => {
    expect(zivotniRoky(obdobi)).toEqual(od ? { od, do: konec } : {});
  });
});
