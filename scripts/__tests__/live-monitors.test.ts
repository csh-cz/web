/** Unit testy pro čtení dat živých monitorů (utils/live-monitors.ts). */
import { describe, it, expect } from 'vitest';
import {
  decodePrs10Status,
  formatDuration,
  parseChrony,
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

const chrony = (rows: string[][], tracking: Record<string, string>) =>
  `<table><tr><th>M</th></tr>${rows.map((r) => `<tr >${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>` +
  `<table>${Object.entries(tracking).map(([k, v]) => `<tr><td>${k}</td><td>${v}</td></tr>`).join('')}</table>`;

const TRACKING = {
  'Reference ID': 'C0A80064 (Hodinarium)',
  Stratum: '2',
  'Ref time (UTC)': 'Tue Dec 29 10:42:22 2026',
  'System time': '0.000004593 seconds fast of NTP time',
  Frequency: '0.267 ppm slow',
  'Root delay': '0.000022187 seconds',
  'Root dispersion': '0.000378088 seconds',
  'Leap status': 'Normal',
};

describe('parseChrony', () => {
  it('přečte zdroje i stav a nezveřejní místní adresy', () => {
    const r = parseChrony(
      chrony(
        [
          ['^-', 'tlapnet-242-99.cust.tlap&gt;', '1', '10', '377', '255', '-97us[', '-95us] +/- 3248us'],
          ['^-', 'ntp1.karneval.cz', '2', '10', '377', '32m', '-5482ns[-1334ns]', '+/- 4111us'],
          ['^?', '192.168.50.7', '0', '10', '0', '-', '+0ns[', '+0ns] +/- 0ns'],
          ['^*', 'Hodinarium', '1', '9', '377', '253', '-241us[', '-240us] +/-  295us'],
        ],
        TRACKING,
      ),
    )!;
    expect(r).toMatchObject({
      selected: 'Hodinarium',
      stratum: 2,
      offsetSec: 0.000004593,
      frequencyPpm: -0.267,
      updatedAt: '2026-12-29T10:42:22.000Z',
    });
    expect(r.maxErrorSec).toBeCloseTo(0.0003937745, 9);
    expect(r.sources).toHaveLength(4);
    expect(r.sources[0]).toMatchObject({ name: 'tlapnet-242-99.cust.tlap…', state: '-', reach: 255, lastRxSec: 255 });
    expect(r.sources[1].lastRxSec).toBe(1920);
    expect(r.sources[1].offsetSec).toBeCloseTo(-5.482e-6, 12);
    expect(r.sources[2]).toMatchObject({ name: 'místní zdroj', lastRxSec: null, offsetSec: null });
    expect(r.sources[3].marginSec).toBeCloseTo(295e-6, 12);
    expect(JSON.stringify(r)).not.toMatch(/192\.168|C0A80064/);
  });

  it('pozná nesynchronizovaný server', () => {
    const r = parseChrony(
      chrony([], {
        ...TRACKING,
        Stratum: '0',
        'Ref time (UTC)': 'Thu Jan 01 00:00:00 1970',
        'System time': '0.000100000 seconds slow of NTP time',
        'Leap status': 'Not synchronised',
      }),
    );
    expect(r).toMatchObject({ selected: null, offsetSec: -0.0001, updatedAt: null, sources: [] });
  });

  it('odmítne chybovou stránku tunelu', () => {
    expect(parseChrony('<html><body><h1>Error 1033</h1></body></html>')).toBeNull();
  });
});

describe('formatDuration', () => {
  it('zvolí čitelnou jednotku', () => {
    expect([4.593e-6, -2.782e-3, 5.8e-7, 0.085, 2].map(formatDuration)).toEqual([
      '4,6\u00a0µs', '2,8\u00a0ms', '580\u00a0ns', '85\u00a0ms', '2\u00a0s',
    ]);
  });
});
