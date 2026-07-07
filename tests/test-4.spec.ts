import { test, expect } from '@playwright/test';


test("sample tewt", async ({ page }) => {
console.log("test started")
})

test('test', async ({ page }) => {
  await page.goto('https://demoblaze.com/');
  await page.getByRole('link', { name: 'Phones' }).click();
  await page.getByRole('link').filter({ hasText: /^$/ }).first().click();
  await expect(page.locator('h2')).toContainText('Samsung galaxy s6');
  
  // await page.getByRole('button', { name: 'Google Search' }).click()

  
  await page.getByRole('link', { name: 'Add to cart' }).click();
  await page.getByRole('link', { name: 'Cart', exact: true }).click();
  await expect(page.locator('#tbodyid')).toContainText('Samsung galaxy s6');
  await page.getByRole('button', { name: 'Place Order' }).click();
});