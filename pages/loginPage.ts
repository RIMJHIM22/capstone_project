import { Locator, Page } from "@playwright/test";
import fs from "fs";

const loginData = JSON.parse(fs.readFileSync("./test-data/login.json", "utf-8"));
export class LoginPage {
  page: Page;
  username: Locator;
  password: Locator;
  loginButton: Locator;

  constructor(page: Page) {
     this.page = page;
    this.username = page.locator('//input[@name="username"]');
    this.password = page.locator('//input[@name="password"]');
     this.loginButton = page.getByRole("button",{name:"Log In"});
    }  
   
async LoginUser(): Promise<void> {
    await this.username.fill(loginData.username);
    await this.password.fill(loginData.password);
    await this.loginButton.click();
     console.log("User Logged In Successfully");
     }

async loginInvalidUser(): Promise<void> {
  await this.username.fill(loginData.invalidUser.username);
  await this.password.fill(loginData.invalidUser.password);
  await this.loginButton.click();
}}