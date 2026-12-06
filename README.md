# My Life Wrapped 2026

A letter to your year: a mobile-first, Christmas-themed reflection web app (EN / UA).

- Two flows: **Quick** (3–5 min, 20 screens) and **Deep** (10–15 min, 28 screens)
- Your Wrapped cards (Story 9:16 / Post 4:5), 2027 intentions, a letter to your future self, tear-off notes
- Music box carols (Shchedryk, We Wish You a Merry Christmas, O Christmas Tree, Jingle Bells, Silent Night — all public domain), optional narration
- Everything is stored only in the browser (localStorage). No account, no server.

## Run locally

Any static server works, for example:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

(Opening `index.html` directly from disk works too, but saving cards as images needs a server.)

## Publish on GitHub Pages

1. Create a new repository and upload all files from this folder (keep `img/` and `fonts/`).
2. Repository → **Settings → Pages** → Source: **Deploy from a branch** → Branch: `main`, folder `/ (root)` → Save.
3. After a minute the app is live at `https://<your-username>.github.io/<repo-name>/`.

## Files

| File | What it is |
|---|---|
| `index.html` | Entry page |
| `app.css` | All styles and animations |
| `app.js` | Screens, flows, animations, music, saving |
| `i18n.js` | All copy in English and Ukrainian |
| `img/` | Velvet photos, envelopes, ornaments |
| `fonts/` | IBM Plex Mono + Great Vibes (SIL Open Font License), Latin + Cyrillic |

## Editing copy

All texts live in `i18n.js` (`en` and `uk`). Change a string there and refresh.
