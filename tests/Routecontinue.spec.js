const { test, expect, request } = require("@playwright/test");

test('Route Continue method to intercept the request call', async ({ page }) => {
    const Password = page.locator("#userPassword");
    const Confirmpassword = page.locator("#confirmPassword");
    const Reglogin = page.locator("#login");
    const email = page.locator("#userEmail");
    await page.goto("https://rahulshettyacademy.com/client");
    console.log(await page.title());
    await email.fill("yaminisrilalitha1@gmail.com");
    await Password.fill("Yashna@021224");
    await Reglogin.click();
    await page.locator('.card-body b').first().waitFor();
    await page.locator("[routerlink*='myorders']").first().click();
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({ url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=621661f884b053f6765465b6" }))
    await page.locator("button:has-text('View')").first().click();
    await expect(page.locator("p").last()).toHaveText("You are not authorize to view this order");

})