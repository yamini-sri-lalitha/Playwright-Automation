const {Loginpage} = require("./Loginpage");
const {Dashboardpage} = require("./Dashboardpage");
const {Cartpage} = require("./Cartpage");
const {Checkoutpage} = require("./Checkoutpage");
const {Orderspage} = require("./Orderspage");


class POManager {


constructor(page){
    this.page = page;
    this.loginpage = new Loginpage(page);
    this.dashboardpage = new Dashboardpage(page);
    this.cartpage = new Cartpage(page);
    this.checkoutpage = new Checkoutpage(page);
    this.orderspage = new Orderspage(page);

}
getLoginpage(){
    return this.loginpage;
}
getDashboardpage(){
    return this.dashboardpage;
}
getCartpage(){
    return this.cartpage;
}
getCheckoutpage(){
    return this.checkoutpage;
}
getOrderspage(){
    return this.orderspage;     
}
}
module.exports  = {POManager};

