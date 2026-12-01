test.beforeAll(async () => {
  console.log('beforeAll: 1 thadava mattum run aagum');
});

test('test 1', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');
});

test('test 2', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/');
})