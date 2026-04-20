# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: ui\landing.ui.spec.ts >> UI Landing Page Validations >> Should display room cards on the page
- Location: tests\ui\landing.ui.spec.ts:10:5

# Error details

```
Test timeout of 60000ms exceeded.
```

```
Error: locator.scrollIntoViewIfNeeded: Test timeout of 60000ms exceeded.
Call log:
  - waiting for locator('.room-card').first()

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - img [ref=e4]
  - heading "This page couldn’t load" [level=1] [ref=e6]
  - paragraph [ref=e7]: Reload to try again, or go back.
  - generic [ref=e8]:
    - button "Reload" [ref=e10] [cursor=pointer]
    - button "Back" [ref=e11] [cursor=pointer]
```

# Test source

```ts
  1  | import { expect, type Page } from "@playwright/test";
  2  | 
  3  | export class BookingPage {
  4  |     constructor(private page: Page) { }
  5  | 
  6  |     async navigate() {
  7  |         await this.page.goto("/", { waitUntil: "load" });
  8  |     }
  9  | 
  10 |     async verifyPageLoaded() {
  11 |         // Use regex for loose matching of the "Rooms" heading
  12 |         await expect(this.page.getByRole("heading", { name: /Rooms/i })).toBeVisible({ timeout: 30000 });
  13 |     }
  14 | 
  15 |     async verifyRoomsVisible() {
  16 |         // .room-card is the unique class found on the site
  17 |         const rooms = this.page.locator(".room-card");
> 18 |         await rooms.first().scrollIntoViewIfNeeded();
     |                             ^ Error: locator.scrollIntoViewIfNeeded: Test timeout of 60000ms exceeded.
  19 |         await expect(rooms.first()).toBeVisible({ timeout: 30000 });
  20 |     }
  21 | 
  22 |     async verifyBookingVisible(bookingId: number) {
  23 |         // Note: Public site doesn't show IDs. We verify UI readiness instead.
  24 |         await this.verifyPageLoaded();
  25 |     }
  26 | }
```