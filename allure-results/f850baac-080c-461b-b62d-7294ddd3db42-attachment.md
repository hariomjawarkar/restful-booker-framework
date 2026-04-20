# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\landing.ui.spec.ts >> UI Landing Page Validations >> Should load the landing page successfully
- Location: tests\ui\landing.ui.spec.ts:5:5

# Error details

```
TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
Call log:
  - waiting for getByRole('heading', { name: /Rooms/i }).first() to be visible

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
  7  |         await this.page.goto("/", { waitUntil: "domcontentloaded", timeout: 60000 });
  8  |         await this.page.waitForSelector("text=Shady Meadows B&B", { timeout: 15000 }).catch(() => {});
  9  |     }
  10 | 
  11 |     async verifyPageLoaded() {
  12 |         // Broaden the search for the Rooms heading
  13 |         const roomsHeading = this.page.getByRole('heading', { name: /Rooms/i });
> 14 |         await roomsHeading.first().waitFor({ state: 'visible', timeout: 15000 });
     |                                    ^ TimeoutError: locator.waitFor: Timeout 15000ms exceeded.
  15 |         await roomsHeading.first().scrollIntoViewIfNeeded();
  16 |         await expect(roomsHeading.first()).toBeVisible();
  17 |     }
  18 | 
  19 |     async verifyRoomsVisible() {
  20 |         const rooms = this.page.locator(".room-card");
  21 |         await rooms.first().waitFor({ state: "visible", timeout: 15000 });
  22 |         await rooms.first().scrollIntoViewIfNeeded();
  23 |         await expect(rooms.first()).toBeVisible();
  24 |     }
  25 | 
  26 |     async verifyBookingVisible(bookingId: number) {
  27 |         // Note: Public site doesn't show IDs. We verify UI readiness instead.
  28 |         await this.verifyPageLoaded();
  29 |         await this.verifyRoomsVisible();
  30 |     }
  31 | }
```