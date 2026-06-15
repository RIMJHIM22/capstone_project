import { Locator, Page } from "@playwright/test";
import fs from "fs";

const transferData = JSON.parse(
  fs.readFileSync("./test-data/transferFunds.json", "utf-8")
);

export class TransferFundsPage {
  page: Page;
  transferFundsLink: Locator;
  amount: Locator;
  fromAccount: Locator;
  toAccount: Locator;
  transferButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.transferFundsLink = page.getByRole("link", {
      name: "Transfer Funds",
    });

    this.amount = page.locator("#amount");

    this.fromAccount = page.locator("#fromAccountId");

    this.toAccount = page.locator("#toAccountId");

    this.transferButton = page.getByRole("button", {
      name: "Transfer",
    });
  }

  async transferFunds(): Promise<void> {

    await this.transferFundsLink.click();

    // Wait for dropdowns to load
    await this.page.waitForLoadState("networkidle");

    await this.amount.fill(transferData.amount);

    // Print available accounts
    const fromOptions = await this.fromAccount
      .locator("option")
      .allTextContents();

    const toOptions = await this.toAccount
      .locator("option")
      .allTextContents();

    console.log("From Accounts:", fromOptions);
    console.log("To Accounts:", toOptions);

    // Select first account
    await this.fromAccount.selectOption({ index: 0 });

    // Select second account only if exists
    if (toOptions.length > 1) {
      await this.toAccount.selectOption({ index: 1 });
    } else {
      await this.toAccount.selectOption({ index: 0 });
      console.log(
        "Only one account available in To Account dropdown"
      );
    }

    await this.transferButton.click();

    console.log("Funds transferred successfully");
  }
}

export default TransferFundsPage;