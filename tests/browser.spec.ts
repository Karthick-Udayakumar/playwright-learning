import {Browser,chromium, Page,test,expect} from '@playwright/test'

test('title test', async({page})=>
{
    await page.goto("https://flipkart.com");
    let title : string = await page.title();
    console.log('title is ', title);
    //await expect(page).toHaveTitle("Online Shop");
})

test.skip('browser test', async ()=>{
    //let browser: Browser = await chromium.launch({headless:false});
    let browser: Browser = await chromium.launch({headless:false, channel: 'chrome'});
    let page: Page = await browser.newPage();
    await page.goto("https://www.google.com")
})