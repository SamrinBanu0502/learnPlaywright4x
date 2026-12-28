import { test ,expect } from '@playwright/test'

test( 'webtable element dynamic access ', async({page})=>
{

  await page.goto("https://awesomeqa.com/webtable.html");

  //access web element dyanmically
  // helen -//table[@id='customers']/tbody/tr[5]/td[2]

  const firstElem = "//table[@id='customers']/tbody/tr["
  const secElem= "]/td["
  const thirdElem= "]"

  const row = await page.locator("//table[@id='customers']/tbody/tr").count();
  const column = await page.locator("//table[@id='customers']/tbody/tr[5]/td").count();

  for (let i = 2; i <=row ; i++)
{
    for (let j =1 ;j<= column ; j++){
            const dynamicpath = `${firstElem}${i}${secElem}${j}${thirdElem}`
            const data= await page.locator(dynamicpath).innerText();

            if( data.includes('Helen Bennett'))
            {
                const countrypath = `${dynamicpath}//following-sibling::td`;
                const country = await page.locator(countrypath).innerText();
                console.log(`helen belong to this country-${country}`)
            }
    }
        
    }


})