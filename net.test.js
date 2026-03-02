const {
  clickElement,
  putText,
  getText,
  selectSeat,
} = require("./lib/commands.js");
const { generateName } = require("./lib/util.js");

let page;

beforeEach(async () => {
  page = await browser.newPage();
  await page.goto("https://qamid.tmweb.ru/client/index.php");
});

afterEach(() => {
  page.close();
});

describe("go to the cinema", () => {
  test("should bye two tickets", async () => {
    const expectedCinemaTitle = '"Сталкер(1979)"';
    const expectedNumberSeats = "5/6, 5/7";

    await clickElement(page, "a:nth-child(5)");
    await clickElement(
      page,
      ".movie-seances__time[href='#'][data-seance-id='217']",
    );
    await selectSeat(page, 5, 6);
    await selectSeat(page, 5, 7);
    await clickElement(page, ".acceptin-button");
    const actualCinemaTitle = await getText(
      page,
      ".ticket__details.ticket__title",
    );
    const actualNumberSeats = await getText(
      page,
      ".ticket__details.ticket__chairs",
    );

    await expect(actualCinemaTitle).toEqual(expectedCinemaTitle);
    await expect(actualNumberSeats).toEqual(expectedNumberSeats);
  });
  test("should bye one VIP ticket", async () => {
    const expectedCinemaTitle = "Ведьмак";
    const expectedNumberSeats = "4/3";

    await clickElement(page, "a:nth-child(7)");
    await clickElement(page, "a[href='#'][data-seance-id='223']");
    await selectSeat(page, 4, 3);

    await clickElement(page, ".acceptin-button");
    const actualCinemaTitle = await getText(
      page,
      ".ticket__details.ticket__title",
    );
    const actualNumberSeats = await getText(
      page,
      ".ticket__details.ticket__chairs",
    );

    await expect(actualCinemaTitle).toEqual(expectedCinemaTitle);
    await expect(actualNumberSeats).toEqual(expectedNumberSeats);
  });
  test("should NOT bye ticket", async () => {
    await clickElement(page, "a:nth-child(4)");
    await clickElement(
      page,
      ".movie-seances__time[href='#'][data-seance-id='234']",
    );
    await selectSeat(page, 7, 2);
    const acceptButtonIsDisabled = await page.$eval(
      ".acceptin-button",
      (button) => button.hasAttribute("disabled"),
    );

    expect(acceptButtonIsDisabled).toBe(true);
  });
});
