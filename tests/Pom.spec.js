import{test,expect} from "@playwright/test"
import{loginPage} from './pom/login'
test ('login page', async({page})=>{
    const login = new loginPage(page)
    await login.gotopage()
    await login.enterUsername('standard_user')
    await login.enterPassword('secret_sauce')
    await login.clickLogin()

})