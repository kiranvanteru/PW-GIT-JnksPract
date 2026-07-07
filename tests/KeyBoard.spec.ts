import{test, expect} from '@playwright/test'

test ("keyboard ops", async({page})=>{

    await page.goto("https://testpages.eviltester.com/pages/forms/html-form/")

    const text=page.locator("//tbody//tr//td//textarea[text()='Comments...']")

    await text.press("Control+a")
    await page.waitForTimeout(2000)
    await text.press("Backspace")
    await page.waitForTimeout(2000)
    await text.press("a+B+C")
    await page.waitForTimeout(2000)
    await text.press("Control+a+x")
    await page.waitForTimeout(2000)

    const name=page.locator("//input[@name='username']")

    await name.press("Control+v")
    await page.waitForTimeout(2000)
    await name.press("ArrowLeft+ArrowLeft+ArrowLeft")
    await page.waitForTimeout(2000)
    await name.press("Z")
    await page.waitForTimeout(2000)
    await page.keyboard.press("PageDown")
    await page.waitForTimeout(2000)
    await page.keyboard.press("PageUp")
    await page.waitForTimeout(2000)



})