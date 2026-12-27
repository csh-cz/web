/** Nastavení administrace: chyba v něm zablokuje editorům celý redakční systém. */
import { readFileSync } from 'node:fs';
import { parse } from 'yaml';
import { expect, it } from 'vitest';

const admin = 'apps/hodinarium-eu/public/admin';
const config = parse(readFileSync(`${admin}/config.yml`, 'utf8'), { merge: true }) as {
  collections: { name: string; filter?: { field: string; value?: unknown }; fields?: { name: string }[] }[];
};

it('pole použité ve filtru kolekce je v ní definované', () => {
  const missing = config.collections
    .filter((c) => c.filter && !c.fields?.some((f) => f.name === c.filter?.field))
    .map((c) => c.name);
  expect(missing).toEqual([]);
});

it('verze Sveltia CMS je zafixovaná', () => {
  expect(readFileSync(`${admin}/index.html`, 'utf8')).toMatch(/@sveltia\/cms@\d+\.\d+\.\d+\/dist\//);
});

it('filtr článků propustí i články bez pole podsekce', () => {
  expect(config.collections.find((c) => c.name === 'clanky')?.filter?.value).toEqual([null, 'clanek']);
});
