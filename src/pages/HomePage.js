import { page, expect, test } from "@playwright/test";

class HomePage {
  constructor(page) {
    this.page = page;
  }
  async expectServiceTitleToBeVisible() {
    await expect(this.page).toHaveTitle("Verify Your Identity | Salesforce");
  }
}
module.exports = { HomePage };
