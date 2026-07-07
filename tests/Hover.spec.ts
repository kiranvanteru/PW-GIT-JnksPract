import {test, expect} from '@playwright/test';

test ("hove pract", async ({page})=>{

    await page.goto("https://amazon.in")
    await page.locator("//span[text()='Prime']").hover();
    await page.waitForTimeout(3000);
    await expect(page.locator("//span[text()='Shopping plans starting at ']")).toHaveText("Shopping plans starting at ")
    

})