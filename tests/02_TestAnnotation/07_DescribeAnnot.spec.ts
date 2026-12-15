import { test, expect } from '@playwright/test'

//test.describe use to wrap the related test cases and give a name to the group of test cases
//DEFAULT IS SERIAL ORDER OF EXECUTION AND WE CAN WRITE PARALLEL
test.describe('LOGIN TESTCASES', () => {
  test('LOGIN TEST 1: VALID LOGIN', async ({ page }) => {
    //launch the browser
    await page.goto('https://app.thetestingacademy.com/playwright/ttacart/')
  })

  test('LOGIN TEST 2: INVALID LOGIN', async ({ page }) => {
    await page.goto('https://app.thetestingacademy.com/playwright/ttacart/')
  })
  test.fixme('TEST TO FIX HENCE SKIP:VER EXCUTE', async () => {
    //skip it as of now will fix later
  })
  test.skip('checkout with palpal:NEVER EXCUTE', async ({ page }) => {
    // this will never executes
  })
})
