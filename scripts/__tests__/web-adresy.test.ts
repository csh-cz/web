import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { jePrepnuto, nahradAdresy, robotsTxt } from '../../packages/web-adresy/index.mjs';

describe('web-adresy', () => {
  it('bez přepnutí nechá text beze změny', () => {
    const t = 'https://hodinarium-eu.pages.dev/mapa';
    expect(nahradAdresy(t, ' ')).toBe(t);
  });

  it('nahradí jen přepnuté weby', () => {
    const t = 'https://hodinarium-eu.pages.dev/a https://horologie-cz.pages.dev/b';
    expect(nahradAdresy(t, 'hodinarium')).toBe('https://hodinarium.eu/a https://horologie-cz.pages.dev/b');
    expect(nahradAdresy(t, 'hodinarium,horologie')).toBe('https://hodinarium.eu/a https://horologie.cz/b');
  });

  it('nahradí adresu ve skriptu, na konci věty i bez https', () => {
    expect(nahradAdresy('"https:\\/\\/hodinarium-eu.pages.dev\\/x"', 'hodinarium')).toBe('"https:\\/\\/hodinarium.eu\\/x"');
    expect(nahradAdresy('na hodinarium-eu.pages.dev.', 'hodinarium')).toBe('na hodinarium.eu.');
  });

  it('nechá být adresy jednotlivých nasazení', () => {
    const t = 'https://abc123.hodinarium-eu.pages.dev/';
    expect(nahradAdresy(t, 'hodinarium')).toBe(t);
  });

  it('odmítne překlep v názvu webu', () => {
    expect(() => jePrepnuto('hodinarium', 'hodinárium')).toThrow(/neznámý web/);
  });

  it('robots.txt na ostré adrese povolí web a zakáže administraci', () => {
    const r = robotsTxt('hodinarium');
    expect(r).toContain('Allow: /\n');
    expect(r).toContain('Disallow: /admin/');
    expect(r).toContain('Sitemap: https://hodinarium.eu/sitemap-index.xml');
    expect(r).not.toMatch(/^Disallow: \/$/m);
  });
});

describe('_redirects', () => {
  const pravidla = readFileSync('apps/hodinarium-eu/public/_redirects', 'utf8')
    .split('\n')
    .map((l) => l.trim())
    .filter((l) => l && !l.startsWith('#'))
    .map((l) => l.split(/\s+/));

  it('každé pravidlo má tři části a žádný zdroj se neopakuje', () => {
    expect(pravidla.filter((p) => p.length !== 3)).toEqual([]);
    const zdroje = pravidla.map((p) => p[0]);
    expect(zdroje.filter((z, i) => zdroje.indexOf(z) !== i)).toEqual([]);
  });

  it('pravidla s hvězdičkou jsou až na konci a limity se nepřekračují', () => {
    const dynamicke = pravidla.map((p) => /[*]|\/:/.test(p[0]));
    const prvni = dynamicke.indexOf(true);
    if (prvni >= 0) expect(dynamicke.slice(prvni).every(Boolean)).toBe(true);
    expect(dynamicke.filter((d) => !d).length).toBeLessThanOrEqual(2000);
    expect(dynamicke.filter(Boolean).length).toBeLessThanOrEqual(100);
  });
});
