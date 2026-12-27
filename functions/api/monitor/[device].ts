/**
 * GET /api/monitor/<device>
 *
 * Poslední stav přístroje v Hodináriu jako JSON. Přístroje posílají data na
 * www.orloj.eu, jehož stránky nemají CORS hlavičky (až na PRS10_text.php),
 * takže je prohlížeč sám číst nemůže. Tahle funkce je jen čte a převádí.
 *
 * Povolené jsou pouze přístroje ze seznamu DEVICES, adresa zdroje nikdy
 * nepochází z požadavku.
 *
 * Response:
 *   200 Prs10Reading | NtpReading (viz utils/live-monitors.ts)
 *   404 { error }  neznámý přístroj
 *   502 { error }  zdroj neodpovídá nebo vrátil nečitelná data
 */
import {
  parseNtp,
  parsePrs10,
  type NtpReading,
  type Prs10Reading,
} from '../../../apps/hodinarium-eu/src/utils/live-monitors';

const SOURCE = 'https://www.orloj.eu';

async function read(path: string): Promise<string> {
  const res = await fetch(`${SOURCE}/${path}`, {
    // Ochrana hostingu (WEDOS) vrací na požadavky bez User-Agent 401.
    headers: { 'User-Agent': 'hodinarium-monitor/1.0' },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.text();
}

const ntp = (mac: string) => async () => parseNtp(await read(`arduino2_polarizace.php?MAC=${mac}`));

const DEVICES = new Map<string, () => Promise<Prs10Reading | NtpReading | null>>([
  [
    'prs10',
    async () => {
      // Stránka PRS2.php doplňuje čas a meze; bez ní se zobrazí aspoň hodnoty.
      const [text, page] = await Promise.all([read('PRS10_text.php'), read('PRS2.php').catch(() => '')]);
      return parsePrs10(text, page);
    },
  ],
  ['ntp-impulzer', ntp('50029179444B')],
  ['ntp-kappa', ntp('NTPi-C234')],
]);

function json(body: unknown, status: number, cache: string): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': cache },
  });
}

export const onRequestGet: PagesFunction = async ({ params }) => {
  const load = DEVICES.get(String(params.device));
  if (!load) return json({ error: 'Neznámý přístroj' }, 404, 'no-store');
  try {
    const reading = await load();
    if (!reading) throw new Error('nečitelná data');
    return json(reading, 200, 'public, max-age=5');
  } catch {
    return json({ error: 'Zdroj dat neodpovídá' }, 502, 'no-store');
  }
};
