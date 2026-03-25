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

    console.log("Navigating to https://slythz-8f1cb.web.app/ ...");
    await page.goto('https://slythz-8f1cb.web.app/', { waitUntil: 'networkidle2' });
    
    // Check if the root div is empty
    const rootContent = await page.$eval('#root', el => el.innerHTML);
    if (!rootContent || rootContent.trim() === '') {
      console.log("Root element is empty! The app failed to render.");
    } else {
      console.log("Root element contains HTML. Length:", rootContent.length);
    }

    await browser.close();
  } catch (err) {
    console.error("Puppeteer Script Error:", err);
  }
})();
