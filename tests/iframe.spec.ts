import {test, expect} from '@playwright/test';

test("iframe handling", async({page})=>{

await page.goto("https://www.w3schools.com/html/html_iframe.asp")

const frame=page.frame("W3Schools HTML Tutorial")

await frame?.locator("//a[text()='Next ❯']").click()

await frame?.locator("//a[text()='HTML Editors']").click()


})


test("iframe handling2", async({page})=>{

await page.goto("https://www.w3schools.com/html/html_iframe.asp")

const frame=page.frame("W3Schools HTML Tutorial")

await frame?.locator("//a[text()='Next ❯']").click()

await frame?.locator("//a[text()='HTML Editors']").click()


})