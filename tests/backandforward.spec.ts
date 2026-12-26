import {test, Page, Browser} from '@playwright/test';

test('forward and backward action', async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
    await page.waitForTimeout(2000);
    await page.goto("https://www.google.com");
    await page.goBack();
    console.log(await page.title());
    await page.goForward();
    console.log(await page.title());
    await page.goBack();
    console.log(await page.title());

    await page.reload();
})
