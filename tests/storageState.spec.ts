import {test} from '@playwright/test';
test.use({storageState: './opencart.json'})
test('storage session test', async({page})=>{
    await page.goto('https://naveenautomationlabs.com/opencart/index.php?route=checkout/cart');
    await page.pause();
})