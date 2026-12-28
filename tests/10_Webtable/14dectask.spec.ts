//  open the website  and find kabir khan from the given web table, and the URL is give-https://app.thetestingacademy.com/playwright/webtable

import { test ,expect } from '@playwright/test'
test("verify the webelemnt Kabir Khan", async({page})=>
{
await page.goto("https://app.thetestingacademy.com/playwright/webtable");


const  kabirkhan=page.getByRole('row').filter({hasText: 'Kabir.Khan'})
await  kabirkhan.getByRole('checkbox').click();

const text  =  await  kabirkhan.getByRole('cell').nth(2).innerText();
console.log(text);
});

test("Luca Greco in Page 2",async({page})=>{
    await page.goto("https://app.thetestingacademy.com/playwright/tables/webtable")
   const luca_Employee = page.locator("#employees-tbody tr").filter({hasText:'Luca Greco'})
   const pageNavigation = page.locator('#pager-nav>button')
   let found = false;
   const nextbutton = page.getByTestId('next-page');
   //traverser  throough  the pages and find the element 
   const total = await pageNavigation.count();

   for( let i =0 ; i < total; i++ )
    {
        if (await luca_Employee.count()>0)
        {
            await expect(luca_Employee)
            .toContainText('Luca Greco');

            const email =await luca_Employee.getByRole('cell').nth(3).innerText();
            console.log(`Luca Greco found! and email id is-${email}`);

            found = true;
            break;
        }
 if(!(await nextbutton.isEnabled()))
    { break;
    }
        await nextbutton.click();
    }
     expect(found).toBe(true);
});    