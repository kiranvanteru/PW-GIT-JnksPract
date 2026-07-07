import {test, expect} from '@playwright/test';

test("locators getByLbel", async({page})=>{
    await page.goto("https://demo.nopcommerce.com/login?returnUrl=%2F")
    await page.getByLabel("Email:").fill("GETbYLABEL")
    await page.getByLabel("Password").fill("password")
    await page.locator("//button[contains(@class,'login-button')]").click()

})