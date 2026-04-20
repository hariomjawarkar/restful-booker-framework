import { test, expect } from '../../fixtures/base.fixture.js';
import { createBooking } from '../../api/booking.api.js';
import { insertBooking, getBookingByName } from '../../db/db.utils.js';

test('@smoke API → UI Booking Validation', async ({ request, bookingPage }) => {

  // Step 1: Create booking via API
  const { bookingId, booking } = await createBooking(request);

  // Step 2: Insert into local DB for validation
  await insertBooking(booking);

  // Step 3: Validate in DB
  const dbResult = await getBookingByName(booking.firstname);
  expect(dbResult.length).toBeGreaterThan(0);

  // Step 3: Navigate UI
  await bookingPage.navigate();

  // Step 4: Verify booking in UI
  await bookingPage.verifyBookingVisible(booking.firstname);

});
