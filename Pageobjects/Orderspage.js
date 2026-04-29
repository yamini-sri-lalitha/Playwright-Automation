const { expect } = require("@playwright/test");
class Orderspage {
    constructor(page){
        this.page = page;
        this.myorders = page.locator("[routerlink*='myorders']").first();
        this.orderlist = page.locator(".table-bordered");
        this.rows = page.locator("tbody .ng-star-inserted");
        this.orderdIdDetails =page.locator(".col-text");

    }
    async navigatetomyorders(){
        await this.myorders.click();
        await this.orderlist.waitFor();
    }
    async checkorderid(orderid){
        for(let i=0; i<await this.rows.count(); ++i)
    {
        const  orderno = await this.rows.locator("th").nth(i).textContent();
        if (orderid.includes(orderno))
        {
            await this.rows.nth(i).locator("button").first().click();
            break;

        }
    }
    }
    async getOrderId()
{
    return await this.orderdIdDetails.textContent();
}

}
module.exports = {Orderspage};
