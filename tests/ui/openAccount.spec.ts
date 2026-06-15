import { test,expect } from "@playwright/test";
import { LoginPage } from "../../pages/loginPage";
import OpenAccountPage from "../../pages/openAccountPage";

test("Create Savings Account", async ({ page }) => {

  await page.goto(
    "https://parabank.parasoft.com/parabank/index.htm"
  );

  const loginPage = new LoginPage(page);
  await loginPage.LoginUser();

  const openAccountPage = new OpenAccountPage(page);
  await openAccountPage.createSavingsAccount();

  //assertion for checking if the account is created
  await expect( page.getByText("Account Opened!")).toBeVisible();

 await page.pause();

});
