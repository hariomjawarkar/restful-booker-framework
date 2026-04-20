# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\api-ui-booking.spec.ts >> @smoke API → UI Booking Validation
- Location: tests\e2e\api-ui-booking.spec.ts:5:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: /Rooms/i })
Expected: visible
Timeout: 10000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 10000ms
  - waiting for getByRole('heading', { name: /Rooms/i })

```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - status [ref=e4]
  - alert [ref=e6]
```

# Test source

```ts
  1  | import { expect, type Page } from "@playwright/test";
  2  | 
  3  | export class BookingPage {
  4  |     constructor(private page: Page) { }
  5  | 
  6  |     async navigate() {
  7  |         await this.page.goto("/", { waitUntil: "domcontentloaded" });
  8  |     }
  9  | 
  10 |     async verifyPageLoaded() {
  11 |         // Use regex for loose matching of the "Rooms" heading
> 12 |         await expect(this.page.getByRole("heading", { name: /Rooms/i })).toBeVisible({ timeout: 10000 });
     |                                                                          ^ Error: expect(locator).toBeVisible() failed
  13 |     }
  14 | 
  15 |     async verifyRoomsVisible() {
  16 |         // .room-card is the unique class found on the site
  17 |         const rooms = this.page.locator(".room-card");
  18 |         await rooms.first().scrollIntoViewIfNeeded();
  19 |         await expect(rooms.first()).toBeVisible({ timeout: 10000 });
  20 |     }
  21 | 
  22 |     async verifyBookingVisible(bookingId: number) {
  23 |         // Note: Public site doesn't show IDs. We verify UI readiness instead.
  24 |         await this.verifyPageLoaded();
  25 |     }
  26 | }
```