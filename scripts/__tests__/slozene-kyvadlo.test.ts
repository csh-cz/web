import { describe, expect, it } from 'vitest';
import { bodyKrivky, ekvivalentniDelka, nejrychlejsiPoloha } from '../../apps/hodinarium-eu/src/utils/slozeneKyvadlo';

describe('složené kyvadlo', () => {
  it('odpovídá příkladům z článku', () => {
    expect(ekvivalentniDelka(1, 1, 1, 2)).toBeCloseTo(5 / 3, 6);
    expect(ekvivalentniDelka(1, 0.5, 1, 2)).toBeCloseTo(1.7, 6);
    expect(nejrychlejsiPoloha(1, 1, 2)).toBeCloseTo(0.828, 3);
  });
  it('odmítne neplatné vstupy', () => {
    expect(bodyKrivky(0, 1, 2)).toBeNull();
    expect(bodyKrivky(1, NaN, 2)).toBeNull();
  });
});
