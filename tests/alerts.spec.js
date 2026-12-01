import { test, expect } from '@playwright/test';

test('Confirmation Alert', async ({ page }) => {

    await page.goto('https://demoqa.com/alerts');
    page.on('dialog', async (dialog) => {

        console.log(dialog.message());

        await dialog.dismiss();

    });

    await page.locator('#confirmBtn').click();

});