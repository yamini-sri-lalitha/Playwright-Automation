class Dashboardpage {

constructor(page)
{
    this.productname = page.locator(".card-body");
    this.products = page.locator('.card-body b');
    this.cart = page.locator("[routerlink*='cart']");

}
async searchproduct(product){

    await this.products.first().waitFor();
    console.log(await this.products.allTextContents()); 
    const count = await this.productname.count();
    console.log(count);
    for(let i=0 ; i< count; ++i){
        if(await this.productname.nth(i).locator("b").textContent() === product){
            await this.productname.nth(i).locator("text= Add To Cart").click();
            break;
        }
    }
    
}
async navigatetocart(){
    await this.cart.click();


}

}
module.exports = {Dashboardpage};
