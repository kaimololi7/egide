/* eslint-disable */
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const OUT = "screenshots/verify-ui-tier1";
mkdirSync(OUT, { recursive: true });
const BASE = "http://localhost:3200";

async function setDark(page) {
  await page.evaluate(() => {
    localStorage.setItem("egide-theme", "dark");
    document.documentElement.setAttribute("data-theme", "dark");
  });
  await page.waitForTimeout(200);
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });
  const page = await ctx.newPage();

  // UI-2 — Hero with H1 fix + CTA hierarchy (ghost secondary)
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await setDark(page);
  await page.waitForTimeout(700);
  await page.screenshot({ path: join(OUT, "01-hero-fixed.png") });

  // UI-4 — Transparency with new sur-titre
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight * 0.55));
  await page.waitForTimeout(400);
  await page.screenshot({ path: join(OUT, "02-transparency.png") });

  // UI-6 — Pricing with comparator
  await page.evaluate(() => document.getElementById("pricing")?.scrollIntoView({ block: "start" }));
  await page.waitForTimeout(400);
  await page.screenshot({ path: join(OUT, "03-pricing-comparator.png"), fullPage: false });

  // Pricing full bottom (capture comparator + reassurance)
  await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  await page.waitForTimeout(400);
  await page.screenshot({ path: join(OUT, "04-pricing-comparator-bottom.png"), fullPage: false });

  // UI-1, UI-3 — Sidebar label + démo banner (full)
  await page.context().clearCookies();
  await page.evaluate(() => localStorage.removeItem("egide-demo-banner-dismissed"));
  await page.goto(BASE + "/demo", { waitUntil: "networkidle" });
  await setDark(page);
  await page.waitForTimeout(1200);
  await page.screenshot({ path: join(OUT, "05-mssp-overview-banner-visible.png"), fullPage: true });

  // UI-3 — Banner dismissed → compact pill
  await page.evaluate(() => localStorage.setItem("egide-demo-banner-dismissed", "1"));
  await page.reload({ waitUntil: "networkidle" });
  await setDark(page);
  await page.waitForTimeout(1200);
  await page.screenshot({ path: join(OUT, "06-mssp-overview-banner-dismissed.png"), fullPage: true });

  // UI-5 — Search input on /demo/equipes
  await page.goto(BASE + "/demo/equipes", { waitUntil: "networkidle" });
  await setDark(page);
  await page.waitForTimeout(900);
  await page.screenshot({ path: join(OUT, "07-equipes-with-search.png"), fullPage: true });

  await browser.close();
  console.log(`\n✓ 7 verification screenshots → ./${OUT}`);
})();
