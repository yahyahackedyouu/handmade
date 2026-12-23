// QA crawl of the static site using installed Chrome (no browser download).
// Usage: node scripts/qa-site.js [baseUrl]   (default http://127.0.0.1:8787)
const { chromium } = require("playwright-core");
const fs = require("fs");
const path = require("path");

const BASE = process.argv[2] || "http://127.0.0.1:8787";
const OUT = path.join(__dirname, "..", "docs", "evidence", "screens");
fs.mkdirSync(OUT, { recursive: true });
const PAGES = ["index.html", "manifesto.html", "studio.html", "registry.html", "launch.html", "transparency.html", "404.html"];

(async () => {
  const browser = await chromium.launch({ executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe", headless: true });
  const report = [];
  // Desktop crawl
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 1000 } });
  for (const pageName of PAGES) {
    const page = await ctx.newPage();
    const errors = [], failed = [];
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text().slice(0, 220)); });
    page.on("pageerror", (e) => errors.push("PAGEERROR " + e.message));
    page.on("response", (r) => { if (r.status() >= 400) failed.push(r.status() + " " + r.url()); });
    page.on("requestfailed", (r) => failed.push("FAILED " + r.url() + " " + (r.failure() && r.failure().errorText)));
    const resp = await page.goto(BASE + "/" + pageName, { waitUntil: "networkidle", timeout: 45000 }).catch((e) => ({ status: () => "ERR " + e.message }));
    await page.waitForTimeout(pageName === "registry.html" ? 5000 : 1000);
    const title = await page.title();
    const h1 = await page.locator("h1").first().innerText().catch(() => "");
    const overflow = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
    await page.screenshot({ path: path.join(OUT, pageName.replace(".html", "") + "-desktop.png"), fullPage: true });
    report.push({ page: pageName, status: resp && resp.status ? resp.status() : "?", title, h1: h1.replace(/\n/g, " / "), errors, failed, horizontalOverflow: overflow.sw > overflow.cw + 2 ? overflow : null });
    await page.close();
  }
  await ctx.close();

  // Mobile: index + studio
  const mctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  for (const pageName of ["index.html", "studio.html", "launch.html"]) {
    const page = await mctx.newPage();
    const errors = [], failed = [];
    page.on("console", (m) => { if (m.type() === "error") errors.push(m.text().slice(0, 200)); });
    page.on("pageerror", (e) => errors.push("PAGEERROR " + e.message));
    page.on("response", (r) => { if (r.status() >= 400) failed.push(r.status() + " " + r.url()); });
    await page.goto(BASE + "/" + pageName, { waitUntil: "networkidle", timeout: 45000 });
    await page.waitForTimeout(1000);
    const overflow = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }));
    await page.screenshot({ path: path.join(OUT, pageName.replace(".html", "") + "-mobile.png"), fullPage: pageName !== "studio.html" ? false : false });
    report.push({ page: pageName + " (mobile 390px)", errors, failed, horizontalOverflow: overflow.sw > overflow.cw + 2 ? overflow : null });
    await page.close();
  }
  await mctx.close();
  await browser.close();
  const outFile = path.join(__dirname, "..", "docs", "evidence", "qa-site-report.json");
  fs.writeFileSync(outFile, JSON.stringify(report, null, 2));
  for (const r of report) console.log(JSON.stringify(r));
})().catch((e) => { console.error(e); process.exit(1); });
