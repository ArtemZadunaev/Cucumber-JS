const puppeteer = require("puppeteer");
const chai = require("chai");
const expect = chai.expect;
const { Given, When, Then, Before, After } = require("cucumber");
const {
  clickElement,
  getText,
  selectMovieAndTime,
  selectSeat,
} = require("../../lib/commands.js");

Before(async function () {
  const browser = await puppeteer.launch({
    headless: false,
    slowMo: 50,
    args: ["--start-maximized"],
    defaultViewport: null,
  });
  const page = await browser.newPage();
  this.browser = browser;
  this.page = page;
});

After(async function () {
  if (this.browser) {
    await this.browser.close();
  }
});

Given("User open cinema page {string}", async function (string) {
  return await this.page.goto(`${string}`, {
    setTimeout: 20000,
  });
});
Given(
  "User choose movie tomorrow  {string} at {string}",
  async function (string, expTime) {
    await clickElement(this.page, "a:nth-child(2)");
    await selectMovieAndTime(this.page, string, expTime);
  },
);

When(
  "User confirm booking for seats in row {string} and seat {string} and {string}",
  async function (string, string2, string3) {
    await selectSeat(this.page, Number(string), Number(string2));
    await selectSeat(this.page, Number(string), Number(string3));
    await clickElement(this.page, ".acceptin-button");
  },
);

Then("User should see booking confirmation window", async function () {
  const expectedTitle = "Вы выбрали билеты:";
  const expectedButtonText = "Получить код бронирования";
  const actualCinemaTitle = await getText(this.page, ".ticket__check-title");
  const actualNumberSeats = await getText(this.page, ".acceptin-button");

  await expect(actualCinemaTitle).equal(expectedTitle);
  await expect(actualNumberSeats).equal(expectedButtonText);
});
Then("User can't confirm booking for selected seats", async function () {
  const acceptButtonIsDisabled = await page.$eval(
    ".acceptin-button",
    (button) => button.hasAttribute("disabled"),
  );
  await expect(acceptButtonIsDisabled).to.be.true;
});
