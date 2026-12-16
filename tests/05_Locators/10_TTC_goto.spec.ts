import { test  ,  expect} from '@playwright/test'

test('page goto  command study ', async({page})=>{

    //goto(url: string, options?: { referer?: string; signal?:
    // AbortSignal; timeout?: number; waitUntil?:
    // "load" | "domcontentloaded" | "networkidle" | "commit"; }): Promise<Response | null>

await page.goto('https://app.thetestingacademy.com/playwright/ttacart/',
    { referer: 'https://www.google.com/',
     timeout: 10000,
     waitUntil: 'domcontentloaded',// deafult is load
    // when script is excute - it interact with server in this order
    //1: the html response is recived - we can commit the html to the dom
    // 2 then the domcontentloaded event is fired -
    // 3:then the load event is fired -
    // 4 then the networkidle event is fired
    signal: AbortSignal.timeout(5000)
    //signal: AbortSignal.timeout(5000) - if the page is not loaded in 5 sec then it will abort the request
    })
})

// npx playwright test tests/05_TTC_Locators/10_TTC_Locator.spec.ts