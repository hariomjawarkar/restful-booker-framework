import { type APIRequestContext, expect, request } from '@playwright/test';
import { getToken } from './auth.api.js';

export async function createBooking(apiPath?: APIRequestContext) {
  const req = apiPath || await request.newContext();
  const uniqueName = `Hariom_${Date.now()}`;
  const bookingData = {
    firstname: uniqueName,
    lastname: 'Jawarkar',
    totalprice: 1000,
    depositpaid: true,
    bookingdates: {
      checkin: '2026-05-01',
      checkout: '2026-05-10'
    },
    additionalneeds: 'Breakfast'
  };

  const response = await req.post(`${process.env.API_URL}/booking`, {
    data: bookingData
  });

  expect(response.ok()).toBeTruthy();

  const body = await response.json();
  return { bookingId: body.bookingid, booking: bookingData };
}

export async function updateBooking(bookingId: number, apiPath?: APIRequestContext) {
  const req = apiPath || await request.newContext();
  const token = await getToken();
  
  return await req.put(`${process.env.API_URL}/booking/${bookingId}`, {
    data: {
      firstname: 'Hariom',
      lastname: 'Updated',
      totalprice: 1200,
      depositpaid: true,
      bookingdates: {
        checkin: '2026-05-01',
        checkout: '2026-05-10'
      },
      additionalneeds: 'Dinner'
    },
    headers: {
      'Cookie': `token=${token}`
    }
  });
}

export async function getBookingById(bookingId: number, apiPath?: APIRequestContext) {
  const req = apiPath || await request.newContext();
  return await req.get(`${process.env.API_URL}/booking/${bookingId}`);
}

export async function deleteBooking(bookingId: number, apiPath?: APIRequestContext) {
  const req = apiPath || await request.newContext();
  const token = await getToken();

  return await req.delete(`${process.env.API_URL}/booking/${bookingId}`, {
    headers: {
      'Cookie': `token=${token}`
    }
  });
}