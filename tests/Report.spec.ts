import {test, expect} from '@playwright/test';

test.beforeEach("locators", async({page})=>{
    await page.goto("https://www.saucedemo.com/")
    await page.locator("//input[@id='user-name']").fill("standard_user")
    await page.locator("#password").fill("secret_sauce")
    await page.locator("input#login-button").click()

})

test("report gen", async({page})=>{

    await expect(await page.locator("//a//div[text()='Sauce Labs Backpack']")).toBeEnabled()


})

test("report gen 2", async({page})=>{

    await page.locator("#add-to-cart-sauce-labs-backpack").click()
    await page.locator("//a[@class='shopping_cart_link']").click()
    await expect(page.locator("//div[text()='Sauce Labs Backpack']")).toBeVisible()


})