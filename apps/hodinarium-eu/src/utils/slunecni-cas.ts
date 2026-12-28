/** Pravý sluneční čas a směr stínu na svislých jižních slunečních hodinách. */
const RAD = Math.PI / 180;

/** Pražské Klementinum. */
export const KLEMENTINUM = { sirka: 50.0866, delka: 14.4165 };

/** Časová rovnice v minutách (Meeus, zkrácený výpočet; přesnost v sekundách). */
export function casovaRovnice(d: Date): number {
  const T = (d.getTime() / 86_400_000 + 2440587.5 - 2451545) / 36525;
  const L = ((280.46646 + 36000.76983 * T) % 360) * RAD;
  const M = (357.52911 + 35999.05029 * T) * RAD;
  const e = 0.016708634 - 0.000042037 * T;
  const y = Math.tan(((23.439 - 0.013 * T) * RAD) / 2) ** 2;
  return (4 / RAD) * (
    y * Math.sin(2 * L) - 2 * e * Math.sin(M) + 4 * e * y * Math.sin(M) * Math.cos(2 * L)
    - 0.5 * y * y * Math.sin(4 * L) - 1.25 * e * e * Math.sin(2 * M)
  );
}

/** Minuty pravého slunečního času od půlnoci (0–1440). Počítá se z UTC, letní čas nevadí. */
export function pravySlunecniCas(d: Date, delka = KLEMENTINUM.delka): number {
  const utc = d.getUTCHours() * 60 + d.getUTCMinutes() + d.getUTCSeconds() / 60;
  return (((utc + 4 * delka + casovaRovnice(d)) % 1440) + 1440) % 1440;
}

/**
 * Odklon stínu od svislice ve stupních, kladně doprava (odpoledne).
 * Mezi 18. a 6. hodinou se čas posouvá o 12 hodin, takže výsledek je vždy −90 až 90.
 */
export function uhelStinu(minuty: number, sirka = KLEMENTINUM.sirka): number {
  const denni = (((minuty - 360) % 720) + 720) % 720;
  const H = (denni / 4 - 90) * RAD;
  return Math.atan2(Math.cos(sirka * RAD) * Math.sin(H), Math.cos(H)) / RAD;
}
