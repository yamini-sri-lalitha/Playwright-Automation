const { test , expect } = require("@playwright/test");
const { text } = require("node:stream/consumers");

test('Creating event', async ({page})=> 
{
    await page.goto("https://eventhub.rahulshettyacademy.com/login");
    console.log(await page.title());
    //navigating into homepage
    await page.getByPlaceholder("you@email.com").fill("yaminisri@gmail.com");
    await page.getByLabel("password").fill("Password@123");
    await page.locator("#login-btn").click();
    await page.locator("text=Browse Events →").waitFor();
    await page.getByText("Browse Events →").isVisible();
    //find event card and capture seats
    await page.getByTestId('nav-events').click();
    await page.locator("[data-testid='event-card']").first().waitFor();
    const eventTitle = `Band RBS ${Date.now()}`;
    await page.getByTestId('event-card').first().isVisible();
    //const Allcards = await page.getByTestId('event-card').allTextContents();
    //console.log(Allcards);
    const targetCard = await page.getByTestId('event-card').filter({ hasText: eventTitle }).first();
    await expect(targetCard).toBeVisible({ timeout: 5000});
    //await page.getByTestId('event-card').locator("h3").filter({hasText:'Band Raagam'}).first()
    //seat count before booking 
    const seatsBeforeBooking = parseInt(await targetCard.getByText('seat').first().innerText());
    console.log(`Seats before booking: ${seatsBeforeBooking}`);



});

