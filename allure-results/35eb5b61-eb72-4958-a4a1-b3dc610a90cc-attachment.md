# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\booking.e2e.spec.ts >> @e2e Full Booking Lifecycle
- Location: tests\e2e\booking.e2e.spec.ts:7:1

# Error details

```
Test timeout of 60000ms exceeded.
```

```
TimeoutError: page.goto: Timeout 60000ms exceeded.
Call log:
  - navigating to "https://automationintesting.online/", waiting until "load"

```

# Page snapshot

```yaml
- status [ref=e4]
```

# Test source

```ts
  1  | import { expect, type Page } from "@playwright/test";
  2  | 
  3  | export class BookingPage {
  4  |     constructor(private page: Page) { }
  5  | 
  6  |     async navigate() {
> 7  |         await this.page.goto("/", { waitUntil: "load" });
     |                         ^ TimeoutError: page.goto: Timeout 60000ms exceeded.
  8  |     }
  9  | 
  10 |     async verifyPageLoaded() {
  11 |         // Broaden the search for the Rooms heading
  12 |         const roomsHeading = this.page.getByRole('heading', { name: /Rooms/i });
  13 |         await roomsHeading.first().waitFor({ state: 'visible', timeout: 15000 });
  14 |         await roomsHeading.first().scrollIntoViewIfNeeded();
  15 |         await expect(roomsHeading.first()).toBeVisible();
  16 |     }
  17 | 
  18 |     async verifyRoomsVisible() {
  19 |         const rooms = this.page.locator(".room-card");
  20 |         await rooms.first().waitFor({ state: "visible", timeout: 15000 });
  21 |         await rooms.first().scrollIntoViewIfNeeded();
  22 |         await expect(rooms.first()).toBeVisible();
  23 |     }
  24 | 
  25 |     async verifyBookingVisible(bookingId: number) {
  26 |         // Note: Public site doesn't show IDs. We verify UI readiness instead.
  27 |         await this.verifyPageLoaded();
  28 |         await this.verifyRoomsVisible();
  29 |     }
  30 | }
```