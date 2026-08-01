import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.getByRole('textbox', { name: 'Enter Name' }).click();
  await page.getByRole('textbox', { name: 'Enter Name' }).fill('Vignesh');
  await page.getByRole('textbox', { name: 'Enter Name' }).press('Tab');
  await page.getByRole('textbox', { name: 'Enter EMail' }).fill('Vickyrajaidp@gmail.com');
  await page.getByRole('textbox', { name: 'Enter Phone' }).click();
  await page.getByRole('textbox', { name: 'Enter Phone' }).fill('9360948882');
  await page.getByRole('textbox', { name: 'Address:' }).click();
  await page.getByRole('textbox', { name: 'Address:' }).fill('50 G 3rd Gandhi Nagar Test');
  await page.getByRole('radio', { name: 'Male', exact: true }).check();
  await page.getByRole('checkbox', { name: 'Saturday' }).check();
  await page.getByRole('checkbox', { name: 'Friday' }).check();
  await page.getByLabel('Country:').selectOption('germany');
  await page.getByLabel('Colors:').selectOption('blue');
  await page.getByLabel('Sorted List:').selectOption('cat');
  await page.locator('#datepicker').click();
  await page.getByRole('link', { name: '25' }).click();
  await page.locator('#txtDate').click();
  await page.getByRole('link', { name: '22' }).click();
  await page.getByPlaceholder('Start Date').fill('2026-07-24');
  await page.getByPlaceholder('End Date').fill('2026-07-23');
  await page.locator('#post-body-1307673142697428135').getByRole('button', { name: 'Submit' }).click();
});
