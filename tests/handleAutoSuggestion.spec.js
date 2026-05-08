const {test, expect}=require('@playwright/test')

test.skip('mouse hover using keyboard', async({page})=>{
    await page.goto('https://www.google.com/')
    await page.locator("textarea[name='q']").type("Mukesh Otwani")
    await page.waitForSelector("//ul[@role='listbox']//li")  
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("ArrowDown")
    await page.keyboard.press("Enter")
    await page.waitForTimeout(3000)
})



test('mouse hover using loop', async({page})=>{
    await page.goto('https://www.google.com/')
    await page.locator("textarea[name='q']").type("Mukesh Otwani")
    await page.waitForSelector("//ul[@role='listbox']//li")  
    const element=await page.$$("//ul[@role='listbox']//li")
    for(let i=0; i<element.length; i++){
        let text=await element[i].textContent()
        if(text.includes('playwright')){
            await element[i].click()
            break
        }
    }
    await page.waitForTimeout(3000)
})