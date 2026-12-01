import { test, expect } from '@playwright/test';

test('Verify Phones category', async ({ page }) => {
    await page.goto('https://www.demoblaze.com/');

    const Phones = page.locator('//div[@class="list-group"]/child::a[text()="Phones"]');

    await expect(Phones).toBeVisible();
    await Phones.click();
});