# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\login.ui.spec.ts >> Login UI Validations >> Should login successfully with valid credentials
- Location: tests\ui\login.ui.spec.ts:5:5

# Error details

```
Test timeout of 60000ms exceeded.
```

```
TimeoutError: page.goto: Timeout 60000ms exceeded.
Call log:
  - navigating to "https://automationintesting.online/admin", waiting until "networkidle"

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e3]:
    - navigation [ref=e4]:
      - generic [ref=e5]:
        - link "Restful Booker Platform Demo" [ref=e6] [cursor=pointer]:
          - /url: /
        - generic [ref=e7]:
          - list
          - list [ref=e8]:
            - listitem [ref=e9]:
              - link "Front Page" [ref=e10] [cursor=pointer]:
                - /url: /
            - listitem [ref=e11]:
              - button "Logout" [ref=e12] [cursor=pointer]
    - generic [ref=e18]:
      - heading "Login" [level=2] [ref=e20]
      - generic [ref=e22]:
        - generic [ref=e23]:
          - generic [ref=e24]: Username
          - textbox "Username" [ref=e25]:
            - /placeholder: Enter username
        - generic [ref=e26]:
          - generic [ref=e27]: Password
          - textbox "Password" [ref=e28]
        - button "Login" [ref=e29] [cursor=pointer]
  - alert [ref=e31]
```

# Test source

```ts
  1  | import { type Page, expect } from "@playwright/test";
  2  | 
  3  | export class LoginPage {
  4  |     constructor(private page: Page) { }
  5  | 
  6  |     async navigate() {
> 7  |         await this.page.goto("/admin", { waitUntil: "networkidle" });
     |                         ^ TimeoutError: page.goto: Timeout 60000ms exceeded.
  8  |     }
  9  | 
  10 |     async login(username: string = "admin", password: string = "password") {
  11 |         await this.page.locator("#username").waitFor({ state: "visible", timeout: 10000 });
  12 |         await this.page.locator("#username").fill(username);
  13 |         await this.page.locator("#password").fill(password);
  14 |         await this.page.locator("#doLogin").click();
  15 |     }
  16 | 
  17 |     async verifyLoginSuccess() {
  18 |         // After login, we expect the 'Logout' button and the admin sections like 'Rooms'
  19 |         await this.page.waitForURL("**/admin/**");
  20 |         await expect(this.page.getByText("Logout")).toBeVisible();
  21 |         await expect(this.page.getByRole("link", { name: "Rooms" })).toBeVisible();
  22 |     }
  23 | 
  24 |     async verifyLoginError() {
  25 |         // Check for error message if credentials are wrong
  26 |         const errorMsg = this.page.locator(".alert-danger");
  27 |         await expect(errorMsg).toBeVisible();
  28 |     }
  29 | }
  30 | 
```