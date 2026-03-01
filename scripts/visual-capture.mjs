#!/usr/bin/env node
/**
 * Visual capture script — takes full-page and viewport screenshots of the app.
 * Run with: npm run dev (in one terminal), then npm run visual-capture
 * Requires: npm install -D playwright
 */

import { chromium } from "playwright";
import { mkdir } from "fs/promises";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const BASE_URL = process.env.BASE_URL || "http://localhost:3000";
const OUT_DIR = path.join(__dirname, "..", "visual-captures");

async function main() {
  await mkdir(OUT_DIR, { recursive: true });
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  const viewports = [
    { name: "mobile", width: 390, height: 844 },
    { name: "tablet", width: 768, height: 1024 },
    { name: "desktop", width: 1280, height: 720 },
  ];

  try {
    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.goto(BASE_URL, { waitUntil: "domcontentloaded" });
      await page.waitForTimeout(800);

      const viewportPath = path.join(OUT_DIR, `home-${vp.name}-viewport.png`);
      await page.screenshot({ path: viewportPath, fullPage: false });
      console.log("Saved:", viewportPath);

      const fullPath = path.join(OUT_DIR, `home-${vp.name}-full.png`);
      await page.screenshot({ path: fullPath, fullPage: true });
      console.log("Saved:", fullPath);
    }
    console.log("\nDone. Screenshots in ./visual-captures/");
  } catch (e) {
    console.error("Error. Is the dev server running? Try: npm run dev");
    console.error(e.message);
    process.exit(1);
  } finally {
    await browser.close();
  }
}

main();
