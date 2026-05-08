const {test}=require('@playwright/test')

const testData = require("../testLogin.json")

test.describe("Data Driven Login Test", function(){

    for(const data of testData){

        test.describe(`Login with users ${data.id}`, function(){

            test('login', async ({page})=>{

                await page.goto('https://freelance-learn-automation.vercel.app/login')

                await page.locator("//input[@id='email1']").fill(data.username)

                await page.locator("//input[@id='password1']").fill(data.password)

            })
        })
    }
})