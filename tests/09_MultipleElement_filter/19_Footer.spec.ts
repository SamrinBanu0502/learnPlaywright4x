import { test, expect, Locator } from '@playwright/test'

test('footer link on testacademy websute', async ({ page }) => {
  await page.goto('https://app.thetestingacademy.com/playwright/multiple_element_filter#forgotten-password'
  )

  const footerLinks: String[] = await page.locator('footer a').allInnerTexts()
  

  for (const link of footerLinks) {
 console.log (link);
  }
})
