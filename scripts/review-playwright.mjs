import { chromium, devices } from 'playwright';
import AxeBuilder from '@axe-core/playwright';
import fs from 'node:fs/promises';
import path from 'node:path';

const baseUrl = process.env.REVIEW_BASE_URL || 'http://127.0.0.1:4321';
const outDir = path.resolve('artifacts/review');

const scenarios = [
  {
    name: 'ro-desktop-light',
    path: '/',
    viewport: { width: 1536, height: 960 },
    locale: 'ro-RO'
  },
  {
    name: 'ro-desktop-dark',
    path: '/',
    viewport: { width: 1536, height: 960 },
    locale: 'ro-RO',
    makeDark: true
  },
  {
    name: 'ro-mobile-light',
    path: '/',
    device: 'iPhone 13',
    locale: 'ro-RO'
  },
  {
    name: 'ro-mobile-dark',
    path: '/',
    device: 'iPhone 13',
    locale: 'ro-RO',
    makeDark: true
  },
  {
    name: 'en-desktop-light',
    path: '/en/',
    viewport: { width: 1536, height: 960 },
    locale: 'en-US'
  }
];

const sectionShots = [
  { id: 'hero', suffix: 'hero' },
  { id: 'servicii', suffix: 'features-ro' },
  { id: 'services', suffix: 'features-en' },
  { id: 'protocol', suffix: 'protocol' },
  { id: 'contact', suffix: 'contact' }
];

const sanitize = (value) => value.replace(/[^a-z0-9-]/gi, '_').toLowerCase();

const run = async () => {
  await fs.mkdir(outDir, { recursive: true });

  const browser = await chromium.launch({ headless: true });
  const report = [];

  try {
    for (const scenario of scenarios) {
      const contextConfig = scenario.device
        ? { ...devices[scenario.device], locale: scenario.locale }
        : {
            viewport: scenario.viewport,
            locale: scenario.locale,
            userAgent:
              'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'
          };

      const context = await browser.newContext(contextConfig);
      const page = await context.newPage();
      const url = `${baseUrl}${scenario.path}`;

      await page.goto(url, { waitUntil: 'networkidle' });
      await page.waitForTimeout(900);

      if (scenario.makeDark) {
        if (scenario.device) {
          const menuButton = page.getByRole('button', { name: /deschide meniul|open menu/i }).first();
          if (await menuButton.count()) {
            await menuButton.click({ force: true });
            await page.waitForTimeout(180);
          }
        }

        const darkToggle = page.getByRole('button', { name: /mod întunecat|dark mode/i }).first();

        await darkToggle.click({ force: true });
        await page.waitForTimeout(350);

        if (scenario.device) {
          const closeMenuButton = page.getByRole('button', { name: /închide meniul|close menu/i }).first();
          if (await closeMenuButton.count()) {
            await closeMenuButton.click({ force: true });
            await page.waitForTimeout(180);
          }
        }
      }

      const baseName = sanitize(scenario.name);
      const fullPagePath = path.join(outDir, `${baseName}-full.png`);
      await page.screenshot({ path: fullPagePath, fullPage: true });

      const sectionPaths = [];

      for (const section of sectionShots) {
        const locator = page.locator(`#${section.id}`);
        if ((await locator.count()) === 0) {
          continue;
        }

        await locator.first().scrollIntoViewIfNeeded();
        // Let section entrance animations settle before visual capture.
        await page.waitForTimeout(620);
        const sectionPath = path.join(outDir, `${baseName}-${section.suffix}.png`);
        await page.screenshot({ path: sectionPath, fullPage: false });
        sectionPaths.push(sectionPath);
      }

      if (scenario.device) {
        const menuButton = page.getByRole('button', { name: /deschide meniul|open menu/i }).first();
        if (await menuButton.count()) {
          await menuButton.click({ force: true });
          await page.waitForTimeout(180);
          const menuPath = path.join(outDir, `${baseName}-mobile-menu.png`);
          await page.screenshot({ path: menuPath, fullPage: false });
          sectionPaths.push(menuPath);

          const closeMenuButton = page.getByRole('button', { name: /închide meniul|close menu/i }).first();
          if (await closeMenuButton.count()) {
            await closeMenuButton.click({ force: true });
            await page.waitForTimeout(180);
          }
        }
      }

      const overflow = await page.evaluate(() => {
        return {
          x: Math.max(0, document.documentElement.scrollWidth - window.innerWidth),
          y: Math.max(0, document.documentElement.scrollHeight - window.innerHeight)
        };
      });

      const anchorAudit = await page.evaluate(() => {
        const links = Array.from(document.querySelectorAll('a[href^="#"]'));
        const missing = links
          .map((link) => link.getAttribute('href') || '')
          .filter((href) => href.length > 1)
          .filter((href) => !document.querySelector(href));
        const uniqueMissing = [...new Set(missing)];

        return {
          totalHashLinks: links.length,
          missingAnchors: uniqueMissing
        };
      });

      await page.evaluate(() => {
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
      await page.waitForTimeout(320);

      const axeResults = await new AxeBuilder({ page }).analyze();

      report.push({
        scenario: scenario.name,
        url,
        screenshots: [fullPagePath, ...sectionPaths],
        overflow,
        anchors: anchorAudit,
        axeViolations: axeResults.violations.map((violation) => ({
          id: violation.id,
          impact: violation.impact,
          description: violation.description,
          help: violation.help,
          nodes: violation.nodes.length
        }))
      });

      await context.close();
    }
  } finally {
    await browser.close();
  }

  const reportPath = path.join(outDir, 'review-report.json');
  await fs.writeFile(reportPath, JSON.stringify(report, null, 2), 'utf8');

  console.log(`Report written to ${reportPath}`);
  for (const item of report) {
    console.log(`\\n[${item.scenario}]`);
    console.log(`- URL: ${item.url}`);
    console.log(`- Screenshots: ${item.screenshots.length}`);
    console.log(`- Overflow x: ${item.overflow.x}`);
    console.log(`- Missing anchors: ${item.anchors.missingAnchors.length ? item.anchors.missingAnchors.join(', ') : 'none'}`);
    console.log(`- Axe violations: ${item.axeViolations.length}`);
  }
};

run().catch((error) => {
  console.error(error);
  process.exit(1);
});
