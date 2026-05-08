const {test, expect}=require('@playwright/test')

test('working with multiple tabs', async({browser})=>{
    const context = await browser.newContext()
    const page = await context.newPage()

    await page.goto("https://freelance-learn-automation.vercel.app/login")

    const [newPage] = await Promise.all([
        context.waitForEvent("page"),
        page.locator("(//a[contains(@href,'facebook')])[1]").click()  
    ])
    await newPage.waitForTimeout(3000)

    // await newPage.waitForLoadState()  

    await newPage.locator('(//input[@name="email"])[2]').fill('humza123@gmail.com')

    await newPage.waitForTimeout(3000)
    await newPage.close()
    await page.locator("//input[@id='email1']").fill("admin@gmail.com")
    await page.waitForTimeout(3000)
    
})