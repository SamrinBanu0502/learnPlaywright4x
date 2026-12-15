import { test, expect } from '@playwright/test'

test('verify the launch of testing acemdey pgae', async ({ page }) => {
//launch the browser
    await page.goto("https://sdet.live/academy/");

} );