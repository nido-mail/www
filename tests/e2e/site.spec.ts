import { expect, test } from '@playwright/test';

const pages = ['', 'download/', 'guide/', 'release-notes/', 'privacy/'];
const routes = ['en', 'es'].flatMap((lang) => pages.map((page) => ({ lang, path: `/${lang}/${page}` })));
const windows = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)';

for (const { lang, path } of routes) {
  test(`${path} loads clean, from this site only, and fits every width`, async ({ page, baseURL }) => {
    const problems: string[] = [];
    page.on('pageerror', (e) => problems.push(e.message));
    page.on('console', (m) => m.type() === 'error' && problems.push(m.text()));
    page.on('request', (r) => {
      if (!r.url().startsWith(baseURL!) && !r.url().startsWith('data:')) problems.push(`third party: ${r.url()}`);
    });
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('h1')).toHaveCount(1);
    for (const width of [360, 800, 1360]) {
      await page.setViewportSize({ width, height: 800 });
      // Polled because the closed menu is still in transition right after a resize
      await expect
        .poll(() => page.evaluate(() => document.documentElement.scrollWidth - innerWidth), `overflow at ${width}px`)
        .toBeLessThanOrEqual(0);
    }
    expect(problems).toEqual([]);
  });
}

test('no internal link or anchor is broken', async ({ page, request }) => {
  for (const { path } of routes) {
    await page.goto(path);
    const links = await page.locator('a[href^="/"], a[href^="#"]').evaluateAll((all) => all.map((a) => a.getAttribute('href')!));
    for (const link of new Set(links)) {
      if (link.startsWith('#')) await expect(page.locator(link), `${path}${link}`).toHaveCount(1);
      else expect((await request.get(link)).status(), `${path} → ${link}`).toBe(200);
    }
  }
});

test('search engines get every page in both languages, and never the 404', async ({ page, request }) => {
  const robots = await (await request.get('/robots.txt')).text();
  const sitemap = robots.match(/^Sitemap: (.+)$/m)![1];
  const { origin, pathname } = new URL(sitemap);
  const response = await request.get(pathname);
  expect(response.headers()['content-type']).toContain('xml');
  const listed = [...(await response.text()).matchAll(/<loc>(.+?)<\/loc>/g)].map((m) => m[1]);
  expect(listed.sort()).toEqual(routes.map(({ path }) => origin + path).sort());

  for (const { lang, path } of routes) {
    await page.goto(path);
    const alternate = (code: string) => page.locator(`head link[hreflang="${code}"]`);
    const other = (code: string) => origin + path.replace(`/${lang}/`, `/${code}/`);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', origin + path);
    await expect(alternate('en')).toHaveAttribute('href', other('en'));
    await expect(alternate('es')).toHaveAttribute('href', other('es'));
    await expect(alternate('x-default')).toHaveAttribute('href', other('en'));
  }
  const preview = await page.locator('meta[property="og:image"]').getAttribute('content');
  expect((await request.get(new URL(preview!).pathname)).headers()['content-type']).toBe('image/jpeg');

  await page.goto('/en/nope/');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex');
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
});

test('the privacy policy keeps what Google checks', async ({ page }) => {
  for (const lang of ['en', 'es']) {
    await page.goto(`/${lang}/`);
    await expect(page.locator(`main a[href="/${lang}/privacy/"]`)).toBeVisible();
    await page.goto(`/${lang}/privacy/`);
    for (const scope of ['gmail.modify', 'contacts.readonly']) await expect(page.locator('main')).toContainText(scope);
    await expect(page.locator('main a[href$="#additional_requirements_for_specific_api_scopes"]')).toBeVisible();
    await expect(page.locator('main a[href="mailto:hello@nido-mail.app"]').last()).toBeVisible();
  }
});

test('the root goes to English', async ({ request }) => {
  const response = await request.get('/', { maxRedirects: 0 });
  expect(response.status()).toBe(302);
  expect(response.headers().location).toBe('/en/');
});

for (const [path, lang, title] of [
  ['/nope', 'en', 'Page not found'],
  ['/en/nope/', 'en', 'Page not found'],
  ['/es/nope/', 'es', 'Página no encontrada'],
] as const) {
  test(`${path} answers 404 in its language`, async ({ page }) => {
    expect((await page.goto(path))?.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('lang', lang);
    await expect(page.locator('h1')).toHaveText(title);
    await page.locator('main .btn').click();
    await page.waitForURL(`**/${lang}/`);
  });
}

test('pages and errors carry the security headers', async ({ request }) => {
  for (const path of ['/en/', '/es/nope/']) {
    const headers = (await request.get(path)).headers();
    expect(headers['content-security-policy']).toContain("default-src 'none'; script-src 'self'; style-src 'self';");
    expect(headers['content-security-policy']).toContain("frame-ancestors 'none'");
    expect(headers['x-content-type-options']).toBe('nosniff');
    expect(headers['referrer-policy']).toBe('no-referrer');
    expect(headers['strict-transport-security']).toBeTruthy();
    expect(headers['permissions-policy']).toContain('camera=()');
  }
});

test('named files are kept for a year and pages are always checked', async ({ page, request }) => {
  await page.goto('/en/');
  const style = await page.locator('link[rel="stylesheet"]').first().getAttribute('href');
  expect((await request.get(style!)).headers()['cache-control']).toBe('public, max-age=31536000, immutable');
  expect((await request.get('/en/')).headers()['cache-control']).toBe('public, max-age=0, must-revalidate');
});

test('changing language keeps the page, and the theme is remembered', async ({ page }) => {
  await page.goto('/en/guide/');
  await expect(page.locator('html')).toHaveAttribute('data-mode', 'dark');
  await page.locator('#mode').click();
  await page.locator('header a[hreflang="es"]').click();
  await page.waitForURL('**/es/guide/');
  await expect(page.locator('html')).toHaveAttribute('data-mode', 'light');
});

test('the menu opens on hover and with the keyboard, and closes with Escape', async ({ page }) => {
  await page.goto('/en/');
  const menu = page.locator('#menu-sheet');
  await expect(menu).toBeHidden();
  await page.locator('#menu-button').hover();
  await expect(menu).toBeVisible();
  await page.locator('#menu-button').click();
  await expect(menu).toBeVisible();
  await page.mouse.move(200, 600);
  await expect(menu).toBeHidden();
  await page.locator('#menu-button').press('Enter');
  await expect(menu).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(menu).toBeHidden();
  await expect(page.locator('#menu-button')).toBeFocused();
});

test('the sample search ignores accents, marks the match and never inserts HTML', async ({ page }) => {
  await page.goto('/es/');
  const search = page.locator('#demo-search');
  const rows = page.locator('#demo-mail li:visible');
  await expect(rows).toHaveCount(4);
  await search.fill('VIA');
  await expect(rows).toHaveCount(1);
  await expect(rows.locator('mark')).toHaveText('vía');
  await search.fill('<b>');
  await expect(rows).toHaveCount(0);
  await expect(page.locator('#demo-none')).toBeVisible();
});

for (const [system, userAgent, label] of [
  ['Windows', windows, 'Download for Windows'],
  ['Linux', 'Mozilla/5.0 (X11; Linux x86_64)', 'Download for Linux'],
  ['Mac', 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7)', 'See versions'],
  ['Android', 'Mozilla/5.0 (Linux; Android 14)', 'See versions'],
] as const) {
  test.describe(system, () => {
    test.use({ userAgent });
    test(`offers "${label}"`, async ({ page }) => {
      await page.goto('/en/');
      await expect(page.locator('main .btn:not(.btn-quiet):visible').first()).toHaveText(label);
    });
  });
}

test('the window unfolds and the bird travels with the scroll', async ({ page }) => {
  await page.goto('/en/');
  const progress = (selector: string) =>
    page.locator(selector).evaluate((el) => Number(getComputedStyle(el).getPropertyValue('--p')));
  expect(await progress('.stage')).toBe(0);
  const whole = page.locator('.whole');
  await expect(whole).toHaveCSS('opacity', '0');
  await page.locator('#demo-search').scrollIntoViewIfNeeded();
  await expect.poll(() => progress('.stage')).toBe(1);
  await expect(whole).toHaveCSS('opacity', '1');
  await page.locator('footer').scrollIntoViewIfNeeded();
  await expect.poll(() => progress('.route')).toBe(1);
  await expect(page.locator('.route .up')).toHaveCSS('opacity', '0');
});

test.describe('with reduced motion', () => {
  test.use({ contextOptions: { reducedMotion: 'reduce' } });
  test('the window is already open', async ({ page }) => {
    await page.goto('/en/');
    await expect(page.locator('.whole')).toHaveCSS('opacity', '1');
  });
});

test('the guide marks the section asked for', async ({ page }) => {
  await page.goto('/en/guide/');
  for (const id of ['tidy', 'update', 'account']) {
    await page.locator(`#toc a[href="#${id}"]`).click();
    await expect(page.locator('#toc [aria-current]')).toHaveAttribute('href', `#${id}`);
  }
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });
  test('dead controls are hidden and every page is still reachable', async ({ page }) => {
    await page.goto('/en/');
    await expect(page.locator('#menu-button')).toBeHidden();
    await expect(page.locator('#mode')).toBeHidden();
    await expect(page.locator('.whole')).toHaveCSS('opacity', '1');
    for (const target of pages.slice(1)) await expect(page.locator(`footer a[href="/en/${target}"]`)).toBeVisible();
  });
});
