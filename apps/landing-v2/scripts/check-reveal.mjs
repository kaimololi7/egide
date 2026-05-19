import { chromium } from "playwright";
const b = await chromium.launch();
const c = await b.newContext({ viewport: { width: 1440, height: 900 } });
const p = await c.newPage();
await p.goto("http://localhost:3200/", { waitUntil: "networkidle" });
await p.waitForTimeout(2000);
const status = await p.evaluate(() => {
  const html = document.documentElement;
  const reveals = Array.from(document.querySelectorAll(".reveal"));
  const first = reveals[0];
  return {
    htmlClasses: html.className,
    htmlDataTheme: html.getAttribute("data-theme"),
    totalReveals: reveals.length,
    visibleReveals: reveals.filter((r) => r.classList.contains("is-visible")).length,
    firstRevealOpacity: window.getComputedStyle(first).opacity,
    firstRevealTransform: window.getComputedStyle(first).transform,
    firstRevealClasses: first.className,
    firstRevealBBox: first.getBoundingClientRect(),
  };
});
console.log(JSON.stringify(status, null, 2));
await b.close();
