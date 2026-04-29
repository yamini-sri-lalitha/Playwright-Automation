const { expect } = require("@playwright/test");
class Checkoutpage {
    constructor(page) {
        this.page = page;
        this.checkout = page.locator("text=Checkout");
        this.input = page.locator("input.input.txt");
        this.country = page.locator("[placeholder*='Country']");
        this.dropdown = page.locator(".ta-results");
        this.username = page.locator(".user__name [type='text']");
        this.placeorder = page.locator(".action__submit");
        this.orderplacedpage = page.locator(".hero-primary");
        this.orderid = page.locator(".em-spacer-1 .ng-star-inserted");

    }
    async checkoutcart(countrycode, countryname) {
        await this.checkout.click();
        await this.input.nth(1).fill("330");
        await this.input.nth(2).fill("Yamini");
        await this.country.pressSequentially(countrycode, { delay: 100 });
        await this.dropdown.waitFor();
        const Count = await this.dropdown.locator("[type='button']").count();
        console.log(Count);
        for (let i = 0; i < Count; ++i) {
            const text = await this.dropdown.locator("[type='button']").nth(i).textContent();
            if (text.trim() === countryname) {
                await this.dropdown.locator("[type='button']").nth(i).click();
                break;
            }
        }
    }
    async VerifyEmailId(email)
        {
            await expect(this.username.first()).toHaveText(email);
        }
        
    async orderconfirm()
        {
            await this.placeorder.click();
            await expect(this.orderplacedpage).toHaveText(" Thankyou for the order. ");
            return await this.orderid.textContent();
        }

    
}
module.exports = { Checkoutpage };    