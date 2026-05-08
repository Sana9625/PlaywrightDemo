const {test, expect}=require('@playwright/test')
const LoginPage = require('../pages/loginpage');
const HomePage = require('../pages/homepage');

test('login using pom', async ({page})=>{
    await page.goto('https://freelance-learn-automation.vercel.app/login')
    const loginPage=new LoginPage(page)
    await loginPage.loginToApplication("sara@gmail.com", "sara123")

    const homePage=new HomePage(page)
    await homePage.logoutFromApplication()
});