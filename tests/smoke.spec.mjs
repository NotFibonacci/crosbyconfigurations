import { test, expect } from '@playwright/test';

test.describe('CrosbyConfigurations smoke tests', () => {
  test('loads without script errors', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto('/');
    await expect(page.locator('h1')).toBeVisible();
    await page.waitForTimeout(1000);
    expect(errors).toEqual([]);
  });

  test('every in-page link points at a real section', async ({ page }) => {
    await page.goto('/');
    const missing = await page.evaluate(() =>
      [...document.querySelectorAll('a[href^="#"]')]
        .map((a) => a.getAttribute('href'))
        .filter((h) => h.length > 1 && !document.getElementById(h.slice(1)))
    );
    expect(missing).toEqual([]);
  });

  test('contact form is wired for Netlify Forms', async ({ page }) => {
    await page.goto('/');
    const form = page.locator('form[name="contact"]');
    await expect(form).toHaveAttribute('data-netlify', 'true');
    await expect(form).toHaveAttribute('netlify-honeypot', 'bot-field');
    await expect(form.locator('input[name="bot-field"]')).toHaveCount(1);
  });

  test('quote builder shows a price', async ({ page }) => {
    await page.goto('/');
    await page.locator('#tools').scrollIntoViewIfNeeded();
    await expect(page.locator('#q-total')).toHaveText(/\$\d/);
  });

  test('no sideways overflow', async ({ page }) => {
    await page.goto('/');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - window.innerWidth
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });
});

test.describe('Content checks', () => {
  test('headline words are separated for screen readers and search', async ({ page }) => {
    await page.goto('/');
    const text = (await page.locator('h1').textContent()).replace(/\s+/g, ' ').trim();
    expect(text).toBe('Websites, configured to sell.');
  });

  test('icons and canonical point at the live site', async ({ page, request }) => {
    await page.goto('/');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://crosbyconfig.netlify.app/');
    for (const path of ['/favicon.ico', '/favicon.svg', '/apple-touch-icon.png']) {
      expect((await request.get(path)).status()).toBe(200);
    }
  });
});

test('phone number is tap-to-call', async ({ page }) => {
  await page.goto('/');
  expect(await page.locator('a[href="tel:+14104467884"]').count()).toBeGreaterThanOrEqual(3);
});
