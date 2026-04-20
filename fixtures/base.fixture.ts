import { test as base } from '@playwright/test';
import { BookingPage } from '../pages/booking.page.js';
import { LoginPage } from '../pages/login.page.js';

type MyFixtures = {
    bookingPage: BookingPage;
    loginPage: LoginPage;
};

export const test = base.extend<MyFixtures>({
    bookingPage: async ({ page }, use) => {
        const bookingPage = new BookingPage(page);
        await use(bookingPage);
    },
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);
        await use(loginPage);
    },
});

export { expect } from '@playwright/test';
