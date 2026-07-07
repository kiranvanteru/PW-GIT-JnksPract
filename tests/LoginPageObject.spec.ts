import {test, expect} from '@playwright/test';
import {Login} from '../pages/Login.ts';


test ("pageObjectModel", async ({page}) => {

    const LoginPageobject=new Login(page);
    await LoginPageobject.OpenApp("https://www.saucedemo.com/")
    await LoginPageobject.LoginFun("standard_user","secret_sauce")
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")

})