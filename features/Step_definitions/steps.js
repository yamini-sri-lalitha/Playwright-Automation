const { Given, When, Then} = require('@cucumber/cucumber');
const { setDefaultTimeout } = require("@cucumber/cucumber");
setDefaultTimeout(60 * 1000);
const {expect} = require("@playwright/test");
const playwright = require('@playwright/test');
const { POManager } = require("../../Pageobjects/POManager");


Given('Login to the application using {string} and {string}', async function (email, password) {
    // Write code here that turns the phrase above into concrete actions
    //object for Login page 
    const loginpage = await this.pomanager.getLoginpage();
    await loginpage.goTo();
    await loginpage.Validlogin(email, password);
});

When('I add {string} to the cart', async function (product) {
    // Write code here that turns the phrase above into concrete actions
   const dashboardpage = await this.pomanager.getDashboardpage();
    await dashboardpage.searchproduct(product); 
    await dashboardpage.navigatetocart();
});

Then('verify {string} should be displayed in the cart', async function (product) {
    // Write code here that turns the phrase above into concrete actions
    const cartpage = await this.pomanager.getCartpage();
    await cartpage.cartinfo(product);
    await cartpage.getProductLocator(product);
});


When('Enter valid details and submit the order', async function () {
    // Write code here that turns the phrase above into concrete actions
    const checkoutpage = await this.pomanager.getCheckoutpage();
    await checkoutpage.checkoutcart("Ind","India");
    
    //checking orders page and validating the order id
    this.orderid = await checkoutpage.orderconfirm();
    console.log(this.orderid);
});


Then('Verify order is present in orders page', async function () {
    // Write code here that turns the phrase above into concrete actions
    const orderspage = await this.pomanager.getOrderspage();
    await orderspage.navigatetomyorders();
    await orderspage.checkorderid(this.orderid);
    expect(this.orderid.includes(await orderspage.getOrderId())).toBeTruthy();
});





//second feature file 

Given('Login using {string} and {string}', async function (username, password) {
    await this.page.goto("https://www.rahulshettyacademy.com/loginpagePractise");
    await this.page.locator('#username').fill(username);
    await this.page.locator('#password').fill(password);
    await this.page.locator('#signInBtn').click();
    
});

Then('Verify login failure message', async function () {
    // Write code here that turns the phrase above into concrete actions
   console.log(await this.page.locator("[style*='display: block;']").textContent());;
    await expect(this.page.locator("[style*='display: block;']")).toContainText("Incorrect");
});

