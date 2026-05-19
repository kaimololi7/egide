import { chromium } from "playwright";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
const DOCS = [
  ["scripts/onepagers/architecture.html", "screenshots/onepager-architecture.png"],
  ["scripts/onepagers/pricing.html",      "screenshots/onepager-pricing.png"],
];
const b = await chromium.launch();
const c = await b.newContext({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
const p = await c.newPage();
for (const [html, png] of DOCS) {
  await p.goto(pathToFileURL(resolve(html)).href, { waitUntil: "networkidle" });
  await p.screenshot({ path: png, fullPage: true });
  console.log("✔", png);
}
await b.close();
