/** Fotogalerie na stránce spolku a sdílený lightbox (i na stránkách akcí). */
import { test, expect } from 'playwright/test';

test('/clanky/spolek: galerie se otevře myší i klávesnicí', async ({ page }) => {
  await page.goto('/clanky/spolek', { waitUntil: 'domcontentloaded' });
  const items = page.locator('.galerie-item');
  await expect(items).toHaveCount(38);
  // Fotky dětí se na web nevracejí.
  await expect(page.locator('img[src*="plus006"], img[src*="plus014"]')).toHaveCount(0);

  const lightbox = page.locator('#lightbox');
  await items.nth(1).click();
  await expect(lightbox).toBeVisible();
  await expect(lightbox.locator('img')).toHaveAttribute('src', /002web2\.jpg/);
  await page.keyboard.press('ArrowRight');
  await expect(lightbox.locator('img')).toHaveAttribute('src', /003nalez\.jpg/);
  await page.keyboard.press('Escape');
  await expect(lightbox).toBeHidden();

  await items.nth(0).focus();
  await page.keyboard.press('Enter');
  await expect(lightbox.locator('img')).toHaveAttribute('src', /001web1\.jpg/);
});

test('/akce: detail akce má funkční galerii', async ({ page }) => {
  await page.goto('/akce/vidne-aschau-2015', { waitUntil: 'domcontentloaded' });
  await page.locator('.galerie-item').first().click();
  await expect(page.locator('#lightbox')).toBeVisible();
});
