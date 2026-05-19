/* eslint-disable */
// 20 captures: landing (2) + dashboard MSSP + dirigeant + 16 demo routes.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const OUT = "screenshots/analyse-20-v2";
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

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: VIEWPORT, deviceScaleFactor: 2 });
  const page = await ctx.newPage();

  // 01 — Landing hero
  await page.goto(BASE + "/", { waitUntil: "networkidle" });
  await setDark(page);
  await page.waitForTimeout(800);
  await page.screenshot({ path: join(OUT, "01-landing-hero.png") });
  console.log("✔ 01 landing hero");

  // 02 — Landing fullpage
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(300);
  await page.screenshot({ path: join(OUT, "02-landing-fullpage.png"), fullPage: true });
  console.log("✔ 02 landing fullpage");

  // 03 — MSSP console overview (the "portefeuille")
  await page.goto(BASE + "/demo", { waitUntil: "networkidle" });
  await setDark(page);
  await page.waitForTimeout(1600);
  await page.screenshot({ path: join(OUT, "03-mssp-overview.png"), fullPage: true });
  console.log("✔ 03 MSSP overview");

  // 04 — Executive view (the new simplified dirigeant space)
  await page.goto(BASE + "/demo/dirigeant", { waitUntil: "networkidle" });
  await setDark(page);
  await page.waitForTimeout(800);
  await page.screenshot({ path: join(OUT, "04-espace-dirigeant.png"), fullPage: true });
  console.log("✔ 04 espace dirigeant");

  // 05-20 — 16 demo routes (omitting only /demo/connexions to keep parity at 20)
  const ROUTES = [
    ["/demo/equipes", "05-equipes"],
    ["/demo/parc", "06-parc"],
    ["/demo/coffre", "07-coffre"],
    ["/demo/sauvegardes", "08-sauvegardes"],
    ["/demo/surveillance", "09-surveillance"],
    ["/demo/reseau", "10-reseau"],
    ["/demo/acces", "11-acces"],
    ["/demo/prestataires", "12-prestataires"],
    ["/demo/phishing", "13-phishing"],
    ["/demo/documents", "14-documents"],
    ["/demo/rapports", "15-rapports"],
    ["/demo/profil", "16-profil"],
    ["/demo/equipe", "17-equipe-console"],
    ["/demo/facturation", "18-facturation"],
    ["/demo/integrations", "19-integrations"],
    ["/demo/connexions", "20-connexions"],
  ];

  for (const [path, name] of ROUTES) {
    await page.goto(BASE + path, { waitUntil: "networkidle" });
    await setDark(page);
    await page.waitForTimeout(900);
    await page.screenshot({ path: join(OUT, name + ".png"), fullPage: true });
    console.log("✔", name);
  }

  await browser.close();
  console.log(`\n✓ 20 screenshots → ./${OUT}`);
})();
