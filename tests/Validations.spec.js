const { test, expect } = require("@playwright/test");

test('Validations', async ({ page }) => {

    await page.goto("http://rahulshettyacademy.com/AutomationPractice/");
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.locator("#hide-textbox").click();
    await expect(page.locator("#displayed-text")).toBeHidden();
    //checking the dialog box
    page.on ('dialog', dialog => dialog.accept());
    await page.locator("#confirmbtn").click();
    //mouse hover
    await page.locator("#mousehover").hover();
    await page.locator("a:has-text('Reload')").click();
    //frames
    const Frametext =await page.frameLocator("#courses-iframe");
    Frametext.locator("li a[href*='lifetime-access']:visible").click();
    const textcheck = await Frametext.locator(".text h2").textContent();
    console.log(await textcheck.split(" ")[1]);
    




    


});
