/** Tvar podstatného jména po číslovce: 1 fotka, 2–4 fotky, 5+ (i 0) fotek. */
export function sklonuj(n: number, jeden: string, dva: string, pet: string): string {
  if (n === 1) return jeden;
  return n >= 2 && n <= 4 ? dva : pet;
}
