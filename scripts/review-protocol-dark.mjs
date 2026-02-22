import { chromium } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs/promises';
import path from 'node:path';

const baseUrl = process.env.REVIEW_BASE_URL || 'http://127.0.0.1:4321';
const outDir = path.resolve('artifacts/review/protocol-dark');

const capturePoints = [
  { name: 'protocol-entry', offset: 0 },
  { name: 'protocol-step-1', offset: 760 },
  { name: 'protocol-step-2', offset: 1820 },
  { name: 'protocol-step-3', offset: 2860 },
  { name: 'protocol-exit', offset: 3720 }
];

const run = async () => {
  await fs.mkdir(outDir, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({ viewport: { width: 1536, height: 960 }, locale: 'ro-RO' });
  const page = await context.newPage();

  try {
    await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' });
    await page.waitForTimeout(900);

    const darkToggle = page.getByRole('button', { name: /mod întunecat|dark mode/i }).first();
    await darkToggle.click({ force: true });
    await page.waitForTimeout(350);

    const protocol = page.locator('#protocol').first();
    await protocol.scrollIntoViewIfNeeded();
    await page.waitForTimeout(450);

    const firstCardY = await page.evaluate(() => {
      const first = document.querySelector('.protocol-card');
      if (!first) return window.scrollY;
      const rect = first.getBoundingClientRect();
      return Math.max(0, Math.round(window.scrollY + rect.top));
    });

    const snapshots = [];
    for (const point of capturePoints) {
      await page.evaluate(({ cardY, offset }) => {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const target = Math.max(0, Math.min(maxScroll, cardY + offset));
        window.scrollTo({ top: target, behavior: 'instant' });
      }, { cardY: firstCardY, offset: point.offset });
      await page.waitForTimeout(420);

      const shotPath = path.join(outDir, `${point.name}.png`);
      await page.screenshot({ path: shotPath, fullPage: false });

      const cardState = await page.evaluate(() => {
        const cards = Array.from(document.querySelectorAll('.protocol-card'));
        return cards.map((card, index) => {
          const el = card;
          const style = window.getComputedStyle(el);
          const rect = el.getBoundingClientRect();
          return {
            index,
            top: Math.round(rect.top),
            opacity: style.opacity,
            filter: style.filter,
            transform: style.transform
          };
        });
      });

      snapshots.push({
        point: point.name,
        scrollY: await page.evaluate(() => Math.round(window.scrollY)),
        cardState,
        screenshot: shotPath
      });
    }

    // Audit contrast in a stable pinned state, not during an in-between fade frame.
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: 'instant' }), firstCardY);
    await page.waitForTimeout(260);

    const axeResults = await new AxeBuilder({ page }).include('#protocol').analyze();

    const report = {
      url: `${baseUrl}/`,
      theme: 'dark',
      viewport: { width: 1536, height: 960 },
      axe: {
        violations: axeResults.violations.map((v) => ({
          id: v.id,
          impact: v.impact,
          help: v.help,
          nodes: v.nodes.length
        }))
      },
      snapshots
    };

    const reportPath = path.join(outDir, 'protocol-dark-report.json');
    await fs.writeFile(reportPath, JSON.stringify(report, null, 2), 'utf8');

    console.log(`Report written to ${reportPath}`);
    console.log(`Screenshots: ${snapshots.map((s) => path.basename(s.screenshot)).join(', ')}`);
    console.log(`Axe violations in #protocol: ${report.axe.violations.length}`);
  } finally {
    await context.close();
    await browser.close();
  }
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
