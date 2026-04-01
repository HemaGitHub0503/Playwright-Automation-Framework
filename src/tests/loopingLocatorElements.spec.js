const { test, expect } = require("@playwright/test");
test("Launching with fixture", async ({ page }) => {
  await page.goto("https://google.com");
  await page.getByTitle("Search").fill("Hey you are right", { delay: 300 });
  await page.screenshot({ path: "screenshort.png", fullPage: true });
  await page.pause();
  await page.getByTitle("Search").fill("Playwright tutorials", { delay: 500 });
  await page.screenshot({ path: `screenshort-${Date.now()}.png` });
  await page.setViewportSize({ width: 500, height: 800 });
  await page.screenshot({ path: "viewport.png" });
  await page.pause();
  console.log("Browser launched", await page.title());
});
