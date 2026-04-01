// @ts-check
import { test, expect } from "@playwright/test";

test("has title", async ({ page }) => {
  await page.goto("https://google.com/");

  // Expect a title "to contain" a substring.
});

test("get started link", async ({ page }) => {
  await page.goto("https://gmail.com");

  // Click the get started link.
});
