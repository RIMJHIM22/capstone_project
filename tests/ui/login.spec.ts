import { test,expect } from "@playwright/test";
import {LoginPage} from "../../pages/loginPage.ts";

test("Login User", async ({ page }) => {
 await page.goto("https://parabank.parasoft.com/parabank");
const loginPage = new LoginPage(page);
await loginPage.LoginUser();

//assertion for checking if the user is redirected to correcr page
await expect(page).toHaveURL("https://parabank.parasoft.com/parabank/overview.htm");

    // Screenshot after login 
await page.screenshot({ path: "screenshots/LoginSuccess.png",fullPage: true});
await page.pause();
});
