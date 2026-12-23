import { Browser, chromium, Page } from "@playwright/test";

(async()=>{
    console.log("Playwright");
    let browser : Browser = await chromium.launch({headless:false, channel: 'chrome'});
    let page: Page = await browser.newPage();
    page.goto("https://www.google.com");
    console.log(page.url);
    browser.close();
})();


type BrowserName = 'chrome'|'edge'|'firefox'

async function launchingBrowser(browserName: BrowserName)
{
    console.log("Browser Name -> ", browserName);
    switch (browserName.trim().toLowerCase()) {
        case 'chrome':
            return await chromium.launch({headless:false, channel:'chrome'})
        case 'edge':
            return await chromium.launch({headless:false, channel:'msedge'})
        default:
            throw new Error("Invalid browser");
    }
}

let browserLaunch: Browser = await launchingBrowser('chrome');
let page: Page = await browserLaunch.newPage();
page.goto("https://www.google.com");

