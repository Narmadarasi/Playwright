// static hidden
await expect(page.locator('#secret')).toBeAttached();
await expect(page.locator('#secret')).toBeHidden();

// dynamic hidden
await page.click('#toggleBtn');
await expect(page.locator('#msg')).toBeVisible();

// Bootstrap dropdown
await page.click('.dropdown-toggle');
await expect(page.locator('.dropdown-toggle')).toHaveAttribute('aria-expanded', 'true');
await page.locator('.dropdown-menu.show >> text=Another action').click();
const { test, expect } = require('@playwright/test');

test('Select India', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  await page.locator('#country').selectOption('India');

  await expect(page.locator('#country')).toHaveValue('india');
});

test('Dynamic dropdown - State and City', async ({ page }) => {
  await page.goto('https://demoqa.com/automation-practice-form');

  // State dropdown
  await page.locator('#state').click();
  await page.getByText('NCR', { exact: true }).click();

  // City dropdown (its options appear only after a state is selected)
  await page.locator('#city').click();
  await page.getByText('Delhi', { exact: true }).click();

  // Verify
  await expect(page.locator('#state')).toContainText('NCR');
  await expect(page.locator('#city')).toContainText('Delhi');
});