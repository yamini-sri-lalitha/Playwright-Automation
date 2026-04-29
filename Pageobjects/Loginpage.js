class Loginpage{

constructor(page)
{
    this.page = page;
    this.Reglogin = page.locator("#login");
    this.email = page.locator("#userEmail");
    this.Password = page.locator("#userPassword");

}

async goTo()
{
    await this.page.goto("https://rahulshettyacademy.com/client");
}
async Validlogin(email,password)
{
     await this.email.fill(email);
    await this.Password.fill(password);
    await this.Reglogin.click();
}
}
module.exports = {Loginpage};