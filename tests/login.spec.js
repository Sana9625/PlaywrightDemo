const {test, expect}=require('@playwright/test')
test.use({viewport:{width:940, height:730}})

test('login', async ({page})=>{
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    console.log(await page.viewportSize().width)
    console.log(await page.viewportSize().height)

    await page.getByPlaceholder('Username').type("Admin", {delay:200})
    await page.locator('//input[@placeholder="Password"]').type("admin1234", {delay:200})
    await page.getByRole("button", {name:'Login'}).click()
    await expect(page).toHaveURL(/dashboard/)

    await page.getByAltText("profile picture").first().click()
    await page.getByText("Logout").click()
    await expect(page).toHaveURL(/login/)
})