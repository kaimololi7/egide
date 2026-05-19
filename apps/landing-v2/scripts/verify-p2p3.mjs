/* eslint-disable */
// Verify P2 + P3 deliverables.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const OUT = "screenshots/verify-p2p3";
mkdirSync(OUT, { recursive: true });
const BASE = "http://localhost:3200";

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });
  const page = await ctx.newPage();

  const setDark = async () => {
    await page.evaluate(() => {
      localStorage.setItem("egide-theme", "dark");
      document.documentElement.setAttribute("data-theme", "dark");
    });
    await page.waitForTimeout(200);
  };

  // 1 — Dashboard overview (Topbar Tailwind + nav aria + aria-current)
  await page.goto(BASE + "/demo", { waitUntil: "networkidle" });
  await setDark();
  await page.waitForTimeout(1600);
  await page.screenshot({ path: join(OUT, "01-dashboard-tailwind-topbar.png"), fullPage: true });
  console.log("✔ 01 dashboard (Tailwind topbar + a11y)");

  // 2 — /demo/dirigeant — executive view
  await page.goto(BASE + "/demo/dirigeant", { waitUntil: "networkidle" });
  await setDark();
  await page.waitForTimeout(800);
  await page.screenshot({ path: join(OUT, "02-espace-dirigeant.png"), fullPage: true });
  console.log("✔ 02 espace dirigeant");

  // 3 — 404 demo
  await page.goto(BASE + "/demo/nimporte-quoi", { waitUntil: "networkidle" });
  await setDark();
  await page.waitForTimeout(400);
  await page.screenshot({ path: join(OUT, "03-demo-404.png") });
  console.log("✔ 03 /demo/* 404");

  // 4 — 404 root
  await page.goto(BASE + "/page-qui-nexiste-pas", { waitUntil: "networkidle" });
  await setDark();
  await page.waitForTimeout(400);
  await page.screenshot({ path: join(OUT, "04-root-404.png") });
  console.log("✔ 04 root 404");

  // 5 — Hero with self-hosted fonts (Inter)
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await setDark();
  await page.waitForTimeout(800);
  await page.screenshot({ path: join(OUT, "05-hero-with-inter.png") });
  console.log("✔ 05 hero (self-hosted Inter via next/font/google)");

  // Inspect: nav aria-label + aria-current
  const a11y = await page.evaluate(async () => {
    const res = await fetch("/demo");
    const html = await res.text();
    return {
      hasNavAriaLabel: /aria-label="Navigation principale de la démo"/.test(html),
      hasAriaCurrent: /aria-current="page"/.test(html),
      hasFontInter: /__variable_[a-z0-9]+/.test(html) && html.includes("inter"),
    };
  });
  console.log("\nA11y check on /demo:", JSON.stringify(a11y, null, 2));

  await browser.close();
  console.log(`\n✓ verification screenshots → ./${OUT}`);
})();
