import {test ,expect} from '@playwright/test'

test("xpath function menthod", async({page})=>
{

   await page.goto("https://wingify.com/free-trial/");

// id #
let emailInput= page.locator("//input[@id='free-trial-step1-email']");
await emailInput.fill("abcd");

//custom data-qa   locator
 await page.locator("[data-qa='free-trial-step1-gdpr-consent-checkboxgdpr-consent-checkbox']").click();
// this is other way where we can write page.action (locator) -await page.click("[data-qa='free-trial-step1-gdpr-consent-checkboxgdpr-consent-checkbox']");
await page.locator("//button[@data-qa='page-su-submit']").first().click();
//xpath menthod
//let errMessage_xpath_contains = await page.locator("//div[contains(@class,'invalid-reason')]").first().textContent();
let errMessage_xpath_text = await  page.textContent("//div[text()='The email address you entered is incorrect.']")

console.log(errMessage_xpath_text);

expect(errMessage_xpath_text).toContain("The email address you entered is incorrect.");

})
