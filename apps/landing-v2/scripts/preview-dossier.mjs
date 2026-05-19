import { chromium } from "playwright";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { mkdirSync } from "node:fs";

mkdirSync("screenshots/dossier", { recursive: true });

const b = await chromium.launch();
const c = await b.newContext({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
const p = await c.newPage();
await p.goto(pathToFileURL(resolve("scripts/onepagers/dossier.html")).href, { waitUntil: "networkidle" });

// Screenshot each page separately by scrolling
const pageCount = 11;
for (let i = 0; i < pageCount; i++) {
  await p.evaluate((idx) => {
    const pages = document.querySelectorAll(".page");
    pages[idx]?.scrollIntoView({ behavior: "instant", block: "start" });
  }, i);
  await p.waitForTimeout(150);
  const path = `screenshots/dossier/page-${String(i + 1).padStart(2, "0")}.png`;
  await p.screenshot({ path, clip: { x: 0, y: 0, width: 794, height: 1123 } });
  console.log("✔", path);
}
await b.close();
