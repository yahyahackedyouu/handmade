// Renders HTML brand/promo templates to exact-size PNGs using a fresh headless Chrome.
const { chromium } = require("playwright-core");
const path = require("path");
const fs = require("fs");

const ROOT = path.join(__dirname, "..");
const TPL = path.join(ROOT, "brand", "templates");
const OUT = path.join(ROOT, "brand", "exports", "promo");
fs.mkdirSync(OUT, { recursive: true });

const jobs = [
  { file: "x-banner.html", out: "x-banner-1500x500.png", width: 1500, height: 500 },
  { file: "og-image.html", out: "og-image-1200x630.png", width: 1200, height: 630 },
  { file: "meme-too-smooth.html", out: "meme-too-smooth-1080.png", width: 1080, height: 1080 },
  { file: "meme-perfect-cheap.html", out: "meme-perfect-cheap-1080.png", width: 1080, height: 1080 },
  { file: "meme-human-stamped.html", out: "meme-human-stamped-1080.png", width: 1080, height: 1080 },
  { file: "meme-roadmap.html", out: "meme-roadmap-1080.png", width: 1080, height: 1080 },
  { file: "meme-receipts.html", out: "meme-receipts-1080.png", width: 1080, height: 1350 },
  { file: "meme-tokenomics.html", out: "meme-tokenomics-1080.png", width: 1080, height: 1080 },
  { file: "sticker-sheet.html", out: "sticker-sheet-1275x1650.png", width: 1275, height: 1650 },
];

(async () => {
  const browser = await chromium.launch({
    executablePath: "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
    headless: true,
    args: ["--allow-file-access-from-files", "--font-render-hinting=none"],
  });
  const page = await browser.newPage({ deviceScaleFactor: 1 });
  for (const job of jobs) {
    const f = path.join(TPL, job.file);
    if (!fs.existsSync(f)) { console.log("skip (missing)", job.file); continue; }
    await page.setViewportSize({ width: job.width, height: job.height });
    await page.goto("file:///" + f.replace(/\\/g, "/"), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(350);
    const outPath = path.join(OUT, job.out);
    await page.screenshot({ path: outPath, clip: { x: 0, y: 0, width: job.width, height: job.height } });
    console.log("rendered", job.out);
  }
  await browser.close();
})().catch((e) => { console.error(e); process.exit(1); });
