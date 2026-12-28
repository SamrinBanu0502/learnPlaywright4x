import { test , expect, Locator} from '@playwright/test'

test('click on forget password from Me', async({page})=>{
await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter#forgotten-password"); 

//check all link and match forgotten pwd

const rightPanelLinks: string[] =  await page.locator(".list-group-item").allInnerTexts();
//--return string array
// const rightPanelLinks: string[] =  await page.locator("list-group-item").all();
// --this returns an array of locators, pointing to their respective elements.
//await page.locator("list-group-item").allTextContents-Returns an array of node.textContent values for all matching nodes.
console.log(rightPanelLinks.length);

 for (const link of rightPanelLinks){
    console.log(link);
 }

 for(const linkTextValidation of rightPanelLinks){
    if(linkTextValidation === "Forgotten Password"){
        await page.getByText(linkTextValidation).first().click();      
    }

 }
})