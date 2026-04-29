const base = require("@playwright/test");

exports.customtest = base.test.extend (
    {
        testdatafororder:
        {
            email: "yaminisrilalitha1@gmail.com",
            password: "Yashna@021224",
            product: "ADIDAS ORIGINAL"
        }
    }
)