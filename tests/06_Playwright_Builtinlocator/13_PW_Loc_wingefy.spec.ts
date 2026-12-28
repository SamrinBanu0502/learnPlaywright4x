import { test , expect } from '@playwright/test'

test("wingify for pw locator", async({ page })=>{

//login to wingify
await page.goto("https://app.wingify.com/#/login")
//using getByRole
await page.getByRole('textbox',{name:'Email Address'}).fill("samrin")
await page.getByRole('textbox', { name: 'Password' }).fill("shsh");

await page.pause()
//---or---
// page.getByPlaceholder('Enter email ID').fill("samrinbanu")
// page.getByPlaceholder('Enter password').fill("gsgsg")

await page.locator('.checkbox-radio-icon > use').first().click();


await page.getByRole('button',{ name:'Sign in', exact: true}).click();

//validate errro message 
let msg= await page.getByText('Your email, password, IP').textContent();
console.log(msg)

let match= expect (msg).toEqual('Your email, password, IP address or location did not match');

})