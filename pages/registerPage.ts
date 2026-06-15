import { Locator, Page } from "@playwright/test";
import fs from "fs";

const registerData = JSON.parse(
  fs.readFileSync("./test-data/register.json", "utf-8")
);

export class RegisterPage {
  page: Page;
  registerLink: Locator;
  firstName: Locator;
  lastName: Locator;
  address: Locator;
  city: Locator;
  state: Locator;
  zipCode: Locator;
  phone: Locator;
  ssn: Locator;
  username: Locator;
  password: Locator;
  confirmPassword: Locator;
  registerButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.registerLink = page.getByRole("link", { name: "Register" });

    this.firstName = page.locator("#customer\\.firstName");
    this.lastName = page.locator("#customer\\.lastName");
    this.address = page.locator("#customer\\.address\\.street");
    this.city = page.locator("#customer\\.address\\.city");
    this.state = page.locator("#customer\\.address\\.state");
    this.zipCode = page.locator("#customer\\.address\\.zipCode");
    this.phone = page.locator("#customer\\.phoneNumber");
    this.ssn = page.locator("#customer\\.ssn");
    this.username = page.locator("#customer\\.username");
    this.password = page.locator("#customer\\.password");
    this.confirmPassword = page.locator("#repeatedPassword");

    this.registerButton = page.locator('input[value="Register"]');
  }

  async registerUser(): Promise<void> {
    await this.registerLink.click();

    await this.firstName.fill(registerData.firstName);
    await this.lastName.fill(registerData.lastName);
    await this.address.fill(registerData.address);
    await this.city.fill(registerData.city);
    await this.state.fill(registerData.state);
    await this.zipCode.fill(registerData.zipCode);
    await this.phone.fill(registerData.phone);
    await this.ssn.fill(registerData.ssn);
    await this.username.fill(registerData.username);
    await this.password.fill(registerData.password);
    await this.confirmPassword.fill(registerData.confirmPassword);

    await this.registerButton.click();

    console.log("User Registered Successfully");
  }
}