/* eslint-disable */
// Generate two A4 PDF one-pagers from local HTML files via Playwright.
// Run: node scripts/generate-onepagers.mjs

import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const OUT = "public/onepagers";
mkdirSync(OUT, { recursive: true });

const DOCS = [
  { html: "scripts/onepagers/architecture.html",          pdf: "egide-architecture-tenant.pdf" },
  { html: "scripts/onepagers/pricing.html",               pdf: "egide-pricing-rentabilite.pdf" },
  { html: "scripts/onepagers/dossier.html",               pdf: "egide-dossier-complet.pdf" },
  { html: "scripts/onepagers/features-architecture.html", pdf: "egide-features-architecture.pdf" },
];

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext();
  const page = await ctx.newPage();

  for (const doc of DOCS) {
    const url = pathToFileURL(resolve(doc.html)).href;
    await page.goto(url, { waitUntil: "networkidle" });
    await page.emulateMedia({ media: "print" });
    const out = join(OUT, doc.pdf);
    await page.pdf({
      path: out,
      format: "A4",
      printBackground: true,
      margin: { top: "0", right: "0", bottom: "0", left: "0" },
    });
    console.log("✔", out);
  }

  await browser.close();
})();
