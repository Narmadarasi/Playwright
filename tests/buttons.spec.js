// Checkbox
const cb = page.locator('#monday');
await cb.check();                         // tick
await cb.uncheck();                       // untick
await expect(cb).toBeChecked();           // verify
await expect(cb).not.toBeChecked();

// Radio button
const male = page.locator('#male');
await male.check();                       // select (radios can't be unchecked)
await expect(male).toBeChecked();

// By label text
await page.getByLabel('Female').check();
await page.getByRole('radio', { name: 'Female' }).check();

