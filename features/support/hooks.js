const playwright  = require('@playwright/test');
const { POManager } = require("../../Pageobjects/POManager");
const {Before, After, BeforeStep, AfterStep, Status} = require('@cucumber/cucumber');

Before(async function () {
  const browser = await playwright.chromium.launch({
        headless: false });
    const context = await browser.newContext();
    this.page = await context.newPage();
    this.pomanager = new POManager(this.page);
});


AfterStep(async function ({result}) {
    if(result.status === Status.FAILED){
    await this.page.screenshot({path: 'CucuScreenshot.png'});
    }
});

After(async function () {
    console.log("I'm last to execute");
});
