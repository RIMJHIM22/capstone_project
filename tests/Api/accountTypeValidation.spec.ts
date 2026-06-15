import { test, expect } from "@playwright/test";
import fs from "fs";

const BASE_URL =
  "https://parabank.parasoft.com/parabank/services/bank";

test("TS-05 Account Type Validation", async ({ request }) => {

  // Read Customer ID
  const userData = JSON.parse(
    fs.readFileSync("./test-data/userData.json", "utf-8")
  );

  const customerId = userData.customerId;

  console.log("Customer ID:", customerId);

  // Get Accounts API
  const response = await request.get(
    `${BASE_URL}/customers/${customerId}/accounts`
  );

  expect(response.status()).toBe(200);

  const body = await response.text();

  console.log("Accounts Response:");
  console.log(body);

  // Validate important fields
  expect(body).toContain("<id>");
  expect(body).toContain("<customerId>");
  expect(body).toContain("<type>");
  expect(body).toContain("<balance>");

  // Count account types
  const checkingCount =
    (body.match(/CHECKING/g) || []).length;

  const savingsCount =
    (body.match(/SAVINGS/g) || []).length;

  console.log("Checking Accounts:", checkingCount);
  console.log("Savings Accounts:", savingsCount);

  // Validation
  expect(checkingCount + savingsCount).toBeGreaterThan(0);

  console.log("Account Type Validation Passed");
});