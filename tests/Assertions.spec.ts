import {test, expect} from '@playwright/test';

test("locators", async({page})=>{
    await page.goto("https://www.saucedemo.com/")

    await expect(page.locator("//input[@id='user-name']")).toBeVisible()
    await expect(page.locator("//input[@id='user-name']")).toBeEnabled()
    await expect(page.locator("//input[@id='login-button']")).toHaveValue("Login")
    await expect(page.locator("//input[@id='login-button']")).toHaveText("Login")


    const Ele=await page.locator("//input[@id='login-button']")
    console.log(await Ele.textContent())
    console.log(await Ele.innerText())
    console.log(await Ele.innerHTML())
    console.log(await Ele.getAttribute("value"))
    console.log(await Ele.getAttribute("class"))
    console.log(await Ele.getAttribute("id"))   



    
})