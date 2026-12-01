const { test, expect, chromium } = require('@playwright/test');

test('Handle Multiple Pages/Windows', async () => {
  const browser = await chromium.launch();
  const context = await browser.newContext();

  const page1 = await context.newPage();
  await page1.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page1.locator('//a[normalize-space()="OrangeHRM, Inc"]').click()
  ]);

  await expect(newPage).toHaveTitle(/OrangeHRM/);

  await browser.close();
});