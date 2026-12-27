/**
 * Výpočty pro časové hříčky převedené ze starého webu Hodinária
 * (decimalky.htm, rimskedigi.htm + rimsky.js, matematicke.htm, arduino_PPS.htm).
 */

const DEN_MS = 86_400_000;
const mod = (n: number, m: number) => ((n % m) + m) % m;
export const dve = (n: number) => String(n).padStart(2, '0');

/** Milisekundy od půlnoci SEČ (GMT+1, bez letního času) — základ internetového času. */
export function msSec(utcMs: number): number {
  return mod(utcMs + 3_600_000, DEN_MS);
}

/** Decimální čas dne: 10 hodin po 100 minutách po 100 sekundách. */
export function decimalniCas(msOdPulnoci: number): { h: number; m: number; s: number } {
  const celkem = Math.floor((mod(msOdPulnoci, DEN_MS) * 100_000) / DEN_MS);
  return { h: Math.floor(celkem / 10_000), m: Math.floor(celkem / 100) % 100, s: celkem % 100 };
}

/** Klasický čas → decimální, zaokrouhleno na decimální minutu. */
export function naDecimalni(h: number, m: number): { h: number; m: number } {
  const beat = mod(Math.round(((h * 60 + m) * 1000) / 1440), 1000);
  return { h: Math.floor(beat / 100), m: beat % 100 };
}

/** Decimální čas → klasický, zaokrouhleno na minutu. */
export function zDecimalniho(h: number, m: number): { h: number; m: number } {
  const min = mod(Math.round(((h * 100 + m) * 1440) / 1000), 1440);
  return { h: Math.floor(min / 60), m: min % 60 };
}

/** Internetový čas (@000–@999) → místní čas pásma GMT+posun. */
export function zInternetoveho(beat: number, posunGmt: number, letni = false): { h: number; m: number } {
  const min = Math.round((beat * 1440) / 1000) + (posunGmt - 1 + (letni ? 1 : 0)) * 60;
  const vDni = mod(min, 1440);
  return { h: Math.floor(vDni / 60), m: vDni % 60 };
}

/** Římské číslice „po hodinářsku": 4 na místě jednotek je IIII, ne IV. Nula = „__". */
export function rimsky(n: number): string {
  if (n === 0) return '__';
  if (!Number.isInteger(n) || n < 0 || n > 3999) return '????';
  const radky: [number, string][] = [
    [1000, 'M'], [900, 'CM'], [500, 'D'], [400, 'CD'], [100, 'C'], [90, 'XC'],
    [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [1, 'I'],
  ];
  let out = '';
  for (const [hodnota, znak] of radky) {
    while (n >= hodnota) { out += znak; n -= hodnota; }
  }
  return out;
}

export function rimskyDatumCas(d: Date): string {
  const r = rimsky;
  return `${r(d.getDate())}.${r(d.getMonth() + 1)}.${r(d.getFullYear())} - ${r(d.getHours())}:${r(d.getMinutes())}:${r(d.getSeconds())}`;
}

/** Číslice 0–9 vyjádřené třemi devítkami; index = hodnota. */
export const TRI_DEVITKY = [
  '(9−9)/9', '(9/9)⁹', '(9+9)/9', '√9+9−9', '√9+9/9',
  '√9!−9/9', '9−9/√9', '9−√9+0,9̅', '9−9/9', '⁹√(9⁹)',
] as const;

export function cisliceCasu(d: Date): number[] {
  return [...`${dve(d.getHours())}${dve(d.getMinutes())}${dve(d.getSeconds())}`].map(Number);
}
