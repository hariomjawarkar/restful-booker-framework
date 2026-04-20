import { test, expect } from "@playwright/test";
import { createBooking, updateBooking, deleteBooking } from "../../api/booking.api.js";
import { insertBooking, getBookingByName, deleteBookingByName } from "../../db/db.utils.js";
import { BookingPage } from "../../pages/booking.page.js";
import { log } from "../../utils/logger.js";

test("@e2e Full Booking Lifecycle", async ({ page }) => {

    // 1️⃣ Create booking
    const { booking, bookingId } = await createBooking();
    log(`✅ Created Booking: ${bookingId}`);

    // 2️⃣ Insert into DB
    await insertBooking(booking);
    log(`💾 Inserted ${booking.firstname} into DB`);

    // 3️⃣ Validate DB
    const dbResult = await getBookingByName(booking.firstname);
    expect(dbResult.length).toBe(1);
    log(`🔎 DB validation passed`);

    // 4️⃣ Update booking
    const updateRes = await updateBooking(bookingId);
    expect(updateRes.status()).toBe(200);
    log(`🔄 Updated Booking: ${bookingId} (Status: 200)`);

    // 5️⃣ Delete booking
    const deleteRes = await deleteBooking(bookingId);
    expect(deleteRes.status()).toBe(201);
    log(`🗑️ Deleted Booking: ${bookingId} (Status: 201)`);

    // 6️⃣ UI Validation
    const bookingPage = new BookingPage(page);
    await bookingPage.navigate();
    await bookingPage.verifyBookingVisible(booking.firstname);
    log(`🌐 UI validation for ${booking.firstname} completed`);

    // 7️⃣ DB Teardown (Cleanup)
    await deleteBookingByName(booking.firstname);
    log(`🧹 DB Teardown completed: ${booking.firstname} removed`);
});