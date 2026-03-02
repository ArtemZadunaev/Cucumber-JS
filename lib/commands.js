module.exports = {
  clickElement: async function (page, selector) {
    try {
      await page.waitForSelector(selector);
      await page.click(selector);
    } catch (error) {
      throw new Error(`Selector is not clickable: ${selector}`);
    }
  },
  selectSeat: async function (page, SeatsRow, numberSeat) {
    const selector = `div[class='buying-scheme__wrapper'] div:nth-child(${SeatsRow}) span:nth-child(${numberSeat})`;
    try {
      await page.waitForSelector(selector);
      await page.click(selector);
    } catch (error) {
      throw new Error(`Seat is not available for selector: ${selector}`);
    }
  },
  selectMovieAndTime: async function (page, title, expTime) {
    await page.waitForSelector("section.movie");
    const movies = await page.$$("section.movie");
    try {
      for (const movie of movies) {
        const movieTitle = await movie.$("h2.movie__title");
        if (!movieTitle) {
          continue;
        }

        const text = await page.evaluate(
          (element) => element.textContent,
          movieTitle,
        );

        if (!text.includes(title)) {
          continue;
        }
        const TimeSession = await movie.$$("a.movie-seances__time");
        for (const time of TimeSession) {
          const timeText = await page.$evaluate(
            (element) => element.textContent,
            time,
          );
          if (timeText.includes(expTime)) {
            await time.click();
            await page.waitForSelector(".buying-scheme", { timeout: 10000 });
            return;
          }
        }
      }
    } catch (error) {
      throw new Error(`Select movie`);
    }
  },
  getText: async function (page, selector) {
    try {
      await page.waitForSelector(selector);
      return await page.$eval(selector, (link) => link.textContent);
    } catch (error) {
      throw new Error(`Text is not available for selector: ${selector}`);
    }
  },
  putText: async function (page, selector, text) {
    try {
      const inputField = await page.$(selector);
      await inputField.focus();
      await inputField.type(text);
      await page.keyboard.press("Enter");
    } catch (error) {
      throw new Error(`Not possible to type text for selector: ${selector}`);
    }
  },
};
