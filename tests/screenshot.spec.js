const {test,expect} = require("@playwright/test");

test('Page playwright testcase', async({page})=>
{
    await page.goto("https://www.flightaware.com");
    console.log(await page.title());
    expect(await page.screenshot()).toMatchSnapshot("Landing image1.png",{maxDiffPixelRatio: 0.1});
    //await expect(page).toHaveTitle("Google");


});