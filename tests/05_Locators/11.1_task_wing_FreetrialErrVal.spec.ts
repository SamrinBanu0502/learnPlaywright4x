import { test ,expect, Locator} from '@playwright/test'

test("validate the error message on wingyfy free trial", async({page})=> {

await page.goto("https://wingify.com/free-trial/")


//enter email address invalid usind locator id
let email_element:Locator= page.locator("#free-trial-step1-email");
await email_element.fill("samrinbanu0502@gmail.com");

//agree term checkbock1 id
let checkbox1:Locator= page.locator("#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox");
await checkbox1.click();

//agree term checkbock2 id
let checkbox2:Locator= page.locator("#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox");
await checkbox2.click();
await page.waitForTimeout(5000);


// use classname css selector locator-custom locator
let createbutton_element:Locator= page.locator('[data-qa="page-su-submit"]').first();
if(await createbutton_element.isEnabled())
{await createbutton_element.click();}


//validate the text- cssselector-classname
const message1 = await page.locator('.invalid-input-group .invalid-reason').textContent();
console.log(message1);
expect(message1).toContain("gmail.com doesn't look like a business domain. Please use your business email.");
});
