import { describe, it, expect } from 'vitest';
import { casovaRovnice, pravySlunecniCas, uhelStinu } from '../../apps/hodinarium-eu/src/utils/slunecni-cas';
import { stavKroku } from '../../apps/hodinarium-eu/src/utils/krokAto';

describe('pravý sluneční čas', () => {
  it('časová rovnice odpovídá tabulkám', () => {
    expect(casovaRovnice(new Date('2026-02-11T12:00Z'))).toBeCloseTo(-14.2, 0);
    expect(casovaRovnice(new Date('2026-11-03T12:00Z'))).toBeCloseTo(16.4, 0);
    expect(Math.abs(casovaRovnice(new Date('2026-04-15T12:00Z')))).toBeLessThan(0.3);
  });
  it('letní čas nepřidá hodinu: v Praze 15. července je poledne kolem 13:08 SELČ', () => {
    const m = pravySlunecniCas(new Date('2026-07-15T11:08:20Z'));
    expect(Math.abs(m - 720)).toBeLessThan(1);
  });
  it('stín: poledne svisle, odpoledne vpravo, v noci s posunem 12 hodin a bez skoku', () => {
    expect(uhelStinu(720)).toBeCloseTo(0);
    expect(uhelStinu(900)).toBeCloseTo(32.7, 0);
    expect(uhelStinu(540)).toBeCloseTo(-32.7, 0);
    expect(uhelStinu(0)).toBeCloseTo(0);
    expect(uhelStinu(18 * 60 + 30)).toBeCloseTo(uhelStinu(6 * 60 + 30));
  });
});

describe('krok ATO', () => {
  it('kolo se za kyv posune právě o jeden zub a mezi kyvy neskočí', () => {
    expect(stavKroku(2.6).kolo - stavKroku(0).kolo).toBeCloseTo(-22.5);
    expect(stavKroku(2.5999).kolo).toBeCloseTo(stavKroku(2.6001).kolo, 1);
  });
  it('kontakt sepne jen při kyvu doleva', () => {
    const sepnuto = Array.from({ length: 100 }, (_, i) => i).filter((i) => stavKroku((i / 100) * 2.6).sepnuto);
    expect(sepnuto.length).toBeGreaterThan(5);
    expect(Math.max(...sepnuto)).toBeLessThanOrEqual(50);
  });
});
