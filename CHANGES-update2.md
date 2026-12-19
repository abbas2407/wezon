# Update 2 (2026-12-19)

Previous state is saved in `D:\WEZON\_backup_wezon-studio_before-update2`.
To undo, say **UNDO**: restore the "changed" files from there and delete the "added" files.

## Added
- `public/wezon-logo-white.svg`: your `wezon.svg`, fill changed to white
- `public/cursor-star.png`: your `Star 3.png`, resized to 160px
- `src/components/StarCursor.tsx`
- `src/components/NeuralBackground.tsx`: from `hero_2b_neural_web.html`
- `src/styles/buttons.css`: rollover, press and focus states
- `src/styles/effects.css`: logo, cursor and background styles
- `CHANGES-update2.md` (this file)

## Changed
- `src/main.tsx`: loads the new styles and components
- `src/lib/ui.tsx`: `Wordmark` shows the new logo
- `src/components/Chrome.tsx`: loading screen draws the new logo star, in white
- `public/favicon.svg`: new logo star, white

## Background: differences from the original file
- Point count scales with screen size, keeping the demo's density (45 to 220).
- Speed is tied to time, so 120 Hz screens do not run twice as fast.
- Sharper on high-resolution screens.
- Drawn again inside the process and footer sections, which have solid backgrounds.
