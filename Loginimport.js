import { expect } from '@playwright/test';

export class Loginimport {
  constructor(page) {
    this.page = page;
    this.usernameField = page.locator('#name');
    this.emailField = page.locator('#email');
    this.phoneField = page.locator('#phone');
    this.addressField = page.locator('#textarea');
    this.GenderField = page.locator('#male');
    this.CountryField = page.locator('#country');

  }

  async goto() {
    await this.page.goto('https://testautomationpractice.blogspot.com/');
  }

  async fillContactForm(username, email, phone, address, gender, country) {
    await this.usernameField.fill(username);
    await this.emailField.fill(email);
    await this.phoneField.fill(phone);
    await this.addressField.fill(address);
    await this.page.locator(`#${gender}`).check();
    await this.CountryField.selectOption({ label: country });
  }

 
}
