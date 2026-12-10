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
  expect(await page.locator('a[href="tel:+14104467884"]').count()).toBeGreaterThanOrEqual(2);
});

test.describe('Chat helper and spec pop-up', () => {
  test('chat opens with quick answers and closes', async ({ page }) => {
    await page.goto('/?nopop');
    await page.locator('#cc-launch').click();
    await expect(page.locator('#cc-panel')).toBeVisible();
    await expect(page.locator('#cc-log')).toContainText('What can I help you with?');
    await page.locator('#cc-chips button', { hasText: 'What does a site cost?' }).click();
    await expect(page.locator('#cc-log')).toContainText('$3,500');
    await page.locator('#cc-x').click();
    await expect(page.locator('#cc-panel')).toBeHidden();
  });

  test('spec pop-up walks through and prices the plan', async ({ page }) => {
    await page.goto('/?popnow');
    await expect(page.locator('#sp')).toBeVisible({ timeout: 5000 });
    await page.locator('#sp-go').click();
    await expect(page.locator('#sp-err')).toContainText('Pick at least one');
    await page.locator('.sp-opt[data-v="quote"]').click();
    await page.locator('.sp-opt[data-v="book"]').click();
    await page.locator('#sp-go').click();
    await page.locator('.sp-opt[data-v="new"]').click();
    await expect(page.locator('[data-s="2"]')).toBeVisible();
    await page.locator('#sp-d-start').isVisible();
    // 3,500 + (1,800 + 900) x 0.9 = 5,930
    await expect(page.locator('#sp-total, #sp-mini-t').first()).toBeAttached();
    expect(await page.locator('#sp-ball').evaluate(() => document.querySelector('#sp-mini-t').textContent)).toBe('From $5,930');
    await page.keyboard.press('Escape');
    await expect(page.locator('#sp')).toBeHidden();
  });

  test('new forms are static for Netlify', async ({ page }) => {
    await page.goto('/?nopop');
    for (const name of ['contact', 'chat', 'spec']) {
      await expect(page.locator(`form[name="${name}"]`)).toHaveAttribute('data-netlify', 'true');
    }
  });
});

test.describe('Secondary pages', () => {
  for (const path of ['/hire/', '/privacy/']) {
    test(`${path} loads with a heading and a way home`, async ({ page }) => {
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto(path);
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('a[href="/"]').first()).toBeVisible();
      expect(errors).toEqual([]);
    });
  }
});

test('spec pop-up scrolls to every option and keeps Continue visible', async ({ page }) => {
  await page.goto('/?popnow');
  await expect(page.locator('#sp')).toBeVisible({ timeout: 5000 });
  const last = page.locator('.sp-opt[data-v="unsure"]');
  await last.scrollIntoViewIfNeeded();
  await expect(last).toBeInViewport();
  await last.click();
  await expect(last).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#sp-go')).toBeInViewport();
});
