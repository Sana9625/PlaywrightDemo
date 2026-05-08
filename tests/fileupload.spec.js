const {test, expect}=require('@playwright/test')

test('mouse hover', async function({page}){
    await page.goto('https://the-internet.herokuapp.com/upload')
    await page.locator('//input[@id="file-upload"]').setInputFiles('C:/Users/sana2/OneDrive/Pictures/Sketching/8.jpg')
    await page.locator('//input[@id="file-submit"]').click()
    expect(await page.locator("//h3")).toHaveText("File Uploaded!")
})