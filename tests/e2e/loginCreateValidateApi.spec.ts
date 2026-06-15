import { test, expect } from "@playwright/test";
import fs from "fs";

import { LoginPage } from "../../pages/loginPage";
import OpenAccountPage from "../../pages/openAccountPage";

const BASE_URL =
  "https://parabank.parasoft.com/parabank/services/bank";

test("Hybrid 1 - Login → Create Account → Validate API → Logout",
  async ({ page, request }) => {

    // Login
    await page.goto(
      "https://parabank.parasoft.com/parabank"
    );

    const loginPage = new LoginPage(page);
    await loginPage.LoginUser();

    console.log("Login Successful");

    // Create Savings Account
    const openAccountPage = new OpenAccountPage(page);
    await openAccountPage.createSavingsAccount();

    console.log("Savings Account Created Successfully");

    // Read Customer ID
    const userData = JSON.parse(
      fs.readFileSync(
        "./test-data/userData.json",
        "utf-8"
      )
    );

    const customerId = userData.customerId;

    console.log("Customer ID:", customerId);

    // API Validation
    const response = await request.get(
      `${BASE_URL}/customers/${customerId}/accounts`
    );

    expect(response.status()).toBe(200);

    const body = await response.text();

    console.log("Accounts Response:");
    console.log(body);

    // Validations
    expect(body).toContain("<accounts>");
    expect(body).toContain("<account>");
    expect(body).toContain("<balance>");
    expect(body).toContain("<type>");

    console.log("API Validation Successful");

    // Logout
    await page.locator('//a[text()="Log Out"]').click();

    console.log("User Logged Out Successfully");
});

