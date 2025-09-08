const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: false });
  const page = await browser.newPage();

  // Navigate to https://www.epam.com/
  await page.goto('https://www.epam.com/');
  await page.waitForSelector('header'); // Ensure header is loaded

  // Select "services" from the header menu
  await page.click('a[href="/services"]');
  await page.waitForNavigation();
  await page.waitForSelector('section'); // Ensure key sections are loaded

  // Click the "explore Our Client Work" link
  await page.click('a[href="/our-work"]');
  await page.waitForNavigation();
  await page.waitForSelector('section'); // Ensure key sections are loaded

  // Verify that the "client Work" text is visible on the page
  const clientWorkText = await page.$eval('body', body => body.innerText.includes('Client Work'));
  if (clientWorkText) {
    console.log('Client Work text is visible on the page.');
  } else {
    console.log('Client Work text is NOT visible on the page.');
  }

  await browser.close();
})();