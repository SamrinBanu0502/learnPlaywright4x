import { test, expect } from '@playwright/test'

test("use the css locator for testing academy login", async ({ page }) => {
    const email = process.env.EMAIL;
    const password = process.env.PASSWORD;

    if (!email || !password) {
        test.skip(true, 'Set EMAIL and PASSWORD to run this test.');
        return;
    }

    // launch the URL
    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter", {
        waitUntil: 'domcontentloaded',
        timeout: 30000
    });

    // CSS locators
    const emailEle = page.locator("input#email");
    const passwordEle = page.locator("input#password");
    const submitEle = page.locator("button.login-btn");

    await expect(emailEle).toBeVisible();
    await expect(passwordEle).toBeVisible();
    await expect(submitEle).toBeEnabled();

    // action
    await emailEle.fill(email);
    await passwordEle.fill(password);
    await submitEle.click();

    await page.waitForLoadState('domcontentloaded');
});

// In VS Code, create a file named .env beside package.json.
// Add these lines, replacing the examples:

// In the VS Code terminal, install the small package that reads .env:
// npm install --save-dev dotenv

// Credentials are read from EMAIL and PASSWORD in the project-root 12.4.env file.
// playwright.config.ts loads 12.4.env. Keep this file out of Git.
// Run this test with:
// npx playwright test tests\05_Locators\12.4_07dectask.spec.ts
