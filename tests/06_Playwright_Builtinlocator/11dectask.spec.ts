import {test, expect } from '@playwright/test'

test('login to Browser stack dropdown',async({ page })=>{

    await page.goto("https://bstackdemo.com/signin");
    await page.locator("//div[@id='username']").click();
   await  page.locator("#react-select-2-option-0-2").click();

await page.locator("//*[@id='password']").click();  
await page.locator("#react-select-3-option-0-0").click();
await page.getByText("Log In").click();

await page.locator('.shelf-item')
  .filter({ hasText: 'iPhone 12 Pro Max' })
  .locator('.shelf-item__buy-btn')
  .click();


await page.locator(".float-cart__content").click();
await page.getByText('Checkout', { exact: true }).click();

await page.getByRole('textbox', { name: 'First Name' }).fill("samrin");
await page.getByRole('textbox', { name: 'Last Name' }).fill("samrin");
await page.getByRole('textbox', { name: 'Address' }).fill("samrin");
await page.getByRole('textbox', { name: 'State/Province' }).fill("samrin");
await page.getByRole('textbox', { name: 'Postal Code' }).fill("samrin");
await page.getByRole('button',{ name: 'Submit'}).click();
await page.waitForTimeout(3000);
const  message= await page.getByText('Your Order has been successfully placed').textContent();
console.log(message);
 expect(message).toContain('Your Order has been successfully placed.');
}
)