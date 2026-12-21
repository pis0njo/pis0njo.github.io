# The Campaign — TTNW-inspired Showcase Framework

A standalone, playable browser campaign game with an original interface inspired by the broad presentation and decision-based structure of historical political campaign mods.

## Included
- Candidate selection with blank portrait placeholders
- Campaign briefing screen
- Six-week decision-based campaign
- Three choices per decision, with branching polling effects
- National polling and campaign momentum
- State-by-state electoral vote results
- Election-night results and replay
- Responsive layout for desktop, Chromebook, and mobile
- Lorem ipsum placeholder text throughout the fictional scenario

## Run locally
Open `index.html` in a browser. No build step or server is required.

## Publish with GitHub Pages
1. Download and extract the ZIP.
2. Upload `index.html`, `style.css`, `app.js`, `data.js`, and `README.md` to the root of a GitHub repository.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, select **Deploy from a branch**.
5. Select the `main` branch and `/(root)`, then save.
6. Wait for GitHub Pages to publish the site.

## Customize the scenario
Edit `data.js`:
- `briefing` controls the opening scenario briefing.
- `candidates` controls the selectable candidates.
- `states` controls state names, starting lean, and electoral votes.
- `weeks` controls the campaign chapters, prompts, choices, effects, and placeholder feedback.

All image areas are intentionally blank placeholders. Replace the placeholder blocks with your own images later if you have rights to use them.

## Important compatibility note
This is an original standalone implementation. It is **not** a native The New Campaign Trail / TTNW mod package, does not include their game engine, and does not reproduce TTNW's exact proprietary interface, code, or writing. Its polling and electoral vote calculations are simplified demo mechanics, not a historically accurate election model.
