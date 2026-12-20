import {expect, Page, test, Browser, chromium} from '@playwright/test'

test('writing test', async ({page})=>{
    await page.goto("https://www.google.com");
    await expect(page).toHaveTitle('Google');
    await page.pause();
})

test('No page test', async() =>{
    let browser : Browser = await chromium.launch({headless: false, channel : 'chrome'})
    let page : Page = await browser.newPage();
    await page.goto("https://www.flipkart.com");
    let title = page.url();
    console.log("Title: ", title);
})