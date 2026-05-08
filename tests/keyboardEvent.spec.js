const {test, expect}=require('@playwright/test')

test('mouse hover', async function({page}){
    await page.goto('https://www.google.com/')

    await page.locator("textarea[name='q']").focus()
    await page.keyboard.type("Mukesh Otwani!")
    await page.keyboard.press("ArrowLeft")
    await page.keyboard.down("Shift")

    for(let i=0; i<6; i++){
        await page.keyboard.press("ArrowLeft")
    }
    await page.keyboard.up("Shift")
    await page.keyboard.press("Backspace")
    await page.waitForTimeout(5000)


    // await page.locator("textarea[name='q']").type("Mukesh Otwani")
    // await page.keyboard.press("Meta+A")
    // await page.keyboard.press("Meta+C")
    // await page.keyboard.press("Backspace")
    // await page.keyboard.press("Meta+V")
    // await page.waitForTimeout(5000)
    // await page.keyboard.press("Enter")


})