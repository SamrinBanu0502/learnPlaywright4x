import { test, expect } from '@playwright/test'

//desktop view
test('validate the UI using desktop view', async ({ browser }) => {
  const context = await browser.newContext({
    viewport:{width:1280, height:720},
    locale: 'fr-FR',
    timezoneId: 'Europe/Paris',
    geolocation: { longitude: 2.3522, latitude: 48.8566 },
    permissions: ['geolocation']
  })
  const page = await context.newPage();
  test.slow();
  await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
})
//mobile view
 test ('mobile view', async({browser})=>{
  const context2 =await browser.newContext({
    viewport: { width : 375, height: 667 },
    timezoneId: 'America/New_York',
    geolocation: { longitude: -74.0060, latitude: 40.7128 },
    permissions:   ['geolocation']
  })
  const page2 = await context2.newPage();
  test.slow();
  await page2.goto('https://app.thetestingacademy.com/playwright/ttacart/');
  })

//npx playwright test tests\04_BCP_Browsercustomise\09_TTACART_DESKTOP_MOBILE.spec.ts