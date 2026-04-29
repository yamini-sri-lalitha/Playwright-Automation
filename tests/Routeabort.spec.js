const { test, expect } = require("@playwright/test");


test('Route abort method to intercept the request call', async ({ page }) => {
    
    const username = page.locator('#username');
    const password = page.locator('#password');
    const signin = page.locator('#signInBtn');
    const cardtitles = page.locator(".card-title a");
    await page.route(/\.(png|jpg|jpeg|gif|webp)$/i, route => route.abort());
    //To log the request and response url and status code
    page.on("request", request => console.log(request.url()));
    page.on("response", response => console.log(response.url(), response.status()));
    await page.goto("https://www.rahulshettyacademy.com/loginpagePractise");
    console.log(await page.title());
    await page.locator('#username').fill("Yamini");
    await page.locator('#password').fill("Bharadwaj");
    await page.locator('#signInBtn').click();
    //await page.route('**/*.{png, jpg, jpeg}', route => route.abort());
    console.log(await page.locator("[style*='display: block;']").textContent());;
    await expect(page.locator("[style*='display: block;']")).toContainText("Incorrect");
    await username.fill("rahulshettyacademy");
    await password.fill("Learning@830$3mK2");
    await signin.click();
    console.log(await page.locator("h1.my-4").textContent());
    console.log(await page.locator(".card-title a").first().textContent());
    console.log(await page.locator(".card-title a").nth(3).textContent());
    console.log(await cardtitles.allTextContents());








});