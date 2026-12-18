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

// playwright.config.ts loads EMAIL and PASSWORD from the project-root 12.4.env.
// Keep that file out of Git and never put credentials directly in the spec.
// To save a trace for this run, even if it passes:
// npx playwright test tests\05_Locators\12.4_07dectask.spec.ts --trace on
// Open the generated trace with: npx playwright show-trace "C:\path\to\trace.zip"
