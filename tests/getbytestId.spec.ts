import {test} from '@playwright/test';

test("Get by Test ID", async ({page})=>{
    await page.goto("https://app.hubspot.com/signup-hubspot/crm?%5D=&uuid=3118247f-868e-4f14-b65f-d5e7e42a20af&step=landing_page");
    await page.getByTestId("EMAIL").fill('test@gmail.com');
    await page.pause();
    //Configure in playwright.config.ts file. Add testidattribute
    //No need of configuration if data-testid is present in the dom.
})