import{test,expect} from '@playwright/test'
test('verify the following',async({page})=>{
    await page.goto('https://www.demoblaze.com/');
    //const fo=page.locator('//h4[@class="card-title"]/following-sibling::h5[text()="$320"]')
    //const fo=page.locator('//a[text()="Sony xperia z5"]/parent::h4]')
    const fo=page.locator('//h4[@class="card-title"]/child::a[text()="Sony xperia z5"]')
    await expect(fo).toBeVisible()
    await(fo).click()
})



