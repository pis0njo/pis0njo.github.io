# EmulatorJS Light (Chromebook optimized)

Stripped-down EmulatorJS runner that only supports the **fastest** systems.
Made for Chromebooks where the full version feels too slow on first load.

## Supported systems
- NES
- Game Boy / Game Boy Color
- Game Boy Advance
- Sega Genesis / Mega Drive
- Master System
- Game Gear

Heavier systems (N64, DS, SNES, PS1, etc.) are intentionally removed so the first core download stays as small as possible.

## How to use
1. Upload `index.html` to your GitHub Pages site (or open it locally).
2. Drop a ROM of one of the supported systems.
3. Wait for the first core to download + compile (usually 15–40 seconds on a Chromebook).
4. Later games of the same system should start much faster.

## Notes
- Uses the official EmulatorJS CDN.
- Threads are disabled (safer on Chromebooks).
- No local `data/` folder needed.
