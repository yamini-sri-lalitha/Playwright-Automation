const { test , expect } = require("@playwright/test");
const {POManager} = require("../Pageobjects/POManager");
const testdata = JSON.parse(JSON.stringify(require("../utils/Testdataclient.json")));
const {customtest} = require("../utils/testbase");

for(const data of testdata){

test(`Client App login ${data.product}`, async ({page})=> 
{
    const pomanager = new POManager(page);
    
    //object for Login page 
    const loginpage = pomanager.getLoginpage();
    await loginpage.goTo();
    await loginpage.Validlogin(data.email, data.password);
    //object for dashboard page
    const dashboardpage = pomanager.getDashboardpage();
    await dashboardpage.searchproduct(data.product); 
    await dashboardpage.navigatetocart();
    //checking the cart page 
    const cartpage = pomanager.getCartpage();
    await cartpage.cartinfo(data.product);
    await cartpage.getProductLocator(data.product);
    //checking out the cart 
    const checkoutpage = pomanager.getCheckoutpage();
    await checkoutpage.checkoutcart("Ind","India");
    await checkoutpage.VerifyEmailId(data.email);
    //checking orders page and validating the order id
    const orderid = await checkoutpage.orderconfirm();
    console.log(orderid);
    const orderspage = pomanager.getOrderspage();
    await orderspage.navigatetomyorders();
    await orderspage.checkorderid(orderid);
    expect(orderid.includes(await orderspage.getOrderId())).toBeTruthy();
    

    

});
}

customtest("Client App login using data fixtures", async ({page,testdatafororder})=> 
{
    const pomanager = new POManager(page);
    
    //object for Login page 
    const loginpage = pomanager.getLoginpage();
    await loginpage.goTo();
    await loginpage.Validlogin(testdatafororder.email, testdatafororder.password);
    //object for dashboard page
    const dashboardpage = pomanager.getDashboardpage();
    await dashboardpage.searchproduct(testdatafororder.product); 
    await dashboardpage.navigatetocart();
    //checking the cart page 
    const cartpage = pomanager.getCartpage();
    await cartpage.cartinfo(testdatafororder.product);
    await cartpage.getProductLocator(testdatafororder.product);
    //checking out the cart 
    const checkoutpage = pomanager.getCheckoutpage();
    await checkoutpage.checkoutcart("Ind","India");
    await checkoutpage.VerifyEmailId(testdatafororder.email);
    //checking orders page and validating the order id
    const orderid = await checkoutpage.orderconfirm();
    console.log(orderid);
    const orderspage = pomanager.getOrderspage();
    await orderspage.navigatetomyorders();
    await orderspage.checkorderid(orderid);
    expect(orderid.includes(await orderspage.getOrderId())).toBeTruthy();

});

