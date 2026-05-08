class LoginPage{
    constructor(page){
        this.page=page
        this.username="//input[@id='email1']"
        this.password="//input[@id='password1']"
        this.loginButton="//button[normalize-space()='Sign in']"
    }

    async loginToApplication(user, pass){
        await this.page.fill(this.username,user)
        await this.page.fill(this.password, pass)
        await this.page.click(this.loginButton)
    }

}
module.exports=LoginPage;