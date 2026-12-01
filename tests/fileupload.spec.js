
import {test,expect} from '@playwright/test'

//multiple file = [file1, file2]

const path = require('path');

test('fileupload', async ({page})=>{

    await page.goto('https://the-internet.herokuapp.com/upload')

    const file1 = path.join(__dirname,'../upload/Upload path check.docx.docx')

    await page.locator('#file-upload').setInputFiles(file1)

    await page.locator('#file-submit').click()

})

