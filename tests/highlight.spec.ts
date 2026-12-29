import {test} from '@playwright/test';

test('highlight feature', async ({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
    await page.getByRole("textbox", {name: '* First Name', exact: true}).highlight();
    await page.getByRole("link", {name: 'Register'}).last().highlight();
    await page.waitForTimeout(5000);
})