/**
 * Smyčka pro kreslené animace. Běží, jen když je kresba vidět, a zastaví ji
 * tlačítko [data-prepinac]. Kdo má v systému omezený pohyb, spustí si ji sám.
 */
export function animuj(koren: HTMLElement, kresli: (sekundy: number) => void, zacatek = 0): void {
  const tlacitko = koren.querySelector<HTMLButtonElement>('[data-prepinac]');
  let bezi = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let vidim = false;
  let cas = zacatek;
  let minule = 0;
  let snimek = 0;

  const krok = (t: number) => {
    // Po návratu na panel neskákat o celou dobu, co byl schovaný.
    cas += minule ? Math.min((t - minule) / 1000, 0.1) : 0;
    minule = t;
    kresli(cas);
    snimek = requestAnimationFrame(krok);
  };
  const uprav = () => {
    cancelAnimationFrame(snimek);
    minule = 0;
    if (bezi && vidim) snimek = requestAnimationFrame(krok);
    if (tlacitko) tlacitko.textContent = bezi ? 'Zastavit' : 'Spustit';
  };

  tlacitko?.addEventListener('click', () => { bezi = !bezi; uprav(); });
  new IntersectionObserver((z) => { vidim = z[z.length - 1].isIntersecting; uprav(); }).observe(koren);
  kresli(cas);
  uprav();
}
