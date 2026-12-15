import { chromium} from "playwright";

async function multiuserContext(){

    let browser= await chromium.launch({headless:false});

    let admincontext = await browser.newContext();
    let adminPage = await admincontext.newPage();

    let viewercontext = await browser.newContext();
    let viewerPage = await viewercontext.newPage();

//single browser and multiple context
}
multiuserContext();

// describing BCP browser,context and page-this code is committed and fixture is used page ()
