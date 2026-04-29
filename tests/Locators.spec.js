const { test , expect } = require("@playwright/test");
const { text } = require("node:stream/consumers");

test('Get By locators', async ({page})=> 
{
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    console.log(await page.title());
    await page.getByLabel("Check me out if you Love IceCreams!").check();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByLabel("Employed").check();
    await page.locator('[name="name"]').first().fill("Yamini");
    await page.locator('[name="email"]').fill("yamini123@gmail.com");
    await page.getByPlaceholder("Password").fill("Password@123");
    await page.getByRole("button", {name : "Submit"}).click();
    await page.locator(".alert").isVisible();
    await page.getByRole("link", {name : "Shop"}).click();
    await page.locator("app-card").filter({hasText: 'Nokia Edge'}).getByRole("button").click();




});