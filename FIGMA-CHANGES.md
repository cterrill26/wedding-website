# Site changes to carry over to Figma

Changes made on the site that the Figma file doesn't have yet. Tick items off once Figma is updated.

## New changes (2026-12-06)

- [ ] **Travel → "Book our hotel block" button is centered** (desktop, tablet, mobile) under the hotel block text in its column. Figma has it left-aligned.
- [ ] **Home → "Alanna & Caleb" banner logo no longer runs off the screen edges** on tablet and mobile.
  - Figma tablet: the logo is 824 wide in the 800 frame (x = −12). Make it fit inside the frame with 40px side margins (720 wide).
  - Figma mobile: the logo is 382 wide in the 375 frame (x = −27). Make it fit with 24px side margins (327 wide).
  - Date and venue text stay pinned to the logo's top-left and bottom-right corners.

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

## Earlier differences from Figma (already on the site)

- [ ] **FAQ question order:** use the mobile order everywhere. Figma desktop has "Is there parking?" before "What time should I arrive?"; swap them on desktop.
- [ ] **FAQ couple drawing has no motion:** it scrolls with the page and doesn't move relative to the questions. Nothing to change in Figma unless a prototype animation exists.
- [ ] **Home banner fills the whole screen on desktop/tablet** (browser height minus nav). Figma uses a fixed-height banner. Mobile is not full-screen.
- [ ] **Mobile menu opens as a full-page overlay.** Figma only covers the banner.
- [ ] **Home nav-tile icon sizes:** 72px on desktop, 48px on tablet, 32px on mobile (mobile reduced from 42px on 2026-12-06).
- [ ] **Mobile text is about 1px larger than Figma** (e.g. body 15px instead of 14px, small text 13px instead of 12px).
- [ ] **Text typo:** Figma says "reccomendations"; the site uses "recommendations".
