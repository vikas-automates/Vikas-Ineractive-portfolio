import { test, expect, type Page } from '@playwright/test';

// Standard screen sizes, from a small Android phone to a full HD desktop.
const SIZES = [
  { name: 'small-phone-360x640', width: 360, height: 640, touch: true },
  { name: 'iphone-390x844', width: 390, height: 844, touch: true },
  { name: 'large-phone-430x932', width: 430, height: 932, touch: true },
  { name: 'tablet-768x1024', width: 768, height: 1024, touch: true },
  { name: 'laptop-1366x768', width: 1366, height: 768, touch: false },
  { name: 'desktop-1920x1080', width: 1920, height: 1080, touch: false },
] as const;

// Scroll the whole page so scroll-triggered fade-ins run, then return to the top
// and wait until nothing on the page is mid-fade.
async function revealEverything(page: Page) {
  // The window itself must be the page's scroller; if it isn't, nothing below scrolls.
  const scrolls = await page.evaluate(() => {
    window.scrollTo({ top: 200, behavior: 'instant' });
    const moved = window.scrollY > 0;
    window.scrollTo({ top: 0, behavior: 'instant' });
    return moved;
  });
  expect(scrolls, 'the window does not scroll').toBe(true);

  await page.evaluate(async () => {
    const step = window.innerHeight * 0.6;
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo({ top: y, behavior: 'instant' });
      await new Promise((r) => setTimeout(r, 150));
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  });
  // List anything still faded so a failure says exactly what never appeared.
  await expect
    .poll(() =>
      page.evaluate(() =>
        Array.from(document.querySelectorAll<HTMLElement>('#main *'))
          .filter((el) => el.style.opacity !== '' && Number(el.style.opacity) < 1 && el.getBoundingClientRect().height > 0)
          .map((el) => `${el.tagName.toLowerCase()} "${(el.textContent || '').trim().slice(0, 30)}" opacity ${el.style.opacity}`),
      ),
    )
    .toEqual([]);
}

for (const size of SIZES) {
  test.describe(`at ${size.name}`, () => {
    test.use({
      viewport: { width: size.width, height: size.height },
      hasTouch: size.touch,
      reducedMotion: 'reduce',
    });

    test('nothing overflows or gets cut off sideways', async ({ page }) => {
      await page.goto('/');
      await revealEverything(page);

      const overflow = await page.evaluate(
        () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
      );
      expect(overflow, 'page scrolls sideways').toBeLessThanOrEqual(0);

      // Every visible piece of text or control must sit inside the viewport and
      // not be clipped by its own box.
      const problems = await page.evaluate(() => {
        const out: string[] = [];
        const vw = document.documentElement.clientWidth;
        const selector = 'h1, h2, h3, h4, p, li, a, button, span, img';
        for (const el of Array.from(document.querySelectorAll<HTMLElement>(selector))) {
          if (el.closest('[aria-hidden="true"]') || el.closest('.sr-only')) continue;
          const style = getComputedStyle(el);
          if (style.visibility === 'hidden' || style.display === 'none') continue;
          const r = el.getBoundingClientRect();
          if (r.width === 0 || r.height === 0) continue;
          const label = `${el.tagName.toLowerCase()} "${(el.textContent || el.getAttribute('alt') || '').trim().slice(0, 40)}"`;
          if (r.left < -1 || r.right > vw + 1) out.push(`${label} sits outside the viewport (${Math.round(r.left)}..${Math.round(r.right)} of ${vw})`);
          if (el.scrollWidth > el.clientWidth + 1 && /hidden|clip/.test(style.overflowX)) {
            out.push(`${label} is clipped (${el.scrollWidth}px content in ${el.clientWidth}px box)`);
          }
        }
        return out;
      });
      expect(problems).toEqual([]);
    });

    test('navigation fits and works', async ({ page }) => {
      await page.goto('/');
      const nav = page.getByRole('navigation', { name: 'Main' });
      const links = nav.getByRole('link');
      const boxes = [];
      for (const link of await links.all()) {
        if (await link.isVisible()) boxes.push((await link.boundingBox())!);
      }
      expect(boxes.length).toBeGreaterThanOrEqual(3);
      // No two nav links overlap.
      for (let i = 0; i < boxes.length; i++) {
        for (let j = i + 1; j < boxes.length; j++) {
          const a = boxes[i];
          const b = boxes[j];
          const overlap = a.x < b.x + b.width && b.x < a.x + a.width && a.y < b.y + b.height && b.y < a.y + a.height;
          expect(overlap, `nav links ${i} and ${j} overlap`).toBe(false);
        }
      }

      await nav.getByRole('link', { name: 'Projects' }).click();
      await expect(page.locator('#projects')).toBeInViewport();
      await nav.getByRole('link', { name: 'AI Workflow' }).click();
      await expect(page.locator('#ai-workflow')).toBeInViewport();
    });

    test('tap targets are at least 24px (WCAG 2.2 AA)', async ({ page }) => {
      test.skip(!size.touch, 'Touch target size matters on touch screens');
      await page.goto('/');
      await revealEverything(page);
      const small = await page.evaluate(() =>
        Array.from(document.querySelectorAll<HTMLElement>('a[href], button'))
          .filter((el) => !el.closest('.sr-only') && !el.classList.contains('sr-only'))
          .map((el) => ({ el, r: el.getBoundingClientRect() }))
          .filter(({ r }) => r.width > 0 && r.height > 0 && (r.width < 24 || r.height < 24))
          .map(({ el, r }) => `${(el.textContent || el.getAttribute('aria-label') || '').trim().slice(0, 30)}: ${Math.round(r.width)}x${Math.round(r.height)}`),
      );
      expect(small).toEqual([]);
    });

    test('full-page screenshot', async ({ page }, testInfo) => {
      await page.goto('/');
      await revealEverything(page);
      const shot = await page.screenshot({ fullPage: true });
      await testInfo.attach(`${size.name}.png`, { body: shot, contentType: 'image/png' });
    });
  });
}
