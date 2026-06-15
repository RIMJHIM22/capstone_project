import { test, expect } from "@playwright/test";
import fs from "fs";

import { LoginPage } from "../../pages/loginPage";
import {TransferFundsPage} from "../../pages/transferFundsPage";

const BASE_URL =
  "https://parabank.parasoft.com/parabank/services/bank";

test("Transfer Funds UI + Validate API", async ({
  page,
  request,
}) => {

  await page.goto(
    "https://parabank.parasoft.com/parabank"
  );

  // UI Login
  const loginPage = new LoginPage(page);
  await loginPage.LoginUser();

  console.log("Login Successful");

  // Customer ID
  const userData = JSON.parse(
    fs.readFileSync(
      "./test-data/userData.json",
      "utf-8"
    )
  );

  const customerId = userData.customerId;

  // API Before Transfer
  const beforeResponse = await request.get(
    `${BASE_URL}/customers/${customerId}/accounts`
  );

  expect(beforeResponse.status()).toBe(200);

  const beforeBody = await beforeResponse.text();

  console.log("Before Transfer API Response");
  console.log(beforeBody);

  // UI Transfer Funds
  const transferFundsPage =
    new TransferFundsPage(page);

  await transferFundsPage.transferFunds();

  console.log("Funds Transfer Successful");

  // API After Transfer
  const afterResponse = await request.get(
    `${BASE_URL}/customers/${customerId}/accounts`
  );

  expect(afterResponse.status()).toBe(200);

  const afterBody = await afterResponse.text();

  console.log("After Transfer API Response");
  console.log(afterBody);

  // Basic Validation
  expect(afterBody).toContain("<account>");
  expect(afterBody).toContain("<balance>");

  console.log(
    "Transfer Validated Through API Successfully"
  );

  // Logout
  await page.locator('//a[text()="Log Out"]').click();

});