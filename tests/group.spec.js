import {test,expect} from '@playwright/test'
test.describe('group1', ()=>{
    test('testcase1',async ({page})=>{
        await page.goto('https://www.demoblaze.com/')
    })
    test('testcase2',async ({page})=>{
        await page.goto('https://demoqa.com/automation-practice-form/')
    })
})

test.describe('group2',()=>{
    test('testcase3',async({page})=>{
        await page.goto('https://www.demoblaze.com/')
    })
})