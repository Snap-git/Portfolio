import { test, expect, type Page } from '@playwright/test';
import { createNeutralEnvironment } from './helpers/neutralEnvironment';

async function collectOverflowDiagnostics(page: Page) {
  return page.evaluate(() => {
    const selectorFor = (element: Element) => {
      const parts: string[] = [];
      let current: Element | null = element;
      while (current && parts.length < 7) {
        let part = current.tagName.toLowerCase();
        if (current.id) part += `#${current.id}`;
        else if (typeof current.className === 'string' && current.className.trim()) {
          part += `.${current.className.trim().split(/\s+/).slice(0, 3).join('.')}`;
        }
        parts.unshift(part);
        current = current.parentElement;
      }
      return parts.join(' > ');
    };

    const elements = [document.documentElement, document.body, ...document.querySelectorAll('body *')].map((element) => {
      const rect = element.getBoundingClientRect();
      const style = getComputedStyle(element);
      return {
        selector: selectorFor(element),
        tag: element.tagName,
        left: rect.left,
        right: rect.right,
        width: rect.width,
        scrollWidth: element.scrollWidth,
        clientWidth: element.clientWidth,
        computedWidth: style.width,
        minWidth: style.minWidth,
        maxWidth: style.maxWidth,
        position: style.position,
        transform: style.transform,
      };
    });

    return {
      viewport: document.documentElement.clientWidth,
      document: document.documentElement.scrollWidth,
      offenders: elements.filter((element) =>
        element.left < -1 ||
        element.right > document.documentElement.clientWidth + 1 ||
        element.scrollWidth > element.clientWidth + 1,
      ),
    };
  });
}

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
    await page.evaluate(() => document.fonts.ready);
    const heading = page.locator('h1').first();
    await expect(heading).toBeAttached();
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await expect(heading).toBeVisible({ timeout: 15_000 });

    for (const width of [320, 390, 430, 768, 1024, 1279, 1440]) {
      await page.setViewportSize({ width, height: width >= 768 ? 900 : 844 });
      try {
        await expect.poll(async () => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1), {
          message: `${project.path} has document overflow at ${width}px`,
        }).toBe(true);
      } catch (error) {
        const diagnostics = await collectOverflowDiagnostics(page);
        await test.info().attach(`overflow-${project.path.split('/').pop()}-${width}px`, {
          body: JSON.stringify(diagnostics, null, 2),
          contentType: 'application/json',
        });
        throw new Error(`${error instanceof Error ? error.message : String(error)}\nOverflow diagnostics: ${JSON.stringify(diagnostics)}`);
      }

      const headingBounds = await heading.evaluate((element) => {
        const bounds = element.getBoundingClientRect();
        const style = getComputedStyle(element);
        const parent = element.parentElement;
        return {
          left: bounds.left,
          right: bounds.right,
          scrollWidth: element.scrollWidth,
          clientWidth: element.clientWidth,
          font: style.font,
          fontFamily: style.fontFamily,
          fontWeight: style.fontWeight,
          fontSize: style.fontSize,
          letterSpacing: style.letterSpacing,
          textTransform: style.textTransform,
          whiteSpace: style.whiteSpace,
          parentClass: parent?.className,
          parentWidth: parent ? getComputedStyle(parent).width : null,
          parentRect: parent?.getBoundingClientRect().toJSON(),
          fontsStatus: document.fonts.status,
        };
      });
      expect(headingBounds.left, `${project.path} heading starts outside the viewport at ${width}px`).toBeGreaterThanOrEqual(-1);
      expect(headingBounds.right, `${project.path} heading ends outside the viewport at ${width}px`).toBeLessThanOrEqual(width + 1);
      expect(headingBounds.scrollWidth, `${project.path} heading text overflows its box at ${width}px: ${JSON.stringify(headingBounds)}`).toBeLessThanOrEqual(headingBounds.clientWidth + 1);

      if (width === 390 || width === 1440) {
        await page.screenshot({ path: `test-results/${project.path.split('/').pop()}-${width}-${test.info().project.name}.png`, animations: 'disabled' });
      }
    }
  });
}

test('unknown routes provide a keyboard-accessible route back to the portfolio', async ({ page }) => {
  await page.goto('/this-page-does-not-exist', { waitUntil: 'domcontentloaded' });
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
  await page.screenshot({ path: 'test-results/siraj-hero-review-390.png', animations: 'disabled' });
  await page.evaluate(() => document.getElementById('ideation')?.scrollIntoView({ block: 'center', behavior: 'instant' }));
  const firstNote = page.locator('button[aria-label="Show design note: Too thin maybe?"]');
  await expect(firstNote).toHaveCount(1);
  await expect(firstNote).toBeVisible();
  await firstNote.focus();
  await expect(firstNote).toBeFocused();
  await expect(firstNote).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByText('Too thin maybe?', { exact: true })).toBeVisible();
});
