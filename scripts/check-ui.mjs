import { chromium } from "@playwright/test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";

const baseURL = process.env.CHECK_URL || "http://localhost:3000";
const browser = await chromium.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
const errors = [];
const source = JSON.parse(await fs.readFile("src/lib/navigation.json", "utf8"));
page.on("pageerror", (error) => errors.push(error.message));
await fs.mkdir("artifacts", { recursive: true });

try {
  const response = await page.goto(baseURL, { waitUntil: "networkidle" });
  assert.equal(response.status(), 200);
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await page.locator("h1").count(), 1);
  await page.screenshot({ path: "artifacts/home-desktop.png", fullPage: true });
  await page.screenshot({ path: "artifacts/home-desktop-viewport.png" });

  await page.getByRole("button", { name: "Services", exact: true }).click();
  await page.locator("#svc-panel").waitFor({ state: "visible" });
  assert.equal(await page.locator("[data-category-button]").count(), 5);
  assert.equal(await page.locator("[data-service-link]:visible").count(), 4);
  await page.screenshot({ path: "artifacts/services-menu.png" });
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("#svc-panel").isVisible(), false);

  await page.getByRole("button", { name: "Services", exact: true }).focus();
  await page.keyboard.press("ArrowDown");
  await page.locator("#svc-panel a").first().waitFor();
  assert.equal(await page.evaluate(() => document.activeElement?.textContent), "Tyres");
  const serviceURLs = [...new Set(source.flatMap((group) => group.services.map((service) => `/services/${service.name.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`)))];
  for (const url of serviceURLs) {
    const result = await page.request.get(baseURL + url);
    assert.equal(result.status(), 200, `${url} should resolve`);
  }
  const slugify = (value) => value.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const locationURLs = [...new Set(source.flatMap((group) => group.services.flatMap((service) => service.locations.map((name) => `/services/${slugify(name)}`))))];
  for (const url of locationURLs) assert.equal((await page.request.get(baseURL + url)).status(), 200, url);
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Our Locations", exact: true }).click();
  assert.equal(await page.locator("#loc-panel").isVisible(), true);
  assert.equal(await page.locator("#svc-panel").isVisible(), false);
  await page.keyboard.press("Escape");
  assert.equal(await page.locator("#loc-panel").isVisible(), false);

  await page.getByRole("button", { name: "Request a Booking", exact: true }).first().click();
  const dialog = page.getByRole("dialog");
  await dialog.waitFor({ state: "visible" });
  await dialog.getByLabel("Your name", { exact: true }).fill("Website Test");
  await dialog.getByLabel("Email address", { exact: true }).fill("test@example.com");
  await dialog.getByLabel("Phone number", { exact: true }).fill("0210000000");
  await dialog.getByLabel("Preferred workshop", { exact: true }).selectOption("Lower Hutt");
  await dialog.getByLabel("Service", { exact: true }).selectOption("Car Services");
  await dialog.getByLabel("Vehicle details", { exact: true }).fill("Toyota Corolla 2020");
  await dialog.getByLabel("What can we help with?", { exact: true }).fill("Routine servicing enquiry.");
  await dialog.getByRole("button", { name: "Prepare booking enquiry" }).click();
  assert.match(await dialog.locator("pre").textContent(), /Lower Hutt/);
  const downloadEvent = page.waitForEvent("download");
  await dialog.getByRole("button", { name: "Download enquiry" }).click();
  const download = await downloadEvent;
  assert.equal(download.suggestedFilename(), "kumar-auto-booking-enquiry.txt");
  await dialog.getByRole("button", { name: "Edit your details" }).click();
  assert.equal(await dialog.getByLabel("Your name", { exact: true }).inputValue(), "Website Test");
  await page.keyboard.press("Escape");
  assert.equal(await dialog.isVisible(), false);

  assert.equal(await page.locator(".faq details").first().getAttribute("open"), "");
  await page.locator(".faq details summary").nth(1).click();
  assert.equal(await page.locator(".faq details").first().getAttribute("open"), null);
  await page.locator(".faq details summary").nth(1).click();

  for (const width of [1440, 1200, 1150, 1100, 1024, 951, 950, 768, 650, 420, 390, 360, 320]) {
    await page.setViewportSize({ width, height: 900 });
    const bounds = await page.evaluate(() => ({ width: document.documentElement.clientWidth, scroll: document.documentElement.scrollWidth }));
    assert.ok(bounds.scroll <= bounds.width, `Horizontal overflow at ${width}: ${JSON.stringify(bounds)}`);
  }
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(baseURL, { waitUntil: "networkidle" });
  await page.screenshot({ path: "artifacts/home-mobile.png", fullPage: true });
  await page.screenshot({ path: "artifacts/home-mobile-viewport.png" });
  await page.getByRole("button", { name: "Open menu" }).click();
  await page.getByRole("button", { name: "Services", exact: true }).click();
  assert.equal(await page.locator("#mobile-services-panel").isVisible(), true);
  await page.locator("[data-mobile-category]").first().click();
  const mobileMenuBounds = await page.locator("#mobile-services-panel").boundingBox();
  assert.ok(mobileMenuBounds.x >= 0 && mobileMenuBounds.x + mobileMenuBounds.width <= 390);
  await page.screenshot({ path: "artifacts/mobile-navigation.png" });
  await page.locator("[data-mobile-service-link]:visible").first().click();
  await page.waitForURL("**/services/tyres");
  assert.match(await page.locator("h1").textContent(), /TYRES/);
  assert.equal(await page.getByRole("button", { name: "Open menu" }).count(), 1);
  await page.getByRole("button", { name: "Request a Booking", exact: true }).first().click();
  await page.getByRole("dialog").waitFor({ state: "visible" });
  assert.equal(await page.getByRole("dialog").getByLabel("Service", { exact: true }).inputValue(), "Tyres");
  await page.screenshot({ path: "artifacts/mobile-booking.png" });
  await page.keyboard.press("Escape");
  assert.equal((await page.request.get(baseURL + "/services/not-a-real-service")).status(), 404);
  assert.deepEqual(errors, [], "No browser runtime errors");
  console.log(`PASS: desktop/mobile navigation, keyboard controls, ${serviceURLs.length + locationURLs.length} service routes, 13 responsive widths, FAQs, enquiry validation and download, 404, no browser errors.`);
} finally {
  await browser.close();
}
