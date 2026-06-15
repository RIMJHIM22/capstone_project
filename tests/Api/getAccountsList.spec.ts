import { test, expect } from "@playwright/test";
import fs from "fs";

const BASE_URL =
  "https://parabank.parasoft.com/parabank/services/bank";

test("TS-04 Get Accounts List", async ({ request }) => {

    const userData = JSON.parse(
        fs.readFileSync("./test-data/userData.json", "utf-8")
    );

    const customerId = userData.customerId;

    console.log("Customer ID:", customerId);

    const response = await request.get(
        `${BASE_URL}/customers/${customerId}/accounts`
    );

    expect(response.status()).toBe(200);

    const body = await response.text();

    console.log("Accounts Response:");
    console.log(body);

});