import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test.describe('Portfolio', () => {
  test('loads with no console errors or CSP violations', async ({ page }) => {
    const errors: string[] = [];
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    page.on('pageerror', (err) => errors.push(err.message));

    await page.goto('/');
    await expect(page).toHaveTitle(/Vikas Kumar/);
    await expect(page.getByRole('heading', { level: 1, name: 'Vikas Kumar' })).toBeVisible();
    // Scroll to the bottom so lazy-loaded images load under the CSP too.
    await page.getByRole('heading', { name: /Professional Journey/ }).scrollIntoViewIfNeeded();
    await page.getByRole('img', { name: /chat backend diagram/ }).scrollIntoViewIfNeeded();
    await expect(page.getByRole('img', { name: /chat backend diagram/ })).toHaveJSProperty('complete', true);
    expect(
      await page.getByRole('img', { name: /chat backend diagram/ }).evaluate((img: HTMLImageElement) => img.naturalWidth),
    ).toBeGreaterThan(0);

    expect(errors, `Console errors:\n${errors.join('\n')}`).toEqual([]);
  });

  test('ships a Content-Security-Policy', async ({ page }) => {
    await page.goto('/');
    const csp = await page
      .locator('meta[http-equiv="Content-Security-Policy"]')
      .getAttribute('content');
    expect(csp).toContain("script-src 'self'");
    expect(csp).toContain("object-src 'none'");
  });

  test('main nav links move to their sections', async ({ page }) => {
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Main' });

    await nav.getByRole('link', { name: 'Projects' }).click();
    await expect(page.locator('#projects')).toBeInViewport();

    await nav.getByRole('link', { name: 'AI Workflow' }).click();
    await expect(page.locator('#ai-workflow')).toBeInViewport();

    // Experience is in the nav on phones too.
    await nav.getByRole('link', { name: 'Experience' }).click();
    await expect(page.locator('#experience')).toBeInViewport();
  });

  test('a shared section link opens at that section', async ({ page }) => {
    await page.goto('/#experience');
    await expect(page.locator('#experience')).toBeInViewport();
  });

  test('sections are visible without scrolling them into view first', async ({ page }) => {
    // Content below the fold must not sit at opacity 0 waiting for a scroll
    // event; full-page captures and fast scrollers should see it.
    await page.goto('/');
    await expect
      .poll(() =>
        page.evaluate(() =>
          Array.from(document.querySelectorAll<HTMLElement>('section *')).filter(
            (el) => el.style.opacity !== '' && Number(el.style.opacity) < 1,
          ).length,
        ),
      )
      .toBe(0);
  });

  test('skip link is the first tab stop and jumps to main content', async ({ page, isMobile }) => {
    test.skip(isMobile, 'Keyboard navigation is a desktop concern');
    await page.goto('/');
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to content' });
    await expect(skip).toBeFocused();
    await expect(skip).toBeVisible();
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL(/#main$/);
  });

  test('contact and profile links point where they should', async ({ page }) => {
    await page.goto('/');
    await expect(page.getByRole('link', { name: 'Contact' })).toHaveAttribute('href', /^mailto:/);
    const linkedIn = page.getByRole('link', { name: 'LinkedIn' }).first();
    await expect(linkedIn).toHaveAttribute('href', 'https://www.linkedin.com/in/vikas-automates/');
    await expect(linkedIn).toHaveAttribute('rel', /noopener/);
  });

  test('projects link to real repositories', async ({ page }) => {
    await page.goto('/');
    const projects = page.locator('#projects');
    await expect(projects.getByRole('heading', { name: 'Sketchpad MCP' })).toBeVisible();
    const codeLinks = projects.getByRole('link', { name: /View code/ });
    await expect(codeLinks).not.toHaveCount(0);
    for (const href of await codeLinks.evaluateAll((els) => els.map((e) => e.getAttribute('href')))) {
      expect(href).toMatch(/^https:\/\/github\.com\/vikas-automates\//);
    }
  });

  test('never claims a title Vikas does not hold', async ({ page }) => {
    // His title is QA Automation Analyst. Guard against "Senior" or "Lead"
    // creeping back in through copy edits.
    await page.goto('/');
    const text = await page.locator('body').innerText();
    expect(text).not.toMatch(/\bSenior\b/i);
    expect(text).not.toMatch(/\bLead (QA|a team)\b/i);
    await expect(page).not.toHaveTitle(/Senior|Lead/);
  });

  test('has no horizontal scroll', async ({ page }) => {
    await page.goto('/');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
  });

  test('has no serious or critical accessibility violations (WCAG 2.1 AA)', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    // Entrance animations fade content in. Scan only once everything on screen
    // has finished fading, or axe measures contrast against half-faded text.
    await expect
      .poll(() =>
        page.evaluate(
          () =>
            Array.from(document.querySelectorAll<HTMLElement>('#main *')).filter((el) => {
              const r = el.getBoundingClientRect();
              const onScreen = r.bottom > 0 && r.top < window.innerHeight && r.width > 0;
              // Only animation-driven (inline) opacity; static opacity classes are deliberate.
              return onScreen && el.style.opacity !== '' && Number(el.style.opacity) < 1;
            }).length,
        ),
      )
      .toBe(0);
    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    const blocking = results.violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
    expect(
      blocking.map((v) => `${v.id} (${v.impact}): ${v.help} -> ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`),
    ).toEqual([]);
  });
});
