import { test, expect } from '@playwright/test'

test("use the css locator for testing academy login", async({ page })=>{
const email = process.env.TTACART_EMAIL;
const password = process.env.TTACART_PASSWORD;

if (!email || !password) {
    throw new Error('Set TTACART_EMAIL and TTACART_PASSWORD before running this test.');
}


//launch the URL
    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter",{
        referer :"www.google.com",
        waitUntil:'domcontentloaded',
        timeout :1000,
        signal: AbortSignal.timeout(1000)
    })

//EMAIL INPUT
let emailEle = page.locator('#email');
//input[placeholder^=student] or input[id='email']

//passowrd input
let passwordEle =page.locator("input[id='password']");

//submit button
let submitele= page.locator("button.login-btn[data-testid='login-button']");

//action
await emailEle.fill(email);
await passwordEle.fill(password);
await submitele.click();

});
