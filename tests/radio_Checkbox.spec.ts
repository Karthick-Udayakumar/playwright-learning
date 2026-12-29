import {test} from '@playwright/test'

test('Radio and Checkbox test', async({page})=>{
    await page.goto("https://www.shapemyinterview.com/study/playwright-locator-playground.html");
    await page.getByRole('radio', {name: 'Typescript'}).click();
    await page.getByRole('checkbox', {name: 'Playwright'}).click();
    await page.pause();
})
