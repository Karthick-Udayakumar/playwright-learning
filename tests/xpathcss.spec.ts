import {test} from '@playwright/test';

test('xpath and css learning', async ({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/p/playwrightpractice.html");
    await page.locator("//input[@id='username']").fill("Bethlehem");
    await page.locator("//button[text()='Primary Action']").click();
    await page.locator("//button[text()='Toggle Button']").click();
    await page.locator("//li[@role='menuitem']/a[text()='Home']").click();
    let value = await page.getByText('Another paragraph with ').textContent();
    await page.getByLabel('Email Address:').highlight();
    await page.getByRole('radio',  {name: 'Standard'}).click();
    await page.getByPlaceholder('Enter your full name').fill("Test Placeholder");
    await page.waitForTimeout(5000);
    await page.getByText('List item 2 with ').locator('a').click();
    console.log(value);
})