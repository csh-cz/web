import { describe, expect, it } from 'vitest';
import {
  TRI_DEVITKY, cisliceCasu, decimalniCas, msSec, naDecimalni, rimsky, rimskyDatumCas,
  zDecimalniho, zInternetoveho,
} from '../../apps/hodinarium-eu/src/utils/casove-hricky';

describe('decimal time', () => {
  it('splits the day into 10/100/100', () => {
    expect(decimalniCas(0)).toEqual({ h: 0, m: 0, s: 0 });
    expect(decimalniCas(43_200_000)).toEqual({ h: 5, m: 0, s: 0 });
    expect(decimalniCas(86_399_999)).toEqual({ h: 9, m: 99, s: 99 });
  });
  it('counts from midnight in GMT+1 regardless of the visitor time zone', () => {
    expect(msSec(Date.UTC(2026, 6, 1, 23, 0, 0))).toBe(0);
    expect(decimalniCas(msSec(Date.UTC(2026, 0, 1, 11, 0, 0)))).toEqual({ h: 5, m: 0, s: 0 });
  });
  it('converts both ways and wraps at midnight', () => {
    expect(naDecimalni(12, 0)).toEqual({ h: 5, m: 0 });
    expect(naDecimalni(23, 59)).toEqual({ h: 9, m: 99 });
    expect(naDecimalni(24, 0)).toEqual({ h: 0, m: 0 });
    expect(zDecimalniho(2, 73)).toEqual({ h: 6, m: 33 });
    expect(zDecimalniho(9, 100)).toEqual({ h: 0, m: 0 });
    for (let b = 0; b < 1000; b++) {
      const k = zDecimalniho(Math.floor(b / 100), b % 100);
      const z = naDecimalni(k.h, k.m);
      expect(z.h * 100 + z.m).toBe(b);
    }
  });
  it('converts internet time to time zones', () => {
    expect(zInternetoveho(0, 1)).toEqual({ h: 0, m: 0 });
    expect(zInternetoveho(500, 1, true)).toEqual({ h: 13, m: 0 });
    expect(zInternetoveho(0, 0)).toEqual({ h: 23, m: 0 });
    expect(zInternetoveho(0, -11)).toEqual({ h: 12, m: 0 });
    expect(zInternetoveho(999, 12)).toEqual({ h: 10, m: 59 });
  });
});

describe('roman digits', () => {
  it('uses the clockmaker IIII', () => {
    expect([4, 9, 14, 24, 40, 44, 59, 2026, 0].map(rimsky)).toEqual(
      ['IIII', 'IX', 'XIIII', 'XXIIII', 'XL', 'XLIIII', 'LIX', 'MMXXVI', '__']);
    expect(rimsky(4000)).toBe('????');
    expect(rimskyDatumCas(new Date(2026, 11, 4, 0, 5, 19))).toBe('IIII.XII.MMXXVI - __:V:XIX');
  });
});

describe('three nines', () => {
  it('always uses exactly three nines', () => {
    expect(TRI_DEVITKY).toHaveLength(10);
    for (const v of TRI_DEVITKY) expect([...v].filter((z) => z === '9' || z === '⁹')).toHaveLength(3);
    expect(cisliceCasu(new Date(2026, 0, 1, 7, 8, 9))).toEqual([0, 7, 0, 8, 0, 9]);
  });
});
