import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test, expect } from '@playwright/test';

const conversionReport = JSON.parse(readFileSync(join(process.cwd(), 'asset-optimization-report.json'), 'utf8')) as {
  converted: Array<{ output: string; width: number; height: number; variants?: Array<{ output: string; width: number; height: number }> }>;
};

test('every converted local WebP returns and decodes at its original dimensions', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  const images = conversionReport.converted.flatMap(({ output, width, height, variants = [] }) => [
    { output, width, height },
    ...variants,
  ]);
  const results = await page.evaluate(async (assets) => Promise.all(assets.map(async ({ output, width, height }) => {
    const image = new Image();
    image.src = output;
    try {
      await image.decode();
      return { output, loaded: true, width: image.naturalWidth, height: image.naturalHeight, expectedWidth: width, expectedHeight: height };
    } catch {
      return { output, loaded: false, width: image.naturalWidth, height: image.naturalHeight, expectedWidth: width, expectedHeight: height };
    }
  })), images);

  expect(results.filter((result) => !result.loaded), 'converted images that failed to decode').toEqual([]);
  for (const result of results) {
    expect(result.width, `${result.output} width changed`).toBe(result.expectedWidth);
    expect(result.height, `${result.output} height changed`).toBe(result.expectedHeight);
  }
});

test('rendered first-party images decode on every project route', async ({ page }) => {
  const routes = [
    '/',
    '/project/disco',
    '/project/olfa',
    '/project/siraj',
    '/project/kuromi',
    '/project/competition',
    '/football',
    '/guitar',
  ];

  for (const route of routes) {
    await page.goto(route, { waitUntil: 'domcontentloaded' });
    const sources = await page.locator('img[src^="/images/"]').evaluateAll((images) =>
      [...new Set(images.map((image) => (image as HTMLImageElement).src))],
    );
    const failures = await page.evaluate(async (imageSources) => Promise.all(imageSources.map(async (src) => {
      const image = new Image();
      image.src = src;
      try {
        await image.decode();
        return null;
      } catch {
        return src;
      }
    })), sources);

    expect(failures.filter(Boolean), `${route} has a broken local image`).toEqual([]);
  }
});
