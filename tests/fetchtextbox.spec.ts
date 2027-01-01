import {selectors, test} from '@playwright/test';

test('Fetch text box content', async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
    await page.getByRole('textbox', {name: 'First Name'}).fill("Karthick");
    let enteredValue = await page.getByRole('textbox', {name: 'First Name'}).inputValue();
    console.log('Entered value is -> ', enteredValue);
})