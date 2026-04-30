const { test , expect } = require("@playwright/test");

test('@web Browser playwright testcase', async ({page})=> 
{
    /*const context = await browser.newContext();
    const page = await context.newPage();*/
    const username = page.locator('#username');
    const password = page.locator('#password');
    const signin = page.locator('#signInBtn');
    const cardtitles = page.locator(".card-title a");
    await page.goto("https://www.rahulshettyacademy.com/loginpagePractise");
    //console.log(await page.title());
    await page.locator('#username').fill("Yamini");
    await page.locator('#password').fill("Bharadwaj");
    await page.locator('#signInBtn').click();
    console.log(await page.locator("[style*='display: block;']").textContent());;
    await expect(page.locator("[style*='display: block;']")).toContainText("Incorrect");
    await username.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");
    await signin.click();
    await page.locator("h1.my-4").screenshot({path: 'partialscreenshot.png'});
    console.log(await page.locator(".card-title a").first().textContent());
    console.log(await page.locator(".card-title a").nth(3).textContent());
    console.log(await cardtitles.allTextContents());





});

test('Page playwright testcase', async({page})=>
{
    await page.goto("https://www.google.com");
    console.log(await page.title());
    await page.screenshot({path:"screenshot.jpg",});
    await expect(page).toHaveTitle("Google");


});

