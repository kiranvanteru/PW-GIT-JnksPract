import { test, expect } from '@playwright/test';

import Logindata from '../TestData/Login.json';
import data from '../TestData/Data1.json';

test.beforeEach('test', async ({ page }) => {
  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
  
  await page.getByRole('textbox', { name: 'Username' }).fill(Logindata.username);
  
  await page.getByRole('textbox', { name: 'Password' }).fill(Logindata.password);
  await page.getByRole('button', { name: 'Login' }).click();
});

test("verify dashboard", async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();
});



test('test1', async ({ page }) => {

  await page.getByRole('link', { name: 'Recruitment' }).click();
  await page.getByRole('button', { name: ' Add' }).click();
  
  await page.getByRole('textbox', { name: 'First Name' }).fill(data.fname);
  
  await page.getByRole('textbox', { name: 'Middle Name' }).fill(data.mname);
  
  await page.getByRole('textbox', { name: 'Last Name' }).fill(data.lname);
  
  await page.getByRole('textbox', { name: 'Type here' }).first().fill(data.email);
  await page.getByRole('button', { name: 'Save' }).click();
  });
