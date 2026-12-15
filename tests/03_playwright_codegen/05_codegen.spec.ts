import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://app.thetestingacademy.com/playwright/ttacart/');
  await page.locator('[data-test="username"]').click();

  await page.locator('[data-test="username"]').fill('abs');
  await page.locator('[data-test="username"]').press('Tab');
  await page.locator('[data-test="password"]').fill('admin');
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('[data-test="error"]')).toContainText('Epic sadface: Username and password do not match any user in this service');
});

//run npx playwright codegen https://app.thetestingacademy.com/playwright/ttacart/
// record the action and assert the invalid login
//copy the code from recorder and paste it in the test file and execute using command
// npx playwirght test filename.spec.ts --headed