import { test , expect } from '@playwright/test'

test("book an appointment ", async({page}) => {

    await page.goto('https://katalon-demo-cura.herokuapp.com/');

    //click   on make  appointmnet button
await page.locator("//a[@id='btn-make-appointment']").click();

//fill  usrname and passowrd
await page.locator("//input[@id='txt-username']").fill("John Doe");
await page.locator("//input[@id='txt-password']").fill("ThisIsNotAPassword");
await page.locator("//button[@id='btn-login']").click();
await page.waitForTimeout(2000);

let pageTitle = expect(await page.locator("h2").innerText()).toContain("Make Appointment");
console.log(pageTitle);
})
