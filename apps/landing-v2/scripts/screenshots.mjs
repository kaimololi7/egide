/* eslint-disable */
// Capture 15 screenshots of the landing + demo dashboard.
// Run:  pnpm dlx playwright@1.55 node scripts/screenshots.mjs
//   or: node scripts/screenshots.mjs (after pnpm add -D playwright)

import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const OUT = "screenshots";
mkdirSync(OUT, { recursive: true });

const VIEWPORT = { width: 1440, height: 900 };
const BASE = "http://localhost:3200";

/**
 * Set theme via localStorage + data-theme attribute, then wait for paint.
 */
async function setTheme(page, theme) {
  await page.evaluate((t) => {
    localStorage.setItem("egide-theme", t);
    document.documentElement.setAttribute("data-theme", t);
  }, theme);
  await page.waitForTimeout(300);
}

async function go(page, path, theme = "dark") {
  await page.goto(BASE + path, { waitUntil: "networkidle" });
  await setTheme(page, theme);
  // Give Reveal animations time to settle.
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
}

async function shotSection(page, selector, name) {
  const el = await page.$(selector);
  if (!el) throw new Error(`No element for ${selector}`);
  await el.scrollIntoViewIfNeeded();
  await page.waitForTimeout(500); // let Reveal trigger
  await el.screenshot({ path: join(OUT, name + ".png") });
  console.log("✔", name);
}

async function shotViewport(page, name) {
  await page.screenshot({ path: join(OUT, name + ".png"), fullPage: false });
  console.log("✔", name);
}

async function shotFullPage(page, name) {
  await page.screenshot({ path: join(OUT, name + ".png"), fullPage: true });
  console.log("✔", name);
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: VIEWPORT, deviceScaleFactor: 2 });
  const page = await ctx.newPage();

  // ──────────── DARK · LANDING ────────────
  await go(page, "/", "dark");

  // 01 Hero viewport
  await shotViewport(page, "01-landing-dark-hero");

  // 02 TrustBar + LiveMetrics
  await page.evaluate(() => {
    const el = document.querySelector("section");
    if (el) el.scrollIntoView();
    window.scrollBy(0, window.innerHeight);
  });
  await page.waitForTimeout(500);
  await shotViewport(page, "02-landing-dark-trust-metrics");

  // 03 Ecosystem diagram (radial)
  await shotSection(page, "#pillars", "03-landing-dark-ecosystem-diagram");

  // 04-08 Each pillar card in detail
  for (let i = 1; i <= 5; i++) {
    await shotSection(page, `#pillar-${i}`, `0${3 + i}-landing-dark-pillar-${i}`);
  }

  // 09 How it works
  await shotSection(page, "#how", "09-landing-dark-how");

  // 10 Pricing
  await shotSection(page, "#pricing", "10-landing-dark-pricing");

  // 11 Full landing page (long)
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  await shotFullPage(page, "11-landing-dark-fullpage");

  // ──────────── LIGHT · LANDING ────────────
  await go(page, "/", "light");
  await shotViewport(page, "12-landing-light-hero");

  await shotSection(page, "#pillars", "13-landing-light-ecosystem");

  // ──────────── DASHBOARD ────────────
  await go(page, "/demo/", "dark");
  await shotViewport(page, "14-demo-dashboard-dark");

  await go(page, "/demo/", "light");
  await shotViewport(page, "15-demo-dashboard-light");

  await browser.close();
  console.log("\n✓ 15 screenshots written to ./" + OUT);
})();
