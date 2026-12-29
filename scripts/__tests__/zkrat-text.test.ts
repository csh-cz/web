import { describe, expect, it } from 'vitest';
import { zkratText } from '../../apps/hodinarium-eu/src/utils/zkratText';

describe('zkratText', () => {
  it('keeps short text and an existing ellipsis untouched', () => {
    expect(zkratText('Krátký text…', 20)).toBe('Krátký text…');
  });
  it('never cuts inside a word', () => {
    expect(zkratText('Většina děl je zapůjčena', 10)).toBe('Většina…');
    expect(zkratText('Většina děl je zapůjčena', 11)).toBe('Většina děl…');
  });
  it('drops trailing punctuation before the ellipsis', () => {
    expect(zkratText('Kyvadlo, kotva a krok', 9)).toBe('Kyvadlo…');
  });
  it('cuts a single long word', () => {
    expect(zkratText('nejneobhospodařovávatelnější', 5)).toBe('nejne…');
  });
});
