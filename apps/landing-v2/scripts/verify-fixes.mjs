/* eslint-disable */
// Verify P0 fixes: hero must render WITHOUT injecting force-reveal CSS,
// Counter must show real values immediately, topbar must say "Portefeuille".
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const OUT = "screenshots/verify-fixes";
mkdirSync(OUT, { recursive: true });

const BASE = "http://localhost:3200";

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });
  const page = await ctx.newPage();

  // 1. Hero — NO force-reveal injection. Should render thanks to progressive enhancement.
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await page.evaluate(() => {
    localStorage.setItem("egide-theme", "dark");
    document.documentElement.setAttribute("data-theme", "dark");
  });
  // Reveal transitions: max 320ms delay + 600ms duration + buffer.
  await page.waitForTimeout(1500);
  await page.screenshot({ path: join(OUT, "01-hero-fixed.png") });
  console.log("✔ hero (no force-reveal, JS-enabled)");

  // 2. Dashboard overview — Counter values must show real numbers, topbar = "Portefeuille".
  await page.goto(BASE + "/demo", { waitUntil: "networkidle" });
  await page.evaluate(() => {
    localStorage.setItem("egide-theme", "dark");
    document.documentElement.setAttribute("data-theme", "dark");
  });
  // Wait long enough for counter animation to complete (duration 1400ms).
  await page.waitForTimeout(1800);
  await page.screenshot({ path: join(OUT, "02-dashboard-fixed.png"), fullPage: true });
  console.log("✔ dashboard (counter + portefeuille)");

  // 3. JS-disabled hero — what crawlers / no-JS readers see.
  const noJsCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
    javaScriptEnabled: false,
  });
  const noJsPage = await noJsCtx.newPage();
  await noJsPage.goto(BASE + "/", { waitUntil: "load" });
  await noJsPage.waitForTimeout(800);
  await noJsPage.screenshot({ path: join(OUT, "03-hero-no-js.png") });
  console.log("✔ hero no-JS (progressive enhancement)");

  await browser.close();
  console.log(`\n✓ ${3} verification screenshots → ./${OUT}`);
})();
