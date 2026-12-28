import { test ,expect } from '@playwright/test'

test( 'webtable element dynamic access ', async({page})=>
{
  await page.goto("https://awesomeqa.com/webtable.html");

 const element = page.locator("#customers tr").filter({hasText:"Helen Bennett"});

 const country = element.locator('td').nth(2).innerText();
 console.log(`the country name is- ${country}`);
await expect(element.locator('td').nth(2)).toHaveText("UK");
}
)