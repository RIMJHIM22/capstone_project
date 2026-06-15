import { test, expect } from "@playwright/test";
import fs from "fs";

const BASE_URL =
  "https://parabank.parasoft.com/parabank/services/bank";

test("TS-14 API Response Time Validation", async ({ request }) => {

  // Read Customer ID
  const userData = JSON.parse(
    fs.readFileSync("./test-data/userData.json", "utf-8")
  );

  const customerId = userData.customerId;

  console.log("Customer ID:", customerId);

  // Start Timer
  const startTime = Date.now();

  const response = await request.get(
    `${BASE_URL}/customers/${customerId}/accounts`
  );

  // End Timer
  const endTime = Date.now();

  const responseTime = endTime - startTime;

  console.log(`Response Time: ${responseTime} ms`);

  expect(response.status()).toBe(200);

  // Response time should be less than 5 seconds
  expect(responseTime).toBeLessThan(5000);

  console.log("Response Time Validation Passed");
});