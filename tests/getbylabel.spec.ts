import {test} from '@playwright/test';

test('get by label practice', async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
    await page.getByLabel('First Name').fill('Mathesha');
    await page.getByLabel('Last Name').fill('Pathirana');
    await page.getByLabel('Password', {exact: true}).fill('Malinga');
    await page.pause();
    await page.getByText('Password Confirm', {exact: true}).fill('Malinga');
    await page.goto("https://www.shapemyinterview.com/study/playwright-locator-playground.html");
    await page.getByLabel('C#').click();
    await page.getByLabel('Cypress').click();
})