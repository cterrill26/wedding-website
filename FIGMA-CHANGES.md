# Site changes to carry over to Figma

Changes made on the site that the Figma file doesn't have yet. Tick items off once Figma is updated.

## New changes (2026-12-06)

- [ ] **Travel → "Book our hotel block" button is centered** (desktop, tablet, mobile) under the hotel block text in its column. Figma has it left-aligned.
- [ ] **Home → "Alanna & Caleb" banner logo no longer runs off the screen edges** on tablet and mobile.
  - Figma tablet: the logo is 824 wide in the 800 frame (x = −12). Make it fit inside the frame with 40px side margins (720 wide).
  - Figma mobile: the logo is 382 wide in the 375 frame (x = −27). Make it fit with 24px side margins (327 wide).
  - Tablet: date 5% in from the logo's left edge (Figma: 7.3%), venue 7.4% in from the right as in Figma; text 14px at 800 wide.
  - Mobile: the site's banner text is larger than Figma's (about 10.5px on a 375 phone vs Figma's 8px), so it sits in the corners instead: date at the top-left corner, nudged 2% of the logo width past the logo's left edge to clear the "A"; venue at the bottom-right corner. The date keeps about 1.1 letter-heights of space from the lettering, the venue about 2.6.

- [ ] **Details → "Additional Events" card text:** one line per event, with a small gap (about 0.35 × text size) between them:
  "Friends party: June 4 evening" / "Family gathering: June 5 noon".
  Figma says "Friends party on June 4" / "Family gathering on June 5".
  - Desktop: the Additional Events card is wider than the other three (columns 1 : 1 : 1 : 1.25) and has 16px left/right padding, so the lines fit on one line.
  - Tablet and mobile: the lines fit at the normal text size; card padding left/right is 16px.

- [ ] **Details → Friends Party / Family Gathering headers** (the bold lines under each title):
  - Friends Party: "Friday evening, June 4, 2027" / "Exact time and location TBD—stay tuned!"
  - Family Gathering: "Saturday at noon, June 5, 2027" / "Exact time and location TBD—stay tuned!"
  - Figma says "Friday, June 4, 2027" / "Saturday, June 5, 2027" and "Time and location TBD—stay tuned!".

- [ ] **Password page → text field:** typed text is coral (#FF5656), the same color as the box around it, and the "Password" placeholder is coral at 60% opacity. No white outline when the field is selected.
  - **Submit button:** a coral (#FF5656) circle inside the right end of the field with a cream right-arrow (→), no text. Circle is 48px desktop / 38px tablet / 32px mobile, inset 6 / 5 / 4px from the field edge; the arrow is about 22px desktop, 21px tablet, 18px mobile. Placeholder and typed text sit in the space to the left of it.

- [ ] **FAQ → "Can I bring a date?" answer:** "Please check your RSVP form for plus ones!" (Figma: "Please check your invitation for plus ones!").

- [ ] **Travel → Hotel block text:**
  - "We have a hotel block at the Hampton Inn Downtown/Brooklyn!" (Figma: "We have a 25 room hotel block…").
  - "The hotel block is from **June 3 to June 8**. You may customize the days of your stay by clicking “Edit stay” and selecting your preferred dates. If you have additional questions, contact the hotel directly at (718) 875-8800." (Figma: June 5 to June 7, and "Guests who want to arrive earlier or stay longer should contact the hotel directly at (718) 875-8800 to check availability.")
  - Booking deadline: "**May 7, 2027** at 5:00 PM EST" (Figma: May 6, 2027).

- [ ] **Travel → Caleb's List → Restaurants:** remove "COQODAQ in Flatiron" and add "Red Hook Tavern in Red Hook" at the end (link: https://maps.app.goo.gl/pmL7xXrt17vCfmoK8). The line now reads: Chama Mama in Brooklyn Heights, Emmy Squared Pizza in East Village, Red Hook Tavern in Red Hook.

## Earlier differences from Figma (already on the site)

- [ ] **FAQ question order:** use the mobile order everywhere. Figma desktop has "Is there parking?" before "What time should I arrive?"; swap them on desktop.
- [ ] **FAQ couple drawing has no motion:** it scrolls with the page and doesn't move relative to the questions. Nothing to change in Figma unless a prototype animation exists.
- [ ] **Home banner fills the whole screen on desktop/tablet** (browser height minus nav). Figma uses a fixed-height banner. Mobile is not full-screen.
- [ ] **Mobile menu opens as a full-page overlay.** Figma only covers the banner.
- [ ] **Home nav-tile icon sizes:** 72px on desktop, 48px on tablet, 32px on mobile (mobile reduced from 42px on 2026-12-06).
- [ ] **Mobile text is about 1px larger than Figma** (e.g. body 15px instead of 14px, small text 13px instead of 12px).
- [ ] **Text typo:** Figma says "reccomendations"; the site uses "recommendations".
