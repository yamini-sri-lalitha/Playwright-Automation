class APIUtils {
    constructor(Apicontext,loginpayload)
    {
        this.Apicontext = Apicontext;
        this.loginpayload = loginpayload;
    }
    async getToken(loginpayload)
    {
        const loginresponse = await this.Apicontext.post("https://rahulshettyacademy.com/api/ecom/auth/login", 
                {
                    data: this.loginpayload,
                })
                //expect(loginresponse.ok()).toBeTruthy();
                const loginresponsejson = await loginresponse.json();
                const token =loginresponsejson.token;
                console.log(token);
                return token;
        
    }

    async createOrder(orderpayload)
    {
        let response = {};
        response.token = await this.getToken();
        const orderresponse = await this.Apicontext.post("https://rahulshettyacademy.com/api/ecom/order/create-order",
        {
            data :orderpayload,
            headers : {
                "Authorization": await response.token,
                "Content-Type" : "application/json"
            },
        })
        const orderresponsejson = await orderresponse.json();
        console.log(orderresponsejson);
        const orderid = orderresponsejson.orders[0];
        response.orderid = orderid;
        return response;
        
        
    }
}
module.exports = {APIUtils};
