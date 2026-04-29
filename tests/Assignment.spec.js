const { test , expect } = require("@playwright/test");
const { text } = require("node:stream/consumers");

test('Creating event', async ({page})=> 
{
    await page.goto("https://eventhub.rahulshettyacademy.com");
    console.log(await page.title());
    //navigating into homepage
    await page.getByPlaceholder("you@email.com").fill("yaminisri@gmail.com");
    await page.getByLabel("password").fill("Password@123");
    await page.locator("#login-btn").click();
    await page.getByText("Browse Events →").isVisible();
    //creating an event
    await page.getByRole("button",{name :"Admin"}).click();
    await page.getByText("Manage Events").first().click();
    await page.getByText("+ New Event").isVisible();
    await page.locator("#event-title-input").fill("Band RBS");
    await page.locator("#admin-event-form textarea").fill("This event is for everyone who want a refreshed weekend");
    await page.getByLabel("city").fill("Hyderabad");
    await page.getByLabel("venue").fill("Cafe Hub, Dammaiguda");
    await page.getByLabel('Event Date & Time').fill('2027-12-31T10:00');
    await page.getByLabel('Price ($)').fill('100');
    await page.getByLabel('Total Seats').fill('50');
    await page.locator("#add-event-btn").click();
    await page.getByText("Event created!").isVisible();
    //find event card and capture seats
    await page.goto("https://eventhub.rahulshettyacademy.com/events");
    console.log(await page.locator("[data-testid='event-card']").allTextContents());














});
