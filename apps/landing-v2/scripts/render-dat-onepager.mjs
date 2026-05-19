/* eslint-disable */
// Render the DAT 10-page one-pager from docs/dat/onepager.html to PDF.
// Run from apps/landing-v2:   node scripts/render-dat-onepager.mjs
// Output: ../../docs/dat/egide-onepager.pdf

import { chromium } from "playwright";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const HTML = resolve(process.cwd(), "../../docs/dat/onepager.html");
const PDF = resolve(process.cwd(), "../../docs/dat/egide-onepager.pdf");

const browser = await chromium.launch();
const ctx = await browser.newContext();
const page = await ctx.newPage();

await page.goto(pathToFileURL(HTML).href, { waitUntil: "networkidle" });

await page.pdf({
  path: PDF,
  format: "A4",
  printBackground: true,
  preferCSSPageSize: true,
  margin: { top: "0", right: "0", bottom: "0", left: "0" },
});

await browser.close();
console.log(`OK · PDF rendered → ${PDF}`);
