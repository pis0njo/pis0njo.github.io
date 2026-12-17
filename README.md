# EmulatorJS Runner (GitHub Pages ready)

A minimal, standalone EmulatorJS page that only runs the emulator.  
Based on the working demo used by [gaming-escape.github.io](https://gaming-escape.github.io/public/assets/emulatorjs/index.html).

## Features

- Drag & drop or click to load a ROM
- Automatic core detection for common extensions
- Manual core picker when the extension is unknown
- Uses the **official EmulatorJS CDN** (`cdn.emulatorjs.org/stable`) — no need to host the large core files yourself
- Works on GitHub Pages out of the box

## How to use on GitHub Pages

1. Create a new repository (or use an existing one).
2. Upload the `index.html` file (you can put it in the root or in a subfolder).
3. Enable GitHub Pages in the repository settings (Settings → Pages → Deploy from branch).
4. Open the page and drop a ROM.

That’s it. No build step, no `data/` folder required.

## Optional URL parameters

| Parameter   | Effect                                      |
|-------------|---------------------------------------------|
| `?debug=1`  | Enables EmulatorJS debug logging            |
| `?threads=1`| Tries to enable multi-threaded cores (requires special HTTP headers) |

## Supported systems (auto-detected)

NES, SNES, Game Boy / Color, GBA, N64, NDS, Genesis / Mega Drive, Master System, Game Gear, and more.  
Unknown extensions open a system picker.

## Notes

- Some cores (PS1, certain arcade, etc.) need a BIOS file. You can set `EJS_biosUrl` in the script if needed.
- For best performance on GitHub Pages just keep using the CDN. If you ever want fully offline / self-hosted cores, download a release from the [EmulatorJS releases](https://github.com/EmulatorJS/EmulatorJS/releases) and point `EJS_pathtodata` + the loader script to your local `data/` folder instead.
