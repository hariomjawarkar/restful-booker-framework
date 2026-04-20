# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\booking.e2e.spec.ts >> @e2e Full Booking Lifecycle
- Location: tests\e2e\booking.e2e.spec.ts:7:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 201
Received: 405
```

# Test source

```ts
  1  | import { test, expect } from "@playwright/test";
  2  | import { createBooking, updateBooking, deleteBooking } from "../../api/booking.api.js";
  3  | import { insertBooking, getBookingByName } from "../../db/db.utils.js";
  4  | import { BookingPage } from "../../pages/booking.page.js";
  5  | import { log } from "../../utils/logger.js";
  6  | 
  7  | test("@e2e Full Booking Lifecycle", async ({ page }) => {
  8  | 
  9  |     // 1️⃣ Create booking
  10 |     const { booking, bookingId } = await createBooking();
  11 |     log(`✅ Created Booking: ${bookingId}`);
  12 | 
  13 |     // 2️⃣ Insert into DB
  14 |     await insertBooking(booking);
  15 |     log(`💾 Inserted ${booking.firstname} into DB`);
  16 | 
  17 |     // 3️⃣ Validate DB
  18 |     const dbResult = await getBookingByName(booking.firstname);
  19 |     expect(dbResult.length).toBe(1);
  20 |     log(`🔎 DB validation passed`);
  21 | 
  22 |     // 4️⃣ Update booking
  23 |     const updateRes = await updateBooking(bookingId);
  24 |     expect(updateRes.status()).toBe(200);
  25 |     log(`🔄 Updated Booking: ${bookingId} (Status: 200)`);
  26 | 
  27 |     // 5️⃣ Delete booking
  28 |     const deleteRes = await deleteBooking(bookingId);
> 29 |     expect(deleteRes.status()).toBe(201);
     |                                ^ Error: expect(received).toBe(expected) // Object.is equality
  30 |     log(`🗑️ Deleted Booking: ${bookingId} (Status: 201)`);
  31 | 
  32 |     // 6️⃣ UI Validation
  33 |     const bookingPage = new BookingPage(page);
  34 |     await bookingPage.navigate();
  35 |     await bookingPage.verifyPageLoaded();
  36 |     log(`🌐 UI landing page verified`);
  37 | });
```