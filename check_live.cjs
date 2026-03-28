const puppeteer = require('puppeteer');

(async () => {
  try {
    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();
    
    page.on('console', msg => {
      console.log(`PAGE LOG [${msg.type()}]:`, msg.text());
    });
    
    page.on('pageerror', error => {
      console.log('PAGE ERROR:', error.message);
    });

    page.on('requestfailed', request => {
      console.log('REQUEST FAILED:', request.url(), request.failure()?.errorText);
    });

    console.log("Navigating to http://localhost:4173/ ...");
    const response = await page.goto('http://localhost:4173/', { waitUntil: 'networkidle2' });
    console.log("Response status:", response.status());
    
    const rootContent = await page.$eval('#root', el => el.innerHTML).catch(() => 'No #root found');
    console.log("Root element content length:", rootContent.length);

    await browser.close();
  } catch (err) {
    console.error("Puppeteer Script Error:", err);
  }
})();
