import {Locator, test} from '@playwright/test';

test('get by role test', async ({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
    let password: Locator =  page.getByRole('textbox', {name: '* Password', exact: true});
    await password.fill('Astar@1234')

    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/login");
    //let forgotPassword: Locator = page.getByRole('link', {name: 'Forgotten Password'}).nth(0)
    let forgotPassword: Locator = page.getByRole('link', {name: 'Forgotten Password'}).first();

    forgotPassword.click()


    await page.pause()
})