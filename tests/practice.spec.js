import { test, expect } from '@playwright/test';

test('Login Test', async ({ page }) => {

    await page.goto('https://www.demoblaze.com/');

    await page.locator('#login2').click();

    await page.locator('#loginusername').fill('testuser');

    await page.locator('#loginpassword').fill('test123');

    await page.getByRole('button', { name: 'Log in' }).click();

});