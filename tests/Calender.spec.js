const { test , expect } = require("@playwright/test");

test('Selecting date from calender', async ({page})=> 
{
    await page.goto("https://rahulshettyacademy.com/seleniumPractise/#/offers");
    const custdate ="18";
    const custmonth = "5";
    const custyear = "1995";

    const expectedlist = [custmonth,custdate,custyear];

    await page.locator(".react-date-picker").click();
    await page.locator(".react-calendar__navigation__label__labelText--from").click();
    await page.locator(".react-calendar__navigation__label__labelText--from").click();
    await page.locator(".react-calendar__navigation__prev-button").click();
    await page.locator(".react-calendar__navigation__prev-button").click();
    await page.locator(".react-calendar__navigation__prev-button").click();
    await page.getByText(custyear).click();
    await page.locator(".react-calendar__year-view__months__month").nth(Number(custmonth)-1).click();
    await page.locator("//abbr[text()='"+custdate+"']").click();

    const inputs = page.locator(".react-date-picker__inputGroup__input");

    for(let i =0; i<await expectedlist.length; ++i)
    {
        const value = await inputs.nth(i).inputValue();
        expect(value).toEqual(expectedlist[i]);
    }

})
