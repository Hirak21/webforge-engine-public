#!/usr/bin/env node
/**
 * WebForge Engine — Deterministic Playwright QA Gate
 *
 * Usage:
 *   node scripts/verify-site.mjs --url http://localhost:4173 --routes /,/pricing
 *
 * Outputs:
 *   - .webforge/05-qa-report.json
 *   - .webforge/screenshots/<route>-<viewport>.png
 *
 * Exit codes:
 *   0 -> PASS
 *   1 -> FAIL
 */

import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';

function parseArgs(argv) {
  const args = {
    url: 'http://localhost:4173',
    routes: ['/'],
    outDir: '.webforge',
    timeout: 30000,
  };

  for (let i = 2; i < argv.length; i++) {
    const token = argv[i];
    if (token === '--url' && argv[i + 1]) {
      args.url = argv[++i].replace(/\/$/, '');
    } else if (token === '--routes' && argv[i + 1]) {
      args.routes = argv[++i]
        .split(',')
        .map((r) => r.trim())
        .filter(Boolean)
        .map((r) => (r.startsWith('/') ? r : `/${r}`));
    } else if (token === '--out' && argv[i + 1]) {
      args.outDir = argv[++i];
    } else if (token === '--timeout' && argv[i + 1]) {
      args.timeout = Number(argv[++i]) || 30000;
    } else if (!token.startsWith('--') && i === 2) {
      args.url = token.replace(/\/$/, '');
    }
  }
  return args;
}

function routeSlug(route) {
  if (route === '/') return 'home';
  return route.replace(/^\//, '').replace(/[^a-zA-Z0-9_-]+/g, '-');
}

const config = parseArgs(process.argv);
const screenshotDir = path.join(config.outDir, 'screenshots');
fs.mkdirSync(screenshotDir, { recursive: true });

const viewports = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
];

const report = {
  engine: 'WebForge QA Gate v1.0',
  baseUrl: config.url,
  routesTested: config.routes,
  timestamp: new Date().toISOString(),
  summary: {
    status: 'PASS',
    totalFailures: 0,
    failureReasons: [],
  },
  results: {},
};

const browser = await chromium.launch();

try {
  for (const route of config.routes) {
    const fullUrl = `${config.url}${route}`;
    report.results[route] = {};

    for (const vp of viewports) {
      const consoleErrors = [];
      const pageErrors = [];
      const failedRequests = [];

      const page = await browser.newPage({
        viewport: { width: vp.width, height: vp.height },
      });

      page.on('console', (msg) => {
        if (msg.type() === 'error') {
          consoleErrors.push(msg.text());
        }
      });

      page.on('pageerror', (err) => {
        pageErrors.push(err.message);
      });

      page.on('response', (res) => {
        if (res.status() >= 400) {
          failedRequests.push(`${res.status()} ${res.url()}`);
        }
      });

      await page.goto(fullUrl, {
        waitUntil: 'networkidle',
        timeout: config.timeout,
      });

      // Allow fonts and initial transitions to settle
      await page.evaluate(() => document.fonts?.ready);
      await page.waitForTimeout(450);

      const metrics = await page.evaluate(() => {
        const docEl = document.documentElement;
        const bodyText = (document.body?.innerText || '').trim();

        const overflowPx = Math.max(0, docEl.scrollWidth - docEl.clientWidth);

        const images = Array.from(document.images);
        const brokenImages = images
          .filter((img) => !img.complete || img.naturalWidth === 0)
          .map((img) => img.currentSrc || img.src || '[inline-img]');
        const missingAltCount = images.filter(
          (img) =>
            img.getAttribute('role') !== 'presentation' &&
            img.getAttribute('aria-hidden') !== 'true' &&
            img.getAttribute('alt') === null
        ).length;

        const title = document.title.trim();
        const metaDescription =
          document
            .querySelector('meta[name="description"]')
            ?.getAttribute('content')
            ?.trim() || '';
        const canonical =
          document.querySelector('link[rel="canonical"]')?.getAttribute('href') || '';
        const ogTitle =
          document
            .querySelector('meta[property="og:title"]')
            ?.getAttribute('content')
            ?.trim() || '';

        const h1Count = document.querySelectorAll('h1').length;
        const hasMainLandmark = Boolean(document.querySelector('main'));

        const jsonLdNodes = Array.from(
          document.querySelectorAll('script[type="application/ld+json"]')
        );
        let validJsonLdCount = 0;
        const jsonLdErrors = [];
        for (const node of jsonLdNodes) {
          try {
            JSON.parse(node.textContent || '');
            validJsonLdCount++;
          } catch (e) {
            jsonLdErrors.push(String(e));
          }
        }

        const placeholderRegex =
          /\b(lorem ipsum|placeholder text|coming soon|john doe|jane doe|example\.com)\b/i;
        const placeholderMatch = bodyText.match(placeholderRegex);

        const deadLinks = Array.from(document.querySelectorAll('a'))
          .filter((a) => {
            const href = (a.getAttribute('href') || '').trim();
            return href === '' || href === '#';
          })
          .map((a) => (a.textContent || a.getAttribute('aria-label') || 'unnamed-link').trim());

        const unlabeledButtons = Array.from(document.querySelectorAll('button'))
          .filter((btn) => {
            const text = (btn.textContent || '').trim();
            const aria = (btn.getAttribute('aria-label') || '').trim();
            const titleAttr = (btn.getAttribute('title') || '').trim();
            return !text && !aria && !titleAttr;
          }).length;

        return {
          overflowPx,
          hasOverflow: overflowPx > 1,
          brokenImages,
          missingAltCount,
          title,
          titleLength: title.length,
          metaDescription,
          metaDescriptionLength: metaDescription.length,
          canonical,
          ogTitle,
          h1Count,
          hasMainLandmark,
          validJsonLdCount,
          jsonLdErrors,
          placeholderDetected: placeholderMatch ? placeholderMatch[0] : null,
          deadLinks,
          unlabeledButtons,
        };
      });

      const shotFile = path.join(screenshotDir, `${routeSlug(route)}-${vp.name}.png`);
      await page.screenshot({ path: shotFile, fullPage: true });

      const failures = [];
      if (consoleErrors.length > 0) failures.push(`Console errors (${consoleErrors.length})`);
      if (pageErrors.length > 0) failures.push(`Uncaught page errors (${pageErrors.length})`);
      if (failedRequests.length > 0) failures.push(`Failed network requests (${failedRequests.length})`);
      if (metrics.hasOverflow) failures.push(`Horizontal overflow: ${metrics.overflowPx}px`);
      if (metrics.brokenImages.length > 0) failures.push(`Broken images (${metrics.brokenImages.length})`);
      if (metrics.missingAltCount > 0) failures.push(`Images missing alt attribute (${metrics.missingAltCount})`);
      if (!metrics.title) failures.push('Missing <title>');
      if (!metrics.metaDescription) failures.push('Missing <meta name="description">');
      if (metrics.h1Count !== 1) failures.push(`Expected exactly 1 <h1>, found ${metrics.h1Count}`);
      if (!metrics.hasMainLandmark) failures.push('Missing <main> semantic landmark');
      if (metrics.validJsonLdCount < 1) failures.push('Missing valid JSON-LD structured data');
      if (metrics.jsonLdErrors.length > 0) failures.push('Invalid JSON-LD syntax');
      if (metrics.placeholderDetected) failures.push(`Placeholder copy detected: "${metrics.placeholderDetected}"`);
      if (metrics.deadLinks.length > 0) failures.push(`Dead links found (${metrics.deadLinks.length})`);
      if (metrics.unlabeledButtons > 0) failures.push(`Unlabeled buttons found (${metrics.unlabeledButtons})`);

      if (failures.length > 0) {
        report.summary.status = 'FAIL';
        for (const f of failures) {
          report.summary.failureReasons.push(`[${route} | ${vp.name}] ${f}`);
        }
      }

      report.results[route][vp.name] = {
        status: failures.length === 0 ? 'PASS' : 'FAIL',
        screenshot: shotFile,
        consoleErrors,
        pageErrors,
        failedRequests,
        metrics,
        failures,
      };

      await page.close();
    }
  }
} catch (err) {
  report.summary.status = 'FAIL';
  report.summary.failureReasons.push(`Runner fatal error: ${err.message}`);
} finally {
  await browser.close();
}

report.summary.totalFailures = report.summary.failureReasons.length;

const reportPath = path.join(config.outDir, '05-qa-report.json');
fs.writeFileSync(reportPath, JSON.stringify(report, null, 2) + '\n');

console.log(`\n=== WebForge QA Gate: ${report.summary.status} ===`);
console.log(`Report saved to: ${reportPath}`);
if (report.summary.failureReasons.length > 0) {
  console.log('\nFailures:');
  for (const reason of report.summary.failureReasons) {
    console.log(`  - ${reason}`);
  }
}

process.exit(report.summary.status === 'PASS' ? 0 : 1);
