import { test } from "@playwright/test";
import { HomePage } from "./HomePage";
import { error } from "node:console";
class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInputSelector = this.page.locator("#username");
    this.passwordInputSelector = this.page.locator("#password");
    this.loginButtonSelector = this.page.locator("#Login");
  }

  async navigateToLoginPage() {
    await this.page.goto("https://power-enterprise-3932.my.salesforce.com/");
  }

  async fillUsername(username) {
    await this.usernameInputSelector.fill(username);
  }
  async fillPassword(password) {
    await this.passwordInputSelector.fill(password);
  }
  async clickLoginBtn() {
    await Promise.all([
      this.page.waitForNavigation(), // Wait for load
      this.loginButtonSelector.click(),
    ]);
    return new HomePage(this.page);
    /* await this.loginButtonSelector.click().catch((error) => {
      console.log(`Error clicking login button:${error}`);
      throw error;

      return new HomePage(this.page);
    }); */
  }
}

module.exports = { LoginPage };
