/**
 * Data pro hledání podle klíčových slov (SearchModal). Stahují se až při prvním
 * hledání, dřív byla vložená v HTML každé stránky (~170 kB).
 * `g` (tagy) a `k` (searchKeywords) se nezobrazují, jen je indexuje Fuse.
 */
import type { APIRoute } from 'astro';
import catalog from '../data/catalog.json';
import type { CatalogEntry } from '../data/catalog-types';
import { cdnThumb } from '../utils/cdnImage';
import { zkratText } from '../utils/zkratText';

export const GET: APIRoute = () =>
  new Response(
    JSON.stringify(
      (catalog as CatalogEntry[]).map((e) => ({
        s: e.slug,
        t: e.title,
        c: e.category,
        e: zkratText(e.excerpt, 160),
        y: e.year,
        th: e.thumbnail ? cdnThumb(e.thumbnail) : e.thumbnail,
        g: e.tags ?? [],
        k: e.searchKeywords ?? [],
      })),
    ),
    { headers: { 'Content-Type': 'application/json; charset=utf-8' } },
  );
