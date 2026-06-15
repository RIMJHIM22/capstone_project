import { test, expect } from "@playwright/test";
import { LoginPage } from "../../pages/loginPage";

test("TS-05 Invalid Login", async ({ page }) => {

  await page.goto(
    "https://parabank.parasoft.com/parabank/index.htm"
  );

  const loginPage = new LoginPage(page);

  await loginPage.loginInvalidUser();

  //assertion for checking if error message is showing 
await expect(page.locator("text=The username and password could not be verified.")
).toBeVisible();

  console.log("Invalid Login Validation Successful");
   
  await page.screenshot({path:"./screenshots/InvalidLogin.png", fullPage:true});
});