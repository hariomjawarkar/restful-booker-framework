# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\booking.api.spec.ts >> Booking API CRUD Operations >> POST - Should create a new booking
- Location: tests\api\booking.api.spec.ts:8:5

# Error details

```
Error: apiRequestContext.post: getaddrinfo ENOTFOUND restful-booker.herokuapp.com
Call log:
  - → POST https://restful-booker.herokuapp.com/booking
    - user-agent: Playwright/1.59.1 (x64; windows 10.0) node/24.13
    - accept: */*
    - accept-encoding: gzip,deflate,br
    - content-type: application/json
    - content-length: 189

```

# Test source

```ts
  1  | import { type APIRequestContext, expect, request } from '@playwright/test';
  2  | import { getToken } from './auth.api.js';
  3  | 
  4  | export async function createBooking(apiPath?: APIRequestContext) {
  5  |   const req = apiPath || await request.newContext();
  6  |   const uniqueName = `Hariom_${Date.now()}`;
  7  |   const bookingData = {
  8  |     firstname: uniqueName,
  9  |     lastname: 'Jawarkar',
  10 |     totalprice: 1000,
  11 |     depositpaid: true,
  12 |     bookingdates: {
  13 |       checkin: '2026-05-01',
  14 |       checkout: '2026-05-10'
  15 |     },
  16 |     additionalneeds: 'Breakfast'
  17 |   };
  18 | 
> 19 |   const response = await req.post(`${process.env.API_URL}/booking`, {
     |                              ^ Error: apiRequestContext.post: getaddrinfo ENOTFOUND restful-booker.herokuapp.com
  20 |     data: bookingData
  21 |   });
  22 | 
  23 |   expect(response.ok()).toBeTruthy();
  24 | 
  25 |   const body = await response.json();
  26 |   return { bookingId: body.bookingid, booking: bookingData };
  27 | }
  28 | 
  29 | export async function updateBooking(bookingId: number, apiPath?: APIRequestContext) {
  30 |   const req = apiPath || await request.newContext();
  31 |   const token = await getToken();
  32 |   
  33 |   return await req.put(`${process.env.API_URL}/booking/${bookingId}`, {
  34 |     data: {
  35 |       firstname: 'Hariom',
  36 |       lastname: 'Updated',
  37 |       totalprice: 1200,
  38 |       depositpaid: true,
  39 |       bookingdates: {
  40 |         checkin: '2026-05-01',
  41 |         checkout: '2026-05-10'
  42 |       },
  43 |       additionalneeds: 'Dinner'
  44 |     },
  45 |     headers: {
  46 |       'Cookie': `token=${token}`
  47 |     }
  48 |   });
  49 | }
  50 | 
  51 | export async function getBookingById(bookingId: number, apiPath?: APIRequestContext) {
  52 |   const req = apiPath || await request.newContext();
  53 |   return await req.get(`${process.env.API_URL}/booking/${bookingId}`);
  54 | }
  55 | 
  56 | export async function deleteBooking(bookingId: number, apiPath?: APIRequestContext) {
  57 |   const req = apiPath || await request.newContext();
  58 |   const token = await getToken();
  59 | 
  60 |   return await req.delete(`${process.env.API_URL}/booking/${bookingId}`, {
  61 |     headers: {
  62 |       'Cookie': `token=${token}`
  63 |     }
  64 |   });
  65 | }
```