const {test, expect}=require('@playwright/test')

test('My first test', async({page})=>{
    expect(12).toBe(12)
})

test('My second test', async({page})=>{
    expect(100).toBe(201)
})

test('My third test', async({page})=>{
    expect("Sana khan").toContain("Sana")
    expect(true).toBeTruthy()
})

test('My fourth test', async({page})=>{
    expect("Sana Khan".includes("Khan")).toBeTruthy()
})

test('My fifth test', async({page})=>{
    expect(false).toBeFalsy()
})