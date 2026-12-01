exports.loginPage = class loginPage{

    constructor(page){
        this.loginlink ="#login2"
        this.username ="#loginusername"
        this.password ="#loginpassword"
        this.loginbutton = "//button[text()='Log in']"
        this.page = page
    }

    async gotopage(){
        await this.page.goto('https://www.demoblaze.com/')
    }

    async login(username,password){

        await this.page.locator(this.loginlink).click()
        await this.page.locator(this.username).fill(username)
        await this.page.locator(this.password).fill(password)
        await this.page.locator(this.loginbutton).click()
    }
       







}