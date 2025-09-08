const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();

  // Navigate to https://www.epam.com/
  await page.goto('https://www.epam.com/');
  await page.waitForSelector('header'); // Ensure header is present
  console.log('Page loaded successfully');

  // Select "services" from the header menu
  await page.click('a[href="/services"]');
  await page.waitForSelector('h1'); // Ensure the page has loaded
  console.log('Services page loaded successfully');

  // Click the "explore Our Client Work" link
  await page.click('a[href="/our-work"]');
  await page.waitForSelector('h1'); // Ensure the page has loaded
  console.log('Our Client Work page loaded successfully');

  // Verify that the "client Work" text is visible on the page
  const clientWorkText = await page.$eval('h1', el => el.textContent);
  if (clientWorkText.includes('Client Work')) {
    console.log('Client Work text is visible on the page');
  } else {
    console.log('Client Work text is not visible on the page');
  }

  await browser.close();
})();