/**
 * Adresy webů a fotek. Zdrojáky i obsah používají dočasné adresy; po přepnutí
 * ve `web-adresy.json` je tahle integrace na konci sestavení nahradí ostrými
 * ve všech textových souborech v dist (HTML, sitemap, RSS, administrace,
 * přesměrování), takže se zdrojové soubory ani články měnit nemusí.
 *
 * Zkouška nanečisto bez změny souboru:
 *   WEB_PREPNUTO=hodinarium,horologie,fotky pnpm --filter hodinarium-eu build
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import nastaveni from '../../web-adresy.json' with { type: 'json' };

const WEBY = ['hodinarium', 'horologie', 'fotky'];
const TEXTOVE = new Set([
  '.html', '.xml', '.json', '.js', '.css', '.txt', '.yml', '.md', '.webmanifest', '.bib', '.ris',
]);

/** @param {string | undefined} [env] seznam z WEB_PREPNUTO; přebíjí soubor */
export function jePrepnuto(web, env = process.env.WEB_PREPNUTO) {
  if (!WEBY.includes(web)) throw new Error(`Neznámý web „${web}“`);
  if (env === undefined || env === '') return nastaveni[web].prepnuto === true;
  const seznam = env.split(',').map((s) => s.trim()).filter(Boolean);
  const neznamy = seznam.find((s) => !WEBY.includes(s));
  if (neznamy) throw new Error(`WEB_PREPNUTO: neznámý web „${neznamy}“ (známé: ${WEBY.join(', ')})`);
  return seznam.includes(web);
}

/** Nahradí dočasné adresy přepnutých webů. Adresy nasazení (abc.x.pages.dev) nechá být. */
export function nahradAdresy(text, env) {
  let out = text;
  for (const web of WEBY) {
    if (!jePrepnuto(web, env)) continue;
    const { docasna, ostra } = nastaveni[web];
    const re = new RegExp(`(?<![\\w.-])${docasna.replace(/\./g, '\\.')}(?![\\w-])`, 'g');
    out = out.replace(re, ostra);
  }
  return out;
}

/** Obsah robots.txt pro web, který už běží na ostré adrese. */
export function robotsTxt(web) {
  const zakaz = web === 'hodinarium'
    ? ['/admin/', '/api/', '/redakce/', '/og-preview/']
    : ['/api/'];
  return [
    'User-agent: *',
    'Allow: /',
    ...zakaz.map((p) => `Disallow: ${p}`),
    '',
    `Sitemap: https://${nastaveni[web].ostra}/sitemap-index.xml`,
    '',
  ].join('\n');
}

async function* soubory(dir) {
  for (const e of await readdir(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) yield* soubory(p);
    else if (TEXTOVE.has(extname(e.name)) || e.name === '_redirects') yield p;
  }
}

/** Astro integrace. Musí být v `integrations` poslední (až po sitemapě). */
export default function webAdresy(web) {
  return {
    name: 'csh-web-adresy',
    hooks: {
      'astro:build:done': async ({ dir, logger }) => {
        const prepnute = WEBY.filter((w) => jePrepnuto(w));
        if (prepnute.length === 0) return;
        const koren = fileURLToPath(dir);
        let zmeneno = 0;
        for await (const f of soubory(koren)) {
          const puvodni = await readFile(f, 'utf8');
          const novy = nahradAdresy(puvodni);
          if (novy === puvodni) continue;
          await writeFile(f, novy);
          zmeneno += 1;
        }
        if (jePrepnuto(web)) await writeFile(join(koren, 'robots.txt'), robotsTxt(web));
        logger.info(`ostré adresy: ${prepnute.join(', ')} (${zmeneno} souborů)`);
      },
    },
  };
}
