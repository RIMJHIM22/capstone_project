import { test } from "@playwright/test";
import { RegisterPage } from "../../pages/registerPage.ts";

test("Register User", async ({ page }) => {
  await page.goto("https://parabank.parasoft.com/parabank");

  const registerPage = new RegisterPage(page);

  await registerPage.registerUser();
  await page.screenshot({path:"screenshots/Register.png"});
  await page.pause();
});