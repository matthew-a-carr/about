import { expect, test } from '@playwright/test';
import { gotoHome, sections } from './_utils';

test('home page renders without console errors', async ({ page }, testInfo) => {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  const notFoundUrls: string[] = [];
  const baseUrl = new URL(
    testInfo.project.use.baseURL ?? 'http://127.0.0.1:3000',
  ).origin;

  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      consoleErrors.push(msg.text());
    }
  });

  page.on('pageerror', (error) => {
    pageErrors.push(error.message);
  });

  page.on('response', (response) => {
    if (response.status() === 404 && response.url().startsWith(baseUrl)) {
      notFoundUrls.push(response.url());
    }
  });

  await gotoHome(page);

  expect(pageErrors).toEqual([]);
  expect(notFoundUrls).toEqual([]);
  expect(consoleErrors).toEqual([]);
});

test('external links open in a new tab', async ({ page }) => {
  await gotoHome(page);

  await expect(
    page.locator('a[href="https://github.com/matthew-a-carr"]').first(),
  ).toHaveAttribute('target', '_blank');
  await expect(
    page
      .locator('a[href="https://www.linkedin.com/in/matthew-carr-17012284"]')
      .first(),
  ).toHaveAttribute('target', '_blank');
  await expect(
    page.locator('a[href="https://benifex.com"]').first(),
  ).toHaveAttribute('target', '_blank');
});

test('every external link carries rel="noopener noreferrer"', async ({
  page,
}) => {
  await gotoHome(page);

  const externalAnchors = page.locator('a[target="_blank"]');
  const count = await externalAnchors.count();
  expect(count).toBeGreaterThan(0);

  for (let i = 0; i < count; i++) {
    const rel = (await externalAnchors.nth(i).getAttribute('rel')) ?? '';
    expect(rel, `anchor index ${i} missing rel`).toContain('noopener');
    expect(rel, `anchor index ${i} missing rel`).toContain('noreferrer');
  }
});

test('page title and meta description match the brand', async ({ page }) => {
  await gotoHome(page);

  await expect(page).toHaveTitle('Matthew Carr — Staff Backend Engineer');
  const description = await page
    .locator('meta[name="description"]')
    .getAttribute('content');
  expect(description).toBe(
    'Matthew Carr is a Staff Backend Engineer who puts good engineering principles into agentic systems — currently travelling full-time for a year and taking life in the slow lane.',
  );
});

test('every section shows its heading', async ({ page }) => {
  await gotoHome(page);

  for (const { id, heading } of sections) {
    await expect(
      page.locator(`#${id}`).getByRole('heading', { name: heading }),
    ).toBeVisible();
  }
});

test('avatar loads successfully', async ({ page }) => {
  await gotoHome(page);

  const avatar = page.getByRole('img', { name: 'Matthew Carr' });
  await expect
    .poll(() =>
      avatar.evaluate((node) => (node as HTMLImageElement).naturalWidth),
    )
    .toBeGreaterThan(0);
});

test('search engines are told not to index, and can read that', async ({
  page,
  request,
}) => {
  const response = await page.goto('/');
  expect(response?.headers()['x-robots-tag']).toBe('noindex, nofollow');
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    'content',
    'noindex, nofollow',
  );

  // Blocking crawlers here would hide the noindex from them.
  const robots = await request.get('/robots.txt');
  expect(await robots.text()).not.toMatch(/^Disallow:\s*\//m);
});

test('content does not overflow a phone screen', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await gotoHome(page);

  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  );
  expect(overflow).toBeLessThanOrEqual(0);
});
