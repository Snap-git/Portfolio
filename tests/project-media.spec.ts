import { test, expect } from '@playwright/test';

test('homepage avatar stays available at mobile and desktop widths', async ({ page }) => {
  const environmentRequests: string[] = [];
  page.on('request', (request) => {
    if (request.url().includes('potsdamer_platz_1k.hdr')) environmentRequests.push(request.url());
  });

  for (const [viewportWidth, viewportHeight] of [[320, 844], [390, 844], [430, 844], [1440, 900]]) {
    await page.setViewportSize({ width: viewportWidth, height: viewportHeight });
    await page.goto('/');
    await expect(page.locator('canvas')).toBeVisible();
    await expect(page.getByRole('heading', { name: 'PRATHAM', exact: true })).toBeVisible();

    if (viewportWidth === 390 || viewportWidth === 1440) {
      await page.waitForTimeout(3000);
      await expect.poll(() => page.locator('canvas').evaluate((canvas: HTMLCanvasElement) => canvas.getContext('webgl2')?.isContextLost())).toBe(false);
      await page.screenshot({ path: `test-results/homepage-avatar-${viewportWidth}-${test.info().project.name}.png` });
    }
  }

  expect(environmentRequests).toEqual([]);
});

test('homepage avatar remains mounted across refreshes and repeated visits', async ({ page }) => {
  for (let visit = 0; visit < 2; visit += 1) {
    await page.goto('/');
    await expect(page.locator('canvas')).toHaveCount(1);
    await page.waitForTimeout(1800);
    await expect(page.locator('canvas')).toHaveCount(1);
    await expect(page.locator('canvas')).toBeVisible();
    await expect.poll(() => page.locator('canvas').evaluate((canvas: HTMLCanvasElement) => canvas.getContext('webgl2')?.isContextLost())).toBe(false);
    if (visit === 0) await page.reload();
  }
});

test('Kuromi inspiration image uses its full mobile composition', async ({ page }) => {
  for (const [width, height] of [[320, 844], [390, 844], [430, 844], [1440, 900]]) {
    await page.setViewportSize({ width, height });
    await page.goto('/project/kuromi');

    const image = page.locator('#inspiration img[alt="Moodboard"]');
    const objectFit = await image.evaluate((element) => getComputedStyle(element).objectFit);
    expect(objectFit).toBe(width < 768 ? 'contain' : 'cover');

    if (width === 390) {
      await page.locator('#inspiration').screenshot({ path: `test-results/kuromi-inspiration-${test.info().project.name}.png` });
    }
  }
});

test('G400 hero stacks description and render on mobile and keeps desktop composition', async ({ page }) => {
  for (const [width, height] of [[320, 844], [390, 844], [430, 844], [1440, 900]]) {
    await page.setViewportSize({ width, height });
    await page.goto('/project/disco');

    const hero = page.locator('#hero');
    const description = hero.getByTestId('g400-description');
    const imageArea = hero.getByTestId('g400-image-area');
    const image = imageArea.locator('img[alt="G-400 Hero UI"]');
    await expect(image).toBeVisible();
    await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBe(2560);
    await page.waitForTimeout(2100); // let the hero's scale-in settle before measuring its final bounds

    const layout = await image.evaluate((element) => {
      const section = element.closest('section')!;
      const area = element.closest('[data-testid="g400-image-area"]')!;
      const imageRect = element.getBoundingClientRect();
      const sectionRect = section.getBoundingClientRect();
      const areaRect = area.getBoundingClientRect();
      const description = section.querySelector('[data-testid="g400-description"]')!;
      const descriptionRect = description.getBoundingClientRect();
      return {
        imageRight: imageRect.right,
        sectionRight: sectionRect.right,
        scale: getComputedStyle(element).scale,
        objectFit: getComputedStyle(element).objectFit,
        areaTop: areaRect.top,
        areaBottom: areaRect.bottom,
        imageTop: imageRect.top,
        imageBottom: imageRect.bottom,
        areaOverflowX: getComputedStyle(area).overflowX,
        sectionOverflowX: getComputedStyle(section).overflowX,
        descriptionBottom: descriptionRect.bottom,
      };
    });

    if (width < 768) {
      expect(layout.imageRight, `G400 image clipped at ${width}px`).toBeLessThanOrEqual(layout.sectionRight + 1);
      expect(layout.descriptionBottom, `G400 description overlaps render at ${width}px`).toBeLessThanOrEqual(layout.areaTop);
      expect(layout.areaBottom).toBeGreaterThan(layout.areaTop);
      expect(layout.imageTop).toBeGreaterThanOrEqual(layout.areaTop - 1);
      expect(layout.imageBottom).toBeLessThanOrEqual(layout.areaBottom + 1);
      expect(layout.areaOverflowX).toBe('visible');
      expect(layout.sectionOverflowX).toBe('visible');
      expect(layout.objectFit).toBe('contain');
    } else {
      expect(layout.scale).toBe('1');
    }

    await expect(hero.getByText('Fig. 01 / Hero')).toBeVisible();

    if (width === 320 || width === 390 || width === 430 || width === 1440) {
      await page.waitForTimeout(1000);
      await hero.screenshot({ path: `test-results/g400-hero-${width}-${test.info().project.name}.png` });
    }
  }
});
