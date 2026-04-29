const { test , expect } = require("@playwright/test");

test('UI Controls', async ({page})=> 
{
    await page.goto("https://www.rahulshettyacademy.com/loginpagePractise");
    console.log(await page.title());
    //selecting option from dropdown 
    const dropdown = page.locator("select.form-control");
    await dropdown.selectOption("Consultant");
    //selecting the radiobutton 
    await page.locator("span.checkmark").last().click();
    await page.locator("#okayBtn").click();
    //checking if the radiobutton is selected or not 
    await expect(page.locator("span.checkmark").last()).toBeChecked();
    console.log(await page.locator("span.checkmark").last().isChecked());
    //selecting the checkbox
    await page.locator("#terms").click();
    //unselecting the checkbox 
    await page.locator("#terms").uncheck();
    //checking if the check box is unchecked 
    expect (await page.locator("#terms").isChecked()).toBeFalsy();
    //checking the blinking text on the page 
    const blinkingtext = page.locator(".blinkingText").last();
    expect (blinkingtext).toHaveAttribute('class',"blinkingText");
    //how to goto new page 


    blinkingtext.click();
   
});

test('window handles', async ({browser})=> 
{
    const context = await browser.newContext();
    const page = await context.newPage();
    const blnkngtext = page.locator("[href*='documents-request']");
    const username = page.locator('#username');
    await page.goto("https://www.rahulshettyacademy.com/loginpagePractise");
    
    const [newPage]= await Promise.all(
        [
            context.waitForEvent('page'),
     blnkngtext.click(),
        ])
    const text = await newPage.locator(".red").textContent();
    const arraytext = text.split("@");
    console.log(arraytext);
    const domain = arraytext[1].split(" ")[0];
    //console.log(domain);
    //await page.pause();
    await username.fill(domain);
    console.log(await username.inputValue());


});
