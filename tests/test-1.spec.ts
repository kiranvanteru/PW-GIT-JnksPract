import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://artoftesting.com/samplesiteforselenium');
  await page.locator('#fname').click();
  await page.locator('#fname').fill('test');
  await page.getByRole('button', { name: 'Submit' }).click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Double-click to generate' }).click();
  await page.getByText('Male Female').click();
  await page.locator('#male').check();
  await page.getByRole('checkbox').first().check();
  await page.locator('#testingDropdown').selectOption('Performance');
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('button', { name: 'Generate Alert Box', exact: true }).click();
});