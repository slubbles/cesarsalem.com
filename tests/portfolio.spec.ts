import AxeBuilder from '@axe-core/playwright';
import { expect, test, type BrowserContext, type Page } from '@playwright/test';
import { projects } from '../lib/projects';
import { site } from '../lib/site';

const BASE = process.env.BASE_URL || 'http://localhost:3000';

const staticRoutes = ['/', '/about/', '/now/', '/work/', '/stack/', '/contact/'];
const allRoutes = [...staticRoutes, ...projects.map((project) => `/work/${project.slug}/`)];

function trackErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(`console: ${message.text()}`);
  });
  page.on('pageerror', (error) => errors.push(`pageerror: ${error.message}`));
  return errors;
}

async function waitForFonts(page: Page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
  });
}

test.describe('visual fidelity to the Polar docs shell', () => {
  test('home layout metrics match the reference at 1920x1080', async ({ page }) => {
    const errors = trackErrors(page);
    await page.goto('/', { waitUntil: 'networkidle' });
    await waitForFonts(page);

    const metrics = await page.evaluate(() => {
      const rect = (selector: string) => {
        const element = document.querySelector(selector);
        if (!element) return null;
        const box = element.getBoundingClientRect();
        const style = getComputedStyle(element);
        return {
          x: box.x,
          y: box.y,
          width: box.width,
          height: box.height,
          color: style.color,
          backgroundColor: style.backgroundColor,
          borderRadius: style.borderRadius,
          border: style.border,
          borderLeft: style.borderLeft,
          fontFamily: style.fontFamily,
          fontSize: style.fontSize,
          fontWeight: style.fontWeight,
          padding: style.padding,
        };
      };
      const cards = Array.from(document.querySelectorAll('.home-pillars .card')).map((card) => {
        const box = card.getBoundingClientRect();
        const style = getComputedStyle(card);
        return {
          x: box.x,
          y: box.y,
          width: box.width,
          height: box.height,
          backgroundColor: style.backgroundColor,
          borderRadius: style.borderRadius,
          border: style.border,
        };
      });
      return {
        sidebar: rect('.sidebar'),
        logo: rect('.logo-photo'),
        search: rect('.side-search'),
        activeSide: rect('.side-link.is-active'),
        tabs: rect('.docs-tabs'),
        activeTab: rect('.docs-tab.is-active'),
        main: rect('.docs-main'),
        content: rect('.docs-content'),
        tocCol: rect('.toc-col'),
        toc: rect('.toc'),
        eyebrow: rect('.eyebrow'),
        h1: rect('h1'),
        sub: rect('.page-sub'),
        cards,
        ask: rect('.ask-bar'),
        bodyBg: getComputedStyle(document.body).backgroundColor,
        theme: document.documentElement.dataset.theme,
        fonts: Array.from(document.fonts)
          .filter((font) => font.status === 'loaded')
          .map((font) => font.family),
        overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      };
    });

    // Polar dark reference geometry at 1920x1080.
    expect(metrics.theme).toBe('dark');
    expect(metrics.bodyBg).toBe('rgb(9, 9, 9)');
    expect(metrics.sidebar).toMatchObject({ x: 0, y: 0, width: 304, height: 1080 });
    expect(metrics.logo).toMatchObject({ x: 28, y: 24, width: 32, height: 32, borderRadius: '50%' });
    expect(metrics.search).toMatchObject({
      x: 28,
      y: 76,
      width: 201,
      height: 36,
      backgroundColor: 'rgb(17, 17, 17)',
      borderRadius: '12px',
    });
    expect(metrics.activeSide).toMatchObject({
      x: 32,
      y: 174,
      width: 255,
      height: 32,
      color: 'rgb(255, 255, 255)',
      borderLeft: '1px solid rgb(255, 255, 255)',
    });
    expect(metrics.tabs).toMatchObject({ x: 304, y: 0, width: 1616, height: 47 });
    expect(metrics.activeTab).toMatchObject({ x: 352, height: 47, color: 'rgb(255, 255, 255)' });
    expect(metrics.main).toMatchObject({ x: 304, y: 0, width: 1616 });
    expect(metrics.content).toMatchObject({ x: 572, y: 88, width: 768 });
    expect(metrics.tocCol).toMatchObject({ x: 1576, width: 304 });
    expect(metrics.toc).toMatchObject({ x: 1616, y: 96, width: 264 });
    expect(metrics.eyebrow).toMatchObject({ x: 572, y: 92, color: 'rgb(255, 255, 255)', fontSize: '14px' });
    expect(metrics.h1).toMatchObject({
      x: 572,
      y: 120,
      fontSize: '36px',
      fontWeight: '550',
      color: 'rgb(255, 255, 255)',
    });
    expect(metrics.h1?.fontFamily).toContain('Inter');
    expect(metrics.sub).toMatchObject({
      x: 572,
      y: 168,
      fontSize: '18px',
      color: 'rgb(133, 133, 133)',
    });
    expect(metrics.cards).toHaveLength(4);
    const expectedPositions = [
      [572, 340],
      [964, 340],
      [572, 538],
      [964, 538],
    ];
    metrics.cards.forEach((card, index) => {
      expect(card.x).toBeCloseTo(expectedPositions[index][0], 0);
      expect(card.y).toBeCloseTo(expectedPositions[index][1], 0);
      expect(card.width).toBeCloseTo(376, 0);
      expect(card.height).toBeCloseTo(182, 0);
      expect(card.backgroundColor).toBe('rgb(17, 17, 17)');
      expect(card.borderRadius).toBe('16px');
      expect(card.border).toBe('1px solid rgb(24, 24, 24)');
    });
    expect(metrics.ask).toMatchObject({
      x: 572,
      y: 992,
      width: 768,
      height: 70,
      backgroundColor: 'rgb(9, 9, 9)',
      borderRadius: '16px',
    });
    expect(metrics.fonts.join(' ')).toContain('Inter');
    expect(metrics.overflowX).toBe(0);

    await expect(page.getByRole('heading', { level: 1, name: 'Build with Cesar' })).toBeVisible();
    expect(errors).toEqual([]);
  });

  test('photo logo is a circle using the full photo as-is', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    const logo = page.locator('.logo-photo').first();
    await expect(logo).toBeVisible();
    await expect(logo).toHaveAttribute('src', /cesar-photo\.jpg/);
    const logoBox = await logo.boundingBox();
    expect(logoBox?.width).toBeCloseTo(32, 0);
    expect(logoBox?.height).toBeCloseTo(32, 0);
    const logoInfo = await logo.evaluate((element) => {
      const image = element as HTMLImageElement;
      const style = getComputedStyle(image);
      return {
        borderRadius: style.borderRadius,
        naturalWidth: image.naturalWidth,
        naturalHeight: image.naturalHeight,
        width: image.getBoundingClientRect().width,
        height: image.getBoundingClientRect().height,
      };
    });
    expect(logoInfo.borderRadius).toBe('50%');
    expect(logoInfo.naturalWidth).toBe(841);
    expect(logoInfo.naturalHeight).toBe(841);
    expect(logoInfo.width).toBeCloseTo(logoInfo.height, 0);

    await page.goto('/about/', { waitUntil: 'networkidle' });
    const avatar = page.locator('.avatar');
    await expect(avatar).toHaveAttribute('src', /cesar-photo\.jpg/);
    const avatarBox = await avatar.boundingBox();
    expect(avatarBox?.width).toBeCloseTo(72, 0);
    expect(avatarBox?.height).toBeCloseTo(72, 0);
    expect(await avatar.evaluate((element) => getComputedStyle(element).borderRadius)).toBe('50%');
  });

  test('alignment holds at 1024, 1280, 1440, 1536, and 2560: content, hero, cards, TOC, and ask bar line up', async ({ page }) => {
    for (const [width, height, expectedX, expectedWidth, expectedToc] of [
      [1024, 768, 368, 616, 0],
      [1280, 720, 420, 768, 0],
      [1440, 900, 500, 768, 0],
      [1536, 864, 380, 768, 304],
      [2560, 1440, 892, 768, 304],
    ] as const) {
      await page.setViewportSize({ width, height });
      await page.goto('/', { waitUntil: 'networkidle' });
      await waitForFonts(page);
      const info = await page.evaluate(() => {
        const box = (selector: string) => {
          const element = document.querySelector(selector);
          if (!element) return null;
          const rect = element.getBoundingClientRect();
          return { x: rect.x, y: rect.y, width: rect.width, height: rect.height };
        };
        return {
          content: box('.docs-content'),
          h1: box('h1'),
          cards: Array.from(document.querySelectorAll('.home-pillars .card')).map((card) => {
            const rect = card.getBoundingClientRect();
            return { x: rect.x, y: rect.y, width: rect.width, height: rect.height };
          }),
          ask: box('.ask-bar'),
          logo: box('.logo'),
          logoPhoto: box('.logo-photo'),
          overflowX: document.documentElement.scrollWidth - document.documentElement.clientWidth,
          sidebar: box('.sidebar'),
          tocCol: box('.toc-col'),
        };
      });
      expect(info.content?.x).toBeCloseTo(expectedX, 0);
      expect(info.content?.width).toBeCloseTo(expectedWidth, 0);
      expect(info.h1?.x).toBeCloseTo(expectedX, 0);
      expect(info.h1?.y).toBeCloseTo(120, 0);
      expect(info.cards).toHaveLength(4);
      expect(info.cards[0].x).toBeCloseTo(expectedX, 0);
      expect(info.cards[1].x - (info.cards[0].x + info.cards[0].width)).toBeCloseTo(16, 0);
      expect(info.ask?.x).toBeCloseTo(expectedX, 0);
      expect(info.ask?.width).toBeCloseTo(expectedWidth, 0);
      expect(info.logo?.width).toBeCloseTo(32, 0);
      expect(info.logoPhoto?.width).toBeCloseTo(info.logoPhoto?.height ?? 0, 0);
      expect(info.overflowX).toBe(0);
      expect(info.sidebar?.width).toBe(304);
      expect(info.tocCol?.width ?? 0).toBe(expectedToc);
    }
  });
});

test.describe('content guardrails', () => {
  test('forbidden story, employer, availability, and dates never appear', async ({ page }) => {
    const forbidden: { label: string; pattern: RegExp }[] = [
      { label: 'delivery rider/driver', pattern: /delivery\s+(rider|driver)/i },
      { label: 'Bolt hackathon', pattern: /\bBolt(?:\.new)?\b/i },
      { label: 'loan', pattern: /\bloan(?:ed)?\b/i },
      { label: 'building every 3 days', pattern: /building every 3 days/i },
      { label: 'until hired', pattern: /until (?:i get|someone) hir/i },
      { label: 'Thela Media', pattern: /\bThela Media\b/i },
      { label: 'open to work / available', pattern: /open to work|available for (?:work|hire|freelance)|currently available/i },
      { label: 'four-digit year', pattern: /\b(?:19|20)\d{2}\b/ },
      { label: 'month name', pattern: /\b(?:January|February|March|April|May|June|July|August|September|October|November|December)\b/ },
    ];

    for (const route of allRoutes) {
      await page.goto(route, { waitUntil: 'networkidle' });
      const text = await page.evaluate(() => {
        const description = document.querySelector('meta[name="description"]')?.getAttribute('content') || '';
        const jsonLd = Array.from(document.querySelectorAll('script[type="application/ld+json"]'))
          .map((script) => script.textContent || '')
          .join(' ');
        return `${document.title}\n${description}\n${document.body.innerText}\n${jsonLd}`;
      });
      for (const item of forbidden) {
        expect(text, `${item.label} found on ${route}`).not.toMatch(item.pattern);
      }
    }
  });

  test('contact details and Facebook profile are present', async ({ page }) => {
    await page.goto('/contact/', { waitUntil: 'networkidle' });
    await expect(page.getByRole('link', { name: new RegExp(site.email) })).toBeVisible();
    await expect(page.locator(`a[href="${site.facebook}"]`).first()).toBeVisible();
    await expect(page.locator(`a[href="${site.calendly}"]`).first()).toBeVisible();
    await expect(page.locator('.site-footer a[href="https://www.facebook.com/slubbles"]')).toBeVisible();
    await expect(page.locator('.site-footer a[href="https://calendly.com/idderfsalem/30min"]')).toBeVisible();
    await page.goto('/about/', { waitUntil: 'networkidle' });
    await expect(page.locator('.site-footer a[href="https://www.facebook.com/slubbles"]')).toBeVisible();
    await expect(page.locator('.site-footer a[href="https://calendly.com/idderfsalem/30min"]')).toBeVisible();
  });
});

test.describe('navigation and project explorer', () => {
  test('top tabs, sidebar, and logo navigate with correct active states', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.locator('.docs-tabs').getByRole('link', { name: 'Work', exact: true }).click();
    await expect(page).toHaveURL(/\/work\/$/);
    await expect(page.getByRole('heading', { level: 1, name: 'All projects' })).toBeVisible();
    await expect(page.locator('.docs-tab.is-active')).toHaveText('Work');

    await page.locator('.sidebar').getByRole('link', { name: 'About Cesar' }).click();
    await expect(page).toHaveURL(/\/about\/$/);
    await expect(page.locator('.docs-tab.is-active')).toHaveText('Documentation');
    await expect(page.locator('.sidebar .side-link.is-active')).toHaveText('About Cesar');

    await page.locator('.docs-tabs').getByRole('link', { name: 'Now', exact: true }).click();
    await expect(page).toHaveURL(/\/now\/$/);
    await expect(page.locator('.docs-tab.is-active')).toHaveText('Now');
    await expect(page.locator('.sidebar .side-link.is-active')).toHaveText('Now');

    await page.locator('.docs-tabs').getByRole('link', { name: 'Stack', exact: true }).click();
    await expect(page).toHaveURL(/\/stack\/$/);
    await expect(page.locator('.docs-tab.is-active')).toHaveText('Stack');
    await expect(page.locator('#agents')).toBeVisible();

    await page.locator('.sidebar').getByRole('link', { name: 'AI agents' }).click();
    await expect(page).toHaveURL(/\/stack\/#agents$/);
    await expect(page.locator('#agents')).toBeInViewport();

    await page.locator('.docs-tabs').getByRole('link', { name: 'Contact', exact: true }).click();
    await expect(page).toHaveURL(/\/contact\/$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Say hi' })).toBeVisible();
    await expect(page.locator('.sidebar .side-link.is-active')).toHaveText('Contact');

    await page.locator('.sidebar .logo').click();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Build with Cesar' })).toBeVisible();
  });

  test('work explorer filters, searches, and recovers from empty state', async ({ page }) => {
    await page.goto('/work/', { waitUntil: 'networkidle' });
    const cards = page.locator('.work-grid .card');
    await expect(cards).toHaveCount(15);
    await expect(page.locator('.work-meta')).toContainText('Showing 15 of 15 projects');

    const expected: [string, number][] = [
      ['AI & agents', 1],
      ['Voice & video', 4],
      ['Full-stack', 4],
      ['Web3', 5],
      ['Other', 1],
      ['All', 15],
    ];
    for (const [label, count] of expected) {
      await page.locator('.filter-chip', { hasText: label }).click();
      await expect(cards).toHaveCount(count);
      await expect(page.locator('.work-meta')).toContainText(`Showing ${count} of 15 projects`);
    }

    const search = page.getByRole('searchbox', { name: 'Search projects' });
    await search.fill('sentience');
    await expect(cards).toHaveCount(1);
    await expect(cards.first()).toContainText('Sentience');

    await search.fill('voice');
    await expect(cards).toHaveCount(5);

    await search.fill('no-such-project-xyz');
    await expect(cards).toHaveCount(0);
    await expect(page.locator('.empty-state')).toContainText('No projects match that search.');
    await page.locator('.empty-state').getByRole('button', { name: 'Clear filters' }).click();
    await expect(cards).toHaveCount(15);
    await expect(search).toHaveValue('');

    await page.locator('.filter-chip', { hasText: 'Web3' }).click();
    await search.fill('solana');
    await expect(cards).toHaveCount(4);
    await page.locator('.work-meta').getByRole('button', { name: 'Clear filters' }).click();
    await expect(cards).toHaveCount(15);
  });

  test('all project pages render with GitHub links and no dead demo links', async ({ page }) => {
    const deadHosts = [
      'voice-agent.idderfsalem.dev',
      'capture.slubbles.com',
      'explanimate.co',
      'idderfsalem.dev',
      'onedollarventures.com',
      'snippet-manager-lemon.vercel.app',
      'task-flow-khaki-nine.vercel.app',
    ];
    const allowedHosts = new Set([
      'github.com',
      'x.com',
      'www.linkedin.com',
      'www.facebook.com',
      'snarbles.xyz',
      'calendly.com',
    ]);

    for (const route of allRoutes) {
      await page.goto(route, { waitUntil: 'networkidle' });
      const hrefs = await page.evaluate(() =>
        Array.from(document.querySelectorAll('a[href]')).map((anchor) => anchor.getAttribute('href') || ''),
      );
      for (const href of hrefs) {
        if (href.startsWith('/') || href.startsWith('#') || href.startsWith('mailto:')) continue;
        const url = new URL(href);
        expect(allowedHosts.has(url.host), `unexpected external link on ${route}: ${href}`).toBe(true);
        expect(deadHosts.some((host) => href.includes(host)), `dead/deprecated demo linked on ${route}: ${href}`).toBe(false);
      }
    }

    for (const project of projects) {
      await page.goto(`/work/${project.slug}/`, { waitUntil: 'networkidle' });
      await expect(page.getByRole('heading', { level: 1, name: project.name })).toBeVisible();
      await expect(page.locator(`.project-actions a[href="${project.repo}"]`)).toBeVisible();
      if (project.liveUrl) {
        await expect(page.locator(`.project-actions a[href="${project.liveUrl}"]`)).toBeVisible();
      } else {
        await expect(page.locator('.project-actions a', { hasText: 'Visit live site' })).toHaveCount(0);
      }
    }

    await page.goto('/work/sentience/', { waitUntil: 'networkidle' });
    await expect(page.getByRole('link', { name: /View on GitHub/ })).toHaveAttribute('href', 'https://github.com/slubbles/sentience');
    await expect(page.locator('.project-pager .pager-next')).toContainText('Explanimate');
    await page.locator('.project-pager .pager-next').click();
    await expect(page).toHaveURL(/\/work\/explanimate\/$/);
    await expect(page.getByRole('heading', { level: 1, name: 'Explanimate' })).toBeVisible();
  });
});

test.describe('interactive features', () => {
  test('Quick answers match the local fixed file without any AI or network call', async ({ page }) => {
    const externalRequests: string[] = [];
    page.on('request', (request) => {
      const url = request.url();
      if (!url.startsWith(BASE) && !url.startsWith('data:')) externalRequests.push(url);
    });
    await page.goto('/', { waitUntil: 'networkidle' });
    externalRequests.length = 0;
    const input = page.getByRole('combobox', { name: 'Quick answers about Cesar' });
    await input.click();
    await expect(page.locator('.ask-panel')).toBeVisible();
    await expect(page.locator('.ask-chip')).toHaveCount(4);

    await page.getByRole('button', { name: 'What is Sentience?' }).click();
    await expect(page.locator('.ask-answer-text')).toContainText('MCP server');
    await expect(page.locator('.ask-answer-text')).toContainText('SubQ Savant');
    await expect(page.locator('.ask-links a', { hasText: 'Sentience project' })).toHaveAttribute('href', '/work/sentience/');

    await page.getByRole('button', { name: 'Back to all questions' }).click();
    await expect(page.locator('.ask-chip')).toHaveCount(4);

    await page.getByRole('button', { name: "What is Cesar's stack?" }).click().catch(async () => {
      await input.fill("What is Cesar's stack?");
      await input.press('Enter');
    });
    await expect(page.locator('.ask-answer-text')).toContainText('TypeScript');
    await expect(page.locator('.ask-answer-text')).toContainText('Next.js');

    await page.getByRole('button', { name: 'Back to all questions' }).click();
    await input.fill('Who is Cesar?');
    await input.press('Enter');
    await expect(page.locator('.ask-answer-text')).toContainText('Full Stack AI Developer');
    await expect(page.locator('.ask-answer-text')).toContainText('Philippines');

    await page.getByRole('button', { name: 'Back to all questions' }).click();
    await input.fill('quantum banana');
    await input.press('Enter');
    await expect(page.locator('.ask-answer-text')).toContainText('No match in the quick answers');
    expect(externalRequests).toEqual([]);

    await input.press('Escape');
    await expect(page.locator('.ask-panel')).toHaveCount(0);

    await page.keyboard.press('Control+I');
    await expect(input).toBeFocused();
    await expect(page.locator('.ask-panel')).toBeVisible();
    await page.getByRole('button', { name: 'Close answers' }).click();
    await expect(page.locator('.ask-panel')).toHaveCount(0);
  });

  test('command palette searches, navigates, and handles empty results', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await page.keyboard.press('Control+K');
    const dialog = page.getByRole('dialog', { name: "Search Cesar Salem's portfolio" });
    await expect(dialog).toBeVisible();
    const search = dialog.getByRole('combobox');
    await expect(search).toBeFocused();

    await search.fill('explanimate');
    await expect(dialog.getByRole('option', { name: /Explanimate/ })).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/work\/explanimate\/$/);
    await expect(dialog).toHaveCount(0);

    await page.keyboard.press('Control+K');
    await page.getByRole('dialog').getByRole('combobox').fill('contact');
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/\/contact\/$/);

    await page.keyboard.press('Control+K');
    await page.getByRole('dialog').getByRole('combobox').fill('zzzz-nothing');
    await expect(page.locator('.palette-empty')).toContainText('No matches');
    await page.getByRole('button', { name: 'Clear search' }).click();
    await expect(page.getByRole('dialog').getByRole('option').first()).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toHaveCount(0);

    await page.locator('.side-search').click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.locator('.palette-overlay').click({ position: { x: 8, y: 8 } });
    await expect(page.getByRole('dialog')).toHaveCount(0);
  });

  test('copy page, copy link, and copy email update the clipboard with feedback', async ({ page, context }) => {
    await context.grantPermissions(['clipboard-read', 'clipboard-write'], { origin: BASE });
    await page.goto('/about/', { waitUntil: 'networkidle' });

    await page.getByRole('button', { name: 'Copy page', exact: true }).click();
    await expect(page.locator('.toast')).toContainText('Page copied to clipboard');
    const copiedPage = await page.evaluate(() => navigator.clipboard.readText());
    expect(copiedPage).toContain('About Cesar');
    expect(copiedPage).toContain('/about/');

    await page.getByRole('button', { name: 'More copy options' }).click();
    await expect(page.getByRole('menu')).toBeVisible();
    await page.getByRole('menuitem', { name: 'Copy link' }).click();
    await expect(page.locator('.toast')).toContainText('Link copied to clipboard');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toContain('/about/');

    await page.goto('/contact/', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Copy email address' }).click();
    await expect(page.locator('.toast')).toContainText('Email copied to clipboard');
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(site.email);
  });

  test('theme toggle defaults to Polar dark, switches, persists, and resets', async ({ page }) => {
    await page.goto('/', { waitUntil: 'networkidle' });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(page.locator('html')).toHaveAttribute('data-theme-preference', 'dark');
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(9, 9, 9)');
    await expect(page.getByRole('button', { name: 'Dark theme' })).toHaveAttribute('aria-pressed', 'true');

    await page.getByRole('button', { name: 'Light theme' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(255, 255, 255)');
    await expect(page.getByRole('button', { name: 'Light theme' })).toHaveAttribute('aria-pressed', 'true');
    expect(await page.evaluate(() => localStorage.getItem('cesar-theme'))).toBe('light');

    await page.reload({ waitUntil: 'networkidle' });
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await expect(page.getByRole('button', { name: 'Light theme' })).toHaveAttribute('aria-pressed', 'true');

    await page.getByRole('button', { name: 'Dark theme' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    expect(await page.evaluate(() => getComputedStyle(document.body).backgroundColor)).toBe('rgb(9, 9, 9)');
    expect(await page.evaluate(() => localStorage.getItem('cesar-theme'))).toBe('dark');
  });
});

test.describe('mobile and accessibility', () => {
  let mobileContext: BrowserContext;
  let mobilePage: Page;
  let mobileErrors: string[];

  test.beforeEach(async ({ browser }) => {
    mobileContext = await browser.newContext({
      baseURL: BASE,
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 1,
      isMobile: true,
      hasTouch: true,
    });
    mobilePage = await mobileContext.newPage();
    mobileErrors = trackErrors(mobilePage);
  });

  test.afterEach(async () => {
    await mobileContext.close();
  });

  test('mobile pages have no horizontal overflow and meet tap target sizes', async () => {
    for (const route of staticRoutes) {
      await mobilePage.goto(route, { waitUntil: 'networkidle' });
      await waitForFonts(mobilePage);
      const info = await mobilePage.evaluate(() => ({
        overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        docWidth: document.documentElement.clientWidth,
        menu: document.querySelector('.menu-btn')?.getBoundingClientRect().toJSON(),
        sayHi: document.querySelector('.mobile-topbar .pill-light')?.getBoundingClientRect().toJSON(),
        askSend: document.querySelector('.ask-send')?.getBoundingClientRect().toJSON(),
        askBar: document.querySelector('.ask-bar')?.getBoundingClientRect().toJSON(),
      }));
      expect(info.overflow, `horizontal overflow on ${route}`).toBeLessThanOrEqual(0);
      expect(info.docWidth).toBe(390);
      expect(info.menu?.width).toBeGreaterThanOrEqual(44);
      expect(info.menu?.height).toBeGreaterThanOrEqual(44);
      expect(info.sayHi?.height).toBeGreaterThanOrEqual(44);
      expect(info.askSend?.width).toBeGreaterThanOrEqual(44);
      expect(info.askSend?.height).toBeGreaterThanOrEqual(44);
      expect(info.askBar?.width).toBeLessThanOrEqual(390);
    }

    await mobilePage.goto('/work/', { waitUntil: 'networkidle' });
    const chip = await mobilePage.locator('.filter-chip').first().boundingBox();
    expect(chip?.height).toBeGreaterThanOrEqual(44);
    await mobilePage.goto('/stack/', { waitUntil: 'networkidle' });
    const proof = await mobilePage.locator('.proof-link').first().boundingBox();
    expect(proof?.height).toBeGreaterThanOrEqual(44);
    const social = await mobilePage.locator('.footer-links a').first().boundingBox();
    expect(social?.width).toBeGreaterThanOrEqual(44);
    expect(social?.height).toBeGreaterThanOrEqual(44);
    expect(mobileErrors).toEqual([]);
  });

  test('mobile drawer, search, and quick answers work', async () => {
    await mobilePage.goto('/', { waitUntil: 'networkidle' });

    await mobilePage.getByRole('button', { name: 'Open navigation menu' }).click();
    const drawer = mobilePage.getByRole('dialog', { name: 'Navigation' });
    await expect(drawer).toBeVisible();
    const drawerLink = await drawer.getByRole('link', { name: 'All projects' }).boundingBox();
    expect(drawerLink?.height).toBeGreaterThanOrEqual(44);
    await drawer.getByRole('link', { name: 'All projects' }).click();
    await expect(mobilePage).toHaveURL(/\/work\/$/);
    await expect(drawer).toHaveCount(0);

    await mobilePage.getByRole('button', { name: 'Open navigation menu' }).click();
    await mobilePage.getByRole('dialog', { name: 'Navigation' }).getByRole('button', { name: /Search\.\.\. pages and projects/ }).click();
    const palette = mobilePage.getByRole('dialog', { name: "Search Cesar Salem's portfolio" });
    await expect(palette).toBeVisible();
    await palette.getByRole('combobox').fill('snarbles');
    await mobilePage.keyboard.press('Enter');
    await expect(mobilePage).toHaveURL(/\/work\/snarbles\/$/);
    await expect(mobilePage.getByRole('heading', { level: 1, name: 'Snarbles' })).toBeVisible();

    await mobilePage.getByRole('button', { name: 'Open navigation menu' }).click();
    await mobilePage.keyboard.press('Escape');
    await expect(mobilePage.getByRole('dialog', { name: 'Navigation' })).toHaveCount(0);
    await expect(mobilePage.getByRole('button', { name: 'Open navigation menu' })).toBeFocused();

    await mobilePage.goto('/', { waitUntil: 'networkidle' });
    await mobilePage.getByRole('combobox', { name: 'Quick answers about Cesar' }).click();
    await mobilePage.getByRole('button', { name: 'What is Sentience?' }).click();
    await expect(mobilePage.locator('.ask-answer-text')).toContainText('MCP server');
    const panel = await mobilePage.locator('.ask-panel').boundingBox();
    expect(panel).not.toBeNull();
    expect(panel!.x).toBeGreaterThanOrEqual(0);
    expect(panel!.y).toBeGreaterThanOrEqual(0);
    expect(panel!.x + panel!.width).toBeLessThanOrEqual(390);
    expect(panel!.y + panel!.height).toBeLessThanOrEqual(844);
    await mobilePage.getByRole('button', { name: 'Close answers' }).click();

    await mobilePage.getByRole('button', { name: 'Open navigation menu' }).click();
    await mobilePage.getByRole('dialog', { name: 'Navigation' }).getByRole('button', { name: 'Light theme' }).click();
    await expect(mobilePage.locator('html')).toHaveAttribute('data-theme', 'light');
    await mobilePage.getByRole('dialog', { name: 'Navigation' }).getByRole('button', { name: 'Dark theme' }).click();
    await expect(mobilePage.locator('html')).toHaveAttribute('data-theme', 'dark');
    await mobilePage.getByRole('dialog', { name: 'Navigation' }).getByRole('button', { name: 'Close navigation menu' }).click();

    expect(mobileErrors).toEqual([]);
  });

  test('axe accessibility audit passes on key pages in dark and light mode', async ({ page }) => {
    const routes = ['/', '/about/', '/work/', '/stack/', '/contact/', '/work/sentience/'];
    for (const route of routes) {
      await page.goto(route, { waitUntil: 'networkidle' });
      await waitForFonts(page);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
        .analyze();
      const summary = results.violations.map((violation) => ({
        id: violation.id,
        impact: violation.impact,
        nodes: violation.nodes.slice(0, 4).map((node) => node.target.join(' ')),
      }));
      expect(summary, `axe violations on ${route}`).toEqual([]);
    }

    await page.goto('/', { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Light theme' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
    await page.waitForTimeout(300);
    const light = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(
      light.violations.map((violation) => ({ id: violation.id, nodes: violation.nodes.slice(0, 3).map((node) => node.target.join(' ')) })),
      'axe violations in light mode',
    ).toEqual([]);

    await page.getByRole('button', { name: 'Dark theme' }).click();
    await page.goto('/work/', { waitUntil: 'networkidle' });
    await page.locator('.filter-chip', { hasText: 'AI & agents' }).click();
    await page.waitForTimeout(300);
    const darkWork = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    expect(
      darkWork.violations.map((violation) => ({ id: violation.id, nodes: violation.nodes.slice(0, 3).map((node) => node.target.join(' ')) })),
      'axe violations on dark Work page with active filter',
    ).toEqual([]);
  });
});
