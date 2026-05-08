class HomePage{
    constructor(page){
        this.page=page
        this.menu="//img[@alt='menu']"
        this.logoutOption="//button[normalize-space()='Sign out']"
    }


    async logoutFromApplication(){
        await this.page.click(this.menu)
        await this.page.click(this.logoutOption)
    }
}
module.exports=HomePage