/**
 * Regrese: iframes / Astro komponenty na článcích.
 *
 * Pokrývá:
 *   - Kappa, NTP impulzer, PRS10: vlastní monitory nad /api/monitor
 *     místo iframů na PHP stránky orloj.eu (API je v testu nahrazené).
 *   - slunecni_filler: SlunecniHodinyKlementinum komponent místo
 *     původního iframu (commit a1a2e2c).
 *   - zidovske: ZidovskeHodiny komponent + tabulky vykreslené jako
 *     proper HTML grid místo "vše v jednom sloupci" (commit a1a2e2c).
 *   - slunecni_polarizacni / vodni_B_Gitton: žádný HOME/Mapa/Kontakt
 *     sidebar boilerplate.
 *
 * Po taxonomy refactoru M2 (2026-04-29): direkt URLs `/<kategorie>/<slug>`
 * místo legacy `/clanky/<slug>` (redirect funguje, ale na mobile profilu
 * občas hit timeout).
 */
import { test, expect } from 'playwright/test';

const NTP = {
  device: 'ntp',
  name: 'NTPgenMI',
  timezone: 'SE(L)C',
  state: 'GO+1',
  stateText: 'Normální chod, kladný impulz',
  line: '6:37',
  dst: false,
  network: 'Hodinarium',
  rssi: -56,
  cycleHours: 24,
  pulseMs: 800,
  gapMs: 500,
};

test('Kappa: monitor je vlastní komponenta, čerstvá data = v provozu', async ({ page }) => {
  await page.route('**/api/monitor/ntp-kappa', (r) =>
    r.fulfill({ json: { ...NTP, updatedAt: new Date().toISOString() } }),
  );
  await page.goto('/projekty/kappa');
  await expect(page.locator('main iframe[src*=".php"]')).toHaveCount(0);
  const monitor = page.locator('[data-ntp-monitor="ntp-kappa"]');
  await expect(monitor.locator('[data-f="status"]')).toHaveText('V provozu');
  await expect(monitor.locator('[data-f="line"]')).toHaveText('6:37');
});

test('NTP monitor: stará data a výpadek zdroje se přiznají', async ({ page }) => {
  await page.route('**/api/monitor/ntp-impulzer', (r) =>
    r.fulfill({ json: { ...NTP, state: null, stateText: null, updatedAt: '2026-05-26T07:51:01.000Z' } }),
  );
  await page.goto('/projekty/arduino');
  const status = page.locator('[data-ntp-monitor="ntp-impulzer"] [data-f="status"]');
  await expect(status).toContainText('odpojená');
  await page.unroute('**/api/monitor/ntp-impulzer');
  await page.route('**/api/monitor/ntp-impulzer', (r) => r.fulfill({ status: 502, json: { error: 'x' } }));
  await page.reload();
  await expect(status).toHaveText('Data teď nejsou dostupná');
});

test('Chrony: živý stav, při výpadku uložená ukázka s datem', async ({ page }) => {
  const reading = {
    device: 'chrony',
    selected: 'Hodinarium',
    stratum: 2,
    offsetSec: 0.0000046,
    maxErrorSec: 0.00039,
    frequencyPpm: -0.267,
    updatedAt: new Date().toISOString(),
    sources: [
      { name: 'Hodinarium', state: '*', stratum: 1, reach: 255, lastRxSec: 30, offsetSec: -0.000241, marginSec: 0.000295 },
    ],
  };
  await page.route('**/api/monitor/chrony', (r) => r.fulfill({ json: reading }));
  await page.goto('/konstrukce/decin-ntp');
  const field = (f: string) => page.locator(`[data-chrony-monitor] [data-f="${f}"]`);
  await expect(field('status')).toHaveText('V provozu, synchronizován');
  await expect(field('offset')).toHaveText(/4,6\sµs napřed/);
  await expect(field('note')).toBeHidden();
  await page.unroute('**/api/monitor/chrony');
  await page.route('**/api/monitor/chrony', (r) => r.fulfill({ status: 502, json: { error: 'x' } }));
  await page.reload();
  await expect(field('status')).toHaveText('Server teď neodpovídá');
  await expect(field('note')).toContainText('ukázka uložená');
  await expect(field('selected')).toContainText('Hodinarium');
});

test('PRS10: hlášení, meze a stáří dat; bez iframe na PRS2.php', async ({ page }) => {
  const values = Array(53).fill('1');
  values[0] = 'PRS10_3.24_SN_27194';
  values[26] = '1.983';
  await page.route('**/api/monitor/prs10', (r) =>
    r.fulfill({
      json: {
        device: 'prs10',
        values,
        flags: [{ text: 'Žádný vstup PPS', level: 'low' }],
        marks: { 26: 'low' },
        updatedAt: '2025-04-22T10:10:59.000Z',
      },
    }),
  );
  for (const url of ['/projekty/prs10', '/projekty/fake-atomove-hodiny']) {
    await page.goto(url);
    await expect(page.locator('main iframe[src*=".php"]')).toHaveCount(0);
    await expect(page.locator('[data-prs10-status]')).toContainText('neposílá data');
    await expect(page.locator('[data-prs10-flags] li')).toHaveText('Žádný vstup PPS');
    await expect(page.locator('[data-prs10-cell="26"]')).toHaveAttribute('data-mark', 'low');
    await expect(page.locator('[data-prs10-updated]')).toContainText('2025');
  }
});

test('slunecni_filler: Klementinum komponent místo iframu', async ({ page }) => {
  await page.goto('/sbirka/slunecni-filler');
  await expect(page.locator('iframe.filler-clock')).toHaveCount(0);
  await expect(page.locator('figure.klementinum')).toBeVisible();
  // Čas se vyplnil JS hookem
  const time = await page.locator('[data-solar-time]').textContent();
  expect(time).toMatch(/^\d{2}:\d{2}$/);
});

test('zidovske: ZidovskeHodiny komponent — čas v 24-h formátu', async ({ page }) => {
  await page.goto('/virtualni-muzeum/zidovske');
  await expect(page.locator('figure.zidovske-hodiny')).toBeVisible();
  const time = await page.locator('[data-clock-time]').textContent();
  expect(time).toMatch(/^\d{2}:\d{2}$/);
});

test('zidovske: 3 ciferníky vedle sebe (CSS grid, ne sloupec)', async ({ page }) => {
  await page.goto('/virtualni-muzeum/zidovske');
  const grid = page.locator('.zidovske-ciferniky');
  await expect(grid).toBeVisible();
  // 3 figures uvnitř — Normální / Převrácený / Hebrejský
  await expect(grid.locator('figure')).toHaveCount(3);
  // Hebrejský ciferník má lang="he"
  await expect(grid.locator('.zidovske-cifernik[lang="he"]')).toHaveCount(1);
});

test('zidovske: hebrejská abeceda jako řádná tabulka', async ({ page }) => {
  await page.goto('/virtualni-muzeum/zidovske');
  const table = page.locator('table.zidovske-abeceda');
  await expect(table).toBeVisible();
  // 10 řádků (Alef—Jod)
  await expect(table.locator('tbody tr')).toHaveCount(10);
});

test('slunecni_polarizacni: žádný HOME/Mapa/Kontakt sidebar', async ({ page }) => {
  await page.goto('/sbirka/slunecni-polarizacni');
  await expect(page.locator('main a[href="/clanky/index"]')).toHaveCount(0);
  await expect(page.locator('main a[href="/clanky/novinky"]')).toHaveCount(0);
});

test('slunecni_polarizacni: filtr1—4 fotky v těle článku', async ({ page }) => {
  await page.goto('/sbirka/slunecni-polarizacni');
  for (const n of [1, 2, 3, 4]) {
    await expect(page.locator(`main img[src$="filtr${n}.jpg"]`)).toBeVisible();
  }
});

test('vodni_B_Gitton: žádný HOME/Mapa/Kontakt sidebar', async ({ page }) => {
  await page.goto('/sbirka/vodni-b-gitton');
  await expect(page.locator('main a[href="/clanky/index"]')).toHaveCount(0);
});

test('Hodinárium živě: přehled nahoře přebírá stav všech monitorů', async ({ page }) => {
  const now = new Date().toISOString();
  await page.route('**/api/monitor/ntp-impulzer', (r) => r.fulfill({ json: { ...NTP, updatedAt: now } }));
  await page.route('**/api/monitor/ntp-kappa', (r) =>
    r.fulfill({ json: { ...NTP, state: null, stateText: null, updatedAt: '2026-05-26T07:51:01.000Z' } }),
  );
  await page.route('**/api/monitor/chrony', (r) => r.fulfill({ status: 502, json: { error: 'x' } }));
  await page.route('**/api/monitor/prs10', (r) =>
    r.fulfill({ json: { device: 'prs10', values: ['PRS10_3.24_SN_1'], flags: [], marks: {}, updatedAt: now } }),
  );
  await page.goto('/zive');
  const stav = (id: string) => page.locator(`[data-prehled="${id}"]`);
  await expect(stav('impulzer')).toHaveText('V provozu');
  await expect(stav('kappa')).toContainText('odpojená');
  await expect(stav('chrony')).toHaveText('Server teď neodpovídá');
  await expect(stav('rubidium')).toHaveText('V provozu');
});
