import { Locator, Page } from "@playwright/test";
import fs from "fs";

const openAccountData = JSON.parse(fs.readFileSync("./test-data/openAccount.json", "utf-8")
);

export class OpenAccountPage {
  page: Page;
  openAccountLink: Locator;
  accountTypeDropdown: Locator;
  fromAccountDropdown: Locator;
  openAccountButton: Locator;

  constructor(page: Page) {
this.page = page;
this.openAccountLink = page.locator('//a[@href="openaccount.htm"]');
this.accountTypeDropdown = page.locator("#type");
this.fromAccountDropdown = page.locator("#fromAccountId");
this.openAccountButton = page.locator('input[value="Open New Account"]');
  }

  async createSavingsAccount(): Promise<void> {
await this.openAccountLink.click();
await this.accountTypeDropdown.selectOption({label: openAccountData.account, });

    await this.fromAccountDropdown.selectOption({
      index: 0,
    });

    await this.openAccountButton.click();

    await this.page.waitForTimeout(3000);

    console.log("Current URL:");
    console.log(await this.page.url());

    console.log("Page Title:");
    console.log(await this.page.title());

    await this.page.screenshot({
      path: "./screenshots/OpenAccountSuccess.png",
      fullPage: true,
    });

    console.log("Savings Account Created Successfully");
  }
}

export default OpenAccountPage;