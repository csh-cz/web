/**
 * Kolik položek vyhledávání prochází, pro nápovědu v SearchModal.
 * Počítá se při sestavení z týchž souborů, ze kterých se hledá.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import catalog from '../data/catalog.json';

// Index má 8 MB, proto se nečte přes import (skončil by v sestaveném kódu).
const index = JSON.parse(
  readFileSync(join(process.cwd(), 'public/search/semantic-index.json'), 'utf8'),
) as { records: unknown[] };

const cislo = (n: number) => n.toLocaleString('cs-CZ');

export const SEARCH_COUNTS = {
  semantic: cislo(index.records.length),
  keyword: cislo((catalog as unknown[]).length),
};
