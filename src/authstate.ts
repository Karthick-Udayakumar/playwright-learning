import { Browser,Page,chromium } from "@playwright/test";

(async()=>{
    let browser : Browser = await chromium.launch({headless: false, channel: 'chrome'});
    let page: Page = await browser.newPage();
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
    await page.getByRole('textbox', {name:'E-Mail Address'}).fill('rohit.sharma@mi.com');
    await page.getByRole('textbox', {name: 'Password'}).fill('pw123');
    await page.getByRole('button', {name: 'Login'}).click();

    await page.context().storageState({path:'opencart.json'});
})();