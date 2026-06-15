import { test, expect } from "@playwright/test";
import fs from "fs";

const BASE_URL =
  "https://parabank.parasoft.com/parabank/services/bank";

test("TS-00 Get Customer ID", async ({ request }) => {

  // Login credentials read from login.json
  const { username, password } = JSON.parse(
    fs.readFileSync("./test-data/login.json", "utf-8")
  );

  // Login API
  const response = await request.get(
    `${BASE_URL}/login/${username}/${password}`
  );

  expect(response.ok()).toBeTruthy();

  // XML Response
  const body = await response.text();

  console.log("Response Body:");
  console.log(body);

  // Extract Customer ID from XML
  const customerId = body.match(/<id>(.*?)<\/id>/)?.[1];

  console.log("Customer ID:", customerId);

  // Save customer ID in JSON file
  fs.writeFileSync(
    "./test-data/userData.json",
    JSON.stringify(
      {
        customerId: customerId
      },
      null,
      2
    )
  );

  console.log("userData.json created successfully");
});