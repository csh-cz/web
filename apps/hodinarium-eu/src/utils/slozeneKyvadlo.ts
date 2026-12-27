/** Složené kyvadlo: dva hmotné body m1 (ve vzdálenosti l1) a m2 (l2) na nehmotném závěsu. */

export const W = 700;
export const H = 400;
export const OKRAJ = 60;

/** Ekvivalentní (redukovaná) délka kyvadla. */
export function ekvivalentniDelka(m1: number, l1: number, m2: number, l2: number): number {
  return (m1 * l1 * l1 + m2 * l2 * l2) / (m1 * l1 + m2 * l2);
}

/** Poloha l1, při které kyvadlo kývá nejrychleji (dL/dl1 = 0). */
export function nejrychlejsiPoloha(m1: number, m2: number, l2: number): number {
  const r = m2 / m1;
  return l2 * (Math.sqrt(r * r + r) - r);
}

const cs = (n: number) => n.toLocaleString('cs-CZ', { maximumFractionDigits: 3 });

/** SVG křivka L(l1) pro l1 od 0 do l2; null pro neplatné vstupy. */
export function bodyKrivky(m1: number, m2: number, l2: number) {
  if (![m1, m2, l2].every((n) => Number.isFinite(n) && n > 0)) return null;
  const bod = (l1: number) => ({
    x: +(OKRAJ + (l1 / l2) * (W - 1.5 * OKRAJ)).toFixed(1),
    y: +(H - OKRAJ - (ekvivalentniDelka(m1, l1, m2, l2) / (l2 * 1.2)) * (H - 1.5 * OKRAJ)).toFixed(1),
  });
  const d = Array.from({ length: 101 }, (_, i) => bod((i / 100) * l2))
    .map((b, i) => `${i ? 'L' : 'M'}${b.x} ${b.y}`)
    .join('');
  const l1 = nejrychlejsiPoloha(m1, m2, l2);
  return {
    d,
    min: bod(l1),
    popis: `Nejrychleji kyvadlo kývá při l₁ = ${cs(l1)} m, kdy je ekvivalentní délka L = ${cs(ekvivalentniDelka(m1, l1, m2, l2))} m.`,
  };
}
