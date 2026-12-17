# Private Arcade — EmulatorJS starter

A static, browser-based personal game library with EmulatorJS integration.

## What it does

- Responsive dark arcade-style library.
- Adds local `.gba`, `.gb`, `.gbc`, `.nes`, `.smc`, `.sfc`, `.n64`, `.z64`, `.v64`, `.iso`, `.bin`, `.cue`, and `.chd` files.
- Launches EmulatorJS in the browser using the public stable loader.
- ROM files are held as local browser object URLs; this starter does **not** upload them to a server.

## Important limitations in this starter

1. The game list is temporary and clears on refresh. This avoids silently persisting large game files. A later version can add IndexedDB storage and persistent metadata.
2. ZIP files are not extracted automatically. Extract them first and add the supported game file.
3. EmulatorJS support varies by core, browser, and game format. PlayStation disc images may need additional files or a different format.
4. EmulatorJS is loaded from `https://cdn.emulatorjs.org/stable/data/`, so an internet connection is required. For fully self-hosted/offline operation, download and host the EmulatorJS data directory yourself according to the official EmulatorJS documentation.
5. Only add game files you are legally allowed to use.

## Test locally

Because browsers restrict some local-file behavior, serve this folder over HTTP:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Free private web hosting (Cloudflare Pages + Cloudflare Access)

Cloudflare Pages can host the static files on its free tier. To make it private, protect the deployed Pages hostname with Cloudflare Zero Trust Access:

1. Create a Cloudflare account and a Pages project.
2. Upload/deploy the contents of this folder as a static site. The `index.html` file must be at the site root.
3. In Cloudflare Zero Trust, create an Access application for the Pages hostname.
4. Add an allow policy limited to your own email address. Choose an email one-time PIN or an identity provider.
5. Test in a private/incognito browser: it should ask you to authenticate before showing the site.

**Do not rely on a password prompt implemented only in JavaScript.** Anyone can inspect or bypass a client-side password check. Use a server-side access gateway such as Cloudflare Access for real privacy.

Free-plan limits and product availability can change; verify current Cloudflare pricing and Access limits before deployment. A free Pages hostname is not a custom domain.

## Privacy notes

- This app has no account system and does not send ROM files to its own backend.
- EmulatorJS assets are requested from the EmulatorJS CDN. The game bytes are supplied to the emulator locally from the browser.
- A private site URL alone is not private. Configure Cloudflare Access before sharing or using the site.
