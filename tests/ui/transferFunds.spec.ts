import { test } from "@playwright/test";
import { LoginPage } from "../../pages/loginPage";
import { TransferFundsPage } from "../../pages/transferFundsPage";

test("Transfer Funds", async ({ page }) => {

    await page.goto("https://parabank.parasoft.com/parabank");

    const loginPage = new LoginPage(page);
    const transferFundsPage = new TransferFundsPage(page);

    // Login
    await loginPage.LoginUser();

    // Transfer Funds
    await transferFundsPage.transferFunds();
     await page.screenshot({path:"screenshots/TranferFunds.png"})

});