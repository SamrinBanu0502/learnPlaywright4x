import {test,expect } from '@playwright/test'

test.use({
 storageState:'./user-session.json',
 screenshot: 'only-on-failure',
});
   
test('session storage-test1',async({page})=>{

    page.goto("https://app.wingify.com/#/dashboard?accountId=1319532");
    await expect(page).toHaveURL(/dashboard/);
    console.log("Dashboard loaded — no login needed ✅");
    await page.pause();
});

test('session storage-test2',async({page})=>{

    page.goto("https://app.wingify.com/#/dashboard?accountId=1319532");
    await expect(page).toHaveURL(/dashboard/);
    console.log("Dashboard loaded — no login needed ✅");
    await page.pause();
});

test('session storage-test3',async({page})=>{

    page.goto("https://app.wingify.com/#/dashboard?accountId=1319532");
    await expect(page).toHaveURL(/dashboard/);
    console.log("Dashboard loaded — no login needed ✅");
    await page.pause();
});

