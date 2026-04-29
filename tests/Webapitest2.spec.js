const {test,expect,request} = require("@playwright/test");
    
let webcontext;

test.beforeAll(async ({browser})=>
{
    
    const context = await browser.newContext();
    const page = await context.newPage();
    const Password = page.locator("#userPassword");
    const Confirmpassword = page.locator("#confirmPassword");
    const Reglogin = page.locator("#login");
    const email = page.locator("#userEmail");
    await page.goto("https://rahulshettyacademy.com/client");
    await email.fill("yaminisrilalitha1@gmail.com");
    await Password.fill("Yashna@021224");
    await Reglogin.click();
    await page.locator('.card-body b').first().waitFor();
    await context.storageState({path: "state.json"});
    webcontext = await browser.newContext({storageState: "state.json"});


})

test('Register into app', async ()=> 
{
    const page = await webcontext.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator('.card-body b').first().waitFor();
    console.log(await page.locator('.card-body b').allTextContents());
    //finding and adding product to cart 
    const productname = page.locator(".card-body");
    const count = await productname.count();
    const product = 'ZARA COAT 3';
    console.log(count);
    //await page.pause();
    for(let i=0 ; i< count; ++i){
        if(await productname.nth(i).locator("b").textContent() === product){
            await productname.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    
    await page.locator("[routerlink*='cart']").click();
    //checking the cart page 
    await page.locator("div li").first().waitFor();
    const bool = await page.locator('h3:has-text("ZARA COAT 3")').isVisible();
    expect(bool).toBeTruthy();

    //checking out the cart 
    await page.locator("text=Checkout").click();
    await page.locator("input.input.txt").nth(1).fill("330");
    
    await page.locator("input.input.txt").nth(2).fill("Yamini");
    await page.locator("[placeholder*='Country']").pressSequentially("Ind");
    const dropdown = page.locator(".ta-results");
    await dropdown.waitFor();
    const Count = await dropdown.locator("[type='button']").count();
    console.log(Count);
    //const options = page.locator(".ta-item");
    
    for (let i=0 ; i< Count ; ++i)
    {
        const text = await  dropdown.locator("[type='button']").nth(i).textContent();
        if(text === " India")
        {
            await dropdown.locator("[type='button']").nth(i).click();
            break;
        }
    }
    //await page.pause();
    await expect(page.locator(".user__name [type='text']").first()).toHaveText("yaminisrilalitha1@gmail.com");
    await page.locator(".action__submit").click();
    await expect(page.locator(".hero-primary")).toHaveText(" Thankyou for the order. ");
    const Orderid = await page.locator("label.ng-star-inserted").textContent();
    console.log(Orderid);
    
    //checking the order id in orders page 
    await page.locator("[routerlink*='myorders']").first().click();
    await page.locator(".table-bordered").waitFor();
    const rows = await page.locator("tbody .ng-star-inserted");
    
    //await page.pause();
    for(let i=0; i<await rows.count(); ++i)
    {
        const  orderno = await rows.locator("th").nth(i).textContent();
        if (Orderid.includes(orderno))
        {
            await rows.nth(i).locator(".btn-primary").click();
            break;

        }
    }
    console.log(await page.locator(".email-title").textContent());
    await expect(page.locator(".email-title")).toContainText("summary");

    

});

test('@API Register into app and check the order', async ()=> 
{
    const page = await webcontext.newPage();
    await page.goto("https://rahulshettyacademy.com/client");
    await page.locator('.card-body b').first().waitFor();
    console.log(await page.locator('.card-body b').allTextContents());
    //finding and adding product to cart 
    const productname = page.locator(".card-body");
    const count = await productname.count();
    const product = 'ZARA COAT 3';
    console.log(count);
    //await page.pause();
    for(let i=0 ; i< count; ++i){
        if(await productname.nth(i).locator("b").textContent() === product){
            await productname.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    
    await page.locator("[routerlink*='cart']").click();
    //checking the cart page 
    await page.locator("div li").first().waitFor();
    const bool = await page.locator('h3:has-text("ZARA COAT 3")').isVisible();
    expect(bool).toBeTruthy();

});
