import { test, expect } from '@playwright/test';
import fs from 'fs';

// Google Fonts only dress the demo worlds; keep the tests independent of the network.
test.beforeEach(async ({ page }) => {
  await page.route(/fonts\.(googleapis|gstatic)\.com/, (r) => r.fulfill({ status: 200, contentType: 'text/css', body: '' }));
});

test.describe('Home page', () => {
  test('loads without script errors', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto('/?nopop');
    await expect(page.locator('h1')).toHaveCount(1);
    await page.waitForTimeout(1000);
    expect(errors).toEqual([]);
  });

  test('headline words are separated for screen readers and search', async ({ page }) => {
    await page.goto('/?nopop');
    const text = (await page.locator('h1').textContent()).replace(/\s+/g, ' ').trim();
    expect(text).toBe('Websites, configured to sell.');
  });

  test('every in-page link points at a real section', async ({ page }) => {
    await page.goto('/?nopop');
    const missing = await page.evaluate(() =>
      [...document.querySelectorAll('a[href^="#"]')]
        .map((a) => a.getAttribute('href'))
        .filter((h) => h.length > 1 && !document.getElementById(h.slice(1)))
    );
    expect(missing).toEqual([]);
  });

  test('the nav covers tools, work, pricing, about and start', async ({ page }) => {
    await page.goto('/?nopop');
    const hrefs = await page.locator('#topbar nav > a').evaluateAll((as) => as.map((a) => a.getAttribute('href')));
    expect(hrefs).toEqual(['#collection', '#work', '#pricing', '#about', '#start']);
  });

  test('no sideways overflow', async ({ page }) => {
    await page.goto('/?nopop');
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await page.waitForTimeout(300);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test('no retired prices anywhere on the page', async ({ page }) => {
    await page.goto('/?nopop');
    // the demo worlds show sample rates of their own, so look at everything but the stage
    const html = await page.evaluate(() => { const d = document.documentElement.cloneNode(true); d.querySelectorAll('.stage').forEach((s) => s.remove()); return d.outerHTML; });
    for (const old of ['$3,500', '$2,500', '$1,800', '$1,200', '$2,200', '$2,000', '$1,500', '$1,000', '$900', '$350', '"3500"', '"2500"']) {
      expect(html, old).not.toContain(old);
    }
  });

  test('icons, canonical and share image point at the live site', async ({ page, request }) => {
    await page.goto('/?nopop');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', 'https://crosbyconfig.netlify.app/');
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute('content', 'https://crosbyconfig.netlify.app/og.png');
    for (const path of ['/favicon.ico', '/favicon.svg', '/apple-touch-icon.png', '/og.png', '/sitemap.xml', '/robots.txt']) {
      expect((await request.get(path)).status(), path).toBe(200);
    }
    const ld = JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());
    expect(ld['@type']).toBe('ProfessionalService');
    expect(ld.hasOfferCatalog.itemListElement.map((o) => o.price).filter(Boolean)).toContain('2450');
  });

  test('phone number is tap-to-call', async ({ page }) => {
    await page.goto('/?nopop');
    expect(await page.locator('a[href="tel:+14104467884"]').count()).toBeGreaterThanOrEqual(2);
  });
});

test.describe('Netlify forms', () => {
  // the same names and fields as the forms Netlify already collects
  const FORMS = {
    contact: ['form-name', 'subject', 'bot-field', 'interests', 'budget', 'look_and_feel', 'sites_they_like', 'brand_details', 'name', 'email', 'business', 'message'],
    chat: ['form-name', 'subject', 'transcript', 'contact', 'bot-field', 'message'],
    spec: ['form-name', 'subject', 'goals', 'starting_point', 'business_type', 'timeline', 'ballpark', 'bot-field', 'name', 'email', 'phone', 'business', 'message']
  };
  test('all three forms are in the static HTML with their fields', async ({ request }) => {
    const html = await (await request.get('/')).text();
    for (const [name, fields] of Object.entries(FORMS)) {
      const m = html.match(new RegExp(`<form[^>]*name="${name}"[^>]*>([\\s\\S]*?)</form>`));
      expect(m, name).not.toBeNull();
      expect(m[0]).toContain('data-netlify="true"');
      expect(m[0]).toContain('netlify-honeypot="bot-field"');
      expect(m[0]).toContain(`<input type="hidden" name="form-name" value="${name}">`);
      const got = [...m[1].matchAll(/name="([^"]+)"/g)].map((x) => x[1]);
      expect(got.sort(), name).toEqual([...fields].sort());
    }
  });
});

test.describe('Collection', () => {
  test('opens a world and switches businesses', async ({ page }) => {
    await page.goto('/?nopop');
    await page.locator('#collection').scrollIntoViewIfNeeded();
    await expect(page.locator('.stage .w-moving')).toBeVisible();
    await expect(page.locator('.w-moving .p')).toHaveText(/\$\d/);
    await page.locator('.trades button', { hasText: 'Grout & Co. Tile' }).click();
    await expect(page.locator('.stage .w-tile')).toBeVisible();
    await page.locator('#index button[data-t="booking"]').click();
    await expect(page.locator('.stage .w-clean')).toBeVisible();
  });

  test('loads no demo code before the visitor heads for the collection', async ({ page }) => {
    const worlds = [];
    page.on('request', (r) => { if (/\/assets\/(flag-|worlds-)/.test(r.url())) worlds.push(r.url()); });
    await page.goto('/?nopop');
    await page.waitForTimeout(1500);
    expect(worlds).toEqual([]);
  });

  test('every one of the thirty worlds mounts without errors', async ({ page }) => {
    test.setTimeout(process.env.CI ? 600000 : 300000);  // 30 worlds of 3D in a software renderer: slow on small machines
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto('/?nopop');
    await page.locator('#collection').scrollIntoViewIfNeeded();
    for (const t of await page.locator('#index button').evaluateAll((bs) => bs.map((b) => b.dataset.t))) {
      await page.locator(`#index button[data-t="${t}"]`).click();
      for (const w of await page.locator('.trades button').evaluateAll((bs) => bs.map((b) => b.dataset.w))) {
        await page.locator(`.trades button[data-w="${w}"]`).click();
        await expect(page.locator(`.stage .w-${w}`)).toBeAttached();
      }
    }
    expect(errors).toEqual([]);
  });
});

test.describe('Pricing', () => {
  test('estimator prices a new site with the founding-client discount', async ({ page }) => {
    await page.goto('/?nopop');
    // a new 5-page site ($2,450) plus a quote builder ($1,260), less 30% rounded to $10
    await expect(page.locator('#e-total')).toHaveText('$2,600');
    await expect(page.locator('#e-lines')).toContainText('Founding-client discount');
    await page.locator('#e-found').uncheck();
    await expect(page.locator('#e-total')).toHaveText('$3,710');
    await page.locator('#e-pages').fill('7');
    await expect(page.locator('#e-total')).toHaveText('$4,200');
    await page.locator('#e-base button[data-v="none"]').click();
    await page.locator('#e-tools button[data-t="quote"]').click();
    await expect(page.locator('#e-total')).toHaveText('$0');
  });

  test('the 50/50 split adds up and the page slider starts at the five included pages', async ({ page }) => {
    await page.goto('/?nopop');
    await expect(page.locator('#e-pages')).toHaveAttribute('min', '5');
    await expect(page.locator('#e-dep')).toHaveText('$1,300 to get started, $1,300 at launch.');
    // $2,450 + one extra page $245 + quote builder $1,260 = $3,955: $1,978 now, $1,977 at launch
    await page.locator('#e-found').uncheck();
    await page.locator('#e-pages').fill('6');
    await expect(page.locator('#e-total')).toHaveText('$3,955');
    await expect(page.locator('#e-dep')).toHaveText('$1,978 to get started, $1,977 at launch.');
    await expect(page.locator('#e-lines')).toContainText('New website, 6 pages');
  });

  test('the estimator, the spec pop-up and the chat agree on a price', async ({ page }) => {
    await page.goto('/?nopop');
    await page.locator('#e-tools button[data-t="quote"]').click();  // a new 5-page site alone, founding price
    await expect(page.locator('#e-total')).toHaveText('$1,720');
    await page.evaluate(() => window.ccOpenChat());
    await page.locator('#cc-chips button', { hasText: 'What does a site cost?' }).click();
    await expect(page.locator('#cc-log')).toContainText('a new site starts at $1,720');
    await page.locator('#cc-x').click();
    await page.evaluate(() => window.ccOpenSpec('x'));
    await page.locator('.sp-opt[data-v="look"]').click();
    await page.locator('#sp-go').click();
    await page.locator('.sp-opt[data-v="new"]').click();
    await expect(page.locator('#sp-mini-t, #sp-total').first()).toHaveText('From $1,720');
  });

  test('each tool row opens to show what is included', async ({ page }) => {
    await page.goto('/?nopop');
    await expect(page.locator('.pl-row')).toHaveCount(10);
    await page.locator('.pl-row summary').first().click();
    await expect(page.locator('.pl-row').first()).toContainText('Leads to email or CRM');
  });

  test('send as a quote fills the contact form', async ({ page }) => {
    await page.goto('/?nopop');
    await page.locator('#e-send').click();
    await expect(page.locator('#f-tools button[data-t="quote"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#f-sites button[data-t="new"]')).toHaveAttribute('aria-pressed', 'true');
    await expect(page.locator('#f-m')).toHaveValue(/From the estimator: .*Estimate \$2,600\./);
  });

  test('someone who only wants a new website can send the contact form', async ({ page }) => {
    let sent = '';
    await page.route('**/', (r) => { if (r.request().method() !== 'POST') return r.continue(); sent = r.request().postData(); return r.fulfill({ status: 200, body: 'ok' }); });
    await page.goto('/?nopop');
    await page.locator('#e-tools button[data-t="quote"]').click();
    await page.locator('#e-send').click();
    await page.locator('#f-n').fill('Test Person');
    await page.locator('#f-e').fill('test@example.com');
    await page.locator('#f-go').click();
    await expect(page.locator('#f-ok')).toBeVisible();
    await expect(page.locator('#f-go')).toBeHidden();
    expect(new URLSearchParams(sent).get('form-name')).toBe('contact');
    expect(new URLSearchParams(sent).get('interests')).toBe('New website');
  });

  test('form errors are tied to their fields', async ({ page }) => {
    await page.goto('/?nopop');
    await page.locator('#f-go').click();
    await expect(page.locator('#f-n')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('#f-n')).toHaveAttribute('aria-describedby', 'f-err');
    await expect(page.locator('#f-e')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('#f-int')).toHaveAttribute('aria-describedby', 'f-err');
    await page.locator('#f-n').fill('A');
    await expect(page.locator('#f-n')).not.toHaveAttribute('aria-invalid', 'true');
  });
});

test.describe('Chat helper and spec pop-up', () => {
  test('chat opens with quick answers and closes', async ({ page }) => {
    await page.goto('/?nopop');
    await page.locator('#cc-launch').click();
    await expect(page.locator('#cc-panel')).toBeVisible();
    await expect(page.locator('#cc-log')).toContainText('What can I help you with?');
    await page.locator('#cc-chips button', { hasText: 'What does a site cost?' }).click();
    await expect(page.locator('#cc-log')).toContainText('$2,450');
    // the remaining quick questions wrap inside the panel: none clipped
    const clipped = await page.evaluate(() => { const box = document.getElementById('cc-chips').getBoundingClientRect(); return [...document.querySelectorAll('#cc-chips button')].filter((b) => b.getBoundingClientRect().right > box.right + 1).length; });
    expect(clipped).toBe(0);
    await page.locator('#cc-x').click();
    await expect(page.locator('#cc-panel')).toBeHidden();
    await expect(page.locator('#cc-launch')).toBeFocused();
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
    // 2,450 + (1,260 + 630) x 0.9 = 4,151 list; the founding price is 70% of that to the nearest $10
    expect(await page.locator('#sp-mini-t').textContent()).toBe('From $2,910');
    await page.keyboard.press('Escape');
    await expect(page.locator('#sp')).toBeHidden();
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
});

test.describe('Resilience', () => {
  test('a failed collection.js leaves the menu, estimator and chat working', async ({ page }) => {
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.route('**/assets/collection.js', (r) => r.abort());
    await page.goto('/?nopop');
    await expect(page.locator('#e-total')).toHaveText('$2,600');
    await page.locator('#e-base button[data-v="reskin"]').click();
    await expect(page.locator('#e-total')).toHaveText('$2,110');
    await page.evaluate(() => window.ccOpenChat());
    await expect(page.locator('#cc-panel')).toBeVisible();
    await expect(page.locator('.stage')).toContainText("didn't load");
    expect(errors).toEqual([]);
  });

  test('without JavaScript the hero is one screen with the old site, and the phone menu works', async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
    const page = await ctx.newPage();
    await page.goto('/');
    const h = await page.locator('#top').evaluate((el) => el.getBoundingClientRect().height);
    expect(h).toBeLessThanOrEqual(844);
    await expect(page.locator('.h3d .still')).toBeVisible();
    await page.locator('.menu-b').click();
    await expect(page.locator('#menu a[href="#pricing"]')).toBeVisible();
    await ctx.close();
  });

  test('leaving full screen puts focus back on the Full screen key', async ({ page }) => {
    await page.goto('/?nopop');
    await page.locator('#collection').scrollIntoViewIfNeeded();
    await expect(page.locator('.stage .w-moving')).toBeVisible();
    await page.locator('[data-fs]').click();
    await page.locator('.fs-exit').click();
    await expect(page.locator('[data-fs]')).toBeFocused();
  });
});

test.describe('Secondary pages', () => {
  for (const path of ['/hire/', '/privacy/', '/404.html']) {
    test(`${path} loads with a heading and a way home`, async ({ page }) => {
      const errors = [];
      page.on('pageerror', (e) => errors.push(e.message));
      await page.goto(path);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('h1')).toBeVisible();
      await expect(page.locator('a[href="/"]').first()).toBeVisible();
      expect(errors).toEqual([]);
    });
  }

  test('hire page keeps LinkedIn, GitHub and the selected work', async ({ page }) => {
    await page.goto('/hire/');
    await expect(page.locator('main a[href="https://www.linkedin.com/in/bailey-crosby-079767193/"]').first()).toBeVisible();
    await expect(page.locator('main a[href="https://github.com/NotFibonacci"]').first()).toBeVisible();
    await expect(page.locator('.card h3')).toHaveText(['Community Improvement Group', 'Captain Egress', 'CrosbyConfigurations']);
  });

  test('the old /counter/ preview redirects home', async () => {
    const toml = fs.readFileSync('netlify.toml', 'utf8');
    expect(toml).toMatch(/from = "\/counter\/\*"\s+to = "\/"\s+status = 301/);
  });
});

test.describe('Cookie notice', () => {
  test('shows on a first visit, remembers Accept, and reopens from the footer', async ({ page }) => {
    await page.goto('/');
    const box = page.locator('#ck');
    await expect(box).toBeVisible();
    await box.getByRole('button', { name: 'Accept' }).click();
    await expect(box).toHaveCount(0);
    expect(await page.evaluate(() => localStorage.getItem('cc-consent'))).toBe('accepted');
    await page.reload();
    await expect(page.locator('#ck')).toHaveCount(0);
    await page.getByRole('button', { name: 'Cookie settings' }).click();
    await expect(page.locator('#ck')).toBeVisible();
  });
  test('Decline keeps only the choice', async ({ page }) => {
    await page.goto('/privacy/');
    await page.locator('#ck').getByRole('button', { name: 'Decline' }).click();
    expect(await page.evaluate(() => localStorage.getItem('cc-consent'))).toBe('declined');
  });
});

