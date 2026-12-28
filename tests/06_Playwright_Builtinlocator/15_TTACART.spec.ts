import { test, expect } from '@playwright/test'

test("tta cart locket user validation", async({page})=>
{
await page.goto("https://app.thetestingacademy.com/playwright/ttacart/");

let username_ele = page.getByRole('textbox',{name: 'username'});
await username_ele.fill('locked_out_user');

let pwd_ele= page.getByRole('textbox',{name:'Password'})
await pwd_ele.fill('tta_secret');


let loginButton = page.getByRole('button',{name:'Login'});
await loginButton.click();

let msg = await page.getByText('Epic sadface: Sorry, this user has been locked out.').textContent();
console.log(msg);

expect(msg).toEqual('Epic sadface: Sorry, this user has been locked out.')

})






