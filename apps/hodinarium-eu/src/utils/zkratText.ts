/** Zkrátí text na nejvýš `max` znaků tak, aby neskončil uprostřed slova.
 *  Zkrácený text končí výpustkou; vlastní výpustku na konci nezdvojí. */
export function zkratText(text: string, max: number): string {
  if (text.length <= max) return text;
  const cast = text.slice(0, max);
  // Hranice slova: řez je v pořádku, když hned za ním slovo nepokračuje.
  const konec = /\s/.test(text[max]!) ? max : cast.lastIndexOf(' ');
  return `${(konec > 0 ? cast.slice(0, konec) : cast).replace(/[\s.,;:–—(…-]+$/, '')}…`;
}
