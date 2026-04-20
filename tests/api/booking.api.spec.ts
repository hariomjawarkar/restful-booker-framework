import { test, expect } from '@playwright/test';
import { createBooking, getBookingById, deleteBooking } from '../../api/booking.api.js';

test.describe('Booking API CRUD Operations', () => {
    
    let bookingId: number;

    test('POST - Should create a new booking', async ({ request }) => {
        const responseData = await createBooking(request);
        bookingId = responseData.bookingId;
        
        expect(bookingId).toBeDefined();
        expect(responseData.booking.firstname).toContain('Hariom');
    });

    test('GET - Should retrieve the created booking', async ({ request }) => {
        const response = await getBookingById(bookingId, request);
        expect(response.status()).toBe(200);
        
        const body = await response.json();
        expect(body.firstname).toBeDefined();
    });

    test('DELETE - Should remove the booking', async ({ request }) => {
        const response = await deleteBooking(bookingId, request);
        expect(response.status()).toBe(201);
    });

});
