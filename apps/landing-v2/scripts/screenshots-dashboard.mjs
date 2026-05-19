/* eslint-disable */
// Capture screenshots of every dashboard mock route.
// Usage: node scripts/screenshots-dashboard.mjs

import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { join } from "node:path";

const OUT = "screenshots/dashboard";
mkdirSync(OUT, { recursive: true });

const VIEWPORT = { width: 1440, height: 900 };
const BASE = "http://localhost:3200";

const ROUTES = [
  { path: "/demo", name: "01-vue-ensemble" },
  { path: "/demo/equipes", name: "02-mes-equipes" },
  { path: "/demo/parc", name: "03-mon-parc" },
  { path: "/demo/coffre", name: "04-coffre-fort" },
  { path: "/demo/sauvegardes", name: "05-sauvegardes" },
  { path: "/demo/surveillance", name: "06-surveillance-247" },
  { path: "/demo/reseau", name: "07-reseau-filtrage" },
  { path: "/demo/acces", name: "08-gestion-acces" },
  { path: "/demo/prestataires", name: "09-acces-prestataires" },
  { path: "/demo/connexions", name: "10-connexions-securisees" },
  { path: "/demo/phishing", name: "11-sensibilisation-phishing" },
  { path: "/demo/documents", name: "12-documents-audit" },
  { path: "/demo/rapports", name: "13-rapports-assurance" },
  { path: "/demo/profil", name: "14-mon-profil" },
  { path: "/demo/equipe", name: "15-equipe-console" },
  { path: "/demo/facturation", name: "16-facturation" },
  { path: "/demo/integrations", name: "17-integrations" },
];

async function setTheme(page, theme) {
  await page.evaluate((t) => {
    localStorage.setItem("egide-theme", t);
    document.documentElement.setAttribute("data-theme", t);
  }, theme);
  await page.waitForTimeout(250);
}

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: VIEWPORT, deviceScaleFactor: 2 });
  const page = await ctx.newPage();

  // Prime theme on first navigation
  await page.goto(BASE + "/demo", { waitUntil: "networkidle" });
  await setTheme(page, "dark");

  for (const r of ROUTES) {
    await page.goto(BASE + r.path, { waitUntil: "networkidle" });
    await setTheme(page, "dark");
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(500);
    // Full-page capture so the whole mock is visible
    await page.screenshot({
      path: join(OUT, r.name + ".png"),
      fullPage: true,
    });
    console.log("✔", r.name, "←", r.path);
  }

  await browser.close();
  console.log(`\n✓ ${ROUTES.length} dashboard screenshots → ./${OUT}`);
})();
