import { test, expect } from '@playwright/test';

test('homepage navigation and hero render on desktop', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'smooth');
  await expect(page).toHaveTitle(/Pratham Chopra/);
  await expect(page.getByRole('heading', { name: 'PRATHAM', exact: true })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'CHOPRA', exact: true })).toBeVisible();
  await expect(page.getByText('Designing beyond the screen.')).toBeVisible();
  await expect(page.getByText(/product design, digital experiences, interaction and emerging technologies/i)).toBeVisible();
  await expect(page.getByText(/human-centred thinking to connect physical products/i)).toBeVisible();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to content' })).toBeFocused();
  await expect(page.getByRole('button', { name: 'About' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Work' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Contact' })).toBeVisible();
  await expect(page.getByRole('button', { name: 'Open navigation menu' })).toBeHidden();

  await page.getByRole('button', { name: 'Work' }).click();
  await expect(page.locator('#projects')).toBeInViewport();
});

for (const width of [390, 1440]) {
  test(`Work section lists SENZA first with existing projects in the requested order at ${width}px`, async ({ page }) => {
    // Keep continuous WebGL rendering out of this content check on CI.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const expectedProjects = [
      { title: 'SENZA', href: '/project/senza' },
      { title: 'G-400', href: '/project/disco' },
      { title: 'OLFA LABS', href: '/project/olfa' },
      { title: 'SIRAJ', href: '/project/siraj' },
      { title: '8BITDO X KUROMI', href: '/project/kuromi' },
    ];

    await page.setViewportSize({ width, height: 900 });
    await page.goto('/', { waitUntil: 'domcontentloaded' });
    await expect(page.getByRole('heading', { name: 'PRATHAM', exact: true })).toBeVisible();

    const projects = await page.locator('#projects h3').evaluateAll((headings) =>
      headings.map((heading) => ({
        title: heading.textContent?.trim(),
        href: heading.closest('a')?.getAttribute('href') ?? null,
      })),
    );

    expect(projects, `project order or links at ${width}px`).toEqual(expectedProjects);
    await expect(page.locator('#projects')).toContainText('Speculative Design');
    await expect(page.locator('#projects')).toContainText('Flagship project · Multidisciplinary');
    await expect(page.getByRole('list', { name: 'SENZA disciplines' })).toContainText('Product Design');
    await expect(page.getByRole('list', { name: 'SENZA disciplines' })).toContainText('Spatial & Interaction');
    await expect(page.getByRole('list', { name: 'SENZA disciplines' })).toContainText('Creative Technology');
    await expect(page.locator('#projects')).toContainText('TouchDesigner implementation');
    await expect(page.locator('#projects')).toContainText('consultant analysis workflows');
    await expect(page.locator('.challenges').getByRole('link', { name: 'Explore Project', exact: true })).toHaveAttribute('href', '/project/competition');
    await expect(page.locator('#projects a').first().locator('span').first()).toHaveText('01');

    // These reference images are for local design review, not snapshot assertions.
    const capture = process.env.CAPTURE_PORTFOLIO === '1';
    if (capture) {
      await page.evaluate(() => document.fonts.ready);
      await page.screenshot({ path: `test-results/homepage-${width}-${test.info().project.name}.png`, animations: 'disabled' });
    }
    const work = page.locator('#projects');
    await work.evaluate(section => section.scrollIntoView({ block: 'start', behavior: 'instant' }));
    await expect(work).toBeInViewport();
    if (capture) {
      await work.evaluate(async (section) => {
        const images = [...section.querySelectorAll('img')];
        images.forEach((image) => { image.loading = 'eager'; });
        await Promise.all(images.map((image) => image.decode().catch(() => undefined)));
      });
      await work.screenshot({ path: `test-results/home-work-${width}-${test.info().project.name}.png`, animations: 'disabled' });
    }
  });
}

test('project rows show their own cursor-following blurred preview without blocking navigation', async ({ page }) => {
  test.skip(test.info().project.name.includes('mobile'), 'The cursor-follow preview is intentionally desktop-only.');
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await page.addStyleTag({ content: 'html { scroll-behavior: auto !important; }' });
  await page.mouse.move(1, 1);
  const projects = page.locator('#projects');

  const preview = page.getByTestId('project-hover-preview');
  await expect(preview).toHaveCSS('pointer-events', 'none');
  const avatarStage = page.locator('.avatar-stage');
  await expect(avatarStage).toHaveCount(1);

  const previews = [
    { title: /G-400/, id: 'disco', src: '/images/g400/renders/render_1.webp' },
    { title: /OLFA LABS/, id: 'olfa', src: 'https://i.postimg.cc/4xykDQYM/IMG-20260405-WA0026-jpg.jpg' },
    { title: /SIRAJ/, id: 'siraj', src: '/images/siraj/lights_on.webp' },
    { title: /8BITDO X KUROMI/, id: 'kuromi', src: 'https://i.postimg.cc/Xq79CDGJ/edit-15.jpg' },
  ];

  for (const project of previews) {
    const projectLink = projects.getByRole('link', { name: project.title });
    await page.mouse.move(1, 1);
    await projectLink.evaluate((element) => element.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await page.evaluate(() => new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve()))));
    await projectLink.hover();
    await expect(avatarStage).not.toHaveAttribute('data-preview', 'true');
    const image = page.locator(`[data-testid="project-hover-preview-image"][data-project-preview="${project.id}"]`);
    await expect(image).toHaveAttribute('src', project.src);
    await expect(image).toBeVisible();
    const filter = await image.evaluate((element) => getComputedStyle(element).filter);
    const objectFit = await image.evaluate((element) => getComputedStyle(element).objectFit);
    expect(filter).toContain('grayscale(1)');
    expect(filter).toContain('blur(8px)');
    expect(objectFit, `${project.id} preview should preserve its source proportions`).toBe(project.id === 'olfa' ? 'contain' : 'cover');
    if (project.src.startsWith('/')) {
      await expect.poll(() => image.evaluate((element: HTMLImageElement) => element.naturalWidth)).toBeGreaterThan(0);
    }
    if (project.id === 'disco') {
      await page.mouse.wheel(0, 120);
      await expect(image).toHaveCount(0);
    }
  }

  await projects.getByRole('link', { name: /G-400/ }).click();
  await expect(page).toHaveURL('/project/disco');
});

test('mobile menu supports keyboard use, Escape, and in-page navigation', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  const trigger = page.getByRole('button', { name: 'Open navigation menu' });
  await expect(trigger).toBeVisible();
  await trigger.focus();
  await page.keyboard.press('Enter');

  const aboutLink = page.getByRole('link', { name: /About/ });
  await expect(aboutLink).toBeVisible();
  await expect(aboutLink).toBeFocused();
  await page.evaluate(() => document.fonts.ready);
  await expect.poll(() => page.locator('#mobile-navigation').evaluate((menu) =>
    menu.getAnimations({ subtree: true }).every((animation) => animation.playState === 'finished'),
  )).toBe(true);
  await page.screenshot({ path: `test-results/mobile-menu-${test.info().project.name}.png`, fullPage: false, animations: 'disabled' });
  await expect(page.getByRole('button', { name: 'Close navigation menu' })).toHaveAttribute('aria-expanded', 'true');

  const closeButton = page.getByRole('button', { name: 'Close navigation menu' });
  await page.keyboard.press('Shift+Tab');
  await expect(closeButton).toBeFocused();
  await page.keyboard.press('Shift+Tab');
  await expect(page.getByRole('link', { name: /Contact/ })).toBeFocused();

  await page.keyboard.press('Escape');
  await expect(page.getByRole('button', { name: 'Open navigation menu' })).toBeFocused();
  await expect(aboutLink).toBeHidden();

  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await page.getByRole('link', { name: /Work/ }).click();
  await expect(page.locator('#projects')).toBeInViewport();
  await expect(page.getByRole('button', { name: 'Open navigation menu' })).toHaveAttribute('aria-expanded', 'false');
});

test('homepage has no horizontal overflow at the requested widths', async ({ page }) => {
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  for (const [width, height] of [[320, 740], [390, 844], [430, 844], [768, 1024], [1024, 768], [1440, 900]]) {
    await page.setViewportSize({ width, height });
    await expect(page.getByRole('heading', { name: 'PRATHAM', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'CHOPRA', exact: true })).toBeVisible();

    const dimensions = await page.evaluate(() => {
      const heroHeadings = [...document.querySelectorAll('section:first-of-type h1')];
      const titleHeadings = [...document.querySelectorAll('#projects h3')];
      return {
        viewportWidth: document.documentElement.clientWidth,
        documentWidth: document.documentElement.scrollWidth,
        heroRight: Math.max(...heroHeadings.map((heading) => heading.getBoundingClientRect().right)),
        projectTitleRight: Math.max(...titleHeadings.map((heading) => heading.getBoundingClientRect().right)),
        projectTitleOverflow: titleHeadings.some((heading) => heading.scrollWidth > heading.clientWidth + 1),
      };
    });

    expect(dimensions.documentWidth, `document overflow at ${width}px`).toBeLessThanOrEqual(dimensions.viewportWidth + 1);
    expect(dimensions.heroRight, `hero heading overflow at ${width}px`).toBeLessThanOrEqual(width + 1);
    expect(dimensions.projectTitleRight, `project title bounds overflow at ${width}px`).toBeLessThanOrEqual(width + 1);
    expect(dimensions.projectTitleOverflow, `project title overflow at ${width}px`).toBe(false);
  }
});

test('mobile menu remains usable with reduced motion enabled', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/', { waitUntil: 'domcontentloaded' });

  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
  await page.getByRole('button', { name: 'Open navigation menu' }).click();
  await expect(page.getByRole('link', { name: /Contact/ })).toBeVisible();
  await page.getByRole('button', { name: 'Close navigation menu' }).click();
  await expect(page.getByRole('button', { name: 'Open navigation menu' })).toHaveAttribute('aria-expanded', 'false');
});
