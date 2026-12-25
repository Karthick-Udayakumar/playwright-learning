import test, { BrowserContext, Browser, Page } from "@playwright/test";

test('multi user test', async({browser})=>{
    let context1: BrowserContext = await browser.newContext();
    let context2: BrowserContext = await browser.newContext();

    let page: Page = await context1.newPage();
    let page2: Page = await context2.newPage();

    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login")
    await page.getByRole('textbox', {name: 'E-Mail Address'}).fill('rohit.sharma@mi.com');
    await page.getByRole('textbox', {name: 'Password'}).fill('pw123');
    await page.getByRole('button', {name: 'Login'}).click();

    await page2.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login")
    await page2.getByRole('textbox', {name: 'E-Mail Address'}).fill('kieron.pollard@mi.com');
    await page2.getByRole('textbox', {name: 'Password'}).fill('pw123');
    await page2.getByRole('button', {name: 'Login'}).click();

    
    await page.pause();
    await page2.pause();
})