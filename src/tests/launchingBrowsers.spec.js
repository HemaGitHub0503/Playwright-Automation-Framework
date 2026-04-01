const { chromium, test } = require("@playwright/test");

test("Without fixture", async () => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto("https://google.com");
  console.log("Title", await page.title());
  await browser.close();
});
//launching browser with fixture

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

//switching between tabs
test("switching between tabs", async ({ browser }) => {
  const context1 = await browser.newContext();
  const page1 = await context1.newPage();
  const context2 = await browser.newContext();
  const page2 = await context2.newPage();
  await page1.goto("https://google.com");
  console.log(await page1.title());
  await page2.goto("https://gmail.com");
  console.log(await page2.title());
});
