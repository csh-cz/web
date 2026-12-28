import { describe, expect, it } from 'vitest';
import { stripMarkdown, tinyMarkdown } from '../../apps/hodinarium-eu/src/utils/tinyMarkdown';

describe('escaped asterisk (\\* = born)', () => {
  it('renders as a plain asterisk next to bold and italic text', () => {
    expect(tinyMarkdown('**Oskar Rössler** (\\*1878 Mšeno), *architekt*')).toBe(
      '<p><strong>Oskar Rössler</strong> (*1878 Mšeno), <em>architekt</em></p>'
    );
  });

  it('keeps two escaped asterisks from turning into italics', () => {
    expect(tinyMarkdown('Petr (\\*1796) a Jan (\\*1801)')).toBe('<p>Petr (*1796) a Jan (*1801)</p>');
  });

  it('survives stripping markdown for meta descriptions', () => {
    expect(stripMarkdown('Hodinář (\\* 18. 2. 1815), **Glashütte**')).toBe('Hodinář (* 18. 2. 1815), Glashütte');
  });
});
