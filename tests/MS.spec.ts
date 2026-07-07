import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://demoqa.com/select-menu');
  await page.locator('.css-19bb58m').first().click();
  await page.getByRole('option', { name: 'Group 1, option 1' }).click();
  await page.locator('.css-13cymwt-control > .css-hlgwow > .css-19bb58m').first().click();
  await page.getByRole('option', { name: 'Dr.' }).click();
  await page.locator('div:nth-child(8) > .col-md-6 > .css-b62m3t-container > .css-13cymwt-control > .css-hlgwow > .css-19bb58m').click();
  await page.locator('#react-select-4-option-0').click();
  await page.locator('#react-select-4-option-2').click();
  await page.locator('#cars').selectOption(['volvo', 'saab']);
  
});