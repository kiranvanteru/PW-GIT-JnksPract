import {test, expect} from '@playwright/test'

test("locators", async({page})=>{

  await page.goto("https://www.saucedemo.com/")

  await page.locator("//input[@id='user-name']").fill("standard_user")
  await page.locator("#password").fill("secret_sauce")

  await page.locator("input#login-button").click()

  console.log(page.title)

await expect(page.locator("#item_4_title_link")).toBeEnabled()

  // await page.locator("#item_4_title_link").click()

  // await page.locator("//a", {hasText:"Sauce Labs Backpack"}).click()
  // await page.locator("//div[@class='inventory_details_name large_size']").isVisible()

  await page.locator(".inventory_item_name", {hasNotText:/Sauce.*/}).click


  

})