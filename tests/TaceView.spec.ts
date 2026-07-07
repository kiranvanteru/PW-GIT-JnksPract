import {test, expect} from '@playwright/test';

test.beforeEach("login", async({page})=>{

    await page.goto("https://www.saucedemo.com/")
    await page.locator("#user-name").fill("standard_user")
    await page.locator("#password").fill("secret_sauce")
    await page.locator("#login-button").click()
})

test ("sample test", async ({page}) => {
    console.log("test started")
    await page.locator("//div[text()='Sauce Labs Backpack']").click()
    await page.locator("//button[@id='add-to-cart']").click()
    await page.locator("//a[@class='shopping_cart_link']").click()
    await expect(page.locator("//a//div[@class='inventory_item_name']")).toBeVisible()
    await page.locator("//button[@id='remove-sauce-labs-backpack']").click()
    await expect(page.locator("//a//div[@class='inventory_item_name']")).not.toBeVisible()

})

test("verify empty cart", async({page})=>{
    await page.locator("//a[@class='shopping_cart_link']").click()
    await expect(page.locator("//div[@class='cart_item']")).not.toBeVisible()
})      



test("logout", async({page})=>{
    await page.locator("//button[text()='Open Menu']").click()
    await page.locator("//a[text()='Logout']").click();
    await expect(page).toHaveURL("https://www.saucedemo.com/");
})