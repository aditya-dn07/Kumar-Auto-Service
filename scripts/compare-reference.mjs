import { chromium } from "@playwright/test";
import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";

const browser = await chromium.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: true });
const selectors = [".site-header", ".hero", "h1", ".hero-photo", ".facts-in", "#local-workshop", ".services", ".band", ".bento", ".pricing", "#our-locations", ".process", "#faqs", ".book", ".foot"];
const fontFaces = [];
for (const [family, packageName, weight, style] of [
  ...[500, 600, 700, 800].map((weight) => ["Barlow", "barlow", weight, "normal"]),
  ["Barlow Condensed", "barlow-condensed", 800, "normal"],
  ["Barlow Condensed", "barlow-condensed", 800, "italic"],
]) {
  const font = await fs.readFile(`node_modules/@fontsource/${packageName}/files/${packageName}-latin-${weight}-${style}.woff2`);
  fontFaces.push(`@font-face{font-family:"${family}";font-style:${style};font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${font.toString("base64")}) format('woff2');}`);
}

try {
  const report = [];
  for (const [name, width, height] of [["desktop", 1440, 1000], ["mobile", 390, 844]]) {
    const reference = await browser.newPage({ viewport: { width, height } });
    await reference.route("https://fonts.googleapis.com/**", (route) => route.fulfill({ contentType: "text/css", body: fontFaces.join("\n") }));
    await reference.goto(pathToFileURL(path.resolve("artifacts/reference.html")).href, { waitUntil: "networkidle" });
    await reference.evaluate(() => document.fonts.ready);
    const actual = await browser.newPage({ viewport: { width, height } });
    await actual.goto("http://localhost:3000", { waitUntil: "networkidle" });
    await actual.evaluate(() => document.fonts.ready);
    await reference.screenshot({ path: `artifacts/reference-${name}.png`, fullPage: true });
    await actual.screenshot({ path: `artifacts/home-${name}.png`, fullPage: true });
    await actual.screenshot({ path: `artifacts/home-${name}-viewport.png` });
    const measurements = [];
    for (const selector of selectors) {
      const expected = await reference.locator(selector).first().boundingBox();
      const received = await actual.locator(selector).first().boundingBox();
      const delta = Object.fromEntries(Object.keys(expected).map((key) => [key, Math.round((received[key] - expected[key]) * 100) / 100]));
      assert.ok(Object.values(delta).every((difference) => Math.abs(difference) <= 1), `${name}: ${selector} differs from the supplied HTML: ${JSON.stringify(delta)}`);
      measurements.push({ selector, delta });
    }
    report.push({ viewport: name, measurements });
    await actual.close();
    await reference.close();
  }
  await fs.writeFile("artifacts/reference-comparison.json", JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
} finally {
  await browser.close();
}
