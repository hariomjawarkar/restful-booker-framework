# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: e2e\api-ui-booking.spec.ts >> @smoke API → UI Booking Validation
- Location: tests\e2e\api-ui-booking.spec.ts:6:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('text=3028')
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('text=3028')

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
  7  |         await this.page.goto("/");
  8  |     }
  9  | 
  10 |     async verifyPageLoaded() {
  11 |         // Find the specific "Rooms" heading to avoid strict mode violations
  12 |         await expect(this.page.getByRole("heading", { name: "Rooms" })).toBeVisible();
  13 |     }
  14 | 
  15 |     async verifyRoomsVisible() {
  16 |         // .room-card is the unique class found by the browser agent
  17 |         const rooms = this.page.locator(".room-card");
  18 |         await expect(rooms.first()).toBeVisible();
  19 |     }
  20 | 
  21 |     async verifyBookingVisible(bookingId: number) {
> 22 |         await expect(this.page.locator(`text=${bookingId}`)).toBeVisible();
     |                                                              ^ Error: expect(locator).toBeVisible() failed
  23 |     }
  24 | }
```