/**
 * Kinematika kroku hodin ATO pro kreslenou animaci.
 *
 * Kyvadlo při kyvu doleva posune západkou kolo o jeden zub. Kolo při tom
 * zvedá kladku na páce, a když je dost vysoko, sepne kontakt. Na konci kyvu
 * kladka spadne za zub a kontakt se rozpojí. Při kyvu zpět kolo stojí
 * a západka přeskočí na další zub.
 */
export const KOLO = { x: 172, y: 300, zuby: 16, hlava: 36, pata: 24 };
export const PAKA = { x: 60, y: 279 };

const RAD = Math.PI / 180;
const ROZTEC = 360 / KOLO.zuby;
const PERIODA = 2.6; // s, pro názornost pomalejší než skutečné kyvadlo
const VYCHYLKA = 3.4; // °
const ZAVES = { x: 250, y: 66 };
const CEP = { x: 274, y: 236 };
/** Úhel hrotu západky na kole (° po směru od svislice) v levé úvrati. */
const HROT_VLEVO = -10;
const ZDVIH = 1.45 * ROZTEC; // západka jde o něco dál než jeden zub

/** Výška zubu 0–1 v místě `uhel`, když je kolo pootočené; strmá strana je vpravo. */
const profil = (uhel: number) => ((((uhel - HROT_VLEVO) / ROZTEC) % 1) + 1) % 1;
const polomer = (v: number) => KOLO.pata + (KOLO.hlava - KOLO.pata) * v;
const naKole = (uhel: number, r: number) => ({
  x: KOLO.x + r * Math.sin(uhel * RAD),
  y: KOLO.y - r * Math.cos(uhel * RAD),
});

/** Obrys západkového kola se středem v 0,0, strmé strany na násobcích rozteče. */
export function obrysKola(): string {
  const body: string[] = [];
  for (let i = 0; i < KOLO.zuby; i++) {
    for (const [u, r] of [[i * ROZTEC, KOLO.pata], [(i + 1) * ROZTEC, KOLO.hlava]]) {
      const a = (u + HROT_VLEVO) * RAD;
      body.push(`${(r * Math.sin(a)).toFixed(2)} ${(-r * Math.cos(a)).toFixed(2)}`);
    }
  }
  return `M${body.join('L')}Z`;
}

export function stavKroku(cas: number) {
  const kyv = Math.floor(cas / PERIODA);
  const f = cas / PERIODA - kyv;
  /** 0 = pravá úvrať, 1 = levá úvrať */
  const vlevo = (1 - Math.cos(2 * Math.PI * f)) / 2;
  const kyvadlo = VYCHYLKA * (2 * vlevo - 1); // kladně = spodek doleva
  const volno = ZDVIH - ROZTEC;
  const posun = f < 0.5 ? Math.max(0, vlevo * ZDVIH - volno) : ROZTEC;
  const kolo = -(kyv * ROZTEC + posun);

  const uhelHrotu = HROT_VLEVO + ZDVIH * (1 - vlevo);
  const vHrotu = f < 0.5 && posun > 0 ? 0 : profil(uhelHrotu + posun);
  const hrot = naKole(uhelHrotu, polomer(vHrotu) + 3);

  const a = kyvadlo * RAD;
  const [dx, dy] = [CEP.x - ZAVES.x, CEP.y - ZAVES.y];
  const cep = {
    x: ZAVES.x + dx * Math.cos(a) - dy * Math.sin(a),
    y: ZAVES.y + dx * Math.sin(a) + dy * Math.cos(a),
  };

  // Kladka leží v mezeře vlevo od západky; 0,08 rozteče od paty zubu.
  const vKladky = profil(HROT_VLEVO - 2 * ROZTEC + (0.08 * ROZTEC) + posun);
  const zdvih = (vKladky - 0.08) * (KOLO.hlava - KOLO.pata);
  const paka = -Math.atan(zdvih / 80) / RAD;
  const dotek = PAKA.x - 8 + 100 * Math.sin(paka * RAD);
  const PERO = 47;
  return { kyvadlo, kolo, hrot, cep, paka, pero: Math.min(PERO, dotek), sepnuto: dotek <= PERO };
}
