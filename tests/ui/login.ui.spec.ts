import { test } from "../../fixtures/base.fixture.js";

test.describe("Login UI Validations", () => {

    test("Should login successfully with valid credentials", async ({ loginPage }) => {
        await loginPage.navigate();
        await loginPage.login("admin", "password");
        await loginPage.verifyLoginSuccess();
    });

    test("Should show error with invalid credentials", async ({ loginPage }) => {
        await loginPage.navigate();
        await loginPage.login("invalid", "wrong");
        await loginPage.verifyLoginError();
    });

});
