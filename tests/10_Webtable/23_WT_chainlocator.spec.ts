import { expect , test,Locator } from '@playwright/test'

test('locator chain', async({page})=>
{
await page.goto('https://awesomeqa.com/webtable1.html');

const row= page.locator('table[summary="Sample Table"] tbody tr');
const rowcount= await row.count();

for( let i=0; i< rowcount; i++)
{
    //nth - is playwright methid to access the row line by lione
    const rowData = await row.nth(i).locator('td').allInnerTexts();
    console.log(`Row {i + 1}:`, rowData);

}


})