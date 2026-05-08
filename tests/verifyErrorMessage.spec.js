const {test, expect}=require('@playwright/test')

test('verify error message', async function({page}){
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

    await page.getByPlaceholder("Username").type("Admin")
    await page.getByPlaceholder("Password").type("admin1234")   

    await page.getByRole("button", {name:'Login'}).click()

    const errorMessage = await page.locator("//p[contains(@class,'alert-content-text')]").textContent() 

    console.log("Error message is " + errorMessage)

    expect(errorMessage.includes("Invalid")).toBeTruthy() 
    expect(errorMessage==="Invalid credentials").toBeTruthy()
})