import {test} from '@playwright/test'

test("page loading test", async({page})=>{
    await page.goto("https://www.google.com", {waitUntil: 'domcontentloaded'})
})