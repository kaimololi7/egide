/* eslint-disable */
// Capture 20 screenshots (3 landing scrolls + 17 demo routes) for analysis.
// Run: node scripts/analyse-20.mjs
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const OUT = "screenshots/analyse-20";
mkdirSync(OUT, { recursive: true });

const BASE = "http://localhost:3200";
const VIEWPORT = { width: 1440, height: 900 };

async function setDark(page) {
  await page.evaluate(() => {
    localStorage.setItem("egide-theme", "dark");
    document.documentElement.setAttribute("data-theme", "dark");
  });
  await page.waitForTimeout(200);
}

async function forceReveal(page) {
  // Inject CSS to make all .reveal blocks visible immediately for screenshot.
  await page.addStyleTag({
    content: `.reveal { opacity: 1 !important; transform: none !important; }
              .reveal-delay-1, .reveal-delay-2, .reveal-delay-3, .reveal-delay-4 {
                animation-delay: 0ms !important; transition-delay: 0ms !important;
              }`,
  });
  // Belt-and-suspenders: also flip class.
  await page.evaluate(() => {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  });
  await page.waitForTimeout(150);
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: VIEWPORT, deviceScaleFactor: 2 });
  const page = await ctx.newPage();

  // ─── 01-03 : LANDING (hero, mid-scroll, full-page) ─────────────────
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await setDark(page);

  await forceReveal(page);

  // 01 — Hero / above-the-fold
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  await page.screenshot({ path: join(OUT, "01-landing-hero.png") });
  console.log("✔ 01 landing hero");

  // 02 — Pricing section (scroll to #pricing)
  await page.evaluate(() => document.getElementById("pricing")?.scrollIntoView({ block: "start" }));
  await page.waitForTimeout(400);
  await forceReveal(page);
  await page.screenshot({ path: join(OUT, "02-landing-pricing.png") });
  console.log("✔ 02 landing pricing");

  // 03 — Full-page composite
  await page.evaluate(() => window.scrollTo(0, 0));
  await forceReveal(page);
  await page.waitForTimeout(300);
  await page.screenshot({ path: join(OUT, "03-landing-fullpage.png"), fullPage: true });
  console.log("✔ 03 landing full-page");

  // ─── 04-20 : DASHBOARD (17 routes) ─────────────────────────────────
  const ROUTES = [
    ["/demo", "04-demo-overview"],
    ["/demo/equipes", "05-demo-equipes"],
    ["/demo/parc", "06-demo-parc"],
    ["/demo/coffre", "07-demo-coffre"],
    ["/demo/sauvegardes", "08-demo-sauvegardes"],
    ["/demo/surveillance", "09-demo-surveillance"],
    ["/demo/reseau", "10-demo-reseau"],
    ["/demo/acces", "11-demo-acces"],
    ["/demo/prestataires", "12-demo-prestataires"],
    ["/demo/connexions", "13-demo-connexions"],
    ["/demo/phishing", "14-demo-phishing"],
    ["/demo/documents", "15-demo-documents"],
    ["/demo/rapports", "16-demo-rapports"],
    ["/demo/profil", "17-demo-profil"],
    ["/demo/equipe", "18-demo-equipe-console"],
    ["/demo/facturation", "19-demo-facturation"],
    ["/demo/integrations", "20-demo-integrations"],
  ];

  for (const [path, name] of ROUTES) {
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    await setDark(page);
    await forceReveal(page);
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(300);
    await page.screenshot({ path: join(OUT, `${name}.png`), fullPage: true });
    console.log("✔", name, "←", path);
  }

  await browser.close();
  console.log(`\n✓ 20 screenshots → ./${OUT}`);
})();
