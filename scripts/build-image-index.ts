/**
 * Generuje JSON index s rozměry všech obrázků v public/img/.
 *
 * Výstupy:
 *   - apps/hodinarium-eu/src/data/image-sizes.json
 *   - apps/horologie-cz/src/data/image-sizes.json
 *
 * Fotky už v repu nejsou (jsou v úložišti R2), proto se rejstřík jen DOPLŇUJE:
 *   1. začne dosavadními položkami,
 *   2. změří soubory v public/img/ (nové, ještě nepřesunuté),
 *   3. co obsah používá a v rejstříku chybí, stáhne z R2 a změří.
 * Dřívější přepis celého souboru 5. 7. 2026 smazal téměř 5 000 položek.
 *
 * Klient potom načte přes import a rozhodne, jak obrázek prezentovat:
 *   - small (<250 px)   → float v textu, žádný lightbox
 *   - medium (250-599)  → standalone, žádný lightbox
 *   - large (>=600 px)  → standalone, lightbox při kliknutí
 */
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import sharp from 'sharp';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const ROOT = join(__dirname, '..');

const APPS = [
  {
    name: 'hodinarium-eu',
    zdroje: ['content/hodinarium-eu', 'content/kronika', 'content/hodinari', 'content/kroky', 'content/slovnik', 'content/soupis-veznich-hodin', 'apps/hodinarium-eu/src'],
    publicImg: join(ROOT, 'apps', 'hodinarium-eu', 'public', 'img'),
    out: join(ROOT, 'apps', 'hodinarium-eu', 'src', 'data', 'image-sizes.json'),
  },
  {
    name: 'horologie-cz',
    zdroje: ['content/horologie-cz', 'apps/horologie-cz/src'],
    publicImg: join(ROOT, 'apps', 'horologie-cz', 'public', 'img'),
    out: join(ROOT, 'apps', 'horologie-cz', 'src', 'data', 'image-sizes.json'),
  },
];

const CDN_BASE = 'https://pub-e96bd8c658664b38af73a48cb8872b60.r2.dev';
const SOUBEZNE = 12;

interface ImageSize {
  w: number;
  h: number;
  /** kategorie: small / medium / large / tall (úzký vysoký = portrétní velký obrázek, který by jako "large" zabral nepříjemně mnoho místa) */
  size: 'small' | 'medium' | 'large' | 'tall';
  /**
   * Tone pravého dolního rohu (~30 % × 30 %), pro výběr barvy overlay credit
   * captionu v Photo komponentě:
   *   - 'dark'  = světlé pozadí → tmavý text + light halo
   *   - 'light' = tmavé pozadí → světlý text + dark halo
   * Spočítáno z průměrného grayscale jasu BR výřezu (threshold 140 z 255).
   */
  tone?: 'light' | 'dark';
}

async function walk(dir: string, base = dir): Promise<string[]> {
  const result: string[] = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) {
      result.push(...(await walk(full, base)));
    } else if (/\.(jpe?g|png|gif|webp)$/i.test(entry.name)) {
      result.push('/' + full.slice(base.length - 'img'.length).replace(/^\/+/, ''));
    }
  }
  return result;
}

function classify(w: number, h: number): ImageSize['size'] {
  const max = Math.max(w, h);
  if (max < 250) return 'small';
  if (max < 600) return 'medium';
  // Úzký vysoký (portrét) by jako "large" zabral celou stránku na výšku — float jako medium.
  if (h >= 600 && w < 400 && h / w > 1.8) return 'tall';
  return 'large';
}

/**
 * Spočítá průměrný grayscale jas pravého dolního rohu obrázku (~30 % × 30 %).
 * Výsledek 0–255. Threshold 140 oddělí tmavé pozadí (text bude světlý) od
 * světlého (text bude tmavý). Hraniční hodnota je posunutá nad střed (128),
 * protože většina foto-pozadí v BR rohu má sytější střední tóny — chceme být
 * spíše konzervativní k tmavému textu (lépe čitelný nad mid-tones).
 */
async function brCornerTone(absPath: string | Buffer, w: number, h: number): Promise<'light' | 'dark' | null> {
  try {
    const cropW = Math.max(1, Math.floor(w * 0.3));
    const cropH = Math.max(1, Math.floor(h * 0.3));
    const left = w - cropW;
    const top = h - cropH;
    const stats = await sharp(absPath)
      .extract({ left, top, width: cropW, height: cropH })
      .grayscale()
      .stats();
    const mean = stats.channels[0]?.mean ?? null;
    if (mean === null) return null;
    return mean >= 140 ? 'dark' : 'light';
  } catch {
    return null;
  }
}

function sipsDimensions(absPath: string): { w: number; h: number } | null {
  try {
    const out = execFileSync('sips', ['-g', 'pixelWidth', '-g', 'pixelHeight', absPath], {
      encoding: 'utf-8',
      timeout: 5000,
    });
    let w = 0, h = 0;
    for (const line of out.split('\n')) {
      const m = line.trim();
      if (m.startsWith('pixelWidth:')) w = parseInt(m.split(':')[1].trim(), 10);
      if (m.startsWith('pixelHeight:')) h = parseInt(m.split(':')[1].trim(), 10);
    }
    return w && h ? { w, h } : null;
  } catch {
    return null;
  }
}

/** Cesty /img/… použité v obsahu; v uvozovkách nebo závorkách, smí obsahovat mezery. */
async function pouziteObrazky(zdroje: string[]): Promise<Set<string>> {
  const nalezene = new Set<string>();
  const projdi = async (dir: string): Promise<void> => {
    for (const e of await readdir(dir, { withFileTypes: true })) {
      const full = join(dir, e.name);
      if (e.isDirectory()) await projdi(full);
      else if (/\.(mdx?|astro|ts|ya?ml)$/.test(e.name)) {
        const text = await readFile(full, 'utf-8');
        for (const m of text.matchAll(/\/img\/[^"'()<>\n]+?\.(?:jpe?g|png|gif)(?=["')\s?]|$)/gim)) nalezene.add(m[0]);
      }
    }
  };
  for (const z of zdroje) if (existsSync(join(ROOT, z))) await projdi(join(ROOT, z));
  return nalezene;
}

/** Stáhne soubor; 404 je konečná, jiné chyby (výpadek, omezení počtu dotazů) zkusí znovu. */
async function stahni(url: string): Promise<Response | null> {
  for (let pokus = 0; pokus < 4; pokus++) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(20_000) });
      if (res.ok) return res;
      if (res.status === 404) return null;
    } catch {
      // zkusí se znovu
    }
    await new Promise((r) => setTimeout(r, 1500 * (pokus + 1)));
  }
  return null;
}

/**
 * Změří obrázek z R2. Natočení z EXIF se záměrně nebere v úvahu: varianty
 * AVIF/WebP, které web ukazuje, ho nemají a jejich šířky vycházejí ze surové šířky.
 */
async function zmerZCdn(cesta: string): Promise<ImageSize | null> {
  try {
    const res = await stahni(CDN_BASE + encodeURI(decodeURI(cesta)));
    if (!res) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    const meta = await sharp(buf).metadata();
    if (!meta.width || !meta.height) return null;
    const { width: w, height: h } = meta;
    const tone = await brCornerTone(buf, w, h);
    const size = classify(w, h);
    return tone ? { w, h, size, tone } : { w, h, size };
  } catch {
    return null;
  }
}

async function buildOne(app: { name: string; zdroje: string[]; publicImg: string; out: string }) {
  const files = existsSync(app.publicImg) ? await walk(app.publicImg) : [];
  console.log(`\n=== ${app.name} ===`);
  console.log(`Skenuji ${files.length} obrázků…`);

  const index: Record<string, ImageSize> = existsSync(app.out)
    ? JSON.parse(await readFile(app.out, 'utf-8'))
    : {};
  let small = 0, medium = 0, large = 0, tall = 0, skipped = 0;
  let toneLight = 0, toneDark = 0, toneSkipped = 0;

  for (const rel of files) {
    const abs = join(app.publicImg, '..', rel);
    const dim = sipsDimensions(abs);
    if (!dim) {
      skipped++;
      continue;
    }
    const size = classify(dim.w, dim.h);
    const tone = await brCornerTone(abs, dim.w, dim.h);
    index[rel] = tone ? { ...dim, size, tone } : { ...dim, size };
    if (size === 'small') small++;
    else if (size === 'medium') medium++;
    else if (size === 'tall') tall++;
    else large++;
    if (tone === 'light') toneLight++;
    else if (tone === 'dark') toneDark++;
    else toneSkipped++;
  }

  const chybi = [...(await pouziteObrazky(app.zdroje))].filter((c) => !index[c]).sort();
  const nedostupne: string[] = [];
  const zmerene = new Map<string, ImageSize>();
  let dalsi = 0;
  await Promise.all(
    Array.from({ length: SOUBEZNE }, async () => {
      while (dalsi < chybi.length) {
        const cesta = chybi[dalsi++];
        const v = await zmerZCdn(cesta);
        if (v) zmerene.set(cesta, v);
        else nedostupne.push(cesta);
      }
    }),
  );
  for (const c of chybi) if (zmerene.has(c)) index[c] = zmerene.get(c)!;
  console.log(`Z R2 doplněno ${zmerene.size} z ${chybi.length}; nedostupné: ${nedostupne.length}`);
  for (const c of nedostupne.sort()) console.log(`  – ${c}`);

  await writeFile(app.out, JSON.stringify(index, null, 0), 'utf-8');

  console.log(`Index obrázků: ${app.out}`);
  console.log(`Velikost JSON: ${(JSON.stringify(index).length / 1024).toFixed(1)} KB`);
  console.log(`Klasifikace:  small ${small} · medium ${medium} · large ${large} · tall ${tall} · přeskočeno ${skipped}`);
  console.log(`Tone (BR roh): light ${toneLight} · dark ${toneDark} · neurčen ${toneSkipped}`);
}

async function main() {
  for (const app of APPS) {
    await buildOne(app);
  }
  console.log(`\n=== Hotovo ===`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
