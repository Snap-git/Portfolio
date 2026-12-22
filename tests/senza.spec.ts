import { expect, test } from '@playwright/test';
import { manifest, source } from '../src/pages/senza/manifest';

test('SENZA chapters and media fit the viewport', async ({page}, info) => {
  test.setTimeout(120000);
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => {
    if (m.type() === 'error' && !m.location().url.startsWith('https://')) errors.push(m.text());
  });
  page.on('response', res => {
    if (res.url().includes('/senza/') && res.status() >= 400) errors.push(res.url());
  });
  await page.goto('/project/senza', {waitUntil: 'domcontentloaded'});
  const chapters = page.locator('.sz main section');
  await expect(chapters).toHaveCount(9);
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('.sz-screen img')).toHaveCount(7);
  await expect(page.locator('.sz-sketches img')).toHaveCount(3);
  await expect(page.locator('.sz main video[controls]')).toHaveCount(1);
  await expect(page.locator('.sz [src*="physical.webp"]')).toHaveCount(0);
  await page.locator('.sz main img').evaluateAll(async nodes => {
    await Promise.all(nodes.map(node => {
      const img = node as HTMLImageElement;
      img.loading = 'eager';
      return img.decode();
    }));
  });
  await expect(page.locator('.sz-hero > div').first()).toHaveCSS('opacity','1');
  const mobile = info.project.name.includes('mobile');
  for (const width of mobile ? [320,375,390,430] : [1440,1280,1024,768,390,360]) {
    await page.setViewportSize({ width, height: width < 600 ? 810 : 900 });
    const overflow = await page.locator('.sz main, .sz nav, .sz main *').evaluateAll(nodes =>
      nodes.filter(el => {
        const rect = el.getBoundingClientRect();
        return rect.right > innerWidth + 1 || rect.left < -1 || el.scrollWidth > el.clientWidth + 2 && el.clientWidth > 0;
      }).map(el => el.tagName + ':' + el.textContent?.slice(0,30)));
    expect.soft(overflow, String(width)).toEqual([]);
    if (width === 1440 || width === 390) {
      await page.screenshot({path: info.outputPath(width + '-hero.png'), scale:'css', animations:'disabled'});
      for (let i = 0; i < 9; i++) {
        await chapters.nth(i).screenshot({ path: info.outputPath(width + '-' + (i+1) + '.png'), scale:'css', animations:'disabled' });
      }
      await page.evaluate(() => window.scrollTo({ top:0, behavior:'instant' }));
    }
  }
  const seen = new Set<string>();
  for (const figure of await page.locator('.sz figure').all()) {
    const frame = figure.locator('[data-media]');
    if (!await frame.count()) continue;
    const next = figure.getByRole('button',{name:'Next view'});
    do {
      const id = await frame.getAttribute('data-media') as keyof typeof manifest;
      if (seen.has(id)) break;
      seen.add(id);
      await expect(frame).toBeVisible();
      await expect(frame).toHaveAttribute('src', source(id));
      await frame.evaluate((img: HTMLImageElement) => { img.loading = 'eager'; return img.decode(); });
      if (!await next.count()) break;
      await next.press('Enter');
    } while (true);
  }
  expect([...seen].sort()).toEqual(Object.keys(manifest).sort());
  expect(errors).toEqual([]);
});

test('flagship, keyboard gallery, portfolio and next project', async ({page}) => {
  test.setTimeout(60000);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  const row = page.locator('#projects a').first();
  await row.hover();
  await expect(row).toHaveAttribute('href','/project/senza');
  await expect(row.locator('img')).toHaveAttribute('src', source('hero'));
  await row.click();
  await expect(page.locator('.sz h1')).toHaveText('SENZA');
  const first = page.locator('.sz figure').filter({has:page.locator('.sz-controls')}).first();
  await first.getByRole('button',{name:'Next view'}).press('Enter');
  await expect(first.locator('[data-media]')).toHaveAttribute('data-media','zoom');
  await first.getByRole('button',{name:'Previous view'}).press('Space');
  await expect(first.locator('[data-media]')).toHaveAttribute('data-media','selection');
  const menu = page.getByRole('button',{name:'Project sections'});
  if (await menu.isVisible()) await menu.click();
  await page.locator('.sz nav a').last().click();
  await expect(page).toHaveURL(/#chapter-8$/);
  await page.locator('.sz nav a').first().click();
  await expect(row).toBeVisible();
  await row.click();
  await page.getByRole('link',{name:/Next Project.*G-400/i}).click();
  await expect(page).toHaveURL(/project\/disco$/);
});
