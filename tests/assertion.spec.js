const { test, expect } = require('@playwright/test');

test('Handle web table - count rows/columns and select checkbox', async ({ page }) => {

  await page.goto('https://testautomationpractice.blogspot.com/');

  // 1. Locate the table, columns and rows
  const table = page.locator('#productTable');
  const columns = table.locator('thead tr th');
  const rows = table.locator('tbody tr');

  // 2. Count columns and rows
  console.log('Number of columns:', await columns.count());
  console.log('Number of rows:', await rows.count());

  // 3. Assertions
  expect(await columns.count()).toBe(4);
  expect(await rows.count()).toBe(5);   // 5 rows are shown per page

  // 4. Select the checkbox for "Smartphone" - Option 1: XPath
  await page
    .locator("//table[@id='productTable']//td[text()='Smartphone']/following-sibling::td/input")
    .check();

  // 4. Option 2: filter by row text (use this OR option 1)
  await rows
    .filter({ hasText: 'Laptop' })
    .locator('input[type="checkbox"]')
    .check();

  // 5. Verify the checkboxes are checked
  await expect(
    rows.filter({ hasText: 'Smartphone' }).locator('input[type="checkbox"]')
  ).toBeChecked();

  await expect(
    rows.filter({ hasText: 'Laptop' }).locator('input[type="checkbox"]')
  ).toBeChecked();

  // 6. Bonus: select checkboxes for multiple products with a loop
  const products = ['Tablet', 'Smartwatch'];
  for (const product of products) {
    await rows
      .filter({ hasText: product })
      .locator('input[type="checkbox"]')
      .check();
  }

  await page.waitForTimeout(3000); // just to see the result
})