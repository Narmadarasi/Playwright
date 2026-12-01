import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');
  await page.getByRole('link', { name: 'Laptops' }).click();
  await page.getByRole('link').filter({ hasText: /^$/ }).nth(3).click();
  page.once('dialog', dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    dialog.dismiss().catch(() => {});
  });
  await page.getByRole('link', { name: 'Add to cart' }).click();
  await page.getByRole('link', { name: 'Contact' }).click();
  await page.locator('#exampleModal').getByText('Close').click();
  await page.getByRole('link', { name: 'About us' }).click();
  await page.getByRole('dialog', { name: 'Log in' }).getByText('Close', { exact: true }).click();
  await page.getByRole('link', { name: 'Cart', exact: true }).click();
  await page.getByRole('link', { name: 'Sign up' }).click();
  await page.locator('#signInModal').getByText('Close').click();
  await page.getByRole('link', { name: 'Home (current)' }).click();
  await page.getByRole('link', { name: 'Phones' }).click();
  await page.getByRole('link', { name: 'Nokia lumia' }).click();
  await page.getByRole('link', { name: 'Home (current)' }).click();
  await page.getByRole('link').filter({ hasText: /^$/ }).nth(4).click();
  await page.getByRole('link', { name: 'Home (current)' }).click();
  await page.getByRole('link', { name: 'Monitors' }).click();
  await page.getByText('We believe performance needs').click();
  await page.getByText('Address: 2390 El Camino Real').click();
  await page.getByRole('heading', { name: 'PRODUCT STORE' }).click();
  await page.locator('#next2').click();
  await page.getByRole('heading', { name: '$' }).nth(1).click();
  await page.getByRole('link', { name: 'MacBook air' }).click();
  await page.getByRole('link', { name: 'Home (current)' }).click();
});