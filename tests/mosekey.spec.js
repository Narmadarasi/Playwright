const { test, expect } = require('@playwright/test');

test('Select all and copy on Demoblaze', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');

  // open the Contact modal
  await page.locator('a:text("Contact")').click();

  const message = page.locator('#message-text');   // Message textarea
  const name = page.locator('#recipient-name');    // Name input
  await expect(message).toBeVisible();

  // 1. click inside the Message box, so focus is there
  await message.click();
  await page.keyboard.type('Hello Demoblaze');

  // 2. Control+A selects all text inside the Message box
  await page.keyboard.press('Control+A');

  // 3. Control+C copies the selected text to the clipboard
  await page.keyboard.press('Control+C');

  // 4. click the Name box and paste the copied text
  await name.click();
  await page.keyboard.press('Control+V');

  // proof that select-all and copy worked
  await expect(name).toHaveValue('Hello Demoblaze');
});