import {Locator, test} from '@playwright/test';

test('Fetch all the links and click the desired link', async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
    let links: Locator[]  = await page.locator("//aside[@id='column-right']//a").all();
    let linksCount = links.length;
    console.log(linksCount);
    for(let link of links)
    {
        let linkText = await link.textContent();
        if(linkText === 'Recurring payments')
        {
            await link.click();
            break;
        }
    }
    await page.pause();
})


test("fetch all the footer links", async({page})=>{
    await page.goto("https://naveenautomationlabs.com/opencart/index.php?route=account/register");
    let footerlinks = await page.locator("//footer//div[@class='row']//li/a");
    await footerlinks.all();

    let getFooterText = (await footerlinks.allInnerTexts()).map(t => t.trim());
    console.log(getFooterText);

    await footerlinks.filter({hasText: /^About Us$/}).first().click();
    await page.goBack();

    await footerlinks.filter({hasText:/^Delivery Information$/}).click();
    let value = await page.getByRole('heading', {name: 'Delivery Information'}).textContent();
    console.log(value);
})