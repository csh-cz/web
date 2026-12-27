/**
 * Sjednocení hodnot pro filtry Soupisu věžních hodin.
 *
 * Zdrojová data vznikala z několika seznamů, takže tentýž kraj či krok je
 * zapsaný různě („Liberecký" / „Liberecký kraj", „Amant" / „Amantův…").
 */

/** „Liberecký" → „Liberecký kraj"; Praha a Vysočina mají vlastní tvar. */
export function normalizeKraj(kraj: string): string {
  const k = kraj.trim();
  if (k === 'Praha') return 'Hlavní město Praha';
  if (k === 'Vysočina') return 'Kraj Vysočina';
  return /^\p{Lu}\p{L}*ký$/u.test(k) ? `${k} kraj` : k;
}

// Pořadí rozhoduje: pojmenovaný krok má přednost před obecným typem.
const KROKY: Array<[RegExp, string]> = [
  [/graham-amant/, 'Graham–Amant (kombinace)'],
  [/robert/, 'Robertův'],
  [/denison/, 'Denisonův'],
  [/kre[čc]mer/, 'Krečmerův'],
  [/man+hardt/, 'Mannhardtův'],
  [/amant/, 'Amantův'],
  [/lepaut/, 'Lepautův'],
  [/graham/, 'Grahamův'],
  [/winnerl/, 'Winnerlův'],
  [/clement|vratný/, 'Clementův (vratný)'],
  [/vřeten/, 'vřetenový'],
  [/kolíčk/, 'kolíčkový'],
  [/kotv/, 'kotvový'],
];

/** Typ kroku pro filtr — podle úvodní části popisu (před závorkou, čárkou…). */
export function krokTyp(krok?: string | null): string {
  if (!krok) return '';
  const head = krok.replace(/\*/g, '').split(/[(,;—→]/)[0].toLowerCase();
  return KROKY.find(([re]) => re.test(head))?.[1] ?? '';
}
