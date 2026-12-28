import { test , expect } from '@playwright/test'

test('locate element using has pseudoclass of css', async({page})=>{

   await page.goto('https://app.thetestingacademy.com/playwright/webtable');

   await page.locator("tr:has(td:text('Rohan.Mehta'))")
   .locator('input').first().click();

   await page.waitForTimeout(5000);

})