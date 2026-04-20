import { type Page, expect } from "@playwright/test";

export class LoginPage {
    constructor(private page: Page) { }

    async navigate() {
        await this.page.goto("/admin", { waitUntil: "domcontentloaded", timeout: 60000 });
    }

    async login(username: string = "admin", password: string = "password") {
        await this.page.locator("#username").waitFor({ state: "visible", timeout: 10000 });
        await this.page.locator("#username").fill(username);
        await this.page.locator("#password").fill(password);
        await this.page.locator("#doLogin").click();
    }

    async verifyLoginSuccess() {
        // After login, we expect the 'Logout' button and the admin sections like 'Rooms'
        await this.page.waitForURL("**/admin/**");
        await expect(this.page.getByText("Logout")).toBeVisible();
        await expect(this.page.getByRole("link", { name: "Rooms" })).toBeVisible();
    }

    async verifyLoginError() {
        // Check for error message if credentials are wrong
        // This message appears after about 2 seconds, so we wait for the specific text
        const errorMsg = this.page.locator(".alert-danger");
        await errorMsg.waitFor({ state: "visible", timeout: 10000 });
        await expect(errorMsg).toContainText("Invalid credentials");
    }
}
