import {test , expect} from '@playwright/test'

test('project wingify locator', async({page})=>{

    await page.goto("https://app.wingify.com/#/login");

//username
let userName_element = page.locator("#login-username");
await userName_element.fill("samrin.banu");

//password
 let password_element =   page.locator("#login-password");
   await password_element.fill("265");
//when page.pause is used the new window of pw which will help to pause debug and lcoate elemen during the execution
   await page.pause();
//click signin button
let signinButton_element = page.locator("#js-login-btn");
await signinButton_element.click();
 await page.pause();

await  page.waitForTimeout(3000);
//Assertion to validate the text

//validation error message
let errMessage_element = await page.locator("#js-notification-box-msg").innerText();

expect(errMessage_element).toContain("Your email, password, IP address or location did not match");
console.log(errMessage_element);

//xpath

//UN-input[@id='login-password']
// PWD-input[@id='login-username']
//SUBMIT-button[@id='js-login-btn']

//css selector - just remove // and @


})
