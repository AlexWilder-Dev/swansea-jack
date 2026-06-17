import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const OUT = "shots";
mkdirSync(OUT, { recursive: true });

const shots = [
  { name: "p2-home-en", url: "/en?preview=matchday", w: 1440, h: 1024, full: true },
  { name: "p2-home-cy", url: "/cy?preview=matchday", w: 1440, h: 1024, full: true },
  { name: "p2-about-en", url: "/en/about", w: 1440, h: 1024, full: true },
  { name: "p2-menus-en", url: "/en/menus", w: 1440, h: 1024, full: true },
  { name: "p2-contact-en", url: "/en/contact", w: 1440, h: 1024, full: true },
  { name: "p2-partners-en", url: "/en/partners", w: 1440, h: 1024, full: true },
  { name: "p2-book-stub-en", url: "/en/book", w: 1440, h: 900, full: false },
  { name: "p2-home-mobile-en", url: "/en?preview=upcoming", w: 390, h: 844, full: true },
];

const browser = await chromium.launch();
for (const s of shots) {
  const page = await browser.newPage({
    viewport: { width: s.w, height: s.h },
    deviceScaleFactor: 1.5,
  });
  await page.goto(`http://localhost:3000${s.url}`, { waitUntil: "networkidle" });
  await page.waitForTimeout(800);
  await page.screenshot({ path: `${OUT}/${s.name}.png`, fullPage: s.full });
  console.log("captured", s.name);
  await page.close();
}
await browser.close();
