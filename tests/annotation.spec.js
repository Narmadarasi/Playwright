
import { test, expect } from '@playwright/test'

// test.skip()
test.skip('test1', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')
})

// Browser condition skip
test('test2', async ({ page, browserName }) => {
    await page.goto('https://testautomationpractice.blogspot.com/')

    if (browserName === 'chromium') {
        test.skip()
    }
})

// test.fixme()
test('test3', async ({ page }) => {
    test.fixme()

    await page.goto('https://testautomationpractice.blogspot.com/')
    console.log('It is fixed')
})

// test.fail()
test('test4', async ({ page }) => {
    test.fail()

    await page.goto('https://testautomationpractice.blogspot.com/')

    await expect(page).toHaveTitle('Wrong Title')
})

// test.slow()
test('test5', async ({ page }) => {
    test.slow()

    await page.goto('https://testautomationpractice.blogspot.com/')
})

// Conditional fail
test('test6', async ({ page, browserName }) => {

    if (browserName === 'chromium') {
        test.fail()
    }

    await page.goto('https://testautomationpractice.blogspot.com/')

    await expect(page).toHaveTitle('Wrong Title')
})



//vignesh

import {test,expect} from '@playwright/test'

test.skip('test1',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
})
test('test2',async({page})=>{
    await page.goto('https://testautomationpractice.blogspot.com/')
    if (browsername ==='chromium')
    {test.skip()}

})
//fixme    
test('test3', async ({page})=>{
    test.fixme()
    console.log('its fixed')
    await page.goto('http:testautomationpractice.blogspot.com/')
})
//fail
test('test4', {tag: '@muthu'},async ({page})=>{
    //test.fail()
    console.log('failed')
    //expect(1).toBe(2)
})