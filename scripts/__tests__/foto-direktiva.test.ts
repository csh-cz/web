import { describe, expect, it } from 'vitest';
import remarkCshDirectives from '../../packages/remark-csh-directives/index.mjs';

function vykresli(opts: Record<string, unknown>): string {
  const tree = {
    type: 'root',
    children: [{ type: 'leafDirective', name: 'photo', attributes: { src: '/img/a.jpg', alt: 'A' }, children: [] }],
  };
  remarkCshDirectives(opts)(tree as never, { path: 'clanek.md' } as never);
  return (tree.children[0] as unknown as { value: string }).value;
}

describe('::photo v .md', () => {
  const imageSizes = { '/img/a.jpg': { w: 1200, h: 800 } };

  it('přidá otisk obsahu ke všem velikostem fotky', () => {
    const html = vykresli({ imageSizes, imageHashes: { '/img/a.jpg': 'abcd1234' } });
    const adresy = html.match(/\/img\/a[^" ,]*/g)!;
    expect(adresy).toHaveLength(7);
    for (const a of adresy) expect(a).toMatch(/\?v=abcd1234$/);
  });

  it('bez známého otisku nechá adresu beze změny', () => {
    expect(vykresli({ imageSizes })).not.toContain('?v=');
  });
});
