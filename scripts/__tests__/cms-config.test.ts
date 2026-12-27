/** Nastavení administrace: chyba v něm zablokuje editorům celý redakční systém. */
import { readFileSync, readdirSync } from 'node:fs';
import { parse } from 'yaml';
import { expect, it } from 'vitest';

const admin = 'apps/hodinarium-eu/public/admin';
const config = parse(readFileSync(`${admin}/config.yml`, 'utf8'), { merge: true }) as {
  output?: { omit_empty_optional_fields?: boolean };
  _reference_fields: { name: string; required?: boolean }[];
  collections: { name: string; folder?: string; extension?: string; filter?: { field: string; value?: unknown }; fields?: { name: string; fields?: { name: string; default?: unknown }[] }[] }[];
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

it('zdroj jen s bibKey jde uložit a prázdná pole se nezapisují', () => {
  const field = (name: string) => config._reference_fields.find((f) => f.name === name);
  expect(field('bibKey')?.required).toBe(false);
  expect(field('title')?.required).toBe(false);
  expect(config.output?.omit_empty_optional_fields).toBe(true);
});

it('karta nemá předvyplněné údaje o exponátu', () => {
  const karta = config.collections.find((c) => c.name === 'karty')?.fields?.find((f) => f.name === 'karta');
  expect(karta?.fields?.length).toBeGreaterThan(0);
  expect(karta?.fields?.filter((f) => f.default !== undefined).map((f) => f.name)).toEqual([]);
});

it('každý soubor s obsahem jde otevřít v redakci', () => {
  const kolekce = config.collections.filter((c) => c.folder);
  const slozky = [...new Set(kolekce.map((c) => c.folder as string))];
  const chybi = slozky.flatMap((slozka) =>
    readdirSync(slozka)
      .filter((f) => /\.mdx?$/.test(f) && !f.startsWith('_'))
      .filter((f) => /[^\x20-\x7e]/.test(f) || !kolekce.some((c) => c.folder === slozka && f.endsWith(`.${c.extension}`)))
      .map((f) => `${slozka}/${f}`),
  );
  expect(chybi).toEqual([]);
});
