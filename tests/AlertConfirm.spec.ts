import{test, expect} from '@playwright/test'

test("alert confirm", async({page})=>{

    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");

    page.on("dialog", dialog =>{

        expect(dialog.type()).toEqual("confirm")
        expect(dialog.message()).toEqual("I am a JS Confirm")
        dialog.dismiss()
    })

    await page.locator("//button[text()='Click for JS Confirm']").click()
    await expect(page.locator("//div//p[@id='result']")).toHaveText("You clicked: Cancel")
})