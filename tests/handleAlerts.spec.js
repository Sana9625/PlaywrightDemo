const {test, expect}=require('@playwright/test')

test('Alert', async function({page}){
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
    page.on("dialog", async(dialog)=>{
        expect(dialog.type()).toContain("alert")
        expect(dialog.message()).toContain("I am a JS Alert")
        await dialog.accept()
    })
    await page.locator("//button[normalize-space()='Click for JS Alert']").click()
})



test('confirm', async function({page}){
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
    page.on("dialog", async(dialog)=>{
        expect(dialog.type()).toContain("confirm")
        expect(dialog.message()).toContain("I am a JS Confirm")
        await dialog.accept()
    })
    await page.locator("//button[normalize-space()='Click for JS Confirm']").click()
})



test('Prompt', async function({page}){
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts')
    page.on("dialog", async(dialog)=>{
        expect(dialog.type()).toContain("prompt")
        expect(dialog.message()).toContain("I am a JS prompt")
        await dialog.accept("Sana")
    })
    await page.locator("//button[normalize-space()='Click for JS Prompt']").click()
})