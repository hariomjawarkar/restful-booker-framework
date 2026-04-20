# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\api-ui-booking.spec.ts >> @smoke API → UI Booking Validation
- Location: tests\e2e\api-ui-booking.spec.ts:6:1

# Error details

```
Error: expect(received).toBeGreaterThan(expected)

Expected: > 0
Received:   0
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import { createBooking } from '../../api/booking.api';
  3  | import { BookingPage } from '../../pages/booking.page';
  4  | import { queryDB } from '../../db/db.utils';
  5  | 
  6  | test('@smoke API → UI Booking Validation', async ({ request, page }) => {
  7  | 
  8  |   // Step 1: Create booking via API
  9  |   const { bookingId } = await createBooking(request);
  10 | 
  11 |   // Step 2: Validate in DB
  12 |   const dbResult: any = await queryDB(`SELECT * FROM bookings WHERE id=${bookingId}`);
> 13 |   expect(dbResult.length).toBeGreaterThan(0);
     |                           ^ Error: expect(received).toBeGreaterThan(expected)
  14 | 
  15 |   // Step 3: Navigate UI
  16 |   const bookingPage = new BookingPage(page);
  17 |   await bookingPage.navigate();
  18 | 
  19 |   // Step 4: Verify booking in UI
  20 |   await bookingPage.verifyBookingVisible(bookingId);
  21 | 
  22 | });
  23 | 
```