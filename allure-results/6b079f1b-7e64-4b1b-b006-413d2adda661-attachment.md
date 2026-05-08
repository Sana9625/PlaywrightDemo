# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: waitForLoadState.spec.js >> working with multiple tabs
- Location: tests\waitForLoadState.spec.js:3:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 9
Received: 10
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - navigation [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6] [cursor=pointer]:
        - img "logo" [ref=e7]
        - heading "Learn Automation Courses" [level=1] [ref=e8]
      - generic [ref=e9]:
        - img "menu" [ref=e10] [cursor=pointer]
        - generic [ref=e11]:
          - generic [ref=e12]:
            - text: Learn Automation Courses
            - img "delete" [ref=e13] [cursor=pointer]
          - generic [ref=e14]:
            - link "Home" [ref=e15] [cursor=pointer]:
              - /url: /
              - generic [ref=e16]: Home
            - link "Practise" [ref=e17] [cursor=pointer]:
              - /url: /practise
              - generic [ref=e18]: Practise
            - button "Log in" [ref=e19] [cursor=pointer]
  - generic [ref=e21]:
    - generic [ref=e24]:
      - heading "Sign Up" [level=2] [ref=e25]
      - textbox "Name" [ref=e26]
      - textbox "Email" [ref=e27]
      - textbox "Password must be atleast 6 characters" [ref=e28]:
        - /placeholder: Password
      - heading "Interests" [level=4] [ref=e29]
      - generic [ref=e30]:
        - generic [ref=e31]:
          - checkbox "Selenium" [ref=e33]
          - generic [ref=e34]: Selenium
        - generic [ref=e35]:
          - checkbox "JavaScript" [ref=e37]
          - generic [ref=e38]: JavaScript
        - generic [ref=e39]:
          - checkbox "PHP" [ref=e41]
          - generic [ref=e42]: PHP
        - generic [ref=e43]:
          - checkbox "MySQL" [ref=e45]
          - generic [ref=e46]: MySQL
        - generic [ref=e47]:
          - checkbox "test" [ref=e49]
          - generic [ref=e50]: test
        - generic [ref=e51]:
          - checkbox "Playwright" [ref=e53]
          - generic [ref=e54]: Playwright
        - generic [ref=e55]:
          - checkbox "Testing Desktop" [ref=e57]
          - generic [ref=e58]: Testing Desktop
        - generic [ref=e59]:
          - checkbox "Testing AWS" [ref=e61]
          - generic [ref=e62]: Testing AWS
        - generic [ref=e63]:
          - checkbox "Testing" [ref=e65]
          - generic [ref=e66]: Testing
        - generic [ref=e67]:
          - checkbox "Test2" [ref=e69]
          - generic [ref=e70]: Test2
      - heading "Gender" [level=4] [ref=e71]
      - generic [ref=e72]:
        - generic [ref=e73]:
          - radio [checked] [ref=e74]
          - generic [ref=e75]: Male
        - generic [ref=e76]:
          - radio [ref=e77]
          - generic [ref=e78]: Female
      - generic [ref=e79]:
        - heading "State:" [level=4] [ref=e80]
        - combobox [ref=e81]:
          - option "Andhra Pradesh"
          - option "Arunachal Pradesh"
          - option "Assam"
          - option "Bihar"
          - option "Chhattisgarh"
          - option "Goa"
          - option "Gujarat"
          - option "Haryana"
          - option "Himachal Pradesh"
          - option "Jammu and Kashmir"
          - option "Jharkhand"
          - option "Karnataka"
          - option "Kerala"
          - option "Madhya Pradesh"
          - option "Maharashtra"
          - option "Manipur"
          - option "Meghalaya"
          - option "Mizoram"
          - option "Nagaland"
          - option "Odisha"
          - option "Punjab"
          - option "Rajasthan"
          - option "Sikkim"
          - option "Tamil Nadu"
          - option "Telangana"
          - option "Tripura"
          - option "Uttarakhand"
          - option "Uttar Pradesh"
          - option "West Bengal"
          - option "Andaman and Nicobar Islands"
          - option "Chandigarh"
          - option "Dadra and Nagar Haveli"
          - option "Daman and Diu"
          - option "Delhi"
          - option "Lakshadweep"
          - option "Puducherry"
      - generic [ref=e82]:
        - heading "Hobbies:" [level=4] [ref=e83]
        - listbox [ref=e84]:
          - option "Playing" [ref=e85]
          - option "Reading" [ref=e86]
          - option "Swimming" [ref=e87]
          - option "Singing" [ref=e88]
          - option "Dancing" [ref=e89]
      - button "Sign up" [disabled] [ref=e90]
      - link "Already a user? Login" [ref=e91] [cursor=pointer]:
        - /url: /login
    - img "Login" [ref=e93]
  - generic [ref=e95]:
    - generic [ref=e96]:
      - heading "Learn Automation By Mukesh Otwani" [level=3] [ref=e97]
      - heading "©2023 All rights reserved" [level=2] [ref=e98]
    - generic [ref=e99] [cursor=pointer]:
      - link [ref=e100]:
        - /url: https://youtube.com/MukeshOtwani
        - img [ref=e101]
      - link [ref=e104]:
        - /url: https://twitter.com/MukeshOtwani
        - img [ref=e105]
      - link [ref=e107]:
        - /url: https://www.linkedin.com/in/mukesh-otwani-93631b99/
        - img [ref=e108]
      - link [ref=e110]:
        - /url: https://www.facebook.com/groups/256655817858291
        - img [ref=e111]
```

# Test source

```ts
  1  | const {test, expect}=require('@playwright/test')
  2  | 
  3  | test('working with multiple tabs', async({browser})=>{
  4  |     const context = await browser.newContext()
  5  |     const page = await context.newPage()
  6  | 
  7  |     await page.goto("https://freelance-learn-automation.vercel.app/login")
  8  |     await page.getByText("New user? Signup").click()
  9  | 
  10 |     await page.waitForLoadState("networkidle")
  11 |     const count=await page.locator("//input[@type='checkbox']").count()
> 12 |     expect(count).toBe(9)
     |                   ^ Error: expect(received).toBe(expected) // Object.is equality
  13 |     
  14 | })
```