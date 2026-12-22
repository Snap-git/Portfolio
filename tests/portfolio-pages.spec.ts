import { test, expect } from '@playwright/test';
import { createNeutralEnvironment } from './helpers/neutralEnvironment';

const portfolioPages = [
  { path: '/project/disco' },
  { path: '/project/olfa' },
  { path: '/project/siraj' },
  { path: '/project/kuromi' },
  { path: '/project/competition' },
  { path: '/football' },
  { path: '/guitar' },
];

for (const project of portfolioPages) {
  test(`${project.path} stays within responsive viewport bounds`, async ({ page }) => {
    await page.route('**/potsdamer_platz_1k.hdr', (route) =>
      route.fulfill({ status: 200, contentType: 'application/octet-stream', body: createNeutralEnvironment() }),
    );
    await page.goto(project.path, { waitUntil: 'domcontentloaded' });
    const heading = page.locator('h1').first();
    await expect(heading).toBeAttached();
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(900);
    await expect(heading).toBeVisible({ timeout: 15_000 });

    for (const width of [320, 390, 430, 768, 1024, 1440]) {
      await page.setViewportSize({ width, height: width >= 768 ? 900 : 844 });
      await expect.poll(async () => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1), {
        message: `${project.path} has document overflow at ${width}px`,
      }).toBe(true);

      const headingBounds = await heading.evaluate((element) => {
        const bounds = element.getBoundingClientRect();
        return { left: bounds.left, right: bounds.right, scrollWidth: element.scrollWidth, clientWidth: element.clientWidth };
      });
      expect(headingBounds.left, `${project.path} heading starts outside the viewport at ${width}px`).toBeGreaterThanOrEqual(-1);
      expect(headingBounds.right, `${project.path} heading ends outside the viewport at ${width}px`).toBeLessThanOrEqual(width + 1);
      expect(headingBounds.scrollWidth, `${project.path} heading text overflows its box at ${width}px`).toBeLessThanOrEqual(headingBounds.clientWidth + 1);

      if (width === 390 || width === 1440) {
        await page.screenshot({ path: `test-results/${project.path.split('/').pop()}-${width}-${test.info().project.name}.png`, animations: 'disabled' });
      }
    }
  });
}

test('unknown routes provide a keyboard-accessible route back to the portfolio', async ({ page }) => {
  await page.goto('/this-page-does-not-exist');
  await expect(page.getByRole('heading', { name: '404' })).toBeVisible();
  const homeLink = page.getByRole('link', { name: 'Return to the portfolio' });
  await homeLink.focus();
  await expect(homeLink).toBeFocused();
  await homeLink.press('Enter');
  await expect(page).toHaveURL('/');
  await expect(page.getByRole('heading', { name: 'PRATHAM', exact: true })).toBeVisible();
});

test('photo galleries open from the keyboard and close with Escape', async ({ page }) => {
  for (const route of ['/football', '/guitar']) {
    await page.goto(route, { waitUntil: 'domcontentloaded' });
    const firstPhoto = page.getByRole('button', { name: route === '/football' ? 'Open football image 1' : /Open guitar image/ }).first();
    await expect(firstPhoto).toBeVisible();
    await firstPhoto.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByRole('dialog', { name: route === '/football' ? 'Football image viewer' : 'Guitar image viewer' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
  }
});

test('SIRAJ ideation notes are available to keyboard users without changing the sketch interaction', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.route('https://my.spline.design/**', (route) => route.abort());
  await page.route('**/potsdamer_platz_1k.hdr', (route) =>
    route.fulfill({ status: 200, contentType: 'application/octet-stream', body: createNeutralEnvironment() }),
  );
  await page.goto('/project/siraj', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('#hero h1')).toBeVisible({ timeout: 15_000 });
  await page.waitForTimeout(500);
  await page.screenshot({ path: 'test-results/siraj-hero-review-390.png', animations: 'disabled' });
  await page.evaluate(() => document.getElementById('ideation')?.scrollIntoView({ block: 'center', behavior: 'instant' }));
  await page.waitForTimeout(600);
  const firstNote = page.locator('button[aria-label="Show design note: Too thin maybe?"]');
  await expect(firstNote).toHaveCount(1);
  await firstNote.focus();
  await expect(firstNote).toBeFocused();
  await expect(firstNote).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText('Too thin maybe?', { exact: true })).toBeVisible();
});
