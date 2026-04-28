const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  await page.goto('http://localhost:3000');
  await page.screenshot({ path: 'homepage.png', fullPage: true });
  
  await page.goto('http://localhost:3000/admin');
  await page.screenshot({ path: 'admin.png', fullPage: true });
  
  await browser.close();
  console.log('Screenshots saved: homepage.png, admin.png');
})();
