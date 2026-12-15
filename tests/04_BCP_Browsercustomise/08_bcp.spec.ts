import { chromium, Browser, BrowserContext, Page } from "playwright"

async function run() {

    //start browser
    const browser: Browser = await chromium.launch({
        headless: false
    })

    //browser context
    const context: BrowserContext = await browser.newContext()

    //page
    const page: Page = await context.newPage()

    //navigate to url
    await page.goto('https://app.thetestingacademy.com/playwright/ttacart/')

    page.close()
    context.close()
    browser.close()
};
