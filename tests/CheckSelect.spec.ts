import{test, expect} from '@playwright/test';

test("check and select practice", async({page})=>{

    await page.goto("https://artoftesting.com/samplesiteforselenium")

    await page.locator("#fname").fill("text box value")

    await page.locator("//button[@id='idOfButton']").click()

    await page.locator("#male").check()

    await page.locator("//input[@class='Automation']").check()

    await page.locator('#testingDropdown').selectOption('Performance');
    await page.locator('#testingDropdown').selectOption('Manual');
    await page.locator('#testingDropdown').selectOption('Database');
    

})