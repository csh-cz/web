/** Český tvar podstatného jména podle počtu: 1 schůze, 2–4 schůze, 5+ schůzí. */
export function sklonuj(pocet: number, jeden: string, dva: string, pet: string): string {
  if (pocet === 1) return jeden;
  return pocet >= 2 && pocet <= 4 ? dva : pet;
}
