const {test,expect,request} = require("@playwright/test");
const loginpayload = {userEmail: "yaminisrilalitha1@gmail.com", userPassword: "Yashna@021224"};
const orderpayload = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
const {APIUtils} = require("../utils/APIutils");
const fakepayload = {data:[],message:"No Orders"};
let response;

test.beforeAll( async ()=>
{
    const Apicontext = await request.newContext();
    const apiutils = new APIUtils(Apicontext,loginpayload);
    response = await apiutils.createOrder(orderpayload);

    
    
    

    });
test.beforeEach(async ()=> {


});

test('Register into app', async ({page})=> 
{
    
    await page.addInitScript(value => {
        window.localStorage.setItem("token", value);
    },response.token );

    await page.goto("https://rahulshettyacademy.com/client");
    console.log(await page.title());
    
    //checking the order id in orders page 
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*",
        async route =>{
            const response = await page.request.fetch(route.request());
            let body = JSON.stringify(fakepayload);
            route.fulfill({
                response,
                body,
            })

        })


    await page.locator("[routerlink*='myorders']").first().click();
    //await page.waitForResponse("https://rahulshettyacademy.com/api/ecom/order/get-orders-for-customer/*");
    console.log(await page.locator(".mt-4").textContent()) ;
});

