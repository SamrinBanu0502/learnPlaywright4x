import { test , expect } from '@playwright/test';

//default-90%
test('validate login', async ({ page }) => {});

test.skip('checkout with palpal', async ({ page }) => {
// this will never executes
});

test.only('validate CART 2', async ({ page }) => {
   // this functioanl will run only rest test will be ignored
});

test.fail('cart total is wrong - bug raised ', async( { page })=>{
expect(90).toBe(60)
//it will execute and  mark this testcases fil
})

test.fixme('upload 2gb file', async()=>{
//skip it as of now will fix later
})

test('full regression', async()=>{
    test.slow();
    console.log(test.info().timeout)
})

test ('validate mobile layout',async({page, browserName })=>{
test.fixme(browserName === 'webkit','safari render menu differently than chrome and firefox')
// it will skio the test case if the browser is webkit and will run for chrome and firefox
await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
})