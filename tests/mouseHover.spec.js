const {test, expect}=require('@playwright/test')

test('mouse hover', async function({page}){
    await page.goto('https://freelance-learn-automation.vercel.app/login')

    await page.getByPlaceholder("Enter Email").type("humza12@gmail.com")
    await page.getByPlaceholder("Enter Password").type("humza123")

    await page.getByRole("button", {name:"Sign in"}).click()
    await page.locator('//button[normalize-space()="Cart"]').hover({force: true})  
    await page.locator('//button[normalize-space()="Cart"]').click()
    await page.waitForTimeout(3000)
})