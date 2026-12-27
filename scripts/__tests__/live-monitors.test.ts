/** Unit testy pro čtení dat živých monitorů (utils/live-monitors.ts). */
import { describe, it, expect } from 'vitest';
import {
  decodePrs10Status,
  parseNtp,
  parsePragueTimestamp,
  parsePrs10,
} from '../../apps/hodinarium-eu/src/utils/live-monitors';

const PRS10 =
  'PRS10_3.24_SN_27194;151;128;255;150;181;190;99;200;7008;3938;60;-145;1501;2900;2862;1;0;7;24;??;1461;2234;-0,-0;2.332;2.346;1.983;0.281;2.017;2.403;0.038;2.617;0.005;0.815;0.972;0.943;0.666;2.320;0.005;1.99;2.90;1.63;4.86;-1760;13937;;187;1;2;0;1;-1;16,0,2,1,162,0;';

const row = (code: string, rgb: string, v: string) =>
  `<tr><td> ${code} </td><th> <span style="color: rgb(${rgb});"> ${v} </span></th></tr>`;

const ntp = (stav: string, tail: string) =>
  `<html><head> <meta name="viewport" content="width=device-width"></head><body style="background-color: YellowGreen"><big><center><b>NTPgenMI </b> cas=SE(L)C<br>${stav}, Linka ${tail}</body></html>`;

describe('decodePrs10Status', () => {
  it('dekóduje stejná hlášení jako původní PRS2.php', () => {
    expect(decodePrs10Status('16,0,2,1,162,0').map((f) => f.text)).toEqual([
      'Úroveň světla lampy je příliš nízká',
      'Teplota lampy nad nastavenou hodnotou',
      'Ovládání zámku frekvence je vypnuté',
      'Méně než 256 dobrých PPS vstupů',
      'PLL restartováno',
      'Žádný vstup PPS',
    ]);
  });

  it('odpovídá příkladu z manuálu (stav po zapnutí)', () => {
    expect(decodePrs10Status('16, 3, 21, 1, 2, 129')).toHaveLength(10);
  });

  it('v pořádku nebo poškozená data = žádné hlášení', () => {
    expect(decodePrs10Status('0,0,0,0,0,0')).toEqual([]);
    expect(decodePrs10Status('16,0')).toEqual([]);
    expect(decodePrs10Status('a,b,c,d,e,f')).toEqual([]);
  });
});

describe('parsePragueTimestamp', () => {
  it('převádí zimní i letní čas', () => {
    expect(parsePragueTimestamp('2026-12-27 06:37:00')).toBe('2026-12-27T05:37:00.000Z');
    expect(parsePragueTimestamp('x 2026-05-26 09:51:01 y')).toBe('2026-05-26T07:51:01.000Z');
    expect(parsePragueTimestamp('2026-03-29 03:10:00')).toBe('2026-03-29T01:10:00.000Z');
    expect(parsePragueTimestamp('bez data')).toBeNull();
  });
});

describe('parsePrs10', () => {
  it('spojí hodnoty s časem a mezemi ze stránky', () => {
    const page =
      row('AD1', '0, 0, 0', '2.332') +
      row('AD3', '0, 0, 200', '1.983') +
      row('AD13', '153, 0, 0', '0.666') +
      'Poslední aktualizace: 2025-04-22 12:10:59';
    const r = parsePrs10(PRS10, page)!;
    expect(r.marks).toEqual({ 26: 'low', 36: 'high' });
    expect(r.values[26]).toBe('1.983');
    expect(r.values[36]).toBe('0.666');
    expect(r.updatedAt).toBe('2025-04-22T10:10:59.000Z');
  });

  it('funguje i bez stránky a odmítne chybu', () => {
    expect(parsePrs10(PRS10)).toMatchObject({ marks: {}, updatedAt: null });
    expect(parsePrs10('ERROR;soubor nenalezen')).toBeNull();
  });
});

describe('parseNtp', () => {
  it('přečte běžící impulzer a nezveřejní IP ani MAC', () => {
    const r = parseNtp(
      ntp(
        'Stav <b>GO-1</b>',
        '<b>6:38</b></big><small><br>AP=Hodinarium, RSSI= -56 dBm\n,  cykl 24<br><b>IP=192.168.50.27</b>, 50:02:91:79:44:4B<br>Pulz = 800, Min. mezera = 500 [ms], <br>2026-12-27 06:38:00',
      ),
    );
    expect(r).toEqual({
      device: 'ntp',
      name: 'NTPgenMI',
      timezone: 'SE(L)C',
      state: 'GO-1',
      stateText: 'Normální chod, záporný impulz',
      line: '6:38',
      dst: false,
      network: 'Hodinarium',
      rssi: -56,
      cycleHours: 24,
      pulseMs: 800,
      gapMs: 500,
      updatedAt: '2026-12-27T05:38:00.000Z',
    });
    expect(JSON.stringify(r)).not.toMatch(/192\.168|50:02/);
  });

  it('přečte odpojený impulzer', () => {
    const r = parseNtp(
      ntp(
        '<span style="color: rgb(204, 0, 0);">Neaktualizov\uFFFDno</span>',
        '<b>9:51</b></big> DST<small><br>AP=Hodinarium, RSSI= -50 dBm\n, <br><b>IP=192.168.50.189</b>, C234<br>Pulz = 300, Min. mezera = 300 [ms], <br>2026-05-26 09:51:01',
      ),
    );
    expect(r).toMatchObject({ state: null, stateText: null, line: '9:51', dst: true, cycleHours: null });
  });

  it('odmítne cizí stránku', () => {
    expect(parseNtp('<html><body>404 Not Found</body></html>')).toBeNull();
  });
});
