const { test, expect } = require("@playwright/test");

test.only("Work with Elements", async ({ page }) => {
  await page.goto(
    "https://www.amazon.com/s?k=ipad+case&crid=3E3P9HY7NCLTS&sprefix=%2Caps%2C382&ref=nb_sb_ss_recent_2_0_recent",
  );
  const listOfItems = await page.locator(".a-carousel-col");
  const countOfItems = await listOfItems.count();
  for (let i = 0; i < countOfItems; i++) {
    console.log(await listOfItems.nth(i).textContent());
    console.log(
      await listOfItems
        .nth(i)
        .evaluate((el) => window.getComputedStyle(el).color),
    );
  }
  await page.pause();
  console.log(countOfItems);
});
