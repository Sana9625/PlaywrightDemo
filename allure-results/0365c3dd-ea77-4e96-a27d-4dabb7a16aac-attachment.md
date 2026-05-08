# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: sampleTest.spec.js >> My second test
- Location: tests\sampleTest.spec.js:7:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 201
Received: 100
```

# Test source

```ts
  1  | const {test, expect}=require('@playwright/test')
  2  | 
  3  | test('My first test', async({page})=>{
  4  |     expect(12).toBe(12)
  5  | })
  6  | 
  7  | test('My second test', async({page})=>{
> 8  |     expect(100).toBe(201)
     |                 ^ Error: expect(received).toBe(expected) // Object.is equality
  9  | })
  10 | 
  11 | test('My third test', async({page})=>{
  12 |     expect("Sana khan").toContain("Sana")
  13 |     expect(true).toBeTruthy()
  14 | })
  15 | 
  16 | test('My fourth test', async({page})=>{
  17 |     expect("Sana Khan".includes("Khan")).toBeTruthy()
  18 | })
  19 | 
  20 | test('My fifth test', async({page})=>{
  21 |     expect(false).toBeFalsy()
  22 | })
```