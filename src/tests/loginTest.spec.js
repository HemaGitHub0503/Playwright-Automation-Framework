import { test, expect } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { HomePage } from "../pages/HomePage";

test("Login Test", async ({ page }) => {
  const loginPage = new LoginPage(page);
  await loginPage.navigateToLoginPage();
  await loginPage.fillUsername("sadhu.hema-rnkp@force.com");
  await loginPage.fillPassword("Sales@0312*");
  const HomePage = await loginPage.clickLoginBtn();
  await HomePage.expectServiceTitleToBeVisible();
});
