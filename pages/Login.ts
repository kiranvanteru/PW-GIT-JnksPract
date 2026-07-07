import { Locator, Page } from "@playwright/test";

export class Login {

    readonly page: Page
    readonly usernameInput : Locator
    readonly passwordInput : Locator
    readonly loginButton : Locator


    constructor(page: Page) {

        this.page=page
        this.usernameInput=page.locator("#user-name")
        this.passwordInput=page.locator("#password")
        this.loginButton=page.locator("#login-button")

    }

    async OpenApp(url: string){
        await this.page.goto(url)
    }

    async LoginFun(username: string, password: string){
        await this.usernameInput.fill(username)
        await this.passwordInput.fill(password)
        await this.loginButton.click()
    }





}