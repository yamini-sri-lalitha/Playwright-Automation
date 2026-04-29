const { expect } = require("@playwright/test");
class Cartpage {

    constructor(page) {

        this.page = page;
        this.itemlist = page.locator("div li").first();
        //this.product = 'ZARA COAT 3';
        //this.item = page.locator("h3:has-text('"+this.product+"')");
    }
    async cartinfo(product) {
        await this.itemlist.waitFor();
        const prod = await this.getProductLocator(product);
        const bool = await prod.isVisible();
        expect(bool).toBeTruthy();
    }
    async getProductLocator(product){
    return  await this.page.locator("h3:has-text('"+product+"')");
}

}
module.exports = { Cartpage };

