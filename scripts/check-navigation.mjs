import { chromium, expect } from "@playwright/test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";

const baseURL = process.env.CHECK_URL || "http://localhost:3000";
const browser = await chromium.launch({ executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe", headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
const errors = [];
page.on("pageerror", (error) => errors.push(error.message));
const source = JSON.parse(await fs.readFile("src/lib/navigation.json", "utf8"));
const slug = (name) => name.toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const panel = page.locator("#svc-panel");
const categories = page.locator("[data-category-button]");
const visibleLinks = page.locator("[data-service-link]:visible");
const destinations = new Set();

try {
  await page.goto(baseURL, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  assert.equal(await panel.getByText("All workshops", { exact: true }).count(), 0, "No invented global workshop filter");
  await page.locator("#svc-btn").hover();
  await expect(panel).toBeVisible();
  await expect(panel.getByRole("button", { name: "Close services menu", includeHidden: true })).toBeHidden();
  const fixedPanelBox = await panel.boundingBox();
  assert.equal(await categories.count(), 5);
  const appearance = await panel.evaluate((element) => ({ background: getComputedStyle(element).backgroundColor, opacity: getComputedStyle(element).opacity }));
  assert.deepEqual(appearance, { background: "rgb(255, 255, 255)", opacity: "1" });

  // Crossing the gap from trigger to popup must not close it.
  const headerBox = await page.locator(".site-header").boundingBox();
  const serviceTrigger = await page.locator("#svc-btn").boundingBox();
  await page.mouse.move(serviceTrigger.x + serviceTrigger.width / 2, headerBox.y + headerBox.height + 4);
  await panel.locator("h2").hover();
  await expect(panel).toBeVisible();

  for (let index = 0; index < source.length; index++) {
    await categories.nth(index).hover();
    await expect(categories.nth(index)).toHaveAttribute("aria-expanded", "true");
    const categoryBox = await panel.boundingBox();
    assert.equal(categoryBox.height, fixedPanelBox.height, "Desktop panel height stays fixed across categories");
    assert.equal(categoryBox.y, fixedPanelBox.y, "Desktop panel top stays fixed across categories");
    assert.equal(await visibleLinks.count(), source[index].services.length);
    const locationRows = page.locator("[data-service-locations]:visible");
    for (let item = 0; item < source[index].services.length; item++) {
      const service = source[index].services[item];
      const genericURL = `/services/${slug(service.name)}`;
      assert.equal(await visibleLinks.nth(item).getAttribute("href"), genericURL);
      destinations.add(genericURL);
      assert.equal(await locationRows.nth(item).locator("a").count(), 2);
      for (const location of service.locations) {
        const expected = `/services/${slug(location)}`;
        assert.equal(await locationRows.nth(item).getByRole("link", { name: location, exact: true }).getAttribute("href"), expected);
        destinations.add(expected);
      }
    }
  }
  assert.equal(destinations.size, 42);
  const responses = await Promise.all([...destinations].map(async (url) => ({ url, status: (await page.request.get(baseURL + url)).status() })));
  for (const response of responses) assert.equal(response.status, 200, response.url);

  await categories.first().hover();
  await page.screenshot({ path: "artifacts/services-dropdown-hover.png" });
  await page.locator("#loc-btn").hover();
  await expect(page.locator("#loc-panel")).toBeVisible();
  await expect(page.getByRole("button", { name: "Close locations menu", includeHidden: true })).toBeHidden();
  await expect(panel).toBeHidden();
  await page.locator("#loc-panel h2").hover();
  const locationBox = await page.locator("#loc-panel").boundingBox();
  const locationTrigger = await page.locator("#loc-btn").boundingBox();
  assert.ok(Math.abs(locationBox.x + locationBox.width - locationTrigger.x - locationTrigger.width) <= 2);
  assert.ok(locationBox.y >= headerBox.y + headerBox.height);
  await page.screenshot({ path: "artifacts/locations-dropdown-hover.png" });
  await page.mouse.move(10, 700);
  await expect(page.locator("#loc-panel")).toBeHidden();
  await page.locator("#svc-btn").hover();
  await expect(panel).toBeVisible();
  await page.mouse.move(10, 700);
  await expect(panel).toBeHidden();

  // Keyboard operation remains available without using the pointer.
  await page.locator("#svc-btn").focus();
  await page.keyboard.press("ArrowDown");
  await expect(categories.first()).toBeFocused();
  await page.keyboard.press("ArrowDown");
  await expect(categories.nth(1)).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("End");
  await expect(categories.last()).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(panel).toBeHidden();
  await expect(page.locator("#svc-btn")).toBeFocused();

  for (const width of [1440, 1200, 1101]) {
    await page.setViewportSize({ width, height: 900 });
    await page.mouse.move(0, 0);
    await page.goto(baseURL, { waitUntil: "networkidle" });
    await page.locator("#svc-btn").hover();
    await expect(panel).toBeVisible();
    const fixedHeight = (await panel.boundingBox()).height;
    for (let index = 0; index < source.length; index++) {
      await categories.nth(index).hover();
      await expect(categories.nth(index)).toHaveAttribute("aria-expanded", "true");
      assert.equal((await panel.boundingBox()).height, fixedHeight, `Stable panel height at ${width}px`);
    }
    const box = await panel.boundingBox();
    assert.ok(box.x >= 0 && box.x + box.width <= width);
  }

  for (const width of [1100, 1024, 768, 430, 390, 360, 320]) {
    await page.setViewportSize({ width, height: width <= 390 ? 568 : 900 });
    await page.mouse.move(0, 0);
    await page.goto(baseURL, { waitUntil: "networkidle" });
    await page.getByRole("button", { name: "Open menu", exact: true }).click();
    const mobileMenu = page.getByRole("dialog", { name: "Kumar Auto Services menu", exact: true });
    await expect(mobileMenu).toBeVisible();
    assert.deepEqual(await mobileMenu.locator("[data-mobile-main-links] > *").allTextContents(), ["Home", "Pricing", "Services", "Our Locations", "About Us", "Contact"], "Mobile navigation follows the desktop order");
    assert.doesNotMatch(await mobileMenu.innerText(), /let.s get|you moving|[—–]/i);
    const mainLinksBox = await mobileMenu.locator("[data-mobile-main-links]").boundingBox();
    const initialBookingBox = await mobileMenu.getByRole("button", { name: "Request a Booking", exact: true }).boundingBox();
    assert.ok(mainLinksBox.y + mainLinksBox.height <= initialBookingBox.y, "All six navigation entries fit above booking without scrolling");
    assert.equal(await page.evaluate(() => document.body.style.overflow), "hidden");
    await mobileMenu.getByRole("button", { name: "Services", exact: true }).hover();
    assert.equal(await page.locator("[data-mobile-category]").count(), 0, "Mobile requires a tap or click");
    await mobileMenu.getByRole("button", { name: "Services", exact: true }).click();
    const phoneCategories = page.locator("[data-mobile-category]");
    assert.equal(await phoneCategories.count(), 5);
    assert.equal(await page.locator("[data-mobile-service-link]:visible").count(), 0, "Categories begin collapsed");
    await phoneCategories.nth(4).hover();
    await expect(phoneCategories.nth(4)).toHaveAttribute("aria-expanded", "false");
    await phoneCategories.nth(4).click();
    assert.equal(await page.locator("[data-mobile-service-link]:visible").count(), 2);
    await phoneCategories.nth(4).click();
    assert.equal(await page.locator("[data-mobile-service-link]:visible").count(), 0);
    await phoneCategories.first().click();
    assert.equal(await page.locator("[data-mobile-service-link]:visible").count(), 4);
    const box = await mobileMenu.boundingBox();
    assert.equal(box.x, 0);
    assert.equal(box.width, width);
    const footer = await mobileMenu.getByRole("button", { name: "Request a Booking", exact: true }).boundingBox();
    assert.ok(footer.y >= 0 && footer.y + footer.height <= box.height, "Booking remains in the viewport");
    assert.equal(await mobileMenu.evaluate((element) => element.scrollWidth <= element.clientWidth), true);
    await mobileMenu.getByRole("button", { name: "Close menu", exact: true }).click();
    await expect(mobileMenu).toHaveCount(0);
    assert.equal(await page.evaluate(() => document.body.style.overflow), "");
  }

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(baseURL, { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Open menu", exact: true }).click();
  await page.setViewportSize({ width: 1440, height: 1000 });
  await expect(page.getByRole("dialog", { name: "Kumar Auto Services menu", exact: true })).toHaveCount(0);
  assert.equal(await page.evaluate(() => document.body.style.overflow), "");
  await expect(page.locator("#svc-btn")).toBeVisible();

  const touch = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  const phone = await touch.newPage();
  phone.on("pageerror", (error) => errors.push(error.message));
  await phone.goto(baseURL, { waitUntil: "networkidle" });
  await phone.getByRole("button", { name: "Open menu", exact: true }).tap();
  const phoneMenu = phone.getByRole("dialog", { name: "Kumar Auto Services menu", exact: true });
  await expect(phoneMenu).toBeVisible();
  await expect(phoneMenu).toHaveCSS("opacity", "1");
  await phone.screenshot({ path: "artifacts/mobile-menu-home.png" });
  await phoneMenu.getByRole("button", { name: "Services", exact: true }).tap();
  await phone.screenshot({ path: "artifacts/mobile-menu-categories.png" });
  await phone.locator("[data-mobile-category]").first().tap();
  await phone.screenshot({ path: "artifacts/mobile-menu-services.png" });
  await phone.getByRole("link", { name: "Tyres Lower Hutt", exact: true }).tap();
  await phone.waitForURL("**/services/tyres-lower-hutt");
  await expect(phoneMenu).toHaveCount(0);
  await phone.getByRole("button", { name: "Open menu", exact: true }).tap();
  await phoneMenu.getByRole("button", { name: "Our Locations", exact: true }).tap();
  await phone.screenshot({ path: "artifacts/mobile-menu-locations.png" });
  assert.equal(await phone.locator("#mobile-locations-panel > a").count(), 2);
  await phoneMenu.getByRole("button", { name: "Close locations menu", exact: true }).tap();
  await expect(phoneMenu.getByRole("button", { name: "Services", exact: true })).toBeVisible();
  await phone.keyboard.press("Escape");
  await expect(phoneMenu).toHaveCount(0);
  assert.equal(await phone.evaluate(() => document.body.style.overflow), "");
  await phone.getByRole("button", { name: "Open menu", exact: true }).tap();
  await phoneMenu.getByRole("button", { name: "Request a Booking", exact: true }).tap();
  await expect(phoneMenu).toHaveCount(0);
  await expect(phone.getByRole("dialog", { name: "TELL US WHAT YOU NEED.", exact: true })).toBeVisible();
  await phone.getByRole("button", { name: "Close booking enquiry", exact: true }).tap();
  await expect(phone.getByRole("dialog")).toHaveCount(0);
  assert.equal(await phone.evaluate(() => document.body.style.overflow), "");
  await touch.close();
  assert.deepEqual(errors, []);
  console.log("PASS: unchanged desktop hover and fixed height, all 42 service/location links, mobile menu at 7 widths, touch navigation, category accordions, back/close/Escape, persistent booking CTA, body scroll restoration, no runtime errors.");
} finally {
  await browser.close();
}
