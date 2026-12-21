# TCT Visual Editor

A visual drag-and-drop editor for **Campaign Trail Showcase** (CTS) / The Campaign Trail mods.

Focuses on the parts that are annoying to edit by hand:

- **Intro / Scenario** settings (name, year, credits, summary text, question count)
- **Questions** – drag to reorder, edit text, manage up to 4 answers each
- **Endings** – simple win/lose (and custom) text blocks
- **Export** – generates simplified Code 1 + Code 2 you can paste into CTS

## Live demo (GitHub Pages)

After you push this repo and enable Pages:

```
https://YOUR_USERNAME.github.io/tct-visual-editor/
```

## Features

| Feature                    | Status                          |
|---------------------------|---------------------------------|
| Drag-and-drop question order | ✅ Working                     |
| Add / delete questions    | ✅                              |
| Edit question text + answers | ✅                           |
| Intro / scenario fields   | ✅                              |
| Endings editor            | ✅ (basic text)                 |
| Export Code 1 & Code 2    | ✅ Simplified / starter output  |
| Full candidate / state / issue editors | ❌ Not yet (use Jet’s tool) |
| Full answer effect / CYOA | ❌ Not yet                      |
| Custom ending JS wiring   | ❌ Manual after export          |

## How to use

1. Open `index.html` (or the GitHub Pages URL).
2. Go to **Intro / Scenario** and fill in your mod’s basic info.
3. Go to **Questions**:
   - Drag cards to change order
   - Click a card → edit text & answers in the right inspector
   - Use **+ Add Question**
4. Optionally add **Endings**.
5. Open **Export**, copy Code 1 / Code 2, or click **Download Export**.

## Important notes for real CTS mods

This tool generates a **clean starting point**. Real Showcase mods need more:

- Candidate + running mate definitions
- State multipliers and issue scores
- `answer_score_json` / effects
- Advisor feedback
- Proper ending condition logic (and often custom JS)

Recommended workflow:

1. Build question flow + text here (visual + drag-and-drop).
2. Export Code 2.
3. Finish effects, candidates, map data, and endings in:
   - [Jet’s / StrawberryMaster TCT Mod Tool](https://github.com/StrawberryMaster/tct-mod-tool)
   - or by hand following the community modding guides.

## Project structure

```
tct-visual-editor/
├── index.html          # Main app
├── css/
│   └── style.css
├── js/
│   └── editor.js
├── assets/             # (optional images later)
└── README.md
```

## Deploy to GitHub Pages

1. Create a new repo (e.g. `tct-visual-editor`).
2. Upload these files (or `git push`).
3. Settings → Pages → Source: Deploy from branch `main` (root).
4. Wait a minute, then open `https://<user>.github.io/tct-visual-editor/`.

## License

MIT – free to use, modify, and share.
