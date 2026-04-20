# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\booking.e2e.spec.ts >> @e2e Booking Flow: API → DB → UI
- Location: tests\e2e\booking.e2e.spec.ts:6:1

# Error details

```
Error: Booking Hariom_1775803994821 should be visible on UI

expect(received).toBeTruthy()

Received: false
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - status [ref=e4]
  - alert [ref=e6]
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | import { createBooking } from "../../api/booking.api.js";
  3  | import { insertBooking, getBookingByName } from "../../db/db.utils.js";
  4  | import { BookingPage } from "../../pages/booking.page.js";
  5  | 
  6  | test("@e2e Booking Flow: API → DB → UI", async ({ page }) => {
  7  | 
  8  |     // 1️⃣ Create booking via API
  9  |     const { booking } = await createBooking();
  10 | 
  11 |     // 2️⃣ Insert into DB (mock simulation)
  12 |     await insertBooking(booking);
  13 | 
  14 |     // 3️⃣ Validate DB
  15 |     const dbResult = await getBookingByName(booking.firstname);
  16 |     expect(dbResult.length).toBe(1);
  17 | 
  18 |     // 4️⃣ Verify on UI
  19 |     const bookingPage = new BookingPage(page);
  20 |     await bookingPage.navigate();
  21 | 
  22 |     const isVisible = await bookingPage.verifyBookingVisible(booking.firstname);
  23 | 
  24 |     // UI may not show API data → soft validation
> 25 |     expect.soft(isVisible, `Booking ${booking.firstname} should be visible on UI`).toBeTruthy();
     |                                                                                    ^ Error: Booking Hariom_1775803994821 should be visible on UI
  26 | });
```