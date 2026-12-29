/**
 * Živé monitory přístrojů v Hodináriu: čtení a dekódování dat.
 *
 * Přepis zobrazovací logiky z programů Petra Krále `PRS2.php` (rubidiový
 * oscilátor PRS10) a `arduino2_polarizace.php` (NTP impulzery NTPgenMI).
 * Přístroje dál zapisují na www.orloj.eu; tady se jejich výstup jen čte.
 * Stav NTP serveru Chrony dodává `chrony2.php` přímo z Raspberry v Hodináriu.
 *
 * Bez závislosti na DOM i Node: používá ho Pages Function
 * `functions/api/monitor/[device].ts` i unit testy.
 */

export type Level = 'info' | 'low' | 'high';

export interface StatusFlag {
  text: string;
  /** low = pod mezí (modře), high = nad mezí nebo chyba (červeně). */
  level: Level;
}

export interface Prs10Reading {
  device: 'prs10';
  /** Hodnoty v pořadí, v jakém je posílá monitor (oddělené středníkem). */
  values: string[];
  flags: StatusFlag[];
  /** Index hodnoty → mimo mez. Prázdné, když zdroj meze neposkytl. */
  marks: Record<number, 'low' | 'high'>;
  /** ISO 8601 UTC, null = zdroj čas neuvedl. */
  updatedAt: string | null;
}

export interface NtpReading {
  device: 'ntp';
  name: string;
  timezone: string | null;
  /** GO+1, FAST-1, WAIT, STOP…; null = zdroj hlásí neaktuální data. */
  state: string | null;
  stateText: string | null;
  /** Čas nastavený na lince podružných hodin, např. „6:37". */
  line: string;
  dst: boolean;
  network: string | null;
  rssi: number | null;
  cycleHours: number | null;
  pulseMs: number | null;
  gapMs: number | null;
  updatedAt: string | null;
}

/**
 * Význam znaku stavu ve výpisu `chronyc sources`:
 * `*` vybraný, `+` kombinovaný s vybraným, `-` použitelný, ale vyřazený výběrem,
 * `x` podezřelý z chybného času, `~` příliš kolísá, `?` nedostupný.
 */
export type ChronySourceState = '*' | '+' | '-' | 'x' | '~' | '?';

export interface ChronySource {
  name: string;
  state: ChronySourceState;
  stratum: number;
  /** Úspěšnost posledních osmi dotazů, každý bit je jeden dotaz. */
  reach: number;
  /** Stáří posledního měření v sekundách, null = žádné. */
  lastRxSec: number | null;
  /** Odchylka místních hodin od zdroje v sekundách (kladná = místní jdou napřed). */
  offsetSec: number | null;
  /** Hranice chyby měření v sekundách. */
  marginSec: number | null;
}

export interface ChronyReading {
  device: 'chrony';
  /** Zdroj, podle kterého se server právě řídí; null = není synchronizován. */
  selected: string | null;
  stratum: number;
  /** Odchylka systémových hodin od času NTP v sekundách (kladná = napřed). */
  offsetSec: number;
  /** Největší možná chyba: |odchylka| + rozptyl + polovina zpoždění ke zdroji. */
  maxErrorSec: number | null;
  /** Vlastní chyba krystalu, kterou chrony vyrovnává (kladná = krystal je rychlý). */
  frequencyPpm: number | null;
  sources: ChronySource[];
  /** Poslední zpracované měření, ISO 8601 UTC. */
  updatedAt: string | null;
}

/** Index pole AD1 a stavových bajtů ST? v řádku z monitoru PRS10. */
export const PRS10_AD1_INDEX = 24;
export const PRS10_STATUS_INDEX = 52;

/**
 * Význam bitů šesti stavových bajtů ST1–ST6 podle manuálu PRS10
 * (Stanford Research Systems, kap. Status Bytes). null = bit bez významu.
 */
const PRS10_BITS: ReadonlyArray<ReadonlyArray<readonly [string, Level] | null>> = [
  [
    ['Napájení elektroniky pod 22 V', 'low'],
    ['Napájení elektroniky nad 30 V', 'high'],
    ['Napájení ohřívačů pod 22 V', 'low'],
    ['Napájení ohřívačů nad 30 V', 'high'],
    ['Úroveň světla lampy je příliš nízká', 'low'],
    ['Úroveň světla lampy je příliš vysoká', 'high'],
    ['Napětí hradla je příliš nízké', 'low'],
    ['Napětí hradla je příliš vysoké', 'high'],
  ],
  [
    ['PLL RF syntezátoru není uzamčena', 'high'],
    ['Napětí varaktoru RF krystalu je příliš nízké', 'low'],
    ['Napětí varaktoru RF krystalu je příliš vysoké', 'high'],
    ['Řídicí napětí RF VCO je příliš nízké', 'low'],
    ['Řídicí napětí RF VCO je příliš vysoké', 'high'],
    ['Řízení zisku RF je příliš nízké', 'low'],
    ['Řízení zisku RF je příliš vysoké', 'high'],
    ['Chybný parametr PLL', 'high'],
  ],
  [
    ['Teplota lampy pod nastavenou hodnotou', 'low'],
    ['Teplota lampy nad nastavenou hodnotou', 'high'],
    ['Teplota krystalu pod nastavenou hodnotou', 'low'],
    ['Teplota krystalu nad nastavenou hodnotou', 'high'],
    ['Teplota rezonanční buňky pod nastavenou hodnotou', 'low'],
    ['Teplota rezonanční buňky nad nastavenou hodnotou', 'high'],
    ['Teplota pouzdra je příliš nízká', 'low'],
    ['Teplota pouzdra je příliš vysoká', 'high'],
  ],
  [
    ['Ovládání zámku frekvence je vypnuté', 'info'],
    ['Zámek frekvence je zakázán', 'info'],
    ['Ladicí napětí 10 MHz je příliš vysoké', 'high'],
    ['Ladicí napětí 10 MHz je příliš nízké', 'low'],
    ['Analogové kalibrační napětí nad 4,9 V', 'high'],
    ['Analogové kalibrační napětí pod 0,1 V', 'low'],
    null,
    null,
  ],
  [
    ['PLL pro vstup PPS je vypnutá', 'info'],
    ['Méně než 256 dobrých PPS vstupů', 'low'],
    ['PLL pro vstup PPS je aktivní', 'info'],
    ['Více než 256 špatných PPS vstupů', 'high'],
    ['Nadměrný časový interval PPS', 'high'],
    ['PLL restartováno', 'info'],
    ['Řízení frekvence je na mezi rozsahu', 'high'],
    ['Žádný vstup PPS', 'low'],
  ],
  [
    ['Restart lampy', 'info'],
    ['Reset hlídacím obvodem (watchdog)', 'high'],
    ['Chybný vektor přerušení', 'high'],
    ['Chyba zápisu do EEPROM', 'high'],
    ['Poškozená data v EEPROM', 'high'],
    ['Chybná syntaxe povelu', 'high'],
    ['Chybný parametr povelu', 'high'],
    ['Přístroj byl restartován', 'info'],
  ],
];

/** Rozloží „16,0,2,1,162,0" na jednotlivá hlášení. */
export function decodePrs10Status(raw: string): StatusFlag[] {
  const bytes = raw.split(',').map((s) => Number(s.trim()));
  if (bytes.length !== 6 || bytes.some((b) => !Number.isInteger(b) || b < 0 || b > 255)) return [];
  const flags: StatusFlag[] = [];
  PRS10_BITS.forEach((bits, byteIdx) => {
    bits.forEach((def, bit) => {
      if (def && bytes[byteIdx] & (1 << bit)) flags.push({ text: def[0], level: def[1] });
    });
  });
  return flags;
}

/** Posun Europe/Prague vůči UTC v milisekundách pro daný okamžik. */
function pragueOffset(utcMs: number): number {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Europe/Prague',
    hourCycle: 'h23',
    year: 'numeric',
    month: 'numeric',
    day: 'numeric',
    hour: 'numeric',
    minute: 'numeric',
    second: 'numeric',
  }).formatToParts(new Date(utcMs));
  const get = (t: string) => Number(parts.find((p) => p.type === t)?.value);
  const local = Date.UTC(get('year'), get('month') - 1, get('day'), get('hour'), get('minute'), get('second'));
  return local - utcMs;
}

/** Najde v textu „2026-12-27 06:37:00" (místní čas serveru) a převede na ISO UTC. */
export function parsePragueTimestamp(text: string): string | null {
  const m = text.match(/(\d{4})-(\d{2})-(\d{2}) (\d{2}):(\d{2}):(\d{2})/);
  if (!m) return null;
  const [y, mo, d, h, mi, s] = m.slice(1).map(Number);
  const local = Date.UTC(y, mo - 1, d, h, mi, s);
  if (Number.isNaN(local)) return null;
  // Druhý průchod opraví odhad posunu v okolí změny času.
  const guess = local - pragueOffset(local);
  return new Date(local - pragueOffset(guess)).toISOString();
}

const stripTags = (html: string) => html.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

/**
 * @param text  výstup PRS10_text.php (hodnoty oddělené středníkem)
 * @param page  HTML z PRS2.php; jen odtud je znám čas poslední aktualizace
 *              a meze jednotlivých hodnot. Když chybí, obojí zůstane prázdné.
 */
export function parsePrs10(text: string, page = ''): Prs10Reading | null {
  const values = text.trim().split(';').map((v) => v.trim());
  if (!/^PRS10_/.test(values[0]) || values.length <= PRS10_STATUS_INDEX) return null;

  const marks: Prs10Reading['marks'] = {};
  const row = /<td>\s*AD(\d{1,2})\s*<\/td>\s*<th>\s*<span style="color: rgb\((\d+), 0, (\d+)\);">/g;
  for (const m of page.matchAll(row)) {
    const idx = PRS10_AD1_INDEX + Number(m[1]) - 1;
    if (Number(m[3]) > 0) marks[idx] = 'low';
    else if (Number(m[2]) > 0) marks[idx] = 'high';
  }
  return {
    device: 'prs10',
    values,
    flags: decodePrs10Status(values[PRS10_STATUS_INDEX]),
    marks,
    updatedAt: parsePragueTimestamp(page),
  };
}

function describeNtpState(state: string): string | null {
  const pulse = state.endsWith('+1') ? ', kladný impulz' : state.endsWith('-1') ? ', záporný impulz' : '';
  if (/^GO/.test(state)) return `Normální chod${pulse}`;
  if (/^FAST/.test(state)) return `Rychlý krok na aktuální čas${pulse}`;
  if (/^WAIT/.test(state)) return 'Čeká, až aktuální čas dosáhne stavu linky';
  if (/^STOP/.test(state)) return 'Linka je zastavena povelem';
  return null;
}

/** Zpracuje HTML z arduino2_polarizace.php. IP a MAC adresu záměrně vynechává. */
export function parseNtp(html: string): NtpReading | null {
  const text = stripTags(html);
  const line = text.match(/Linka\s+(\d{1,2}:\d{2})/)?.[1];
  const name = text.match(/^(\S+)/)?.[1];
  if (!line || !name) return null;
  const num = (re: RegExp) => {
    const m = text.match(re);
    return m ? Number(m[1]) : null;
  };
  const state = text.match(/Stav\s+([A-Z]+(?:[+-]\d)?)/)?.[1] ?? null;
  return {
    device: 'ntp',
    name,
    timezone: text.match(/cas=(\S+)/)?.[1] ?? null,
    state,
    stateText: state ? describeNtpState(state) : null,
    line,
    dst: /\bDST\b/.test(text),
    network: text.match(/AP=([^,]+),/)?.[1].trim() ?? null,
    rssi: num(/RSSI=\s*(-?\d+)/),
    cycleHours: num(/cykl\s+(\d+)/),
    pulseMs: num(/Pulz\s*=\s*(\d+)/),
    gapMs: num(/mezera\s*=\s*(\d+)/),
    updatedAt: parsePragueTimestamp(text),
  };
}

const TIME_UNITS: Record<string, number> = { ns: 1e-9, us: 1e-6, ms: 1e-3, s: 1 };
const AGE_UNITS: Record<string, number> = { '': 1, m: 60, h: 3600, d: 86_400, y: 31_536_000 };
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const PRIVATE_IP = /^(?:10\.|127\.|192\.168\.|169\.254\.|172\.(?:1[6-9]|2\d|3[01])\.|f[cde][0-9a-f]{2}:|::1)/i;

const decodeEntities = (s: string) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'").replace(/&amp;/g, '&');

/** Jméno zdroje; chronyc dlouhá jména zkracuje znakem „>", místní IP nezveřejňujeme. */
function chronyName(raw: string): string {
  if (PRIVATE_IP.test(raw)) return 'místní zdroj';
  return raw.replace(/>$/, '…');
}

/** „Tue Dec 29 10:42:22 2026" (UTC) → ISO. */
function parseChronyTime(text: string): string | null {
  const m = text.match(/([A-Z][a-z]{2})\s+(\d{1,2})\s+(\d{2}):(\d{2}):(\d{2})\s+(\d{4})/);
  const month = m ? MONTHS.indexOf(m[1]) : -1;
  // Rok 1970 vypisuje chrony, dokud se poprvé nesynchronizuje.
  if (!m || month < 0 || Number(m[6]) < 2000) return null;
  return new Date(Date.UTC(+m[6], month, +m[2], +m[3], +m[4], +m[5])).toISOString();
}

/** Zpracuje HTML z chrony2.php (výpisy `chronyc sources` a `chronyc tracking`). */
export function parseChrony(html: string): ChronyReading | null {
  const rows = [...html.matchAll(/<tr[^>]*>([\s\S]*?)<\/tr>/gi)].map((row) =>
    [...row[1].matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((cell) => decodeEntities(stripTags(cell[1]))),
  );
  const tracking = new Map(rows.filter((c) => c.length === 2).map((c) => [c[0], c[1]] as const));
  const num = (key: string) => {
    const m = tracking.get(key)?.match(/^[+-]?\d+(?:\.\d+)?(?:e[+-]?\d+)?/i);
    return m ? Number(m[0]) : null;
  };
  const system = num('System time');
  const stratum = num('Stratum');
  if (system === null || stratum === null) return null;
  const offsetSec = /\bslow\b/.test(tracking.get('System time')!) ? -system : system;

  const sources: ChronySource[] = [];
  for (const c of rows) {
    const state = c[0]?.match(/^[\^=#]([*+\-x~?])$/)?.[1] as ChronySourceState | undefined;
    if (c.length !== 8 || !state) continue;
    // chrony2.php dělí poslední sloupec podle mezer, proto ho nejdřív složit.
    const sample = `${c[6]} ${c[7]}`.match(/([+-]?\d+)(ns|us|ms|s)\s*\[.*?\]\s*\+\/-\s*(\d+)(ns|us|ms|s)/);
    const age = c[5].match(/^(\d+)([mhdy]?)$/);
    sources.push({
      name: chronyName(c[1]),
      state,
      stratum: Number(c[2]),
      reach: parseInt(c[4], 8) || 0,
      lastRxSec: age ? Number(age[1]) * AGE_UNITS[age[2]] : null,
      // Zdroj, který nikdy neodpověděl, má ve výpisu „+0ns[ +0ns] +/- 0ns".
      offsetSec: sample && age ? Number(sample[1]) * TIME_UNITS[sample[2]] : null,
      marginSec: sample && age ? Number(sample[3]) * TIME_UNITS[sample[4]] : null,
    });
  }

  const synced = !/not synchronised/i.test(tracking.get('Leap status') ?? '');
  const delay = num('Root delay');
  const dispersion = num('Root dispersion');
  const frequency = num('Frequency');
  return {
    device: 'chrony',
    selected: synced ? (sources.find((s) => s.state === '*')?.name ?? null) : null,
    stratum,
    offsetSec,
    maxErrorSec: delay === null || dispersion === null ? null : Math.abs(offsetSec) + dispersion + delay / 2,
    frequencyPpm: frequency === null ? null : /\bslow\b/.test(tracking.get('Frequency')!) ? -frequency : frequency,
    sources,
    updatedAt: parseChronyTime(tracking.get('Ref time (UTC)') ?? ''),
  };
}

/** Sekundy čitelně: 0.0000046 → „4,6 µs". Bez znaménka. */
export function formatDuration(sec: number): string {
  const abs = Math.abs(sec);
  const [value, unit] =
    abs >= 1 ? [abs, 's'] : abs >= 1e-3 ? [abs * 1e3, 'ms'] : abs >= 1e-6 ? [abs * 1e6, 'µs'] : [abs * 1e9, 'ns'];
  const text = value.toLocaleString('cs-CZ', { maximumFractionDigits: value < 10 ? 1 : 0 });
  return `${text}\u00a0${unit}`;
}
