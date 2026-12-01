import {test,expect} from '@playwright/test'
test('semo',async({page})=>{
    await page.goto('https://www.demoblaze.com/');
    await expect.soft(page).toHaveTitle('STORES');
    await page.locator('#login2').click();
    await page.getByRole('textbox', { name: 'Username:' }).click();
    await page.getByRole('textbox', { name: 'Username:' }).fill('sdxa');
    await page.getByRole('textbox', { name: 'Username:' }).press('CapsLock');
    await page.getByRole('textbox', { name: 'Username:' }).fill('sdxaZ1');
    await page.getByRole('textbox', { name: 'Password:' }).click();
    await page.getByRole('textbox', { name: 'Password:' }).fill('SCVXD22');})