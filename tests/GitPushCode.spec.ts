import{test, expect} from '@playwright/test';

test('Git Push Code', async ({ page }) => {
    await page.goto("https://www.facebook.com/");
    await page.waitForTimeout(5000);
    console.log("fir got pract print: "+ await page.title())
    console.log(await page.title())
});