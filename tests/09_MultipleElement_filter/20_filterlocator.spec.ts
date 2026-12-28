import { test, expect,Locator } from '@playwright/test'

test("apptestingacadem filter", async({page})=>
{
await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter#forgotten-password");

const link=page.locator('a.list-group-item')
const  forgetlink = link.filter({hasText:'Forgotten Password'});
forgetlink.click();
console.log( forgetlink.getAttribute("href"));


await link.filter({hasText:'Order History'}).click();


})