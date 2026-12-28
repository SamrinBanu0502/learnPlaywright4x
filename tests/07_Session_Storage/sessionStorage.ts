import { chromium } from 'playwright';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({ path: path.resolve(__dirname, '../../12.4.env') });

function requireEnv(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`Missing ${name}. Add it to the project-root 12.4.env file.`);
    }
    return value;
}

const VWO_USER = requireEnv('VWO_USER');
const VWO_PASS = requireEnv('VWO_PASS');

async function saveSession() {

    const browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto('https://app.wingify.com/#/login');
   
    await page.fill('#login-username', VWO_USER);
    await page.fill('#login-password', VWO_PASS);

    await page.click('#js-login-btn');
    await page.waitForURL(/#\/dashboard\?accountId=\d+/, { timeout: 15000 });

    await context.storageState({ path: './user-session.json' });
    console.log('Session saved to user-session.json ✅');

    await browser.close();
}
saveSession();


