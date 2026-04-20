import { test } from '../../fixtures/base.fixture.js';

test.describe('UI Landing Page Validations', () => {

    test('Should load the landing page successfully', async ({ bookingPage }) => {
        await bookingPage.navigate();
        await bookingPage.verifyPageLoaded();
    });

    test('Should display room cards on the page', async ({ bookingPage }) => {
        await bookingPage.navigate();
        await bookingPage.verifyRoomsVisible();
    });

});
