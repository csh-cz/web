import { describe, expect, it } from 'vitest';
import { formatSingleAuthor } from '../../apps/hodinarium-eu/src/utils/formatAuthor';

describe('formatSingleAuthor', () => {
  it('zkracuje křestní jméno osoby', () => {
    expect(formatSingleAuthor('Petr Král')).toBe('P. Král');
    expect(formatSingleAuthor('Ing. Petr Král')).toBe('P. Král');
  });

  it('názvy organizací nechává beze změny', () => {
    expect(formatSingleAuthor('Český spolek horologický')).toBe('Český spolek horologický');
    expect(formatSingleAuthor('Národní technické muzeum')).toBe('Národní technické muzeum');
  });
});
