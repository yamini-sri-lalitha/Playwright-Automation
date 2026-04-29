const {test,expect,request} = require("@playwright/test");
const loginpayload = {userEmail: "yaminisrilalitha1@gmail.com", userPassword: "Yashna@021224"};
const orderpayload = {orders: [{country: "Cuba", productOrderedId: "6960eac0c941646b7a8b3e68"}]};
const {APIUtils} = require("../utils/APIutils");

let response;

test.beforeAll( async ()=>
{
    const Apicontext = await request.newContext();
    const apiutils = new APIUtils(Apicontext,loginpayload);
    response = await apiutils.createOrder(orderpayload);

    
    
    

    });
test.beforeEach(async ()=> {


});

test('@API Register into app', async ({page})=> 
{
    
    await page.addInitScript(value => {
        window.localStorage.setItem("token", value);
    },response.token );

    await page.goto("https://rahulshettyacademy.com/client");
    console.log(await page.title());
    
    //checking the order id in orders page 
    await page.locator("[routerlink*='myorders']").first().click();
    await page.locator(".table-bordered").waitFor();
    const rows = await page.locator("tbody .ng-star-inserted");
    
    //await page.pause();
    for(let i=0; i<await rows.count(); ++i)
    {
        const  orderno = await rows.locator("th").nth(i).textContent();
        if (response.orderid.includes(orderno))
        {
            await rows.nth(i).locator(".btn-primary").click();
            break;

        }
    }
    console.log(await page.locator(".email-title").textContent());
    await expect(page.locator(".email-title")).toContainText("summary");

    

});
